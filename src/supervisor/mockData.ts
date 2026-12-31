import type { HrReport } from "../game/state";

function demoReport(
  id: string,
  participantLabel: string,
  offsetHours: number,
  indicators: HrReport["indicadores"],
  people: number,
  clues: number,
  missions: number,
  challengeScore: number,
  eventResolved: boolean,
): HrReport {
  const started = new Date(Date.now() - offsetHours * 60 * 60 * 1000);
  const completed = new Date(started.getTime() + 9 * 60 * 1000 + 20 * 1000);
  const missionRows = [
    ["m-contatos", "Primeiros contatos", "principal"],
    ["m-entender", "Entenda a empresa", "principal"],
    ["m-proposta", "Entregue a proposta", "principal"],
    ["m-explorar", "Explore o escritório", "secundaria"],
    ["m-rede", "Rede completa", "secundaria"],
    ["m-tradicoes", "Tradições vivas", "secundaria"],
    ["m-pausa", "Pausa estratégica", "secundaria"],
  ] as const;
  const clueNames = [
    ["client-brief", "Priorize o essencial do escopo", "Quadro do projeto", "briefing"],
    ["review-checklist", "Confira a fonte dos números", "Impressora", "qualidade"],
    ["scope-priority", "Prioridade antes de promessa", "Conversa com Marcos", "briefing"],
    ["support-network", "Saiba a quem recorrer", "Conversa com Júlia", "equipe"],
    ["learn-by-example", "Aprenda com quem já passou por isso", "Conversa com Rafa", "processo"],
    ["collaboration", "Colaboração não é competição", "Conversa com Dani", "equipe"],
    ["shared-learning", "Divida o que você descobrir", "Conversa com Nando", "equipe"],
    ["company-culture", "Celebre e aprenda junto", "Conversa com Marcelo", "equipe"],
    ["technical-feasibility", "Viabilidade técnica", "Conversa com Téo", "processo"],
    ["early-feedback", "Feedback antes da perfeição", "Conversa com Sofia", "qualidade"],
    ["first-impression", "A primeira conversa abre portas", "Conversa com Bia", "equipe"],
    ["client-impact", "Mostre o impacto em números", "Bebedouro", "briefing"],
    ["presentation-story", "Conte a história em três passos", "Estante de manuais", "qualidade"],
    ["strategic-pause", "Pausas curtas renovam o olhar", "Máquina de café", "processo"],
    ["bell-tradition", "Comemorar em time faz parte da cultura", "Sino do fechamento", "equipe"],
  ] as const;
  const objectNames = [
    ["briefing-board", "Quadro do projeto"], ["review-printer", "Impressora"],
    ["water-cooler", "Bebedouro"], ["manual-shelf", "Estante de manuais"],
    ["closing-bell", "Sino do fechamento"], ["coffee-machine", "Máquina de café"],
  ] as const;
  return {
    schemaVersion: 1,
    reportId: id,
    participantLabel,
    startedAt: started.toISOString(),
    completedAt: completed.toISOString(),
    durationSeconds: 560,
    pessoasConhecidas: people,
    totalPessoas: 9,
    primeiraConversaAs: "09:08",
    respostasAlinhadas: Math.max(1, Math.round(people * 0.7)),
    totalConversas: people,
    codigosAprendidos: Math.min(people, clues),
    desafioPontos: Math.round(challengeScore * 9 / 100),
    desafioMaximo: 9,
    indicadores: indicators,
    desafioScore: challengeScore,
    pistasDescobertas: clues,
    missoesConcluidas: missions,
    totalMissoes: 7,
    missoes: missionRows.map(([missionId, titulo, tipo], index) => ({ id: missionId, titulo, tipo, concluida: index < missions, progresso: index < missions ? "1/1" : "0/1" })),
    pistasTotal: 15,
    pistas: clueNames.slice(0, clues).map(([clueId, titulo, fonte, categoria]) => ({ id: clueId, titulo, fonte, categoria })),
    objetosExplorados: Math.min(6, clues),
    totalObjetos: 6,
    objetos: objectNames.slice(0, Math.min(6, clues)).map(([objectId, titulo]) => ({ id: objectId, titulo })),
    eventoClienteResolvido: eventResolved,
    decisaoEvento: eventResolved ? "verify" : null,
    decisaoEventoTexto: eventResolved ? "Validar a viabilidade antes de confirmar" : null,
    feedbackEvento: eventResolved ? "Resposta de demonstração." : null,
    pontosEvento: eventResolved ? 3 : 0,
    decisoesDialogo: [],
    decisoesDesafio: [],
    modoDemonstracao: true,
  };
}

export const mockReports: HrReport[] = [
  demoReport("DEMO-001", "Demonstração · Participante 001", 4, { cultura: 82, conexoes: 74, colaboracao: 88 }, 7, 8, 5, 82, true),
  demoReport("DEMO-002", "Demonstração · Participante 002", 7, { cultura: 68, conexoes: 91, colaboracao: 72 }, 9, 11, 6, 74, false),
  demoReport("DEMO-003", "Demonstração · Participante 003", 11, { cultura: 91, conexoes: 58, colaboracao: 65 }, 5, 5, 3, 61, true),
];
