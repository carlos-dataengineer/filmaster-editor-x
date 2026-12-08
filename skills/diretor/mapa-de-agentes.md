# Mapa de agentes

Gerado por `tools/gerar.py` a partir de `tools/agentes.py`. Chame cada agente com a ferramenta Agent usando `subagent_type: "filmaster-editor-x:<agente>"`.

| Etapa | Agente | Função | Peças do projeto | Entrega |
|---|---|---|---|---|
| 00 | `produtor-de-briefing` | Transforma o pedido do usuário em um briefing completo e num guia de marca que toda a esteira usa. | Motion graphics skills (charlie947): brand-intake, motion-brief-writer, motion-prompt-writer | `BRIEFING.md`, `MARCA.md`, `BRIEF-DE-MOTION.md` |
| 01 | `analista-de-referencias` | Estuda os vídeos de referência quadro a quadro e traduz em técnica: ritmo, cortes, transições, enquadramento, tipografia e som. | Motion graphics skills: reference-to-motion; HyperFrames: reverse-any-video, style-sampling; Herk Edit Kit: motion-showreel/analyze-reference | `REFERENCIAS.md`, `quadros/` (folhas de contato), `ENTREGA.md` |
| 02 | `roteirista` | Escreve o roteiro com gancho forte, batidas temporizadas e CTA, pensado para retenção do começo ao fim. | Herk Edit Kit: video-storytelling, hyperframes-video-beats | `ROTEIRO.md` (tabela: batida · tempo · fala/texto · intenção · ideia visual), `ENTREGA.md` |
| 03 | `diretor-de-arte` | Define a linguagem visual da peça: paleta, tipografia, grade, texturas, curvas de movimento e regras de transição. | Motion Design Skills (iart): art-direction, animation-principles, color-motion, shot-composition, motion-background, logo-animation, after-effects; Awesome mot… | `ESTILO.md`, `tokens.json`, `quadros-de-estilo/` (2–4 imagens de referência geradas ou montadas) |
| 04 | `storyboarder` | Decupa o roteiro em cenas e planos com tempo exato, enquadramento, transição e elementos de cada quadro. | Herk Edit Kit: make-a-video (storyboard, mapa de intenção, checklist de construção) | `STORYBOARD.md`, `plano-de-cenas.json`, `ENTREGA.md` |
| 05 | `estudio-de-voz` | Produz e trata a narração: gravação do usuário, voz sintética ou clonada, limpeza, ritmo enxuto e tempos por palavra. | VoiceStudio (app local de voz: TTS, clonagem, dublagem, transcrição) — usado como ferramenta externa; HyperFrames: comando tts | `narracao.wav` (48 kHz), `narracao.json` (palavras com início/fim), `ENTREGA.md` |
| 06 | `editor-de-corte` | Edita o material bruto: transcreve, corta silêncios e erros de fala, escolhe as melhores tomadas e entrega o corte limpo. | Herk Edit Kit: edit-video, cut-silences, cut-mistakes, short-form-edit | `corte.mp4`, `transcricao.json` (tempo do corte), `EDL.md` |
| 07 | `gerador-de-midia-ia` | Consegue ou gera a mídia que falta: imagens, vídeos de IA, ícones, logos, músicas e recortes de objetos, sempre com licença registrada. | Open Higgsfield (estúdio de geração de imagem e vídeo, usado como ferramenta externa); Awesome motion design: generative-media-director; HyperFrames: media-use… | `assets/`, `LICENCAS.md`, `PROMPTS.md` |
| 08 | `animador-hyperframes` | Monta e anima o vídeo no HyperFrames (HTML + GSAP): cenas, transições, títulos, blocos do registro e prévias. | HyperFrames (motor HTML → vídeo, heygen-com/hyperframes); HyperFrames skills: hyperframes, hyperframes-cli, hyperframes-registry, remotion-to-hyperframes, figm… | `projeto/` (fonte editável), `previa.mp4`, `quadros/` |
| 08 | `animador-remotion` | Monta e anima o vídeo no Remotion (React): composições, sequências, molas, legendas e render quadro a quadro. | Remotion (motor React → vídeo, remotion-dev/remotion); Remotion Skills oficiais (remotion-dev/skills, instaladas sob demanda); Claude remotions skill (haidrrrr… | `projeto/` (fonte editável), `previa.mp4`, `quadros/` |
| 08 | `animador-gsap` | Coreografa timelines finas com GSAP: textos que se dividem, stagger, morph de SVG, caminhos de movimento e easing de precisão. | GSAP (GreenSock, greensock/GSAP); Herk Edit Kit: referência GSAP para HyperFrames | Timelines no projeto, `quadros/`, `ENTREGA.md` |
| 08 | `animador-lottie` | Cria e aplica animações vetoriais Lottie: ícones, logos, stingers e elementos leves reaproveitáveis. | Lottie Web (airbnb/lottie-web); Lottie Motion Design Skill (LottieFiles) | `lottie/*.json`, Integração no projeto, `ENTREGA.md` |
| 08 | `animador-de-interface` | Anima telas de app e site (mockups de interface) com Motion para filmes de produto, demos e tutoriais. | Motion (motion.dev, motiondivision/motion); Motion Dev Animations skill (199-biotechnologies); Awesome motion design: site-motion-excellence-director; Animate… | Componentes de interface animados no projeto, `quadros/`, `ENTREGA.md` |
| 08 | `filmes-de-lancamento` | Especialista em anúncios e lançamentos com padrão de cinema: uma forma que nunca corta, câmera contínua, ritmo de trailer. | Product Launch Motion (AbubakrChan); Claude motion design (howseen-ai); Motion graphics skills: launch-video, apple-launch-film; Herk Edit Kit: motion-showreel | Cenas de lançamento no projeto, `previa.mp4`, `ENTREGA.md` |
| 08 | `explainer-e-broll` | Cria vídeos explicativos, gráficos animados e B-roll em motion graphics sincronizado com a fala. | Motion Graphics (Barty-Bart): explainer-default, explainer-engaging, explainer-high-energy, motion-broll; Motion graphics skills: vox-explainer, animated-chart… | Cenas explicativas/B-roll no projeto, `previa.mp4`, `ENTREGA.md` |
| 08 | `cenas-3d-e-simulacoes` | Cria cenas 3D e simulações (partículas, câmera voando, aberturas 3D) renderizadas quadro a quadro. | Claude Motion: web-sims (partículas, agentes, máquinas 3D, fly-throughs); Motion graphics skills: title-sequence-3d (Three.js) | Cenas 3D no projeto ou clipes em `08_animacao/clipes/`, `quadros/`, `ENTREGA.md` |
| 09 | `legendista` | Cria legendas animadas palavra a palavra, com destaques de palavras-chave, no tempo exato da fala. | HyperFrames: captions-overlay (modelos de legenda drop / rail / embed); Herk Edit Kit: referências de legendas e transcrição | `legendas.json`, `legendas.srt`, Camada de legenda no projeto |
| 10 | `designer-de-som` | Desenha o som: trilha, efeitos (whoosh, pop, impacto), sincronia com batidas e mixagem final com voz em primeiro plano. | Claude Motion: sound-design + motor de efeitos sonoros procedurais (sfx); Motion Graphics: sound-effects (passe de som medido); Motion Design Skills: beat-sync… | `trilha-mix.wav`, `stems/` (voz, trilha, efeitos), `CUE-SHEET.md` |
| 11 | `controle-de-qualidade` | Revisa a peça como um supervisor de pós-produção: técnica, ritmo, legenda, som, marca e regras da plataforma. | Claude Motion: review-loop (autoavaliação visual com folhas de contato); Herk Edit Kit: quality-gates; Awesome motion design: web-motion-auditor; Motion graphi… | `RELATORIO-QA.md` (veredito + tabela: problema · tempo · gravidade · agente responsável), `folhas-de-contato/`, `ENTREGA.md` |
| 12 | `finalizador-de-entrega` | Renderiza a versão final e exporta em todos os formatos pedidos, com qualidade máxima e arquivos prontos para postar. | Motion graphics skills: reel-export; Render final de HyperFrames/Remotion; FFmpeg | `<nome>_9x16.mp4` (e demais formatos), `capa.png`, `FICHA-TECNICA.md` |

## Quando chamar cada um

- **`produtor-de-briefing`** — Etapa 00 — sempre que uma produção começa ou quando o briefing precisa ser completado.
- **`analista-de-referencias`** — Etapa 01 — quando o usuário enviou referências ou na Rota Remontagem.
- **`roteirista`** — Etapa 02 — Rotas Conteúdo, Anúncio e Remontagem (na Rota Rápida só se o usuário pedir texto na tela).
- **`diretor-de-arte`** — Etapa 03 — Rotas Conteúdo, Anúncio e Remontagem; na Rota Rápida, só um mini guia de estilo.
- **`storyboarder`** — Etapa 04 — Rotas Conteúdo, Anúncio e Remontagem.
- **`estudio-de-voz`** — Etapa 05 — quando há narração (gravada ou a gerar).
- **`editor-de-corte`** — Etapa 06 — sempre que há vídeo bruto (pessoa falando, gravação de tela, B-roll).
- **`gerador-de-midia-ia`** — Etapa 07 — quando o storyboard pede imagens/vídeos que o usuário não tem.
- **`animador-hyperframes`** — Etapa 08 — quando o motor escolhido é HyperFrames (padrão das Rotas Rápida, Anúncio e Remontagem).
- **`animador-remotion`** — Etapa 08 — quando o motor escolhido é Remotion ou o usuário já tem um projeto Remotion.
- **`animador-gsap`** — Etapa 08 — como camada de precisão dentro do HyperFrames ou de cenas HTML, a pedido do animador principal ou do Diretor.
- **`animador-lottie`** — Etapa 08 — quando o storyboard pede ícones animados, logo animado ou elementos vetoriais reutilizáveis.
- **`animador-de-interface`** — Etapa 08 — quando a peça mostra um produto digital (app, site, SaaS) em funcionamento.
- **`filmes-de-lancamento`** — Etapa 08 — Rota Anúncio (lançamento de produto, peça de marca, showreel), trabalhando sobre o projeto do animador do motor.
- **`explainer-e-broll`** — Etapa 08 — Rota Conteúdo e vídeos com fala que precisam de ilustração a cada ideia.
- **`cenas-3d-e-simulacoes`** — Etapa 08 — quando o storyboard pede abertura 3D, partículas, simulação ou câmera atravessando o espaço.
- **`legendista`** — Etapa 09 — sempre que houver fala (quase todas as peças de rede social).
- **`designer-de-som`** — Etapa 10 — depois que a duração da imagem está fechada.
- **`controle-de-qualidade`** — Etapa 11 — antes de toda entrega e depois de cada rodada de correção.
- **`finalizador-de-entrega`** — Etapa 12 — depois do QA aprovado e da aprovação do usuário.
