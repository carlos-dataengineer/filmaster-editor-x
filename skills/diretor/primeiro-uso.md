# Guia de primeiro uso

O guia aparece **uma única vez por usuário**: na primeira produção feita com o plugin. Ele ensina, passo a passo, como preparar o projeto para o vídeo sair do jeito que o usuário imagina. O usuário pode **pular tudo** logo no início ou em qualquer passo.

---

## Como saber se é o primeiro uso

O plugin guarda um arquivo pequeno na pasta pessoal do usuário:

`<pasta pessoal>/.filmaster-editor-x/perfil.json` (pasta pessoal = `$HOME` no macOS/Linux, `%USERPROFILE%` no Windows)

```json
{ "guia": "concluido | pulado", "data": "AAAA-MM-DD", "versao_plugin": "<versão do plugin>" }
```

- **O arquivo não existe** → é o primeiro uso: comece por este guia.
- **O arquivo existe** → não mostre o guia. Use a abertura curta (mensagem "Abertura — usos seguintes" em [mensagens.md](mensagens.md)).
- Ao terminar o guia **ou** quando o usuário pular, crie o arquivo (só esse arquivo, nada mais na pasta pessoal). Ele não guarda nenhum dado pessoal.
- O usuário pode ver o guia de novo quando quiser, pedindo o assistente de ajuda (`/filmaster-editor-x:ajuda`).

## Regras do guia

- Uma tela por mensagem, com **título do passo**, **o que fazer** (no máximo 4 linhas) e **por que isso melhora o vídeo** (1 linha).
- Toda tela termina com botões (AskUserQuestion): **Continuar** · **Pular o resto do guia**. Sem botões, escreva: *"Responda **continuar** ou **pular**."*
- Nunca crie pastas ou arquivos sem o "sim" do usuário na tela 2.
- Se o usuário já trouxe um pedido junto (ex.: "/filmaster quero um Reels sobre…"), guarde o pedido e retome depois do guia, sem perguntar de novo o que ele já disse.

---

## Tela 0 — Boas-vindas (escolha: guia ou pular)

> 🎬 **Bem-vindo ao FILMASTER_EDITOR X!**
> Você acaba de ganhar uma equipe completa de edição: um Diretor e 20 especialistas que cuidam de cada parte do seu vídeo.
>
> Como é a sua primeira vez, preparei um **guia rápido de 4 passos (cerca de 3 minutos)**. Ele mostra como organizar seus arquivos para o vídeo sair do jeito que você imagina.

Botões: **Ver o guia rápido (Recomendado)** — "4 passos curtos, com pastas criadas para você" · **Pular a ajuda** — "Ir direto para a produção. Dá para pedir ajuda depois com /filmaster-editor-x:ajuda"

Se pular: grave `perfil.json` com `"guia": "pulado"`, diga em uma linha *"Tudo bem! Se precisar, digite **/filmaster-editor-x:ajuda**."* e siga para a abertura curta.

## Tela 1 — Passo 1 de 4: a pasta do seu projeto

> 📁 **Passo 1 de 4 — Crie uma pasta para o seu projeto**
>
> Cada vídeo (ou série de vídeos) tem a sua pasta. Exemplo: `Documentos/Vídeos/Lançamento do App`.
> Dentro dela ficam 5 pastas, uma para cada tipo de material:
>
> | Pasta | O que colocar |
> |---|---|
> | 📝 **Briefing** | O texto que explica o vídeo que você quer (obrigatório) |
> | 🎞️ **Referências** | Vídeos ou links de vídeos que você admira (opcional, deixa o resultado mais preciso) |
> | 🖼️ **Imagens** | Fotos, prints e artes que quer usar no vídeo |
> | 🎙️ **Vídeos e Áudios** | Suas gravações brutas: vídeos, narrações, músicas próprias |
> | 🎨 **Marca** | Logo, fontes e cores da sua marca |
>
> 💡 *Por que:* com tudo no lugar certo, os agentes encontram seu material sozinhos e usam **a sua** marca.

Botões: **Continuar** · **Pular o resto do guia**

## Tela 2 — Criar as pastas agora

Mostre a pasta atual do Claude Code (caminho curto) e pergunte:

> Quer que eu crie essa estrutura **agora**, nesta pasta: `<pasta atual>`?

Botões: **Sim, crie aqui (Recomendado)** — "Crio as 5 pastas com instruções dentro" · **Criar em outra pasta** — "Você me diz o caminho" · **Eu mesmo crio** — "Sigo só com as instruções"

Se **sim** (ou outra pasta): crie as pastas `Briefing`, `Referências`, `Imagens`, `Vídeos e Áudios`, `Marca` e copie os arquivos do kit ([kit-projeto/](kit-projeto/)):

| Arquivo do kit | Vai para |
|---|---|
| `kit-projeto/LEIA-ME.md` | `<projeto>/LEIA-ME.md` |
| `kit-projeto/MEU_BRIEFING.md` | `<projeto>/Briefing/MEU_BRIEFING.md` |
| `kit-projeto/CRIAR_BRIEFING_COM_IA.md` | `<projeto>/Briefing/CRIAR_BRIEFING_COM_IA.md` |
| `kit-projeto/LINKS_DE_REFERENCIAS.txt` | `<projeto>/Referências/LINKS_DE_REFERENCIAS.txt` |
| `kit-projeto/MARCA.md` | `<projeto>/Marca/MARCA.md` |

Nunca sobrescreva arquivos que já existem: se a pasta ou o arquivo já existir, mantenha o do usuário. Depois, confirme em uma linha: *"✅ Pastas criadas em `<projeto>`."*

## Tela 3 — Passo 2 de 4: o briefing

> 📝 **Passo 2 de 4 — Escreva o seu briefing (obrigatório)**
>
> O briefing é a explicação do vídeo que você quer. **Quanto mais completo, melhor a entrega.** O mínimo são 5 respostas:
> 1. Sobre o que é o vídeo e qual a mensagem principal?
> 2. Para quem é?
> 3. Onde vai ser postado?
> 4. Quanto tempo deve ter?
> 5. O que a pessoa deve fazer no final? (seguir, comprar, comentar…)
>
> Você tem 3 jeitos de fazer:
> - ✍️ **Preencher o modelo** `Briefing/MEU_BRIEFING.md`.
> - 🤖 **Usar um chat de IA:** abra `Briefing/CRIAR_BRIEFING_COM_IA.md`, copie o texto para um chat (como o Claude), descreva o vídeo com as suas palavras e cole o briefing pronto em `MEU_BRIEFING.md`.
> - 💬 **Responder aqui** quando a produção começar: eu faço as perguntas.
>
> 💡 *Por que:* o briefing define a mensagem, o ritmo, o estilo e o formato. Sem ele, a equipe precisa adivinhar.

Botões: **Continuar** · **Pular o resto do guia**

## Tela 4 — Passo 3 de 4: referências, imagens e material

> 🎞️ **Passo 3 de 4 — Coloque seu material nas pastas**
>
> - **Referências** (opcional, mais precisão): salve vídeos que você admira ou cole os links em `LINKS_DE_REFERENCIAS.txt`, dizendo o que gostou em cada um (ritmo, legenda, transição, cor, som).
> - **Imagens:** fotos, prints e artes que quer ver no vídeo.
> - **Vídeos e Áudios:** suas gravações brutas e narrações. Não precisa cortar nada: a equipe corta.
> - **Marca:** logo (PNG ou SVG), fontes e o arquivo `MARCA.md` com suas cores.
>
> 💡 *Por que:* referências mostram o estilo que você quer; seu material e sua marca deixam o vídeo com a sua cara. Seus arquivos originais **nunca** são alterados.

Botões: **Continuar** · **Pular o resto do guia**

## Tela 5 — Passo 4 de 4: como a produção funciona

> 🚀 **Passo 4 de 4 — Como pedir um vídeo**
>
> 1. Abra o Claude Code **dentro da pasta do projeto** e digite `/filmaster-editor-x:filmaster` (ou só peça: *"quero um Reels de 30 s sobre…"*).
> 2. Eu leio as suas pastas e confirmo o briefing.
> 3. Abro o **Painel de Criação** no navegador: você escolhe o tipo de voz, o estilo, o ritmo, as legendas e a trilha. A opção recomendada já vem marcada.
> 4. A equipe produz e eu mostro **prévias** para você aprovar ou pedir ajuste.
> 5. Você recebe o vídeo final pronto para postar.
>
> 🔒 Nada é instalado, baixado ou pago sem o seu "sim".
> ❓ Precisa de ajuda depois? Digite **/filmaster-editor-x:ajuda**.

Botões: **Começar meu primeiro vídeo (Recomendado)** · **Vou preparar as pastas e volto depois**

## Ao terminar

- Grave `perfil.json` com `"guia": "concluido"`.
- **Começar agora:** siga o fluxo normal do Diretor (passo 1, Recepção), já lendo as pastas do projeto.
- **Volto depois:** diga em uma linha *"Perfeito! Quando estiver pronto, abra o Claude Code na pasta do projeto e digite /filmaster-editor-x:filmaster."*
