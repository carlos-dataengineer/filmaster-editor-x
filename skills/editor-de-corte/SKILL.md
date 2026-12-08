---
name: editor-de-corte
description: Biblioteca técnica do agente Editor de Corte do FILMASTER_EDITOR X (etapa 06). Edita o material bruto: transcreve, corta silêncios e erros de fala, escolhe as melhores tomadas e entrega o corte limpo. Use ao executar essa etapa da esteira ou quando precisar dessas técnicas.
user-invocable: false
---

# Biblioteca — Editor de Corte (etapa 06)

Edita o material bruto: transcreve, corta silêncios e erros de fala, escolhe as melhores tomadas e entrega o corte limpo.

Os caminhos abaixo são relativos à pasta desta skill (`${CLAUDE_SKILL_DIR}`). Leia só o guia que a tarefa pede; cada guia pode apontar para arquivos de referência e scripts na mesma pasta.

## Peças incorporadas

- Herk Edit Kit: edit-video, cut-silences, cut-mistakes, short-form-edit

## Índice dos guias

| Guia | Para quê | Arquivo |
|---|---|---|
| `cut-mistakes` | Agent 2 of the video editing pipeline. Finds and removes spoken mistakes — stutters, repeated words, false starts, and retakes (re-recorded lines) — from a talking-head… | [biblioteca/cut-mistakes/GUIA.md](biblioteca/cut-mistakes/GUIA.md) |
| `cut-silences` | Agent 1 of the video editing pipeline. Removes silences and dead air from a talking-head recording. Use when asked to cut silences, trim pauses, remove dead air / gaps,… | [biblioteca/cut-silences/GUIA.md](biblioteca/cut-silences/GUIA.md) |
| `edit-video` | Edit a raw talking-head video through transcription, silence trimming, mistake review, visual storytelling, motion graphics, and verified HyperFrames rendering. Use for… | [biblioteca/edit-video/GUIA.md](biblioteca/edit-video/GUIA.md) |
| `short-form-edit` | Turn talking-head footage into a finished reel, YouTube Short, or short advertisement with curiosity-led openings, earned payoffs, story-driven cuts, transcript-synced m… | [biblioteca/short-form-edit/GUIA.md](biblioteca/short-form-edit/GUIA.md) |

## Ferramentas externas (instalar só com autorização do usuário)

- `ffmpeg`
- `faster-whisper` (transcrição local)

## Créditos e licenças

[biblioteca/CREDITOS.md](biblioteca/CREDITOS.md)
