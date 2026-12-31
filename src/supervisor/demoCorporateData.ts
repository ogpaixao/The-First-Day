/**
 * Dataset corporativo inteiramente fictício para demonstração de interface.
 * Não representa resultados medidos da plataforma nem de uma empresa real.
 */
export const demoCorporateSummary = {
  cohortLabel: "Ciclo demonstrativo · 42 admissões",
  employees: 42,
  activeJourneys: 42,
  firstWeekCompleted: 34,
  firstWeekCompletionRate: 81,
  buddyAssigned: 38,
  buddyAssignmentRate: 90,
  firstDayConnection: 34,
  firstDayConnectionRate: 81,
  trainingCompleted: 69,
  trainingAssigned: 84,
  trainingCompletionRate: 82,
  feedbackRegistered: 28,
  feedbackExpected: 42,
  feedbackRate: 67,
  pendingFollowUps: 11,
};

export const demoSocializationByArea = [
  { area: "Tecnologia", people: 12, buddy: 11, firstDay: 10, crossArea: 8 },
  { area: "Comercial", people: 10, buddy: 9, firstDay: 8, crossArea: 6 },
  { area: "Produto", people: 8, buddy: 8, firstDay: 7, crossArea: 5 },
  { area: "Operações", people: 7, buddy: 6, firstDay: 6, crossArea: 4 },
  { area: "Pessoas", people: 5, buddy: 4, firstDay: 3, crossArea: 3 },
];

export const demoFollowUpRows = [
  { code: "DEMO-014", area: "Tecnologia", stage: "D+7", task: "Conversa de acompanhamento com liderança", owner: "Gestor direto", due: "Hoje", status: "Atrasado" },
  { code: "DEMO-021", area: "Comercial", stage: "D+7", task: "Concluir trilha de produto", owner: "Universidade corporativa", due: "Hoje", status: "Pendente" },
  { code: "DEMO-032", area: "Operações", stage: "D+15", task: "Registrar feedback de adaptação", owner: "People Partner", due: "Amanhã", status: "Pendente" },
  { code: "DEMO-008", area: "Produto", stage: "D+15", task: "Revisar objetivos dos primeiros 30 dias", owner: "Gestor direto", due: "13/11", status: "Em andamento" },
  { code: "DEMO-037", area: "Tecnologia", stage: "D+7", task: "Confirmar acessos e ferramentas", owner: "TI", due: "12/11", status: "Concluído" },
  { code: "DEMO-019", area: "Pessoas", stage: "D+30", task: "Check-in de integração com a equipe", owner: "Buddy", due: "14/11", status: "Em andamento" },
  { code: "DEMO-026", area: "Comercial", stage: "D+15", task: "Treinamento de processos internos", owner: "Liderança comercial", due: "15/11", status: "Pendente" },
  { code: "DEMO-041", area: "Operações", stage: "D+7", task: "Primeira conversa com buddy", owner: "Buddy", due: "Ontem", status: "Atrasado" },
];

export const demoTaskTrainingSummary = [
  { name: "Configuração de acessos e ferramentas", category: "Tarefa", assigned: 42, completed: 40, overdue: 2, owner: "TI" },
  { name: "Trilha de cultura e valores", category: "Treinamento", assigned: 42, completed: 33, overdue: 4, owner: "People Experience" },
  { name: "Treinamento de produto e serviços", category: "Treinamento", assigned: 42, completed: 36, overdue: 3, owner: "Área de negócio" },
  { name: "Primeira conversa com liderança", category: "Feedback", assigned: 42, completed: 28, overdue: 8, owner: "Gestor direto" },
  { name: "Check-in de adaptação D+15", category: "Feedback", assigned: 31, completed: 21, overdue: 6, owner: "People Partner" },
  { name: "Revisão do plano de 30 dias", category: "Tarefa", assigned: 22, completed: 9, overdue: 5, owner: "Gestor direto" },
];

export const demoAdaptationPulse = [
  { label: "Entendo o que é esperado da minha função", day7: 4.1, day15: 4.3, day30: 4.4 },
  { label: "Sei a quem recorrer quando tenho dúvidas", day7: 3.8, day15: 4.1, day30: 4.3 },
  { label: "Tenho acesso às ferramentas necessárias", day7: 4.4, day15: 4.5, day30: 4.6 },
  { label: "Sinto segurança para executar minhas primeiras tarefas", day7: 3.6, day15: 3.9, day30: 4.2 },
  { label: "Sinto que fui acolhido pela equipe", day7: 4.2, day15: 4.3, day30: 4.5 },
];

export const demoCheckInCoverage = [
  { checkpoint: "Primeiros dias", label: "D+7", invited: 42, answered: 38 },
  { checkpoint: "Adaptação", label: "D+15", invited: 31, answered: 25 },
  { checkpoint: "Consolidação", label: "D+30", invited: 22, answered: 17 },
];

export const impactMeasurementPlan = [
  { indicator: "Retrabalho em atividades iniciais", question: "Quantas tarefas precisaram ser refeitas ou corrigidas?", source: "Sistema de tarefas + gestor", cadence: "Mensal", status: "A medir no piloto" },
  { indicator: "Horas de acompanhamento manual", question: "Quanto tempo a liderança dedica a dúvidas e orientações repetitivas?", source: "Registro de horas + pesquisa com gestores", cadence: "Quinzenal", status: "A medir no piloto" },
  { indicator: "Tempo até a primeira entrega autônoma", question: "Quantos dias até a primeira atividade concluída sem apoio direto?", source: "Gestor + sistema de tarefas", cadence: "Por colaborador", status: "A medir no piloto" },
  { indicator: "Dúvidas recorrentes", question: "Quais temas geram mais solicitações repetidas?", source: "Help desk / canal interno", cadence: "Mensal", status: "A medir no piloto" },
  { indicator: "Retenção em 90 dias", question: "Quantos colaboradores permanecem após os primeiros 90 dias?", source: "Sistema de RH", cadence: "Trimestral", status: "A medir no piloto" },
];

export const demoSupportSignals = [
  { signal: "Primeiro contato com buddy ainda não registrado", count: 4, recommended: "Conectar o colaborador a uma pessoa de referência" },
  { signal: "Conversa de acompanhamento pendente", count: 8, recommended: "Agendar check-in com a liderança" },
  { signal: "Treinamento obrigatório incompleto", count: 7, recommended: "Reforçar trilha e prazo de conclusão" },
  { signal: "Acessos ou ferramentas aguardando confirmação", count: 2, recommended: "Acionar equipe responsável por acessos" },
];
