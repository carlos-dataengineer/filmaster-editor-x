---
name: animador-hyperframes
description: Biblioteca técnica do agente Animador HyperFrames do FILMASTER_EDITOR X (etapa 08). Monta e anima o vídeo no HyperFrames (HTML + GSAP): cenas, transições, títulos, blocos do registro e prévias. Use ao executar essa etapa da esteira ou quando precisar dessas técnicas.
user-invocable: false
---

# Biblioteca — Animador HyperFrames (etapa 08)

Monta e anima o vídeo no HyperFrames (HTML + GSAP): cenas, transições, títulos, blocos do registro e prévias.

Os caminhos abaixo são relativos à pasta desta skill (`${CLAUDE_SKILL_DIR}`). Leia só o guia que a tarefa pede; cada guia pode apontar para arquivos de referência e scripts na mesma pasta.

## Peças incorporadas

- HyperFrames (motor HTML → vídeo, heygen-com/hyperframes)
- HyperFrames skills: hyperframes, hyperframes-cli, hyperframes-registry, remotion-to-hyperframes, figma, motion-doctrine, seam-craft, cut-the-curve, oversized-cursor
- HyperFrames Motion Reel (Sunwood-ai-labs)
- Herk Edit Kit: website-to-hyperframes

## Índice dos guias

| Guia | Para quê | Arquivo |
|---|---|---|
| `cut-the-curve` | The technique catalog: five velocity-matched SEAMS (zoom-through, INVERSE zoom-through, cut-the-curve, waterfall cut, rack-focus blur-cut) plus the two in-scene techniqu… | [biblioteca/cut-the-curve/GUIA.md](biblioteca/cut-the-curve/GUIA.md) |
| `figma` | Bring Figma into a HyperFrames video - rendered assets, brand tokens, components, storyboard frames as reconstructed motion (frames read as states, not slides), shaders… | [biblioteca/figma/GUIA.md](biblioteca/figma/GUIA.md) |
| `hyperframes` | Read first to make, edit, animate or render any video with HyperFrames (HTML rendered to video), including launch films, explainers, music videos, charts, maps, vertical… | [biblioteca/hyperframes/GUIA.md](biblioteca/hyperframes/GUIA.md) |
| `hyperframes-cli` | HyperFrames CLI - scaffold, check frames, edit timelines, preview, render, share and project history; read JSON and recover from failures. | [biblioteca/hyperframes-cli/GUIA.md](biblioteca/hyperframes-cli/GUIA.md) |
| `hyperframes-registry` | About 450 ready-made HyperFrames blocks and components installed as editable source - transitions, overlays, titles, kinetic type, captions, charts, map overlays, 3D, ca… | [biblioteca/hyperframes-registry/GUIA.md](biblioteca/hyperframes-registry/GUIA.md) |
| `motion-doctrine` | GATEWAY — load FIRST before composing any HyperFrames animation or video. The high-level motion law that makes a multi-scene video feel like ONE continuous camera move i… | [biblioteca/motion-doctrine/GUIA.md](biblioteca/motion-doctrine/GUIA.md) |
| `motion-reel` | ショーリール品質（Behance / OFFF / Awwwards級）のモーショングラフィックス動画を HyperFrames（HTML + GSAP + SVG + Canvas、Apache-2.0）で制作する。remotion-motion-reel の HyperFrames 版で、Remotion の Company Lic… | [biblioteca/motion-reel/GUIA.md](biblioteca/motion-reel/GUIA.md) |
| `oversized-cursor` | House-style oversized macOS cursor technique for HyperFrames launch videos. Load whenever a scene involves cursors or a pointer-led action, when kicking off a UI scene,… | [biblioteca/oversized-cursor/GUIA.md](biblioteca/oversized-cursor/GUIA.md) |
| `remotion-to-hyperframes` | Bring existing video code or footage into HyperFrames and verify it frame by frame against the original - Remotion first, also Motion Canvas, Lottie, Three.js, p5.js, ca… | [biblioteca/remotion-to-hyperframes/GUIA.md](biblioteca/remotion-to-hyperframes/GUIA.md) |
| `seam-craft` | Render-correctness doctrine for scene-to-scene seams in HyperFrames launch videos — the prerequisites that make transitions composite correctly on the master timeline. L… | [biblioteca/seam-craft/GUIA.md](biblioteca/seam-craft/GUIA.md) |
| `website-to-hyperframes` | Capture a website and create a HyperFrames video from it. Use when: (1) a user provides a URL and wants a video, (2) someone says "capture this site", "turn this into a… | [biblioteca/website-to-hyperframes/GUIA.md](biblioteca/website-to-hyperframes/GUIA.md) |

## Ferramentas externas (instalar só com autorização do usuário)

- HyperFrames via npm (`npx hyperframes`) — Apache-2.0
- Chrome/Chromium para render

## Créditos e licenças

[biblioteca/CREDITOS.md](biblioteca/CREDITOS.md)
