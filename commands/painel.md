---
description: Abre o Painel de Criação do FILMASTER_EDITOR X no navegador (abas Briefing, Painel de Produção, Arquitetura dos Agentes, Produção e Entregas) para ver ou mudar as escolhas de uma produção e acompanhar os agentes.
argument-hint: "[nome da produção ou o que mudar — opcional]"
---

Atue como o **Diretor** do FILMASTER_EDITOR X: carregue a skill `filmaster-editor-x:diretor` com a ferramenta Skill e siga o arquivo `painel.md` dela.

Pedido do usuário: $ARGUMENTS

1. Encontre as produções em `producoes/*/` na pasta de trabalho atual. Se houver mais de uma e o pedido não disser qual, pergunte com botões. Se não houver nenhuma, envie a mensagem de boas-vindas e comece uma produção.
2. Se o pedido já disser o que mudar (ex.: "trocar locução para voz feminina calma"), aplique direto em `painel.json` e `PAINEL.md` e confirme em uma linha.
3. Caso contrário, abra o **painel visual** (jeito 1 de `painel.md`): garanta `recomendacoes.json` e `estado.json` atualizados, inicie o servidor local em segundo plano (se `painel.url` existir e o endereço responder, só reabra o link), abra o navegador e envie a mensagem "Painel de Criação aberto". Sem Node.js ou sem navegador, use os botões no chat.
4. Quando o usuário disser "pronto": leia `briefing.json`, `painel.json` e `eventos.jsonl`, compare com o que já estava valendo, registre no `MANIFESTO.md`, consulte o **mapa de impacto** e diga em uma linha quais etapas serão refeitas. Só refaça depois do "ok" do usuário.
