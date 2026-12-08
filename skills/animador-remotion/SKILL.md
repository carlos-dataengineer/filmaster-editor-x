---
name: animador-remotion
description: Biblioteca técnica do agente Animador Remotion do FILMASTER_EDITOR X (etapa 08). Monta e anima o vídeo no Remotion (React): composições, sequências, molas, legendas e render quadro a quadro. Use ao executar essa etapa da esteira ou quando precisar dessas técnicas.
user-invocable: false
---

# Biblioteca — Animador Remotion (etapa 08)

Monta e anima o vídeo no Remotion (React): composições, sequências, molas, legendas e render quadro a quadro.

Os caminhos abaixo são relativos à pasta desta skill (`${CLAUDE_SKILL_DIR}`). Leia só o guia que a tarefa pede; cada guia pode apontar para arquivos de referência e scripts na mesma pasta.

## Peças incorporadas

- Remotion (motor React → vídeo, remotion-dev/remotion)
- Remotion Skills oficiais (remotion-dev/skills, instaladas sob demanda)
- Claude remotions skill (haidrrrry)
- Motion Design Skills: remotion-video
- Awesome motion design: remotion-video-agent
- Klik anim (método de animação para Remotion, consulta externa)

## Índice dos guias

| Guia | Para quê | Arquivo |
|---|---|---|
| `remotion-motion-graphics` | Create and edit professional motion graphics videos with Remotion (React-based video). Use this skill EVERY time the user wants to create a video, edit a video, animate… | [biblioteca/remotion-motion-graphics/GUIA.md](biblioteca/remotion-motion-graphics/GUIA.md) |
| `remotion-video` | This skill should be used when the user asks to "make a video with Remotion", "create a programmatic/data-driven video in React", "render an MP4/GIF from code", "animate… | [biblioteca/remotion-video/GUIA.md](biblioteca/remotion-video/GUIA.md) |
| `remotion-video-agent` | Use when creating or editing Remotion videos, programmatic explainers, motion graphics, MP4 renders, GIF renders, social cutdowns, or React-authored video templates. | [biblioteca/remotion-video-agent/GUIA.md](biblioteca/remotion-video-agent/GUIA.md) |

## Ferramentas externas (instalar só com autorização do usuário)

- Remotion via npm — Remotion License
- Remotion Skills oficiais: `npx skills add remotion-dev/skills`
- Klik anim: github.com/t3knobox/klik-anim-skill-creation (consulta)

## Créditos e licenças

[biblioteca/CREDITOS.md](biblioteca/CREDITOS.md)
