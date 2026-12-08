# Painel de Produção

O Painel é onde o **usuário toma as decisões importantes** da produção, com botões, antes da esteira começar. O Diretor preenche cada pergunta com uma **recomendação baseada no briefing** (sempre a primeira opção, marcada "(Recomendado)"), e o usuário só confirma ou troca.

O resultado vira `PAINEL.md` (para o usuário ler) e `painel.json` (para os agentes seguirem) na raiz da produção. **O painel é a fonte de verdade das escolhas**: nenhum agente contraria o painel.

---

## Os 3 jeitos de usar o painel (nesta ordem de preferência)

### 1. Painel de Criação visual (padrão)

Uma página com abas que abre no navegador e roda **só no computador do usuário** (servidor local em `127.0.0.1`, protegido por token, sem nenhuma conexão para fora). Abas:

| Aba | Para quê |
|---|---|
| 📝 Briefing | Formulário com os itens obrigatórios e os recomendados, com medidor "quanto mais completo, melhor" |
| 🎛️ Painel de Produção | As escolhas abaixo em cartões clicáveis, com a opção ★ Recomendado já marcada pelo briefing |
| 🧠 Arquitetura dos Agentes | A esteira com o Diretor e os 20 agentes por fase, colorida pelo andamento desta produção |
| 🏭 Produção | Linha do tempo das etapas, prévias e botões **Aprovar / Ajustar** |
| 📦 Entregas | Vídeos finais para assistir e baixar |

**Como abrir:**
1. Grave `recomendacoes.json` na raiz da produção (chaves `"secao.campo"`, valores do catálogo `painel/opcoes.json`; listas para campos de múltipla escolha), deduzidas do briefing pela coluna "Como recomendar" abaixo. Recomende **todos** os campos dos blocos 1, 2 e 3 (inclusive aprovações, estilo da locução, timbre, velocidade e efeitos; use `nao_se_aplica` quando não houver locução), para o usuário poder confirmar tudo com um clique.
2. Grave `estado.json` (modelo em [modelos/estado.json](modelos/estado.json)) e mantenha-o atualizado junto com o `MANIFESTO.md` a cada mudança de status — é ele que acende a aba de arquitetura.
3. O servidor fica em `painel/servidor.mjs`, na raiz do plugin (dois níveis acima desta skill: `${CLAUDE_SKILL_DIR}/../../painel/servidor.mjs`). Inicie-o **em segundo plano** (Bash com `run_in_background`):
   `node "<raiz do plugin>/painel/servidor.mjs" --producao "<pasta da produção>"` (porta 4580; se estiver ocupada, use `--porta 4581`).
4. Leia o endereço em `<produção>/painel.url` e abra no navegador padrão (Windows: `cmd.exe /c start "" "<url>"` · macOS: `open "<url>"` · Linux: `xdg-open "<url>"`). Mostre também o link na conversa.
5. Envie a mensagem **"Painel de Criação aberto"** de [mensagens.md](mensagens.md) e espere o usuário dizer **"pronto"**.
6. Quando ele disser "pronto": leia `briefing.json`, `painel.json` e as últimas linhas de `eventos.jsonl` (aprovações e ajustes feitos no painel), atualize `BRIEFING.md`, escreva `PAINEL.md` (resumo legível) e siga a esteira.
7. Ao terminar a produção, encerre o servidor do painel.

Requer Node.js 18+. Se o Node não estiver instalado ou o navegador não abrir, use o jeito 2.

### 2. Botões no chat (AskUserQuestion)

Limites: até 4 perguntas por chamada, 2 a 4 opções por pergunta, título curto (até 12 caracteres). A opção "Outro" aparece sozinha para resposta livre.

1. Envie a mensagem **"Painel de Produção"** de [mensagens.md](mensagens.md).
2. Faça os **3 blocos obrigatórios** abaixo, um por chamada, e pergunte se o usuário quer o **bloco de ajustes finos**.
3. Mostre o **resumo do painel** em tabela e peça confirmação.
4. Salve `PAINEL.md` e `painel.json` (modelo em [modelos/painel.json](modelos/painel.json)) e registre no manifesto.

### 3. Texto (sem botões, ex.: modo não interativo)

Mostre todas as perguntas numeradas com opções A/B/C/D e a recomendada marcada, e peça a resposta numa linha só (ex.: `1A 2B 3A …` ou "tudo recomendado").

### Escolher as 4 opções de cada pergunta

Cada pergunta tem um **catálogo** maior que 4 opções. Mostre as 4 mais adequadas ao briefing: a **recomendada primeiro**, depois as 3 alternativas mais prováveis. Na descrição de cada opção, diga em poucas palavras o efeito no vídeo e, se houver, o **custo** ou a **instalação** necessária.

---

## Bloco 1 — Formato e acabamento

| Pergunta (título) | Catálogo de opções | Como recomendar |
|---|---|---|
| **Onde vai postar?** (Plataforma) — múltipla escolha | Reels/TikTok/Shorts 9:16 · Feed 4:5 · Quadrado 1:1 · YouTube 16:9 · Anúncio Meta (9:16 + 4:5 + 1:1) · Stories 9:16 | Plataforma citada no briefing |
| **Duração** (Duração) | 15 s · 30 s · 45 s · 60 s · 90 s · 2–3 min | Briefing; sem informação: 30 s para Reels, 60 s para explicativo |
| **Nível de acabamento** (Acabamento) | Rápido (dia a dia) · Conteúdo (explicativo) · Anúncio cinema (premium) · Remontagem de referência | Tipo de peça do briefing; anúncio/lançamento → Anúncio cinema |
| **Quando quer aprovar?** (Aprovações) | Só no corte final · Roteiro + corte final · Roteiro, estilo e corte final · Em todas as etapas | Padrão da rota em [esteira.md](esteira.md) |

## Bloco 2 — Voz e som

| Pergunta (título) | Catálogo de opções | Como recomendar |
|---|---|---|
| **Tipo de locução** (Locução) | Minha voz já gravada · Gravar agora com minha voz · Voz clonada da minha voz (local) · Voz sintética local (grátis) · Voz premium (ElevenLabs etc., usa créditos) · Sem locução (texto na tela + trilha) | Tem áudio nas pastas → "Minha voz já gravada"; sem áudio e sem orçamento → "Voz sintética local"; Reels de dicas sem voz → "Sem locução" |
| **Estilo da locução** (Estilo voz) | Energética (vendas, ganchos) · Conversa natural (criador) · Calma e confiante (institucional) · Documental (explicativo) · Narrador de trailer (anúncio premium) | Tom de voz da marca; pule se "Sem locução" |
| **Trilha** (Trilha) | Energética/batida · Emocional/inspiradora · Corporativa/limpa · Tensão/trailer · Minha música · Sem trilha | Objetivo e público do briefing |
| **Efeitos sonoros** (Efeitos) | Sutis (só transições) · Médios (transições + destaques) · Intensos (alta energia, ~1 por segundo) · Nenhum | Acabamento: Rápido → Médios; Anúncio → Intensos ou Médios; institucional → Sutis |

Se a locução for **voz clonada**, **voz premium** ou **gravar agora**, o Diretor abre na hora uma pergunta extra: **timbre** (masculina · feminina · neutra) e **velocidade** (mais lenta · natural · rápida). Voz clonada só da própria pessoa ou com autorização dela.

## Bloco 3 — Visual e edição

| Pergunta (título) | Catálogo de opções | Como recomendar |
|---|---|---|
| **Estilo visual** (Visual) | Igual à referência enviada · Minimalista premium · Tech escuro com brilho · Editorial/papel · Cinematográfico · Divertido e colorido · Corporativo limpo | Tem referência → "Igual à referência"; senão, tom da marca |
| **Ritmo da edição** (Ritmo) | Calmo (5–6 s por plano) · Dinâmico (3–4 s) · Frenético (1–2 s) | Plataforma e público: TikTok/Reels jovem → Dinâmico/Frenético; institucional → Calmo |
| **Legendas** (Legendas) | Palavra a palavra com destaque · Frase por linha · Só palavras-chave grandes · Sem legenda | Com fala em rede social → Palavra a palavra |
| **Imagens e vídeos com IA** (Mídia IA) | Não usar (só meu material e gráficos) · Só imagens · Imagens e vídeos (usa créditos) · Decidir caso a caso | Sem chave/orçamento → Não usar; anúncio premium sem material → Decidir caso a caso |

## Bloco 4 — Ajustes finos (opcional)

Pergunte primeiro: "Quer fazer ajustes finos? A) Não, usar os recomendados (Recomendado) B) Sim". Se sim:

| Pergunta (título) | Catálogo de opções |
|---|---|
| **Intensidade de motion graphics** (Motion) | Leve (zooms e títulos) · Média (ilustração a cada ideia) · Alta (cena animada o tempo todo) |
| **Cor de destaque** (Destaque) | Da marca · Dourado · Violeta · Vermelho · Verde |
| **Posição da legenda** (Posição) | Centro-baixo (padrão redes) · Centro · Topo |
| **Estilo do CTA** (CTA) | Cartão final com botão · Texto + seta · Falado + texto · Sutil (só no fim) |

Outros ajustes que o usuário pedir em "Outro" (ex.: "zoom só nos momentos de emoção", "nada de emoji") entram em `ajustes_livres` no `painel.json`.

---

## Mapa de impacto (quem segue cada escolha)

Quando o usuário muda o painel no meio da produção, refaça **só** as etapas afetadas e as que dependem delas.

| Campo do painel | Etapas afetadas |
|---|---|
| plataforma / formatos | 03 arte (margens), 04 storyboard, 08 animação, 09 legendas, 12 entrega |
| duração | 02 roteiro em diante |
| acabamento (rota) | plano inteiro |
| aprovações | só o fluxo do Diretor |
| locução (tipo, estilo, timbre, velocidade) | 05 voz → 04 storyboard (tempos) → 08, 09, 10 |
| trilha / efeitos | 10 som (e 08 se os cortes seguem a batida) |
| estilo visual / cor de destaque | 03 arte → 04, 08, 09 |
| ritmo | 04 storyboard, 06 corte, 08 animação |
| legendas / posição | 09 legendas |
| mídia IA | 07 mídia → 08 |
| intensidade de motion / CTA | 08 animação |

## Regras

- O painel vem **depois do briefing mínimo** e **antes** da primeira etapa da esteira.
- Toda opção que custa dinheiro, instala algo ou envia dados para fora diz isso na descrição. Escolher essa opção **não** substitui a autorização específica na hora de usar (mensagem 3 de [mensagens.md](mensagens.md)).
- Se uma escolha contraria o briefing (ex.: briefing pede 15 s e painel 60 s), aponte o conflito em uma linha e pergunte qual vale.
- Pedidos pequenos (só legenda, só corte) usam um **painel curto**: apenas as perguntas que afetam a tarefa.
