# Os Estagiários — Sprint de mecânicas V2

## Objetivo

Consolidar a camada independente de gameplay e experiência sobre a base React/TypeScript V1, aproveitando elementos identificados na prévia HTML entregue pelo Claude, sem substituir a identidade visual, o evento temporizado ou o sistema de pistas já existente.

## O que entrou nesta versão

### 1. Exploração com seis objetos

| ID | Objeto | Pista | Custo de tempo do jogo |
|---|---|---|---:|
| `briefing-board` | Quadro do projeto | `client-brief` | 5 min |
| `review-printer` | Impressora | `review-checklist` | 5 min |
| `water-cooler` | Bebedouro | `client-impact` | 10 min |
| `manual-shelf` | Estante de manuais | `presentation-story` | 10 min |
| `closing-bell` | Sino do fechamento | `bell-tradition` | 5 min |
| `coffee-machine` | Máquina de café | `strategic-pause` | 15 min |

Os objetos registram a visita uma única vez, concedem sua pista e aplicam custos/efeitos apenas na primeira visita. O sino também reforça o indicador de cultura. O mapa inclui os seis pontos e o sino é tratado como objeto interativo mesmo estando desenhado na camada de decoração.

### 2. Conhecimento adquirido nas conversas

As nove conversas continuam concedendo pistas próprias. Os IDs são:

- `first-impression`
- `scope-priority`
- `support-network`
- `learn-by-example`
- `collaboration`
- `shared-learning`
- `company-culture`
- `technical-feasibility`
- `early-feedback`

Com as seis pistas de ambiente, o catálogo contém **15 pistas**. Cada pista existe uma única vez na caderneta e pode habilitar decisões posteriores.

### 3. Sete missões

**Principais**

1. `m-contatos` — conversar com pelo menos três pessoas.
2. `m-entender` — descobrir quatro pistas.
3. `m-proposta` — concluir as três decisões da reunião.

**Secundárias**

4. `m-explorar` — observar quatro objetos.
5. `m-rede` — conversar com as nove pessoas.
6. `m-tradicoes` — descobrir a tradição da empresa pelo sino ou pela conversa com Marcelo.
7. `m-pausa` — visitar a máquina de café e o bebedouro.

O painel de missões separa os objetivos principais das descobertas extras. A conclusão de uma missão dispara um aviso contextual.

### 4. Decisões da reunião ligadas a pistas

As três rodadas mantêm as alternativas anteriores e agora também oferecem escolhas contextualizadas por pistas. A regra de desbloqueio aceita NPC ou pista quando ambos são especificados, preservando a alternativa se qualquer um dos caminhos previstos tiver sido cumprido.

A integração usa `requiresCluesAnyOf`, compatível com o tipo `ChallengeChoice` da base. Não foi introduzido um segundo nome de propriedade para a mesma regra.

### 5. Evento temporizado preservado

A mecânica **O cliente voltou** continua presente: o evento aparece aos 210 minutos do relógio de jogo (12h30, considerando início às 9h) e oferece 30 segundos reais para decidir. A interface do evento suspende a passagem do tempo enquanto está aberta. A V2 não substitui nem remove essa mecânica.

### 6. Relatório RH

O JSON de encerramento inclui:

- quantidade e lista de missões concluídas, com tipo e progresso;
- pistas descobertas em relação ao total de 15;
- objetos explorados em relação ao total de 6;
- decisão e pontuação do evento do cliente;
- indicadores e resultados de desafio já existentes.

## Principais arquivos alterados

- `src/game/experience.ts` — catálogo de pistas, objetos, missões e regras de desbloqueio.
- `src/game/state.ts` — registro de visitas, custos de tempo, feedback de missão e relatório RH.
- `src/game/content.ts` — opções de desafio ligadas às novas pistas.
- `src/game/world/mapData.ts` e `src/game/world/WorldView.tsx` — posicionamento e interação dos seis objetos.
- `src/game/world/art.tsx` — representação da máquina de café.
- `src/components/game/MissionDrawer.tsx` — objetivos principais e secundários.
- `src/components/game/ObjectInteractionSheet.tsx` — estado de objeto visitado e custo de tempo.
- `src/components/game/DiaryDrawer.tsx` — orientação de descoberta.
- `src/components/game/EndOfDayScreen.tsx` — indicadores adicionais do RH.
- `src/App.tsx` e `src/brand/brand.css` — integração de props e estilos.

## Testes e validação desta entrega

Verificações executadas no ambiente de trabalho:

- Transpilação de sintaxe TS/TSX de todos os arquivos do projeto.
- Verificação de tipos do código com declarações temporárias de tipos de UI, incluindo verificações de membros não utilizados. O ambiente não dispunha das dependências reais instaladas.
- Testes isolados da lógica de missões, catálogo de pistas, objetos, aquisição única de pistas, custos de tempo, evento, desbloqueios e relatório RH.
- Verificação de que as seis posições de objetos possuem ao menos uma casa vizinha alcançável no mapa.
- `git diff --check` e teste de aplicação do patch em uma cópia limpa da base V1.

**Limitação:** o `npm install` não terminou no ambiente de trabalho. Portanto, não foi possível executar o `npm run build`, nem validar o jogo em navegador/Replit nesta sessão. Faça essas duas verificações após importar o ZIP.

## Relação com a entrega do Claude

A entrega recebida do Claude nesta etapa era um HTML compilado, não o código-fonte React/TypeScript. Ela foi usada como referência de design/funcionalidade (seis objetos e sete missões), e os elementos compatíveis foram implementados diretamente na base-fonte V1. Isso não é uma mesclagem do código-fonte do Claude nem uma reprodução verificável de seus 21 testes.
