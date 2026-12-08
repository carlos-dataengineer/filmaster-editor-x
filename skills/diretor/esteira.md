# A esteira de produção

Cada produção vive em `producoes/<AAAA-MM-DD>_<nome-curto>/`. Cada etapa tem uma pasta numerada; o agente da etapa só escreve na pasta dele e termina com um `ENTREGA.md`. Só o Diretor edita o `MANIFESTO.md`.

## As 13 etapas

| # | Pasta | Etapa | Agente | Entrega principal |
|---|---|---|---|---|
| 00 | `00_briefing/` | Briefing e marca | `produtor-de-briefing` | `BRIEFING.md`, `MARCA.md` |
| 01 | `01_referencias/` | Análise de referências | `analista-de-referencias` | `REFERENCIAS.md` (ritmo, cortes, transições, som, enquadramento) |
| 02 | `02_roteiro/` | Roteiro e batidas | `roteirista` | `ROTEIRO.md` com cenas e tempos |
| 03 | `03_direcao-de-arte/` | Estilo visual | `diretor-de-arte` | `ESTILO.md` (paleta, tipografia, movimento, tokens) |
| 04 | `04_storyboard/` | Storyboard e decupagem | `storyboarder` | `STORYBOARD.md` + `plano-de-cenas.json` |
| 05 | `05_voz/` | Voz e locução | `estudio-de-voz` | `narracao.wav` + `narracao.json` (tempos por palavra) |
| 06 | `06_corte/` | Edição do material bruto | `editor-de-corte` | `corte.mp4` + `transcricao.json` + `EDL.md` |
| 07 | `07_midia/` | Mídia e imagens geradas por IA | `gerador-de-midia-ia` | arquivos em `07_midia/assets/` + `LICENCAS.md` |
| 08 | `08_animacao/` | Animação e motion graphics | animador do motor escolhido + especialistas de gênero | projeto em `08_animacao/projeto/` + `previa.mp4` |
| 09 | `09_legendas/` | Legendas animadas | `legendista` | `legendas.json` + camada aplicada no projeto |
| 10 | `10_som/` | Desenho de som e mixagem | `designer-de-som` | `trilha-mix.wav` + `CUE-SHEET.md` |
| 11 | `11_qa/` | Controle de qualidade | `controle-de-qualidade` | `RELATORIO-QA.md` (aprovado / lista de correções) |
| 12 | `12_entrega/` | Render e exportação | `finalizador-de-entrega` | vídeo final em cada formato + `FICHA-TECNICA.md` |

Na etapa 08, além do animador do motor (`animador-remotion`, `animador-hyperframes`, `animador-gsap`, `animador-lottie`, `animador-de-interface`), o Diretor pode chamar um especialista de gênero que trabalha **sobre o mesmo projeto**:
`filmes-de-lancamento` (anúncio/produto), `explainer-e-broll` (explicativo, B-roll, gráficos), `cenas-3d-e-simulacoes` (3D, partículas, câmera voando).

## As 4 rotas

### Rota Rápida — dia a dia (Reels, TikTok, Stories)
Vídeo com fala gravada, 15–90 s, entrega no mesmo dia.
```
00 (curto) → 06 corte → 09 legendas + 10 som (paralelo) → 08 animação leve (zooms, títulos, destaques) → 11 QA → 12 entrega
```
Aprovação: corte final.

### Rota Conteúdo — explicativo, educativo, só voz
```
00 → 01 (se houver referência) → 02 roteiro ⟶ [aprovação]
   → 03 arte + 05 voz (paralelo) → 04 storyboard
   → 07 mídia (se precisar) → 08 animação (+ explainer-e-broll) → 09 legendas
   → 10 som → 11 QA ⟶ [aprovação] → 12 entrega
```

### Rota Anúncio — anúncio, lançamento, peça de marca (padrão cinema)
```
00 completo → 01 referências → 02 roteiro ⟶ [aprovação]
   → 03 arte + 05 voz + 07 mídia (paralelo) → 04 storyboard ⟶ [aprovação de arte + storyboard]
   → 08 animação (motor + filmes-de-lancamento / cenas-3d) → 09 legendas
   → 10 som → 11 QA (2 rodadas) ⟶ [aprovação] → 12 entrega em todos os formatos
```

### Rota Remontagem — recriar a partir de uma referência ou converter projeto
```
00 → 01 (analista usa reverse-any-video / style-sampling) → 02 → 03 → 04 ⟶ [aprovação]
   → 08 (animador-hyperframes: remotion-to-hyperframes, quando for conversão) → 09 → 10 → 11 → 12
```

## Regras de fluxo

- **Paralelo** só quando as etapas não dependem uma da outra (marcadas com "+" acima). Chame-as na mesma mensagem.
- **Trava de imagem**: o som (10) só mixa depois que a duração do corte/animação estiver fechada.
- **Voz manda no tempo**: quando há narração, os tempos de cena do storyboard e das legendas seguem o `narracao.json`.
- **Retenção**: gancho nos 2 primeiros segundos, mudança visual a cada 2–4 s (rota rápida) ou 3–6 s (conteúdo), CTA no fim.
- **Pular etapa** é permitido quando não se aplica (ex.: sem voz em um vídeo só de música). Registre "não se aplica" no manifesto.
- Se o usuário pedir ajuste depois da entrega, volte **só** para a etapa afetada e refaça as etapas seguintes que dependem dela.
