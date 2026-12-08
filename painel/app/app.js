"use strict";
// Painel de Criação — FILMASTER_EDITOR X. Sem dependências; todo texto vindo de arquivos é inserido como texto (nunca como HTML).

const TOKEN = new URLSearchParams(location.search).get("t") || "";
const api = (rota, opcoes = {}) =>
  fetch(rota, { ...opcoes, headers: { "Content-Type": "application/json", "x-painel-token": TOKEN, ...(opcoes.headers || {}) } })
    .then(async (r) => { const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.erro || r.statusText); return j; });

function el(tag, attrs = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const f of filhos.flat()) if (f !== null && f !== undefined && f !== false) e.append(f instanceof Node ? f : document.createTextNode(String(f)));
  return e;
}
const $ = (s) => document.querySelector(s);
const arquivo = (rel) => `/arquivo/${rel.split("/").map(encodeURIComponent).join("/")}?t=${encodeURIComponent(TOKEN)}`;

function avisar(msg, ms = 6000) {
  const a = $("#aviso"); a.textContent = ""; a.append(...msg); a.hidden = false;
  clearTimeout(avisar.t); avisar.t = setTimeout(() => (a.hidden = true), ms);
}

// ---------- Abas ----------
document.querySelectorAll(".abas button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".abas button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
  document.querySelectorAll(".aba").forEach((s) => s.classList.toggle("ativa", s.id === `aba-${b.dataset.aba}`));
  location.hash = b.dataset.aba;
}));
if (location.hash) document.querySelector(`.abas button[data-aba="${location.hash.slice(1)}"]`)?.click();

// ---------- Estado ----------
let OPCOES = null, AGENTES = null, ESTADO = null;
const escolhas = { formato: {}, voz_e_som: {}, visual: {}, ajustes_finos: {} };

function normalizarStatus(s) {
  const t = (s || "").toLowerCase();
  if (/n[ãa]o se aplica/.test(t)) return "na";
  if (/aguard/.test(t)) return "aguardando";
  if (/aprovad/.test(t)) return "aprovado";
  if (/refazer|corrigir/.test(t)) return "refazer";
  if (/andamento/.test(t)) return "em_andamento";
  if (/entregue/.test(t)) return "entregue";
  return "pendente";
}
const NOME_STATUS = { pendente: "pendente", em_andamento: "em andamento", aguardando: "aguardando você", entregue: "entregue", aprovado: "aprovado", refazer: "refazer", na: "não se aplica" };

// ---------- Briefing ----------
function montarBriefing() {
  const b = OPCOES.briefing, salvo = ESTADO.briefing || {};
  const campo = (c, obrig) => {
    const id = `b-${c.id}`;
    const entrada = c.tipo === "texto_longo"
      ? el("textarea", { id, name: c.id, rows: 3, placeholder: `ex.: ${c.exemplo}` })
      : el("input", { id, name: c.id, placeholder: `ex.: ${c.exemplo}` });
    entrada.value = salvo[c.id] || "";
    entrada.addEventListener("input", medirBriefing);
    return el("div", { class: "campo", "data-obrig": obrig ? "1" : "" }, el("label", { for: id }, c.rotulo, obrig ? " *" : ""), entrada);
  };
  $("#campos-obrigatorios").replaceChildren(...b.obrigatorios.map((c) => campo(c, true)));
  $("#campos-complementares").replaceChildren(...b.complementares.map((c) => campo(c, false)));
  medirBriefing();
}
function medirBriefing() {
  const campos = [...document.querySelectorAll("#form-briefing .campo")];
  let pontos = 0, total = 0, faltam = 0;
  for (const c of campos) {
    const peso = c.dataset.obrig ? 2 : 1, cheio = c.querySelector("input,textarea").value.trim().length > 0;
    total += peso; if (cheio) pontos += peso;
    c.classList.toggle("faltando", Boolean(c.dataset.obrig) && !cheio);
    if (c.dataset.obrig && !cheio) faltam++;
  }
  const pct = Math.round((pontos / total) * 100);
  $("#briefing-pct").textContent = `${pct}%`;
  $("#briefing-barra").style.width = `${pct}%`;
  $("#briefing-dica").textContent = faltam ? `faltam ${faltam} item(ns) obrigatório(s)` : pct < 100 ? "ótimo! cada detalhe a mais melhora a entrega" : "briefing completo ✨";
}
$("#form-briefing").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const dados = Object.fromEntries(new FormData(ev.target).entries());
  const faltando = OPCOES.briefing.obrigatorios.filter((c) => !String(dados[c.id] || "").trim());
  if (faltando.length) { avisar(["⚠️ Preencha os itens obrigatórios: ", faltando.map((c) => c.rotulo).join(" · ")]); return; }
  try {
    await api("/api/briefing", { method: "POST", body: JSON.stringify(dados) });
    $("#briefing-status").textContent = "✔ Briefing salvo";
    avisar(["✔ Briefing salvo. Agora abra a aba ", el("b", {}, "Painel de Produção"), "."]);
  } catch (e) { avisar([`Erro ao salvar: ${e.message}`]); }
});

// ---------- Painel ----------
function recomendado(secao, campo) {
  const r = ESTADO.recomendacoes || {};
  return r[`${secao}.${campo}`] ?? r[secao]?.[campo];
}
function montarPainel() {
  const salvo = ESTADO.painel;
  for (const s of OPCOES.secoes) {
    for (const c of s.campos) {
      const atual = salvo?.[s.id]?.[c.id], rec = recomendado(s.id, c.id);
      escolhas[s.id][c.id] = atual ?? rec ?? (c.multipla ? [] : undefined);
    }
  }
  $("#secoes-painel").replaceChildren(...OPCOES.secoes.map((s) => el("div", { class: "secao" },
    el("h3", {}, `${s.icone} ${s.titulo}`, s.opcional ? el("span", { class: "tag" }, "opcional") : null),
    ...s.campos.map((c) => el("div", { class: "pergunta" },
      el("div", {}, c.rotulo, c.multipla ? el("span", { class: "multi" }, " · pode escolher mais de uma") : null),
      el("div", { class: "opcoes" }, ...c.opcoes.map((o) => botaoOpcao(s.id, c, o))))))));
  atualizarResumo();
}
function ehRec(rec, valor) { return Array.isArray(rec) ? rec.includes(valor) : rec === valor; }
function botaoOpcao(secao, campo, o) {
  const rec = recomendado(secao, campo.id);
  const b = el("button", { type: "button", class: "opcao", "aria-pressed": "false", "data-secao": secao, "data-campo": campo.id },
    ehRec(rec, o.valor) ? el("span", { class: "rec" }, "★ Recomendado") : null,
    el("span", { class: "rot" }, o.rotulo),
    o.descricao ? el("span", { class: "desc" }, o.descricao) : null,
    (o.custo || o.instala) ? el("span", { class: "marcas" }, o.custo ? el("span", { class: "tag custo" }, "usa créditos") : null, o.instala ? el("span", { class: "tag instala" }, "instala no seu PC") : null) : null);
  const marcar = () => {
    const v = escolhas[secao][campo.id];
    b.setAttribute("aria-pressed", String(campo.multipla ? (v || []).includes(o.valor) : v === o.valor));
  };
  b.addEventListener("click", () => {
    if (campo.multipla) {
      const v = new Set(escolhas[secao][campo.id] || []);
      v.has(o.valor) ? v.delete(o.valor) : v.add(o.valor);
      escolhas[secao][campo.id] = [...v];
    } else escolhas[secao][campo.id] = o.valor;
    document.querySelectorAll(`.opcao[data-secao="${secao}"][data-campo="${campo.id}"]`).forEach((x) => x._marcar());
    atualizarResumo();
  });
  b._marcar = marcar; marcar();
  return b;
}
function rotuloDe(secao, campo, valor) {
  const c = OPCOES.secoes.find((s) => s.id === secao)?.campos.find((x) => x.id === campo);
  const um = (v) => c?.opcoes.find((o) => o.valor === v)?.rotulo ?? v;
  return Array.isArray(valor) ? valor.map(um).join(" + ") : um(valor);
}
function atualizarResumo() {
  const partes = [];
  for (const s of OPCOES.secoes) for (const c of s.campos) {
    const v = escolhas[s.id][c.id];
    if (v !== undefined && !(Array.isArray(v) && !v.length)) partes.push(rotuloDe(s.id, c.id, v));
  }
  $("#painel-resumo").textContent = partes.length ? partes.join(" · ") : "Nenhuma escolha ainda";
}
$("#usar-recomendados").addEventListener("click", () => {
  for (const s of OPCOES.secoes) for (const c of s.campos) {
    const r = recomendado(s.id, c.id); if (r !== undefined) escolhas[s.id][c.id] = r;
  }
  document.querySelectorAll(".opcao").forEach((x) => x._marcar());
  atualizarResumo();
});
$("#salvar-painel").addEventListener("click", async () => {
  const faltando = [];
  for (const s of OPCOES.secoes) if (!s.opcional) for (const c of s.campos) {
    const v = escolhas[s.id][c.id];
    if (v === undefined || (Array.isArray(v) && !v.length)) faltando.push(c.rotulo);
  }
  if (faltando.length) { avisar(["⚠️ Falta escolher: ", faltando.join(" · ")]); return; }
  const diffs = {};
  for (const s of OPCOES.secoes) for (const c of s.campos) {
    const r = recomendado(s.id, c.id), v = escolhas[s.id][c.id];
    if (r !== undefined && JSON.stringify(r) !== JSON.stringify(v)) diffs[`${s.id}.${c.id}`] = [r, v];
  }
  try {
    await api("/api/painel", { method: "POST", body: JSON.stringify({ ...escolhas, ajustes_livres: ESTADO.painel?.ajustes_livres || [], recomendado_vs_escolhido: diffs }) });
    $("#painel-status").textContent = "✔ Painel salvo";
    avisar(["✔ Painel salvo! Volte ao Claude e diga ", el("b", {}, "pronto"), " para a produção começar."], 12000);
  } catch (e) { avisar([`Erro ao salvar: ${e.message}`]); }
});

// ---------- Arquitetura ----------
function statusDoAgente(nome) {
  for (const e of ESTADO.etapas || []) {
    const lista = String(e.agente || "").toLowerCase();
    if (lista.includes(nome)) return normalizarStatus(e.status);
  }
  return null;
}
function montarArquitetura() {
  const porFase = new Map();
  for (const a of AGENTES.agentes) { if (!porFase.has(a.fase)) porFase.set(a.fase, []); porFase.get(a.fase).push(a); }
  $("#esteira").replaceChildren(...AGENTES.fases.map((f) => el("div", { class: "fase" },
    el("h4", {}, f.nome), el("div", { class: "dica-fase" }, f.dica),
    ...(porFase.get(f.id) || []).map((a) => {
      const st = statusDoAgente(a.nome);
      return el("button", { type: "button", class: `agente ${st ? `st-ativo-${st}` : "nao-acionado"}`, onclick: () => detalharAgente(a, st) },
        el("div", { class: "linha1" }, el("span", { class: `ponto st-${st || "pendente"}` }), a.titulo),
        el("div", { class: "etp" }, `etapa ${a.etapa} · ${st ? NOME_STATUS[st] : "não acionado nesta produção"}`),
        el("div", { class: "resumo" }, a.resumo));
    }))));
}
function detalharAgente(a, st) {
  const d = $("#detalhe-agente");
  d.replaceChildren(
    el("h3", {}, `${a.titulo} — etapa ${a.etapa}`),
    el("p", {}, a.resumo),
    el("div", { class: "colunas" },
      el("div", {}, el("h5", {}, "Recebe"), el("ul", {}, ...a.entradas.map((x) => el("li", {}, x.replace(/`/g, ""))))),
      el("div", {}, el("h5", {}, "Entrega"), el("ul", {}, ...a.entregas.map((x) => el("li", {}, x.replace(/`/g, ""))))),
      el("div", {}, el("h5", {}, "Peças do projeto"), el("ul", {}, ...a.pecas.map((x) => el("li", {}, x))))),
    el("p", {}, el("b", {}, "Quando entra: "), a.quando),
    el("p", {}, el("b", {}, "Status nesta produção: "), st ? NOME_STATUS[st] : "não acionado"));
  d.hidden = false; d.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ---------- Produção ----------
function montarProducao() {
  const etapas = ESTADO.etapas || [];
  const feitas = etapas.filter((e) => ["entregue", "aprovado", "na"].includes(normalizarStatus(e.status))).length;
  const pct = etapas.length ? Math.round((feitas / etapas.length) * 100) : 0;
  $("#progresso-texto").textContent = etapas.length ? `${feitas} de ${etapas.length} etapas` : "produção ainda não iniciada";
  $("#progresso-barra").style.width = `${pct}%`;
  $("#linha-do-tempo").replaceChildren(...(etapas.length ? etapas.map((e) => {
    const st = normalizarStatus(e.status);
    const li = el("li", {},
      el("div", { class: "num" }, e.id),
      el("div", {}, el("div", { class: "nome" }, e.etapa), el("div", { class: "info" }, `${e.agente || ""}${e.entrega ? " · " + e.entrega : ""}`)),
      el("span", { class: "pilula" }, el("span", { class: `ponto st-${st}` }), NOME_STATUS[st]));
    if (st === "aguardando") {
      const coment = el("input", { placeholder: "Se for ajustar, diga o que mudar" });
      const enviar = (decisao) => api("/api/aprovacao", { method: "POST", body: JSON.stringify({ etapa: e.id, decisao, comentario: coment.value }) })
        .then(() => avisar([decisao === "aprovar" ? "✔ Aprovado! " : "✎ Ajuste registrado. ", "Volte ao Claude e diga ", el("b", {}, "pronto"), "."], 10000))
        .catch((x) => avisar([`Erro: ${x.message}`]));
      li.append(el("div", { class: "aprovar-box" }, coment,
        el("button", { class: "botao primario pequeno", type: "button", onclick: () => enviar("aprovar") }, "Aprovar"),
        el("button", { class: "botao pequeno", type: "button", onclick: () => enviar("ajustar") }, "Ajustar")));
    }
    return li;
  }) : [el("li", {}, el("div", { class: "vazio" }, "A produção começa depois do briefing e do painel confirmados."))]));
  const midia = (rel) => {
    const ext = rel.split(".").pop().toLowerCase();
    const player = ["mp4", "webm", "mov"].includes(ext) ? el("video", { src: arquivo(rel), controls: true, preload: "metadata" }) : el("img", { src: arquivo(rel), alt: rel, loading: "lazy" });
    return el("div", { class: "midia" }, player, rel);
  };
  $("#previas").replaceChildren(...(ESTADO.previas.length ? ESTADO.previas.map(midia) : [el("div", { class: "vazio" }, "As prévias aparecem aqui conforme as etapas avançam.")]));
  $("#lista-entregas").replaceChildren(...(ESTADO.entregas.length ? ESTADO.entregas.map((f) => {
    const card = midia(f.arquivo);
    card.append(el("div", {}, `${(f.tamanho / 1048576).toFixed(1)} MB · `, el("a", { href: arquivo(f.arquivo), download: "" }, "baixar")));
    return card;
  }) : [el("div", { class: "vazio" }, "Nenhuma entrega final ainda.")]));
}

// ---------- Ciclo ----------
let assinaturaPainel = "";
async function atualizar(primeira = false) {
  try {
    ESTADO = await api("/api/estado");
    $("#nome-producao").textContent = ESTADO.producao;
    if (primeira) { montarBriefing(); montarPainel(); assinaturaPainel = JSON.stringify(ESTADO.recomendacoes); }
    else if (JSON.stringify(ESTADO.recomendacoes) !== assinaturaPainel && !ESTADO.painel) { montarPainel(); assinaturaPainel = JSON.stringify(ESTADO.recomendacoes); }
    montarArquitetura();
    montarProducao();
  } catch (e) {
    avisar([`⚠️ ${e.message}`]);
  }
}
(async () => {
  if (!TOKEN) { avisar(["⚠️ Abra o endereço completo que o Diretor mostrou (ele termina com ?t=…)."], 60000); return; }
  try {
    [OPCOES, AGENTES] = await Promise.all([api("/api/opcoes"), api("/api/agentes")]);
    await atualizar(true);
    setInterval(() => atualizar(false), 4000);
  } catch (e) { avisar([`⚠️ Não consegui carregar o painel: ${e.message}`], 60000); }
})();
