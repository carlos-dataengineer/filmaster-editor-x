<p align="center">
  <img src="assets/icon.svg" width="120" alt="FILMASTER_EDITOR X">
</p>

<h1 align="center">FILMASTER_EDITOR X</h1>

<p align="center">
  <b>Uma equipe completa de edição de vídeos que cuida de cada parte da edição, com foco em performance e na geração de vídeos inteligentes, altamente fora da curva dos padrões comuns.</b><br>
  Um <b>Diretor</b> orquestra <b>20 agentes especialistas</b> numa esteira de produção, com um <b>Painel de Criação</b> visual — do Reels do dia a dia ao anúncio com padrão de cinema.
</p>

<p align="center">
  <img alt="Plugin Claude Code" src="https://img.shields.io/badge/Claude%20Code-plugin-7c5cff">
  <img alt="Agentes" src="https://img.shields.io/badge/agentes-21-f5c451">
  <img alt="Licença" src="https://img.shields.io/badge/licen%C3%A7a-MIT-2ea44f">
  <img alt="Idioma" src="https://img.shields.io/badge/idioma-PT--BR-blue">
</p>

---

## O que é

Você descreve o vídeo que quer. O **Diretor** entende o pedido, monta o plano e passa cada etapa para o especialista certo — roteirista, diretor de arte, editor, animador, legendista, designer de som, controle de qualidade — **uma etapa de cada vez, na ordem certa**, até entregar o vídeo final pronto para postar.

- 🎯 **Para quem:** criadores, social media, agências e empresas que querem vídeos bem feitos sem montar uma equipe.
- 🎬 **O que produz:** Reels, TikTok, Shorts, vídeos explicativos, vídeos só com voz, anúncios, lançamentos de produto, peças de marca.
- 🧠 **Como:** 21 agentes de IA + os melhores motores de vídeo por código (HyperFrames, Remotion, GSAP, Lottie, Motion).
- 🎛️ **Você no controle:** um Painel de Criação no navegador onde você passa o briefing, faz as escolhas importantes (tipo de locução, estilo, ritmo, legendas, trilha) e vê cada agente trabalhando.

## Instalação — um comando

No terminal (PowerShell, Bash ou Zsh):

```bash
claude plugin marketplace add carlos-dataengineer/filmaster-editor-x; claude plugin install filmaster-editor-x@filmaster-editor-x
```

Ou dentro do Claude Code:

```
/plugin marketplace add carlos-dataengineer/filmaster-editor-x
/plugin install filmaster-editor-x@filmaster-editor-x
```

Depois, abra uma nova sessão do Claude Code. Para atualizar: `claude plugin update filmaster-editor-x`.

### Requisitos

| Obrigatório | Para quê |
|---|---|
| [Claude Code](https://claude.com/claude-code) | Onde os agentes trabalham |
| [Node.js 18+](https://nodejs.org) | Motores de animação (instalados só quando você autorizar) |
| [FFmpeg](https://ffmpeg.org) | Cortes, áudio, medições e exportação |
| Google Chrome ou Chromium | Render dos vídeos feitos em HTML |

Opcional: Python 3.10+ com `faster-whisper` (transcrição local), [VoiceStudio](https://github.com/VoiceStudio-Labs/VoiceStudio) (voz local), chaves de API dos serviços que você quiser usar.

## Primeiro uso — guia rápido (dá para pular)

Na primeira vez que você usa o plugin, o Diretor mostra um **guia de 4 passos (cerca de 3 minutos)**, com instruções curtas em cada um:

1. **Pasta do projeto** — ele cria para você (com o seu "sim") esta estrutura, com instruções dentro de cada pasta:
   ```
   Meu Projeto/
   ├── Briefing/          ← MEU_BRIEFING.md (obrigatório) + CRIAR_BRIEFING_COM_IA.md
   ├── Referências/       ← vídeos que você admira ou LINKS_DE_REFERENCIAS.txt (mais precisão)
   ├── Imagens/           ← fotos, prints e artes para o vídeo
   ├── Vídeos e Áudios/   ← gravações brutas e narrações
   └── Marca/             ← logo, fontes e MARCA.md com suas cores
   ```
2. **Briefing** — preencha o modelo, responda no chat ou **use um chat de IA**: o arquivo `CRIAR_BRIEFING_COM_IA.md` traz um texto pronto para copiar; você descreve o vídeo com as suas palavras e a IA devolve o briefing estruturado.
3. **Material** — referências, imagens, gravações e marca, cada um na sua pasta.
4. **Como pedir um vídeo** — painel, prévias, aprovações e entrega.

Prefere ir direto? Clique em **Pular a ajuda** na primeira tela. Nos usos seguintes o guia não aparece: o Diretor vai direto ao ponto e lê suas pastas sozinho.

**Precisa de ajuda depois?** Digite `/filmaster-editor-x:ajuda`. O assistente só aparece quando você pede: rever o guia, montar o briefing com você, criar as pastas ou resolver um problema.

## Como usar

**1. Comece a produção**

```
/filmaster-editor-x:filmaster
```

Ou simplesmente peça: *"Quero um Reels de 30 segundos sobre…"* — o Diretor entra em ação.

**2. Envie o briefing (obrigatório) — quanto mais completo, melhor a entrega**

O plugin sempre pede o briefing antes de começar e explica, em mensagens curtas e simples, o que enviar:

| | O que enviar | Por que importa |
|---|---|---|
| 📝 **Briefing** | Tema, público, onde vai postar, duração, ação final (CTA) | Define a mensagem, o ritmo e o formato |
| 📁 **Pastas** | Onde estão seus vídeos brutos, áudios, logos, fontes e cores | O vídeo usa o **seu** material e a **sua** marca |
| 🎞️ **Referências** | Links ou arquivos de vídeos que você admira | Os agentes estudam ritmo, transições, legendas e som |

Não tem tudo? Diga **"pode seguir"**: o Diretor produz com o que tiver e avisa o que precisou supor.

**3. Faça as escolhas no Painel de Criação** — o Diretor abre o painel no navegador, já com a opção recomendada para o seu briefing marcada. Ajuste o que quiser e diga **"pronto"** no chat.

**4. Aprove nos pontos-chave** — o Diretor mostra prévias e pergunta *"Aprovar ou ajustar?"* no roteiro, no estilo/storyboard e no corte final.

**Acompanhar:** `/filmaster-editor-x:painel` reabre o Painel de Criação · `/filmaster-editor-x:status` mostra em que etapa está cada produção · `/filmaster-editor-x:ajuda` abre o assistente de ajuda.

### Exemplos de pedido

```
Edita o vídeo da pasta D:\Gravações\aula3.mp4 num Reels de 45 s com legenda palavra a palavra e zooms. CTA: comentar "QUERO".
Cria um anúncio de 30 s para o lançamento do meu app (prints em D:\App\telas). Referência: https://… Estilo premium, escuro.
Transforma esta narração (D:\Voz\episodio2.wav) num vídeo explicativo com motion graphics para o YouTube Shorts.
```

## Painel de Criação

Um painel inteligente com abas, aberto no seu navegador para cada produção:

| Aba | O que você faz |
|---|---|
| 📝 **Briefing** | Preenche os 5 itens obrigatórios (tema, público, plataforma, duração, CTA) e os recomendados (tom de voz, cores, fontes, o que evitar, pastas, referências). Um medidor mostra o quanto o briefing está completo. |
| 🎛️ **Painel de Produção** | Escolhe em cartões: plataforma, duração, acabamento, **tipo de locução** (sua voz, voz clonada local, voz sintética grátis, voz premium ou sem locução), estilo da voz, trilha, efeitos, estilo visual, ritmo, legendas, uso de IA e ajustes finos. A opção ★ **Recomendado** vem marcada pelo briefing. Opções com custo ou instalação avisam antes. |
| 🧠 **Arquitetura dos Agentes** | Vê a esteira inteira — o Diretor e os 20 agentes organizados por fase — com quem está trabalhando agora, o que cada um recebe e o que entrega. |
| 🏭 **Produção** | Acompanha a linha do tempo das etapas, vê as prévias e clica em **Aprovar** ou **Ajustar** (com comentário). |
| 📦 **Entregas** | Assiste e baixa os vídeos finais em cada formato. |

As escolhas viram o arquivo `painel.json`, que **todos os agentes seguem**. Mudou de ideia no meio do caminho? Mude no painel: o Diretor refaz só as etapas afetadas.

Sem navegador ou sem Node.js, o mesmo painel aparece como botões dentro do chat.

## Como funciona — a esteira de produção

```mermaid
flowchart LR
    U([Você]) --> D{{🎬 Diretor}}
    D --> B[00 Briefing] --> R[01 Referências] --> RO[02 Roteiro]
    RO -->|aprovação| A[03 Direção de arte]
    RO --> V[05 Voz]
    A --> S[04 Storyboard]
    V --> S
    S -->|aprovação| M[07 Mídia IA]
    S --> AN[08 Animação]
    M --> AN
    D --> C[06 Corte do bruto] --> AN
    AN --> L[09 Legendas] --> SO[10 Som] --> Q[11 Controle de qualidade]
    Q -->|corrigir| AN
    Q -->|aprovado + aprovação| E[12 Entrega] --> F([🏁 Vídeo final])
```

Cada produção ganha uma pasta própria, com uma ficha de controle (`MANIFESTO.md`) que mostra o status de cada etapa:

```
producoes/2026-12-08_reels-produtividade/
├── MANIFESTO.md            ← ficha de controle do Diretor
├── briefing.json  painel.json  estado.json   ← dados do Painel de Criação
├── 00_briefing/  01_referencias/  02_roteiro/  03_direcao-de-arte/
├── 04_storyboard/  05_voz/  06_corte/  07_midia/  08_animacao/
├── 09_legendas/  10_som/  11_qa/
└── 12_entrega/             ← vídeos finais em cada formato
```

### As 4 rotas

O Diretor escolhe o caminho mais curto que entrega a qualidade pedida:

| Rota | Para | Etapas principais | Aprovações |
|---|---|---|---|
| ⚡ **Rápida** | Vídeo do dia a dia com fala gravada (15–90 s) | corte → legendas + som → animação leve → QA → entrega | corte final |
| 📚 **Conteúdo** | Explicativo, educativo, vídeo só com voz | roteiro → arte + voz → storyboard → animação → legendas → som → QA → entrega | roteiro, corte final |
| 🏆 **Anúncio** | Anúncio, lançamento, peça de marca (padrão cinema) | todas as 13 etapas, 2 rodadas de QA, todos os formatos | roteiro, arte + storyboard, corte final |
| 🔁 **Remontagem** | Recriar o estilo de uma referência ou converter projeto | referências → roteiro → arte → storyboard → animação → … | roteiro + storyboard, corte final |

## Os 21 agentes

| Etapa | Agente | Faz |
|---|---|---|
| — | 🎬 **Diretor** | Entende o pedido, escolhe rota e motor, distribui tarefas, confere entregas e fala com você |
| 00 | Produtor de Briefing | Briefing completo, guia de marca e a ideia central da peça |
| 01 | Analista de Referências | Mede e descreve ritmo, cortes, transições e som das referências |
| 02 | Roteirista | Gancho, batidas temporizadas e CTA, pensados para retenção |
| 03 | Diretor de Arte | Paleta, tipografia, grade, movimento e tokens visuais |
| 04 | Storyboarder | Cenas e planos com tempo exato, enquadramento e transições |
| 05 | Estúdio de Voz | Narração gravada ou sintética, limpeza, ritmo e tempo por palavra |
| 06 | Editor de Corte | Corta silêncios e erros de fala, escolhe tomadas, punch-ins |
| 07 | Gerador de Mídia IA | Imagens, vídeos, ícones e recortes, sempre com licença registrada |
| 08 | Animador HyperFrames | Monta o vídeo em HTML + GSAP com ~450 blocos prontos |
| 08 | Animador Remotion | Monta o vídeo em React, guiado por dados |
| 08 | Animador GSAP | Coreografia fina de timeline, texto e SVG |
| 08 | Animador Lottie | Ícones, logos e elementos vetoriais animados |
| 08 | Animador de Interface | Telas de app/site animadas para demos de produto |
| 08 | Filmes de Lançamento | Anúncios e lançamentos com linguagem de trailer |
| 08 | Explainer e B-roll | Explicativos, gráficos animados e B-roll no tempo da fala |
| 08 | Cenas 3D e Simulações | Aberturas 3D, partículas e câmera voando |
| 09 | Legendista | Legendas palavra a palavra com destaques |
| 10 | Designer de Som | Trilha, efeitos sincronizados e mixagem com voz em primeiro plano |
| 11 | Controle de Qualidade | Revisão técnica, de ritmo, legenda, som e marca |
| 12 | Finalizador de Entrega | Render final e exportação em 9:16, 1:1, 4:5 e 16:9 |

Detalhes de entradas, entregas e critérios de aceite de cada um: [`skills/diretor/mapa-de-agentes.md`](skills/diretor/mapa-de-agentes.md).

## Motores de vídeo

| Motor | Quando o Diretor escolhe |
|---|---|
| **HyperFrames** (HTML → vídeo) | Padrão para Reels, Shorts, anúncios e remontagens |
| **Remotion** (React → vídeo) | Séries com template, vídeos guiados por dados, projetos que já usam Remotion |
| **GSAP** | Camada de animação de precisão |
| **Lottie** | Ícones e logos vetoriais |
| **Motion** | Interfaces de app/site animadas |

## Segurança e privacidade

Este projeto nasceu de uma auditoria de segurança dos 22 projetos de origem. Por isso:

- 🔒 **Nada é instalado, baixado ou enviado sem o seu "sim"** no chat. O Diretor diz o quê, para onde e quanto custa.
- 📴 **Telemetria desligada:** o HyperFrames sempre roda com `HYPERFRAMES_NO_TELEMETRY=1` e `DO_NOT_TRACK=1`.
- 🗂️ **Seus arquivos originais são somente leitura:** tudo é feito em cópias dentro de `producoes/`.
- 🏠 **Guia de primeiro uso:** o plugin grava só um arquivo pequeno, `~/.filmaster-editor-x/perfil.json`, para lembrar que você já viu (ou pulou) o guia. Ele não guarda dados pessoais; apague-o para ver o guia de novo.
- 🔑 **Chaves de API** só por variável de ambiente ou `.env` seu — nunca gravadas no projeto.
- 🧩 **Sem gatilhos automáticos:** o plugin não tem hooks, servidores MCP nem binários. Só texto, modelos e scripts legíveis.
- 🖥️ **Painel 100% local:** o Painel de Criação é um servidor Node pequeno e legível (`painel/servidor.mjs`, sem dependências) que só roda quando você abre um painel, escuta apenas em `127.0.0.1`, exige um código de acesso aleatório e não faz nenhuma conexão para fora. Ele só lê e grava dentro da pasta da produção.
- ⚖️ **Licenças respeitadas:** música, fontes e mídia passam por checagem de licença; referências servem para estudar técnica, nunca para copiar.

## Estrutura do repositório

```
.claude-plugin/     plugin.json + marketplace.json (instalação)
agents/             20 agentes especialistas
skills/diretor/     o Diretor: esteira, rotas, motores, mensagens, guia de primeiro uso e kit de pastas
skills/ajuda/       assistente de ajuda (só quando você pede)
skills/<agente>/    biblioteca técnica de cada agente (guias e scripts)
commands/           /filmaster, /painel e /status
painel/             Painel de Criação (servidor local + página com abas)
tools/              agentes.py (ficha técnica) + gerar.py (gera agentes e skills)
NOTICE.md           créditos e licenças de terceiros
```

### Personalizar

Os agentes são gerados a partir de uma ficha única. Para mudar um agente, edite [`tools/agentes.py`](tools/agentes.py) e rode:

```bash
python tools/gerar.py
claude plugin validate .
```

O `gerar.py` também atualiza o mapa da aba **Arquitetura dos Agentes** (`painel/agentes.json`).

## Créditos

O FILMASTER_EDITOR X é construído sobre o trabalho de projetos abertos como HyperFrames, Remotion, GSAP, Lottie, Motion e diversas coleções de skills de motion design. A lista completa, com licenças, está em [NOTICE.md](NOTICE.md).

## Licença

Código e textos originais: [MIT](LICENSE). Material de terceiros mantém a licença original ([NOTICE.md](NOTICE.md)).
