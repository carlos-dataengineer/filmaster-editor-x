---
name: designer-de-som
description: Biblioteca técnica do agente Designer de Som do FILMASTER_EDITOR X (etapa 10). Desenha o som: trilha, efeitos (whoosh, pop, impacto), sincronia com batidas e mixagem final com voz em primeiro plano. Use ao executar essa etapa da esteira ou quando precisar dessas técnicas.
user-invocable: false
---

# Biblioteca — Designer de Som (etapa 10)

Desenha o som: trilha, efeitos (whoosh, pop, impacto), sincronia com batidas e mixagem final com voz em primeiro plano.

Os caminhos abaixo são relativos à pasta desta skill (`${CLAUDE_SKILL_DIR}`). Leia só o guia que a tarefa pede; cada guia pode apontar para arquivos de referência e scripts na mesma pasta.

## Peças incorporadas

- Claude Motion: sound-design + motor de efeitos sonoros procedurais (sfx)
- Motion Graphics: sound-effects (passe de som medido)
- Motion Design Skills: beat-sync-editing

## Índice dos guias

| Guia | Para quê | Arquivo |
|---|---|---|
| `beat-sync-editing` | This skill should be used when the user asks to "cut to the beat", "fix the pacing", "edit this sequence", "sync cuts to music/BPM", "add a match cut / J-cut / L-cut", "… | [biblioteca/beat-sync-editing/GUIA.md](biblioteca/beat-sync-editing/GUIA.md) |
| `sound-design` | Procedural sound design with the sfx engine — writing a cue sheet against a video's timeline, which sound goes with which visual event, gain hierarchy, panning, musical… | [biblioteca/sound-design/GUIA.md](biblioteca/sound-design/GUIA.md) |
| `sound-effects` | Add a measured sound pass to a motion-graphics video made with Claude Code (HyperFrames, Remotion, GSAP, Claude Motion or the motion-broll skill). Builds a cue list, che… | [biblioteca/sound-effects/GUIA.md](biblioteca/sound-effects/GUIA.md) |

## Ferramentas externas (instalar só com autorização do usuário)

- `ffmpeg` (loudnorm, ducking)

## Créditos e licenças

[biblioteca/CREDITOS.md](biblioteca/CREDITOS.md)
