# Como escolher o motor de animação

| Motor | Melhor para | Evite quando | Agente |
|---|---|---|---|
| **HyperFrames** (HTML + GSAP → vídeo) | Reels e Shorts rápidos, legendas animadas, títulos, ~450 blocos prontos (transições, overlays, gráficos), lançamentos estilo "UI motion" | Precisa de lógica de dados complexa em React | `animador-hyperframes` |
| **Remotion** (React → vídeo) | Vídeos guiados por dados, séries com template, projetos que já usam Remotion, controle quadro a quadro | Prazo curtíssimo sem projeto pronto | `animador-remotion` |
| **GSAP** (biblioteca de animação) | Coreografia fina de timeline dentro do HyperFrames ou de páginas HTML; textos que se dividem, morphs, caminhos | — (é uma camada, não um motor de render sozinho) | `animador-gsap` |
| **Lottie** (vetor em JSON) | Ícones animados, logos, stingers, elementos leves reaproveitáveis em app/site/vídeo | Cenas longas com vídeo real | `animador-lottie` |
| **Motion (motion.dev)** | Mockups de interface/app animados para filmes de produto e demos | Vídeo puramente narrativo | `animador-de-interface` |

## Regra prática

1. O usuário já tem projeto em Remotion ou HyperFrames? **Use o que ele já tem.**
2. Rota Rápida ou Remontagem → **HyperFrames**.
3. Rota Conteúdo com dados/gráficos em série → **Remotion**; sem série → **HyperFrames**.
4. Rota Anúncio → **HyperFrames** (padrão) ou **Remotion** (se houver dados/3D em React). Lottie e Motion entram como camadas.

## Licenças e instalação (avise o usuário antes)

- **Remotion**: gratuito para pessoas físicas e empresas de até 3 pessoas; empresas maiores precisam de licença paga (remotion.dev/license).
- **HyperFrames**: Apache-2.0. Sempre com `HYPERFRAMES_NO_TELEMETRY=1` e `DO_NOT_TRACK=1`.
- **GSAP**: licença gratuita "Standard no-charge" da GreenSock.
- **Lottie Web** e **Motion**: MIT.
- Todos são instalados pelo npm **dentro da pasta da produção**, só com o sim do usuário.
