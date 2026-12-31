# Os Estagiários — Fase 2: Fechamento do mês

## O que entrou

A jornada agora continua depois da primeira missão. A tela de resultados oferece acesso à rede profissional fictícia da Aurora; após essa exploração, o jogador entra no cenário de fechamento comercial com três dias úteis restantes.

## Rede de funcionários

Criada em `src/game/employeeProfiles.ts` e `src/components/game/EmployeeNetworkScreen.tsx`. Os nove personagens receberam perfis ficcionais com nome completo, área, tempo de empresa, resumo profissional, experiências anteriores inventadas, competências, curiosidade, pessoas conectadas e contribuição possível ao fechamento. O jogador pode abrir cada perfil, navegar por conexões e adicioná-lo à própria rede. Não são perfis de pessoas reais nem cópias de perfis do LinkedIn.

## Fechamento de mês

Criado em `src/components/game/MonthClosePhase.tsx`. Cenário ficcional de vendas B2B da Aurora:

- Meta de novos contratos anuais (ACV): R$ 2.400.000.
- Já contratado antes dos três últimos dias: R$ 1.860.000.
- Lacuna: R$ 540.000.
- Oportunidades: LumePlay (R$ 320 mil), Banco Horizonte (R$ 280 mil) e Rede Prisma (R$ 190 mil).
- Três dias: implantação/escopo, governança de dados e adoção em escala.

A decisão correta, sozinha, não garante assinatura: o jogador precisa mobilizar as conexões internas adequadas. Isso representa colaboração entre Comercial, Produto, Tecnologia, Pessoas e Customer Success. A mecânica reforça venda responsável: não prometer prazo ou conformidade sem validação.

Todos os valores, clientes e resultados são fictícios e usados apenas para treinamento/demonstração. ACV significa valor anual contratado, não receita mensal.

## Relatório e Supervisor

`HrReport.fechamentoMes` registra meta, valor anterior, lacuna, novos contratos assinados, total final, atingimento e as 15 respostas (cinco por conta). O resultado é salvo no mesmo relatório em `localStorage` e incluído no JSON completo baixado na tela final. O adaptador de importação preserva esse bloco. O dashboard passa a contar relatórios que incluíram a fase 2 e a proporção de metas simuladas atingidas; o detalhe individual inclui os contratos e decisões.

## Fluxo

1. Tela de resultado da primeira missão.
2. Botão “Conhecer minha rede”.
3. Diretório Rede da Aurora: abrir perfis, consultar conexões e conectar pessoas.
4. Fase 2: três dias até o fechamento.
5. Resultado com valor fechado, atingimento da meta, decisões e exportação do relatório completo.

## Limitações conhecidas

- A segunda fase é um cenário educacional determinístico, não um CRM real nem uma simulação financeira completa.
- Conexões são registradas apenas na sessão e no relatório; não existe identidade persistente de rede entre sessões.
- `localStorage` continua sendo armazenamento local de demonstração, sem autenticação, multiempresa ou sincronização entre dispositivos.
- O build completo exige instalação das dependências npm.


## Atualização — 15 perguntas de fechamento

O fechamento agora possui 15 decisões rápidas, distribuídas em cinco perguntas para cada conta (LumePlay, Banco Horizonte e Rede Prisma). Cada resposta gera feedback imediato e pontuação de 0 a 2. Cada conta totaliza até 10 pontos. Uma oportunidade só é registrada como assinada com pelo menos 8 pontos e com as conexões internas exigidas pela regra daquela conta; pontuações intermediárias ficam em validação e pontuações abaixo de 6 permanecem no pipeline. As 15 respostas são gravadas no relatório do jogo e aparecem na linha do tempo individual do Supervisor Dashboard.
