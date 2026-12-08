---
name: gerador-de-midia-ia
description: Biblioteca técnica do agente Gerador de Mídia IA do FILMASTER_EDITOR X (etapa 07). Consegue ou gera a mídia que falta: imagens, vídeos de IA, ícones, logos, músicas e recortes de objetos, sempre com licença registrada. Use ao executar essa etapa da esteira ou quando precisar dessas técnicas.
user-invocable: false
---

# Biblioteca — Gerador de Mídia IA (etapa 07)

Consegue ou gera a mídia que falta: imagens, vídeos de IA, ícones, logos, músicas e recortes de objetos, sempre com licença registrada.

Os caminhos abaixo são relativos à pasta desta skill (`${CLAUDE_SKILL_DIR}`). Leia só o guia que a tarefa pede; cada guia pode apontar para arquivos de referência e scripts na mesma pasta.

## Peças incorporadas

- Open Higgsfield (estúdio de geração de imagem e vídeo, usado como ferramenta externa)
- Awesome motion design: generative-media-director
- HyperFrames: media-use
- Motion Graphics: object-separation (SAM 2 local)

## Índice dos guias

| Guia | Para quê | Arquivo |
|---|---|---|
| `generative-media-director` | Use when planning, prompting, generating, editing, routing, finishing, or QAing AI-created images, GIFs, videos, style frames, image-to-video clips, social ads, cinemati… | [biblioteca/generative-media-director/GUIA.md](biblioteca/generative-media-director/GUIA.md) |
| `media-use` | Get or make any media for a HyperFrames video - music, sound effects, images, icons, logos, voiceover, avatar and generated video, transcripts, cutouts, colour grades an… | [biblioteca/media-use/GUIA.md](biblioteca/media-use/GUIA.md) |
| `object-separation` | Separate a person, product or hand from the background in a video, on the user's own computer with SAM 2. Scans the machine first to pick the right model size, then outp… | [biblioteca/object-separation/GUIA.md](biblioteca/object-separation/GUIA.md) |

## Ferramentas externas (instalar só com autorização do usuário)

- Open Higgsfield (github.com/wide-trace/open-higgsfield) — com as chaves do usuário
- SAM 2 (local)

## Créditos e licenças

[biblioteca/CREDITOS.md](biblioteca/CREDITOS.md)
