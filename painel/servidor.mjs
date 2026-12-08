#!/usr/bin/env node
// Painel de Criação do FILMASTER_EDITOR X — servidor local, sem dependências.
//
// Uso:  node painel/servidor.mjs --producao "<pasta da produção>" [--porta 4580]
//
// Segurança:
// - escuta só em 127.0.0.1 (nada fica acessível pela rede);
// - toda chamada à API exige o token aleatório gerado nesta execução;
// - só lê arquivos de dentro da pasta da produção e só grava painel.json,
//   briefing.json e eventos.jsonl nela (sem caminhos arbitrários);
// - não faz nenhuma conexão para fora do computador.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const APP = path.join(AQUI, "app");

function arg(nome, padrao) {
  const i = process.argv.indexOf(`--${nome}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : padrao;
}

const PRODUCAO = path.resolve(arg("producao", process.cwd()));
const PORTA = Number(arg("porta", "4580"));
const TOKEN = crypto.randomBytes(16).toString("hex");
const MAX_CORPO = 256 * 1024;

if (!fs.existsSync(PRODUCAO) || !fs.statSync(PRODUCAO).isDirectory()) {
  console.error(`Pasta da produção não encontrada: ${PRODUCAO}`);
  process.exit(1);
}

const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".mp4": "video/mp4", ".webm": "video/webm",
  ".mov": "video/quicktime", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".srt": "text/plain; charset=utf-8",
};
const MIDIA = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".mp4", ".webm", ".mov", ".wav", ".mp3", ".md", ".txt", ".srt", ".json"]);

const lerJSON = (p, padrao = null) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return padrao; } };
const lerTexto = (p) => { try { return fs.readFileSync(p, "utf8"); } catch { return ""; } };

function dentroDaProducao(rel) {
  const alvo = path.resolve(PRODUCAO, rel);
  const relativo = path.relative(PRODUCAO, alvo);
  if (relativo.startsWith("..") || path.isAbsolute(relativo)) return null;
  return alvo;
}

// Lê as etapas do estado.json (preferido) ou da tabela "Etapas" do MANIFESTO.md.
function etapas() {
  const estado = lerJSON(path.join(PRODUCAO, "estado.json"));
  if (estado && Array.isArray(estado.etapas)) return estado.etapas;
  const md = lerTexto(path.join(PRODUCAO, "MANIFESTO.md"));
  const linhas = md.split(/\r?\n/).filter((l) => /^\|\s*\d{2}\s*\|/.test(l));
  return linhas.map((l) => {
    const c = l.split("|").map((x) => x.trim());
    return { id: c[1], etapa: c[2], agente: c[3], status: c[4], entrega: c[5] };
  });
}

function entregasFinais() {
  const dir = path.join(PRODUCAO, "12_entrega");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => !f.startsWith(".")).map((f) => {
    const st = fs.statSync(path.join(dir, f));
    return { arquivo: `12_entrega/${f}`, tamanho: st.size, modificado: st.mtime };
  });
}

function previas() {
  const achados = [];
  const visitar = (rel, prof) => {
    if (prof > 3) return;
    const abs = path.join(PRODUCAO, rel);
    let itens = [];
    try { itens = fs.readdirSync(abs, { withFileTypes: true }); } catch { return; }
    for (const it of itens) {
      if (it.name.startsWith(".") || it.name === "node_modules" || it.name === "projeto") continue;
      const r = path.posix.join(rel, it.name);
      if (it.isDirectory()) visitar(r, prof + 1);
      else if (/^(previa|capa).*\.(mp4|webm|png|jpg)$/i.test(it.name)) achados.push(r);
    }
  };
  visitar("", 0);
  return achados.slice(0, 40);
}

function estadoCompleto() {
  return {
    producao: path.basename(PRODUCAO),
    briefing: lerJSON(path.join(PRODUCAO, "briefing.json"), {}),
    briefing_md: lerTexto(path.join(PRODUCAO, "00_briefing", "BRIEFING.md")),
    painel: lerJSON(path.join(PRODUCAO, "painel.json"), null),
    recomendacoes: lerJSON(path.join(PRODUCAO, "recomendacoes.json"), {}),
    estado: lerJSON(path.join(PRODUCAO, "estado.json"), {}),
    etapas: etapas(),
    previas: previas(),
    entregas: entregasFinais(),
    atualizado_em: new Date().toISOString(),
  };
}

function enviar(res, status, corpo, tipo = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": tipo,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; media-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'",
  });
  res.end(typeof corpo === "string" || Buffer.isBuffer(corpo) ? corpo : JSON.stringify(corpo));
}

function lerCorpo(req) {
  return new Promise((ok, falha) => {
    let tam = 0; const partes = [];
    req.on("data", (c) => { tam += c.length; if (tam > MAX_CORPO) { falha(new Error("corpo grande demais")); req.destroy(); } else partes.push(c); });
    req.on("end", () => { try { ok(JSON.parse(Buffer.concat(partes).toString("utf8") || "{}")); } catch (e) { falha(e); } });
    req.on("error", falha);
  });
}

function registrarEvento(tipo, dados) {
  const linha = JSON.stringify({ quando: new Date().toISOString(), tipo, ...dados }) + "\n";
  fs.appendFileSync(path.join(PRODUCAO, "eventos.jsonl"), linha, "utf8");
}

function gravarJSON(nome, obj) {
  const destino = path.join(PRODUCAO, nome);
  const tmp = destino + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), "utf8");
  fs.renameSync(tmp, destino);
}

function tokenOk(req, url) {
  const t = req.headers["x-painel-token"] || url.searchParams.get("t");
  return typeof t === "string" && t.length === TOKEN.length && crypto.timingSafeEqual(Buffer.from(t), Buffer.from(TOKEN));
}

const servidor = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORTA}`);
  // Bloqueia acesso vindo de outros sites (DNS rebinding / CSRF).
  const host = (req.headers.host || "").split(":")[0];
  if (!["127.0.0.1", "localhost"].includes(host)) return enviar(res, 403, { erro: "host não permitido" });
  const origem = req.headers.origin;
  if (origem && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origem)) return enviar(res, 403, { erro: "origem não permitida" });

  try {
    // Interface
    if (req.method === "GET" && !url.pathname.startsWith("/api/") && !url.pathname.startsWith("/arquivo/")) {
      const rel = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      const abs = path.resolve(APP, rel);
      if (path.relative(APP, abs).startsWith("..") || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) return enviar(res, 404, "não encontrado", "text/plain");
      return enviar(res, 200, fs.readFileSync(abs), TIPOS[path.extname(abs).toLowerCase()] || "application/octet-stream");
    }

    if (!tokenOk(req, url)) return enviar(res, 401, { erro: "token inválido — abra o endereço completo que o Diretor mostrou" });

    if (req.method === "GET" && url.pathname === "/api/estado") return enviar(res, 200, estadoCompleto());
    if (req.method === "GET" && url.pathname === "/api/agentes") return enviar(res, 200, lerJSON(path.join(AQUI, "agentes.json"), { agentes: [] }));
    if (req.method === "GET" && url.pathname === "/api/opcoes") return enviar(res, 200, lerJSON(path.join(AQUI, "opcoes.json"), {}));

    if (req.method === "POST" && url.pathname === "/api/painel") {
      const corpo = await lerCorpo(req);
      if (typeof corpo !== "object" || Array.isArray(corpo) || !corpo.formato || !corpo.voz_e_som || !corpo.visual) return enviar(res, 400, { erro: "painel incompleto" });
      corpo.versao = 1; corpo.confirmado_em = new Date().toISOString();
      gravarJSON("painel.json", corpo);
      registrarEvento("painel_salvo", {});
      return enviar(res, 200, { ok: true });
    }
    if (req.method === "POST" && url.pathname === "/api/briefing") {
      const corpo = await lerCorpo(req);
      if (typeof corpo !== "object" || Array.isArray(corpo)) return enviar(res, 400, { erro: "briefing inválido" });
      corpo.salvo_em = new Date().toISOString();
      gravarJSON("briefing.json", corpo);
      registrarEvento("briefing_salvo", {});
      return enviar(res, 200, { ok: true });
    }
    if (req.method === "POST" && url.pathname === "/api/aprovacao") {
      const corpo = await lerCorpo(req);
      const decisao = corpo && ["aprovar", "ajustar"].includes(corpo.decisao) ? corpo.decisao : null;
      if (!decisao) return enviar(res, 400, { erro: "decisão inválida" });
      registrarEvento("aprovacao", { decisao, etapa: String(corpo.etapa || "").slice(0, 40), comentario: String(corpo.comentario || "").slice(0, 2000) });
      return enviar(res, 200, { ok: true });
    }

    // Arquivos da produção (somente leitura, tipos de mídia e texto)
    if (req.method === "GET" && url.pathname.startsWith("/arquivo/")) {
      const rel = decodeURIComponent(url.pathname.slice("/arquivo/".length));
      const abs = dentroDaProducao(rel);
      const ext = abs ? path.extname(abs).toLowerCase() : "";
      if (!abs || !MIDIA.has(ext) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) return enviar(res, 404, { erro: "arquivo não disponível" });
      const tamanho = fs.statSync(abs).size;
      const faixa = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
      if (faixa) {
        const ini = faixa[1] ? Number(faixa[1]) : Math.max(0, tamanho - Number(faixa[2] || 0));
        const fim = faixa[1] && faixa[2] ? Math.min(Number(faixa[2]), tamanho - 1) : tamanho - 1;
        if (ini > fim || ini >= tamanho) { res.writeHead(416, { "Content-Range": `bytes */${tamanho}` }); return res.end(); }
        res.writeHead(206, { "Content-Type": TIPOS[ext], "Content-Range": `bytes ${ini}-${fim}/${tamanho}`, "Accept-Ranges": "bytes", "Content-Length": fim - ini + 1, "Cache-Control": "no-store" });
        return fs.createReadStream(abs, { start: ini, end: fim }).pipe(res);
      }
      res.writeHead(200, { "Content-Type": TIPOS[ext], "Content-Length": tamanho, "Accept-Ranges": "bytes", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
      return fs.createReadStream(abs).pipe(res);
    }

    return enviar(res, 404, { erro: "rota desconhecida" });
  } catch (e) {
    return enviar(res, 500, { erro: String(e.message || e) });
  }
});

servidor.listen(PORTA, "127.0.0.1", () => {
  const endereco = `http://127.0.0.1:${PORTA}/?t=${TOKEN}`;
  fs.writeFileSync(path.join(PRODUCAO, "painel.url"), endereco + "\n", "utf8");
  console.log(`PAINEL_PRONTO ${endereco}`);
});
servidor.on("error", (e) => {
  console.error(e.code === "EADDRINUSE" ? `A porta ${PORTA} está em uso. Rode de novo com --porta <outra>.` : e.message);
  process.exit(1);
});
