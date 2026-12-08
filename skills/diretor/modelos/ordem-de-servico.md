# Ordem de serviço (texto para o prompt do agente)

Use este texto ao chamar um especialista com a ferramenta Agent. Sempre caminhos **absolutos**.

```
ORDEM DE SERVIÇO — Etapa <NN> <nome da etapa>
Produção: <caminho absoluto de producoes/...>
Rota: <Rápida | Conteúdo | Anúncio | Remontagem>    Motor: <HyperFrames | Remotion>
Formato: <1080x1920, 30 fps>    Duração alvo: <s>

LEIA ANTES:
- <caminho>/MANIFESTO.md
- <caminho>/00_briefing/BRIEFING.md
- <entregas das etapas anteriores que esta etapa usa>

TAREFA:
<o que fazer, em 3–8 linhas, com o objetivo da etapa>

CRITÉRIOS DE ACEITE:
- <critério verificável 1>
- <critério verificável 2>

AUTORIZAÇÕES JÁ DADAS PELO USUÁRIO:
- <ex.: instalar dependências npm na pasta da produção | nenhuma>

ESCREVA SÓ EM: <caminho>/<NN_pasta>/
TERMINE com <caminho>/<NN_pasta>/ENTREGA.md e responda com o resumo da entrega.
```

## O que o agente devolve (formato fixo)

```
STATUS: entregue | entregue com ressalvas | bloqueado
ARQUIVOS: <lista de caminhos>
DECISÕES: <escolhas feitas e por quê, 1 linha cada>
PERGUNTAS PARA O USUÁRIO: <se houver, com opções A/B/C>
PRECISA DE AUTORIZAÇÃO: <instalação, download ou serviço externo que ainda não foi autorizado>
PRÓXIMO PASSO SUGERIDO: <1 linha>
```
