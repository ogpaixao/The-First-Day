# Cutscene da recepção — V1

## Objetivo
Adicionar uma entrada e um encerramento narrativos curtos para a primeira experiência, com tom leve e acolhedor, inspirado no ritmo de onboarding de jogos como Duolingo.

## Fluxo
1. O jogador escolhe o avatar na tela inicial.
2. Ao iniciar, o relógio e a movimentação ficam pausados.
3. Bia, a recepcionista já existente no elenco, recebe o jogador e apresenta a missão do dia.
4. A prancheta se desloca visualmente da Bia para o jogador. Ela exibe os três objetivos principais reais retornados por `getMissions`.
5. Ao continuar, a cutscene fecha e a exploração começa.
6. Depois da terceira rodada da reunião, antes do relatório final, Bia pede a devolução da prancheta.
7. A prancheta volta visualmente para Bia, que fecha o primeiro dia. Em seguida, o relatório de desempenho é exibido.

## Conteúdo narrativo
- Abertura: boas-vindas da Bia, contexto da reunião com o cliente e entrega da prancheta.
- Encerramento: reconhecimento do primeiro dia, devolução da prancheta e transição para o resumo.
- A conversa explorável normal da Bia foi revisada para não repetir a apresentação inicial.

## Integração técnica
- Novo componente: `src/components/game/ReceptionCutscene.tsx`.
- O estado da experiência continua em `src/game/state.ts`; nenhuma mecânica do reducer foi substituída.
- `src/App.tsx` controla apenas a abertura/fechamento das duas cenas.
- O relógio já existente fica pausado durante a abertura por meio da flag `arrivalOpen`.
- A cena de encerramento é mostrada quando `phase === "end"` e antes de montar `EndOfDayScreen`.
- A prancheta lê as missões existentes em vez de manter uma lista paralela, evitando divergência entre tutorial e HUD.
- Visual feito em React/CSS com os avatares já existentes. Não adiciona imagens ou dependências externas.

## Validação
- Transpilação de sintaxe TypeScript/TSX: 29 arquivos, sem erros.
- `git diff --check`: executado na geração do patch.
- O build completo e o teste em navegador não foram executados neste ambiente, pois `npm install` expirou por timeout.
