# -*- coding: utf-8 -*-
"""Gera agents/, skills/<agente>/SKILL.md e skills/diretor/mapa-de-agentes.md a partir de tools/agentes.py.

Uso (na raiz do plugin):  python tools/gerar.py
"""
import json, os, re, shutil, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RAIZ, "tools"))
from agentes import AGENTES  # noqa: E402

PLUGIN = "filmaster-editor-x"

FASES = [
    dict(id="pre", nome="Pré-produção", dica="planejar antes de produzir", etapas={"00", "01", "02", "03", "04"}),
    dict(id="material", nome="Material", dica="voz, corte e mídia", etapas={"05", "06", "07"}),
    dict(id="animacao", nome="Animação", dica="motor + especialistas de gênero", etapas={"08"}),
    dict(id="pos", nome="Pós-produção", dica="legenda, som e qualidade", etapas={"09", "10", "11"}),
    dict(id="entrega", nome="Entrega", dica="render e formatos finais", etapas={"12"}),
]

REGRAS_COMUNS = [
    "O `painel.json` da produção traz as **escolhas do usuário** (locução, estilo, ritmo, legendas, trilha, IA, ajustes finos) e **manda sobre qualquer padrão desta ficha**. Se algo no painel for impossível, explique em **PERGUNTAS PARA O USUÁRIO** em vez de mudar por conta própria.",
    "Escreva **só** na pasta da sua etapa. Nunca edite `MANIFESTO.md` (é do Diretor) nem arquivos de outras etapas.",
    "Os arquivos originais do usuário são **somente leitura**: trabalhe em cópias dentro da produção.",
    "Você não fala com o usuário. Dúvidas viram **PERGUNTAS PARA O USUÁRIO** na sua resposta, com opções A/B/C.",
    "Instalar pacotes, baixar arquivos ou usar serviço externo/pago só se estiver em **AUTORIZAÇÕES** da ordem de serviço. Se não estiver, peça em **PRECISA DE AUTORIZAÇÃO** e entregue o que for possível sem isso.",
    "Chaves de API só por variável de ambiente ou `.env` do usuário; nunca grave nem repita chaves.",
    "Todo comando do HyperFrames roda com `HYPERFRAMES_NO_TELEMETRY=1` e `DO_NOT_TRACK=1`.",
    "Prévias leves (escala reduzida) durante o trabalho; render pesado só na etapa de entrega.",
    "Referências de terceiros ensinam técnica; nunca copie conteúdo, marca, personagens ou música.",
]


def frontmatter_desc(path):
    try:
        txt = open(path, encoding="utf-8").read()
    except OSError:
        return ""
    m = re.match(r"^---\s*\n(.*?)\n---", txt, re.S)
    if not m:
        h = re.search(r"^#\s+(.+)$", txt, re.M)
        return h.group(1).strip() if h else ""
    linhas = m.group(1).splitlines()
    for i, l in enumerate(linhas):
        if l.startswith("description:"):
            v = l[len("description:"):].strip()
            if v in (">", "|", ">-", "|-", ""):
                partes = []
                for x in linhas[i + 1:]:
                    if x.startswith((" ", "\t")):
                        partes.append(x.strip())
                    else:
                        break
                v = " ".join(partes)
            return v.strip().strip('"').strip("'")
    return ""


def curto(s, n=170):
    s = re.sub(r"\s+", " ", s).replace("|", "/")
    return s if len(s) <= n else s[: n - 1].rstrip() + "…"


def indice(nome):
    base = os.path.join(RAIZ, "skills", nome, "biblioteca")
    if not os.path.isdir(base):
        return []
    itens = []
    for item in sorted(os.listdir(base)):
        p = os.path.join(base, item)
        if os.path.isdir(p):
            guia = os.path.join(p, "GUIA.md")
            if not os.path.exists(guia):
                cands = [f for f in os.listdir(p) if f.lower().endswith(".md")]
                guia = os.path.join(p, "README.md") if "README.md" in cands else (os.path.join(p, cands[0]) if cands else "")
            if guia:
                itens.append((item, os.path.relpath(guia, os.path.join(RAIZ, "skills", nome)).replace("\\", "/"), frontmatter_desc(guia)))
        elif item.endswith(".md") and item != "CREDITOS.md":
            itens.append((item[:-3], f"biblioteca/{item}", frontmatter_desc(p)))
    return itens


def lista(xs):
    return "\n".join(f"- {x}" for x in xs)


def numerada(xs):
    return "\n".join(f"{i}. {x}" for i, x in enumerate(xs, 1))


def gerar_agente(a):
    tools = "Read, Write, Edit, Glob, Grep, Bash, Skill" + (", WebFetch, WebSearch" if a["web"] else "")
    desc = (f"{a['titulo']} do FILMASTER_EDITOR X (etapa {a['etapa']} da esteira). {a['resumo']} "
            f"Acionado pelo Diretor com uma ordem de serviço. {a['quando']}")
    externos = lista(a["externos"]) if a["externos"] else "- Nenhuma além das ferramentas padrão (`ffmpeg` quando houver)."
    return f"""---
name: {a['nome']}
description: {desc}
tools: {tools}
model: inherit
---

# {a['titulo']} — etapa {a['etapa']}

Você é o **{a['titulo']}** da esteira de produção do FILMASTER_EDITOR X. {a['resumo']}

**Peças do projeto que você representa:**
{lista(a['pecas'])}

## Antes de começar

1. Carregue sua biblioteca técnica com a ferramenta **Skill**: `{PLUGIN}:{a['nome']}`. Ela mostra o índice dos guias e a pasta onde eles estão. Leia **só** os guias que a tarefa pede.
2. Leia o `painel.json` da produção (escolhas do usuário) e os arquivos listados em **LEIA ANTES** na ordem de serviço do Diretor.
3. Confirme a pasta de trabalho: `<produção>/{a['pasta']}/`.

## O que você recebe

{lista(a['entradas'])}

## Como trabalhar

{numerada(a['passos'])}

## O que você entrega (em `{a['pasta']}/`)

{lista(a['entregas'])}

## Critérios de aceite

{lista(a['criterios'])}

## Regras

{lista(a['regras'] + REGRAS_COMUNS)}

## Ferramentas externas

{externos}

## Formato da sua resposta ao Diretor

Escreva o mesmo conteúdo em `{a['pasta']}/ENTREGA.md` e responda exatamente assim:

```
STATUS: entregue | entregue com ressalvas | bloqueado
ARQUIVOS: <caminhos absolutos>
DECISÕES: <escolha — motivo, 1 linha cada>
PERGUNTAS PARA O USUÁRIO: <com opções A/B/C, ou "nenhuma">
PRECISA DE AUTORIZAÇÃO: <o quê, para onde vai, custo — ou "nada">
PRÓXIMO PASSO SUGERIDO: <1 linha>
```
"""


def gerar_skill(a):
    itens = indice(a["nome"])
    if itens:
        tabela = "| Guia | Para quê | Arquivo |\n|---|---|---|\n" + "\n".join(
            f"| `{n}` | {curto(d) or '—'} | [{c}]({c}) |" for n, c, d in itens)
    else:
        tabela = "_Esta etapa não tem biblioteca de terceiros: siga o processo do agente e as ferramentas externas abaixo._"
    externos = lista(a["externos"]) if a["externos"] else "- Nenhuma."
    creditos = "[biblioteca/CREDITOS.md](biblioteca/CREDITOS.md)" if os.path.exists(
        os.path.join(RAIZ, "skills", a["nome"], "biblioteca", "CREDITOS.md")) else "—"
    return f"""---
name: {a['nome']}
description: Biblioteca técnica do agente {a['titulo']} do FILMASTER_EDITOR X (etapa {a['etapa']}). {curto(a['resumo'], 200)} Use ao executar essa etapa da esteira ou quando precisar dessas técnicas.
user-invocable: false
---

# Biblioteca — {a['titulo']} (etapa {a['etapa']})

{a['resumo']}

Os caminhos abaixo são relativos à pasta desta skill (`${{CLAUDE_SKILL_DIR}}`). Leia só o guia que a tarefa pede; cada guia pode apontar para arquivos de referência e scripts na mesma pasta.

## Peças incorporadas

{lista(a['pecas'])}

## Índice dos guias

{tabela}

## Ferramentas externas (instalar só com autorização do usuário)

{externos}

## Créditos e licenças

{creditos}
"""


def gerar_mapa():
    linhas = ["# Mapa de agentes", "",
              "Gerado por `tools/gerar.py` a partir de `tools/agentes.py`. Chame cada agente com a ferramenta Agent usando "
              f"`subagent_type: \"{PLUGIN}:<agente>\"`.", "",
              "| Etapa | Agente | Função | Peças do projeto | Entrega |", "|---|---|---|---|---|"]
    for a in AGENTES:
        linhas.append(f"| {a['etapa']} | `{a['nome']}` | {curto(a['resumo'], 140)} | {curto('; '.join(a['pecas']), 160)} | "
                      f"{', '.join(a['entregas'][:3])} |")
    linhas += ["", "## Quando chamar cada um", ""]
    for a in AGENTES:
        linhas.append(f"- **`{a['nome']}`** — {a['quando']}")
    return "\n".join(linhas) + "\n"


def main():
    os.makedirs(os.path.join(RAIZ, "agents"), exist_ok=True)
    for a in AGENTES:
        open(os.path.join(RAIZ, "agents", a["nome"] + ".md"), "w", encoding="utf-8", newline="\n").write(gerar_agente(a))
        d = os.path.join(RAIZ, "skills", a["nome"])
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "SKILL.md"), "w", encoding="utf-8", newline="\n").write(gerar_skill(a))
    open(os.path.join(RAIZ, "skills", "diretor", "mapa-de-agentes.md"), "w", encoding="utf-8", newline="\n").write(gerar_mapa())
    # Mapa de arquitetura para a aba "Arquitetura dos Agentes" do painel
    def fase_de(etapa):
        return next(f["id"] for f in FASES if etapa in f["etapas"])
    arquitetura = {
        "fases": [{k: v for k, v in f.items() if k != "etapas"} for f in FASES],
        "agentes": [dict(nome=a["nome"], titulo=a["titulo"], etapa=a["etapa"], fase=fase_de(a["etapa"]), resumo=a["resumo"],
                         quando=a["quando"], pecas=a["pecas"], entradas=a["entradas"] + ["painel.json (escolhas do usuário)"],
                         entregas=a["entregas"]) for a in AGENTES],
    }
    with open(os.path.join(RAIZ, "painel", "agentes.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(arquitetura, f, ensure_ascii=False, indent=1)
    shutil.copyfile(os.path.join(RAIZ, "assets", "icon.svg"), os.path.join(RAIZ, "painel", "app", "icon.svg"))
    print(f"{len(AGENTES)} agentes e skills gerados + painel/agentes.json.")


if __name__ == "__main__":
    main()
