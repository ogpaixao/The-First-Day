# Os Estagiários — Sprint de experiência V1

## Base utilizada

Camada criada sobre o projeto `OS-ESTAGIARIOS-REPLIT-IMPORTAR.zip`, que já continha a camada visual consolidada e a configuração do Replit. A lógica original de movimentação, 9 NPCs, relógio, três rodadas, relatório de RH e tela de encerramento foi preservada.

## Entregas implementadas

### 1. Pistas contextualizadas

As descobertas agora são registradas em `GameState.clues` e exibidas na aba **Pistas** da caderneta.

Objetos interativos do mapa:

| ID | Objeto | Descoberta |
|---|---|---|
| `briefing-board` | Mural do projeto | `client-brief` — necessidade, prazo e expectativa do cliente |
| `review-printer` | Impressora | `review-checklist` — números, responsáveis, prazo e clareza |
| `water-cooler` | Bebedouro | `team-culture` — pedir ajuda cedo e compartilhar descobertas |

Os três objetos têm marcadores visuais no cenário. O jogador pode tocar no objeto ou caminhar até ele. A ação usa a navegação existente e não altera colisões do mapa.

As conversas com os 9 NPCs também entregam uma pista/aprendizado contextual, inclusive quando a resposta escolhida não é a melhor: o feedback da conversa ensina o comportamento mais adequado.

### 2. Missões do dia

Novo painel **Meu dia**, aberto pelo ícone de checklist do HUD:

1. **Entenda o pedido do cliente:** consultar o briefing.
2. **Conheça sua rede de apoio:** conversar com pelo menos três pessoas.
3. **Prepare uma entrega confiável:** encontrar a recomendação de feedback antecipado e o checklist de revisão.
4. **Responda ao cliente com responsabilidade:** decidir como lidar com a dúvida urgente que surge no meio do dia.

O progresso é derivado do estado real da partida; não há progresso duplicado ou salvo em um estado paralelo.

### 3. Evento dinâmico — O cliente voltou

- Disparo: 210 minutos após as 09h do relógio interno (12h30), desde que a partida esteja em exploração.
- Janela de decisão: 30 segundos reais.
- O relógio de jogo pausa durante o evento.
- Se o tempo acabar, o jogo registra automaticamente a alternativa de pedir esclarecimento, evitando travar a partida.
- Validar a capacidade da equipe recebe pontuação maior quando o jogador já adquiriu a pista de viabilidade técnica com Téo.
- O resultado fica salvo no estado e no relatório do RH.

### 4. Pistas influenciam a reunião

Foram acrescentadas alternativas desbloqueadas por descoberta de conhecimento:

- Rodada 1: organizar a entrega a partir do briefing (`client-brief`).
- Rodada 2: aplicar o checklist de revisão (`review-checklist`).
- Rodada 3: apresentar necessidade, solução e prazo conforme o briefing (`client-brief`).
- As pistas `team-culture`, `early-feedback` e `support-network` também podem liberar caminhos que antes dependiam exclusivamente de conversar com determinados NPCs.

O desbloqueio é por alternativa (NPC **ou** pista), e não exige as duas coisas. As opções anteriores continuam disponíveis. Cada rodada ainda tem pelo menos uma alternativa livre para que a partida possa ser concluída sem conhecer todos os NPCs ou coletar todas as pistas.

### 5. Visão do RH

O JSON agora acrescenta:

- `pistasDescobertas`
- `missoesConcluidas`
- `totalMissoes` (quatro objetivos)
- `eventoClienteResolvido`
- `decisaoEvento`
- `pontosEvento`

A tela final também apresenta esses novos indicadores.

## Arquivos principais

- `src/game/experience.ts` — catálogo de pistas, objetos, recompensas de NPCs, missões e evento.
- `src/game/state.ts` — estado e ações para objetos, pistas e evento.
- `src/game/world/mapData.ts` — IDs dos três objetos interativos existentes no cenário.
- `src/game/world/WorldView.tsx` — hitboxes de interação e marcadores visuais.
- `src/components/game/ObjectInteractionSheet.tsx` — interface de descoberta dos objetos.
- `src/components/game/ClientEventSheet.tsx` — evento temporizado do cliente.
- `src/components/game/MissionDrawer.tsx` — painel de missões.
- `src/components/game/DiaryDrawer.tsx` — aba de pistas na caderneta.
- `src/components/game/DialogueSheet.tsx` — feedback visual do conhecimento adquirido em conversa.
- `src/components/game/ChallengeSheet.tsx` e `src/game/content.ts` — alternativas desbloqueadas por pistas.
- `src/brand/BrandHud.tsx` e `src/brand/brand.css` — acesso ao painel e camada visual das novas interfaces.
- `src/components/game/EndOfDayScreen.tsx` — novos indicadores do relatório.

## Validação realizada

- 28 arquivos TypeScript/TSX passaram pela transpilação sintática do TypeScript sem diagnósticos.
- Testes de fumaça do reducer passaram para descoberta por objeto, recompensa de NPC, desbloqueio por pista, missão, pontuação do evento e novos campos do relatório.
- Os três objetos interativos foram verificados como alcançáveis pelo pathfinding existente.
- Verificação de softlock: cada uma das três rodadas tem ao menos uma escolha disponível sem NPCs conhecidos ou pistas.
- Verificação do fluxo de urgência: a entrada na reunião não permite pular o evento do cliente caso o relógio já tenha passado de 12h30.
- `npm install` não terminou dentro do ambiente de execução; por isso, **não foi possível rodar `npm run build` nem abrir a aplicação em navegador nesta sessão**. O build completo deve ser executado no Replit após importar a camada.

## Orientação para integração com Claude

Esta entrega inclui a lógica mínima de estado para os recursos acima, além das interfaces. Antes de integrar outra implementação do Claude, comparar especialmente `src/game/state.ts`, `src/game/experience.ts`, `src/game/content.ts` e `src/App.tsx`. Não substituir esses arquivos em bloco: mesclar ações, dados e componentes por funcionalidade para preservar as mecânicas existentes.
