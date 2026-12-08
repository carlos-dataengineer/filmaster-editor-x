---
name: cenas-3d-e-simulacoes
description: Biblioteca técnica do agente Cenas 3D e Simulações do FILMASTER_EDITOR X (etapa 08). Cria cenas 3D e simulações (partículas, câmera voando, aberturas 3D) renderizadas quadro a quadro. Use ao executar essa etapa da esteira ou quando precisar dessas técnicas.
user-invocable: false
---

# Biblioteca — Cenas 3D e Simulações (etapa 08)

Cria cenas 3D e simulações (partículas, câmera voando, aberturas 3D) renderizadas quadro a quadro.

Os caminhos abaixo são relativos à pasta desta skill (`${CLAUDE_SKILL_DIR}`). Leia só o guia que a tarefa pede; cada guia pode apontar para arquivos de referência e scripts na mesma pasta.

## Peças incorporadas

- Claude Motion: web-sims (partículas, agentes, máquinas 3D, fly-throughs)
- Motion graphics skills: title-sequence-3d (Three.js)

## Índice dos guias

| Guia | Para quê | Arquivo |
|---|---|---|
| `title-sequence-3d` | Make a cinematic 3D title sequence (8-15 seconds) in code with Claude Code and Three.js. A camera moves through a lit scene, such as a rainy street at night with brand n… | [biblioteca/title-sequence-3d/GUIA.md](biblioteca/title-sequence-3d/GUIA.md) |
| `web-sims` | Build a simulation-style video (agents, particles, 3D machines, fly-throughs) as one HTML page whose render(t) is a pure function of time, then capture it frame by frame… | [biblioteca/web-sims/GUIA.md](biblioteca/web-sims/GUIA.md) |

## Ferramentas externas (instalar só com autorização do usuário)

- Three.js via npm — MIT

## Créditos e licenças

[biblioteca/CREDITOS.md](biblioteca/CREDITOS.md)
