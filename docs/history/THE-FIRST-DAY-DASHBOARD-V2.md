# THE FIRST DAY — Supervisor Dashboard V2

## Objetivo

Atualizar o painel administrativo para refletir a proposta apresentada para THE FIRST DAY: melhorar a socialização inicial, a orientação e o acompanhamento, a adaptação nos primeiros dias e a organização de tarefas, treinamentos e feedbacks.

Frase de posicionamento: **O melhor trajeto para seu onboarding e seus primeiros dias.**

Referência narrativa do projeto: o filme *O Estagiário*. A marca THE FIRST DAY pode acomodar diferentes jornadas demonstrativas, incluindo Os Estagiários.

## Navegação

O painel mantém a rota privada por convenção `SUPERVISOR_ROUTE` definida em `src/game/routes.ts`. A rota não aparece em botões ou links da experiência do colaborador. A rota oculta não substitui autenticação; este é um protótipo de demonstração local.

## Novas áreas do dashboard

1. **Visão geral** — indicadores de admissões, conclusão do checklist da primeira semana, atribuição de buddy, treinamentos, feedbacks e itens pendentes; fluxo da jornada; sinais para acompanhamento; tabela de tarefas, treinamentos e feedbacks.
2. **Socialização** — atribuição de pessoa de referência, primeiro contato, conexões entre departamentos e distribuição por área.
3. **Acompanhamento** — atividades atribuídas, concluídas, atrasadas, responsáveis e fila de próximos passos.
4. **Adaptação** — cobertura dos check-ins D+7, D+15 e D+30; perguntas de pulso sobre clareza da função, saber a quem recorrer, acesso a ferramentas, segurança para iniciar tarefas e acolhimento.
5. **Impacto operacional** — indicadores que um piloto deve medir: retrabalho, horas de acompanhamento manual, tempo até primeira entrega autônoma, dúvidas recorrentes e retenção em 90 dias.
6. **Dados do jogo** — mantém as métricas e evidências efetivamente coletadas nos relatórios JSON da experiência, sem misturá-las ao dataset corporativo demonstrativo.

## Integridade dos dados

- O dataset de 42 admissões, taxas, tarefas, check-ins e registros de acompanhamento é **fictício e demonstrativo**.
- Ele ilustra tabelas plausíveis de um dashboard corporativo, para apresentação e prototipagem da experiência administrativa.
- Não são resultados medidos pela plataforma, de um cliente ou de uma pesquisa real.
- O painel não afirma que THE FIRST DAY já reduziu retrabalho, carga de supervisão ou tempo de adaptação.
- A área Impacto operacional define fontes e cadências para medir esses resultados em um piloto, comparando uma linha de base com dados posteriores.
- Não se mede timidez nem se inferem traços de personalidade. A socialização é representada por ações registráveis, como atribuição de buddy, primeiro contato e interação entre áreas.
- Check-ins de adaptação são autoavaliações ilustrativas e não diagnósticos nem avaliações profissionais.
- Os relatórios reais da simulação continuam na aba Dados do jogo e são importados pelo fluxo JSON existente.

## Alinhamento com a proposta

| Problema apresentado | Como aparece no painel |
|---|---|
| Falta de socialização nos primeiros dias | Primeiro contato, buddy e conexão entre departamentos |
| Falta de orientação e acompanhamento | Tarefas, treinamentos, check-ins, feedbacks, prazos e responsáveis |
| Timidez / hesitação para interagir | Participação voluntária e acesso a pessoas de referência; sem classificar personalidade |
| Dificuldade de adaptação | Check-ins D+7, D+15 e D+30 |
| Redução esperada de retrabalho e sobrecarga | Plano de mensuração com fonte de dados e frequência definidos |
| Personalização para empresas e segmentos | Pilares de missões adaptadas, desafios interativos, socialização guiada e personalização |

## Arquivos novos

- `src/supervisor/demoCorporateData.ts`
- `src/supervisor/components/EnterpriseOverviewTab.tsx`
- `src/supervisor/components/SocializationTab.tsx`
- `src/supervisor/components/FollowUpTab.tsx`
- `src/supervisor/components/AdaptationTab.tsx`
- `src/supervisor/components/ImpactTab.tsx`
- `src/supervisor/components/GameDataTab.tsx`

## Arquivos alterados

- `src/supervisor/SupervisorApp.tsx`
- `src/supervisor/supervisor.css`

## Limitações do protótipo

- O dataset corporativo demonstrativo ainda é estático e não recebe informações de um HRIS, LMS, sistema de tarefas ou help desk.
- Os relatórios da simulação são importados localmente pelo mecanismo JSON já existente.
- Não há autenticação, autorização por papel, isolamento multiempresa nem backend de produção.
- Antes de uso empresarial, será necessário implementar uma fonte de dados central, controle de acesso, retenção e exclusão, trilhas de auditoria, política de privacidade e avaliação LGPD.

## Validação

- Sintaxe TS/TSX verificada por transpilation TypeScript.
- Importações relativas e módulos novos conferidos.
- Contagens e percentuais do dataset demonstrativo conferidos.
- Rota interna e fluxo de importação de relatórios preservados.
- Build Vite completo não executado neste ambiente porque a instalação das dependências excedeu o tempo limite.
