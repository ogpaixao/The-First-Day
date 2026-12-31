import type { ChallengeRound, Conversation, NpcInfo } from "./types";

export const GAME_TITLE = "Os Estagiários";
export const GAME_SUBTITLE = "Sua primeira semana começa agora.";
export const CHALLENGE_TITLE = "Proposta para amanhã";

/** Quem aparece na Onda 1. A posição de cada um fica em world/mapData.ts. */
export const NPCS: NpcInfo[] = [
  { id: "bia", name: "Bia", role: "Recepcionista", color: "#FF4B4B" },
  { id: "marcos", name: "Marcos", role: "Gestor", color: "#1899D6" },
  { id: "julia", name: "Júlia", role: "Buddy", color: "#FFC800" },
  { id: "rafa", name: "Rafa", role: "Veterano", color: "#CE82FF" },
  { id: "dani", name: "Dani", role: "Estagiária", color: "#2B2F3A" },
  { id: "nando", name: "Nando", role: "Estagiário", color: "#4A4F63" },
  { id: "marcelo", name: "Marcelo", role: "RH", color: "#8E8E93" },
  { id: "teo", name: "Téo", role: "Líder técnico", color: "#58CC02" },
  { id: "sofia", name: "Sofia", role: "Estagiária", color: "#FF86D0" },
];

const LIST: Conversation[] = [
  {
    id: "c-bia",
    npcId: "bia",
    minutes: 20,
    lines: [
      { text: "A prancheta ficou com você? Boa! Ela ajuda a não perder o fio do dia.", expression: "happy" },
      { text: "Uma dica: aqui, cumprimentar as pessoas e se apresentar abre portas. Ninguém espera que você saiba tudo — o importante é chegar junto e perguntar.", expression: "neutral" },
    ],
    question: "Quando encontra alguém que ainda não conhece, o que faz?",
    choices: [
      {
        id: "a",
        text: "Passo direto, não quero atrapalhar ninguém.",
        correct: false,
        feedback: "Aqui, cumprimentar faz parte do trabalho. Quem passa batido costuma ser esquecido por semanas.",
      },
      {
        id: "b",
        text: "Me apresento e pergunto como as coisas funcionam por aqui.",
        correct: true,
        feedback: "Primeira impressão se faz em segundos. Apresentar-se e perguntar abre portas.",
        effects: { conexoes: 15 },
        insight: "Cumprimente todo mundo: a primeira impressão abre portas.",
      },
      {
        id: "c",
        text: "Fico no celular até alguém falar comigo.",
        correct: false,
        feedback: "Esperar ser notado é o caminho mais lento. Quem puxa a conversa ganha tempo.",
      },
    ],
    doneLine: "Se precisar achar alguém, é só perguntar. Eu sei onde todo mundo senta!",
  },
  {
    id: "c-marcos",
    npcId: "marcos",
    minutes: 35,
    lines: [
      { text: "Bem-vindo(a)! Aqui a gente espera que você seja dono do que entrega, mesmo sendo estagiário(a).", expression: "neutral" },
      { text: "Me conta: o que você faz quando não sabe como resolver uma tarefa?", expression: "neutral" },
    ],
    question: "Você recebeu sua primeira tarefa e travou. O que faz?",
    choices: [
      {
        id: "a",
        text: "Pergunto cedo o que não sei e já proponho um caminho.",
        correct: true,
        feedback: "É isso: pergunta cedo, com uma proposta na mão. Ninguém espera que você saiba tudo.",
        effects: { cultura: 15 },
        insight: "Seja dono do resultado: pergunte cedo e traga uma proposta.",
      },
      {
        id: "b",
        text: "Tento sozinho(a) até acertar, para não incomodar.",
        correct: false,
        feedback: "Horas travado(a) em silêncio custam mais caro do que uma pergunta de 2 minutos.",
      },
      {
        id: "c",
        text: "Espero alguém me explicar com calma.",
        correct: false,
        feedback: "Esperar não é postura de dono. Traga uma ideia, mesmo que erre no começo.",
      },
    ],
    doneLine: "Contamos com você. A porta aqui está sempre aberta.",
  },
  {
    id: "c-julia",
    npcId: "julia",
    minutes: 30,
    lines: [
      { text: "Oi! Sou a Júlia, sua buddy. Meu trabalho é fazer você se sentir em casa mais rápido.", expression: "happy" },
      { text: "Posso te apresentar ao time e mostrar quem procurar para cada tipo de dúvida?", expression: "neutral" },
    ],
    question: "A Júlia se ofereceu para te apresentar ao time. E aí?",
    choices: [
      {
        id: "a",
        text: "Prefiro me virar sozinho(a), para não dar trabalho.",
        correct: false,
        feedback: "Aqui ninguém vê ajuda como trabalho extra. O buddy existe para encurtar semanas de adaptação.",
      },
      {
        id: "b",
        text: "Tô de boa, qualquer coisa eu vejo depois.",
        correct: false,
        feedback: "Deixar para depois costuma virar atraso. Combinar um primeiro contato já resolve metade.",
      },
      {
        id: "c",
        text: "Quero sim! Me conta quem procuro para cada assunto.",
        correct: true,
        feedback: "Saber a quem recorrer é metade do onboarding.",
        effects: { conexoes: 15 },
        insight: "Saiba a quem recorrer: um buddy encurta semanas de adaptação.",
      },
    ],
    doneLine: "Qualquer dúvida, me chama no chat!",
  },
  {
    id: "c-rafa",
    npcId: "rafa",
    minutes: 30,
    lines: [
      { text: "E aí, novato(a)! Estou aqui há anos e já errei de tudo um pouco.", expression: "happy" },
      { text: "Se quiser trocar uma ideia, sem pressa, o café é por minha conta.", expression: "happy" },
    ],
    question: "O Rafa abriu espaço para uma conversa. O que você puxa?",
    choices: [
      {
        id: "a",
        text: "Nada, não quero tomar o tempo dele.",
        correct: false,
        feedback: "Veteranos costumam gostar de ensinar. Aqui, dúvida nunca é incômodo.",
      },
      {
        id: "b",
        text: "Como foi o seu começo aqui e o que você faria diferente?",
        correct: true,
        feedback: "Ótima pergunta! Ouvir quem já errou encurta o seu caminho.",
        effects: { cultura: 15 },
        insight: "Errar faz parte: aprender com quem já passou acelera você.",
      },
      {
        id: "c",
        text: "Só pergunto sobre a minha tarefa.",
        correct: false,
        feedback: "Perguntar só da tarefa resolve o hoje. Perguntar do caminho constrói conexão e cultura.",
      },
    ],
    doneLine: "Passa aqui quando quiser. Tenho histórias de erro de sobra.",
  },
  {
    id: "c-dani",
    npcId: "dani",
    minutes: 30,
    lines: [
      { text: "Ah, mais um(a) estagiário(a). Só para você saber: eu pretendo ser efetivada. Vai ter competição.", expression: "neutral" },
      { text: "Mas se você tiver alguma dúvida de verdade… eu sei bastante coisa.", expression: "awkward" },
    ],
    question: "A Dani soltou uma indireta competitiva. Como você reage?",
    choices: [
      {
        id: "a",
        text: "Digo que também vou ser efetivado(a) e viro as costas.",
        correct: false,
        feedback: "Competição sem conversa isola. O time que se ajuda vence mais.",
      },
      {
        id: "b",
        text: "Finjo que não ouvi e saio de perto.",
        correct: false,
        feedback: "Evitar o conflito deixa um possível aliado de fora. Uma conversa curta muda o clima.",
      },
      {
        id: "c",
        text: "Digo que adoraria aprender com ela e proponho uma troca de ajuda.",
        correct: true,
        feedback: "Competir e colaborar não se excluem. Ajudar o outro faz o time ganhar.",
        effects: { colaboracao: 15 },
        insight: "Ajudar o outro faz o time ganhar: rival também pode virar aliado.",
      },
    ],
    doneLine: "Anotado. Quem sabe a gente ainda forma uma boa dupla.",
  },
  {
    id: "c-nando",
    npcId: "nando",
    minutes: 30,
    lines: [
      { text: "Você acredita que a gente tem que “trazer energia” para a reunião? Isso aqui parece fase de jogo sem tutorial.", expression: "awkward" },
      { text: "Eu finjo que sei tudo, mas na real tô perdidão também.", expression: "awkward" },
    ],
    question: "O Nando admitiu que está perdido(a) também. O que você diz?",
    choices: [
      {
        id: "a",
        text: "Eu também! Que tal dividirmos o que a gente for descobrindo?",
        correct: true,
        feedback: "Ninguém sabe tudo no começo. Dividir descobertas faz os dois ganharem tempo.",
        effects: { colaboracao: 15 },
        insight: "Ninguém sabe tudo no começo: dividir descobertas acelera todo mundo.",
      },
      {
        id: "b",
        text: "Que bobagem, é só se esforçar mais.",
        correct: false,
        feedback: "Minimizar a insegurança do colega afasta. Escutar abre espaço para parceria.",
      },
      {
        id: "c",
        text: "Melhor não comentar isso com ninguém.",
        correct: false,
        feedback: "Guardar a dúvida sozinho(a) faz todo mundo achar que só ele está perdido.",
      },
    ],
    doneLine: "Beleza, parceiro(a). Primeira fase: sobreviver ao café.",
  },
  {
    id: "c-marcelo",
    npcId: "marcelo",
    minutes: 25,
    lines: [
      { text: "Marcelo, do RH. Antes de qualquer coisa: você já reparou no sino da parede do open space?", expression: "neutral" },
      { text: "Quando um negócio fecha, o time inteiro para e comemora junto. É a nossa tradição mais séria… e a mais barulhenta.", expression: "happy" },
    ],
    question: "O sino tocou e todo mundo parou para comemorar. O que você faz?",
    choices: [
      {
        id: "a",
        text: "Continuo trabalhando, não é comigo.",
        correct: false,
        feedback: "A tradição é parar juntos. Celebrar o resultado do time faz parte da cultura.",
      },
      {
        id: "b",
        text: "Filmo e posto nas redes sociais.",
        correct: false,
        feedback: "Operações são confidenciais. Comemore com o time, nunca nas redes.",
      },
      {
        id: "c",
        text: "Paro, comemoro e pergunto o que levou ao resultado.",
        correct: true,
        feedback: "Celebrar e aprender com cada fechamento é o espírito do sino.",
        effects: { cultura: 15 },
        insight: "Respeite as tradições: celebre junto e aprenda com cada fechamento.",
      },
    ],
    doneLine: "Se ouvir o sino, pode parar. Ninguém vai te cobrar por isso.",
  },
  {
    id: "c-teo",
    npcId: "teo",
    minutes: 30,
    lines: [
      { text: "Oi! Téo, líder técnico. Desculpa, eu explico demais, é defeito de fábrica. Tipo: o P.O.C. do M.V.P. do S.L.A.", expression: "awkward" },
      { text: "Quer dizer: se eu soltar uma sigla que você não conhece, pode me interromper. E, antes de prometer um prazo, a gente confere se as dependências tornam a entrega possível.", expression: "happy" },
    ],
    question: "O Téo soltou uma sigla que você não conhece. E agora?",
    choices: [
      {
        id: "a",
        text: "Pergunto o que significa, sem medo.",
        correct: true,
        feedback: "Perguntar na hora evita erro depois. Sigla desconhecida é problema de quem fala, não de quem ouve.",
        effects: { colaboracao: 15 },
        insight: "Pergunte sem medo: sigla desconhecida é problema de quem fala.",
      },
      {
        id: "b",
        text: "Faço que entendi e pesquiso depois.",
        correct: false,
        feedback: "Fingir que entendeu costuma sair caro. Dois segundos de pergunta evitam horas de retrabalho.",
      },
      {
        id: "c",
        text: "Anoto e nunca mais toco no assunto.",
        correct: false,
        feedback: "Guardar a dúvida deixa a lacuna aberta. Perguntar mostra interesse, não fraqueza.",
      },
    ],
    doneLine: "Qualquer sigla, me interrompe. Prometo traduzir!",
  },
  {
    id: "c-sofia",
    npcId: "sofia",
    minutes: 25,
    lines: [
      { text: "Oi, eu sou a Sofia. Estou revisando minha primeira entrega pela décima vez. Está quase perfeita.", expression: "awkward" },
      { text: "Só falta eu ter coragem de mostrar para alguém… você acha que eu deveria esperar ficar perfeita?", expression: "awkward" },
    ],
    question: "A Sofia pergunta se deve esperar ficar perfeita antes de mostrar. O que você responde?",
    choices: [
      {
        id: "a",
        text: "Espera sim, mostrar algo incompleto passa má impressão.",
        correct: false,
        feedback: "Esperar a perfeição costuma custar o prazo. Feedback cedo corrige a rota.",
      },
      {
        id: "b",
        text: "Mostra já! Feedback cedo evita refazer tudo no fim.",
        correct: true,
        feedback: "Pedir feedback cedo é mais barato do que corrigir tarde.",
        effects: { conexoes: 15 },
        insight: "Peça feedback cedo: é mais barato do que corrigir tarde.",
      },
      {
        id: "c",
        text: "Mostra só se alguém pedir.",
        correct: false,
        feedback: "Esperar ser cobrado(a) deixa você sem retorno. Quem pede feedback aprende mais rápido.",
      },
    ],
    doneLine: "Vou mostrar para o Marcos hoje. Obrigada!",
  },
];

export const CONVERSATIONS: Record<string, Conversation> = Object.fromEntries(LIST.map((c) => [c.npcId, c]));

/**
 * Cada opção forte exige conhecer alguém de um tipo de ajuda:
 * mão na massa (julia, nando), acha o caminho (bia), olho crítico (rafa, dani), aval (marcos).
 */
export const CHALLENGE: ChallengeRound[] = [
  {
    id: "r1",
    prompt: "O cliente antecipou a entrega da proposta para amanhã às 9h. Sobram poucas horas e o documento está só no começo. Como você organiza o time?",
    choices: [
      { id: "r1-solo", text: "Assumo a proposta inteira sozinho(a) para não atrasar ninguém.", points: 0, feedback: "Assumir tudo arrisca a entrega e esgota você. Time antes do ego." },
      { id: "r1-hands", text: "Divido as partes com o time e combino prazos curtos.", requiresAnyOf: ["julia", "nando", "sofia"], requiresCluesAnyOf: ["shared-learning"], points: 3, feedback: "Dividir cedo, com prazos curtos, evita surpresa no fim do dia." },
      { id: "r1-path", text: "Peço o contato de quem tem os dados do cliente e marco uma conversa rápida.", requiresAnyOf: ["bia", "marcelo"], requiresCluesAnyOf: ["support-network", "first-impression", "client-impact"], points: 2, feedback: "Achar a pessoa certa de primeira economiza horas de tentativa." },
      { id: "r1-brief", text: "Organizo a entrega a partir do pedido do cliente e valido o escopo antes de dividir.", requiresCluesAnyOf: ["client-brief"], points: 3, feedback: "Você voltou ao briefing, priorizou o que o cliente precisa e evitou dividir tarefas sem direção." },
      { id: "r1-aval", text: "Alinho com o gestor o que pode sair do escopo.", requiresAnyOf: ["marcos"], requiresCluesAnyOf: ["scope-priority"], points: 2, feedback: "Alinhar o escopo cedo, com alternativas, é postura de dono." },
    ],
  },
  {
    id: "r2",
    prompt: "A proposta está pronta, mas ninguém revisou os números e faltam 40 minutos. O que você faz?",
    choices: [
      { id: "r2-solo", text: "Envio assim mesmo para não perder o prazo.", points: 0, feedback: "Um erro de número queima a confiança do cliente. Prazo não vale mais que qualidade." },
      { id: "r2-crit", text: "Peço 10 minutos de revisão a alguém com olhar crítico.", requiresAnyOf: ["rafa", "dani", "teo"], requiresCluesAnyOf: ["early-feedback"], points: 3, feedback: "Um olhar de fora acha em 10 minutos o que você não vê em uma hora." },
      { id: "r2-hands", text: "Confiro a fonte dos números e divido a conferência em duas partes.", requiresAnyOf: ["julia", "nando", "sofia"], requiresCluesAnyOf: ["shared-learning", "review-checklist"], points: 2, feedback: "Conferir a fonte e dividir a revisão acelera o trabalho sem perder o cuidado." },
      { id: "r2-checklist", text: "Aplico o checklist: números, responsáveis, prazo e clareza antes do envio.", requiresCluesAnyOf: ["review-checklist"], points: 3, feedback: "Você usou critérios concretos de revisão para reduzir falhas antes da entrega." },
      { id: "r2-aval", text: "Faço uma pausa curta, reviso com olhos novos e alinho o prazo com o gestor.", requiresAnyOf: ["marcos"], requiresCluesAnyOf: ["strategic-pause", "scope-priority"], points: 2, feedback: "Rever com a cabeça fresca e avisar cedo, com alternativa, preserva a confiança." },
    ],
  },
  {
    id: "r3",
    prompt: "Hora de apresentar a proposta ao cliente. Você tem 5 minutos para contar a história dela. Como se prepara?",
    choices: [
      { id: "r3-solo", text: "Decoro um texto e apresento sem ensaiar.", points: 0, feedback: "Sem ensaio, qualquer imprevisto vira tropeço. Ensaiar com alguém muda o resultado." },
      { id: "r3-crit", text: "Ensaio com alguém de olhar crítico e ajusto o que ficou confuso.", requiresAnyOf: ["teo", "rafa", "dani"], requiresCluesAnyOf: ["early-feedback"], points: 3, feedback: "Ensaiar com um olhar de fora transforma uma boa proposta em uma apresentação clara." },
      { id: "r3-story", text: "Abro com o impacto em números e organizo: problema, solução e próximo passo.", requiresCluesAnyOf: ["presentation-story", "client-impact"], points: 3, feedback: "Uma ordem simples, com números, faz o cliente entender o valor da proposta e decidir mais rápido." },
      { id: "r3-aval", text: "Peço ao gestor 10 minutos para alinhar a mensagem principal com o que o cliente valoriza.", requiresAnyOf: ["marcos"], requiresCluesAnyOf: ["scope-priority", "company-culture", "bell-tradition"], points: 2, feedback: "Alinhar a mensagem central com quem decide evita ruído na frente do cliente." },
      { id: "r3-path", text: "Descubro com quem já atendeu esse cliente como ele gosta de receber propostas.", requiresAnyOf: ["bia", "marcelo"], requiresCluesAnyOf: ["support-network", "first-impression"], points: 2, feedback: "Conhecer o estilo do cliente antes da reunião é metade da preparação." },
      { id: "r3-brief", text: "Apresento a necessidade, a solução e o prazo validado conforme o briefing.", requiresCluesAnyOf: ["client-brief"], points: 3, feedback: "A apresentação responde diretamente ao pedido do cliente e sustenta a proposta com contexto." },
    ],
  },
];

/** O que o jogador perdeu por não conversar (mostrado só no fim do dia). */
export const TEASERS: Record<string, string> = {
  bia: "A Bia sabe onde todo mundo senta e como cada pessoa gosta de ser abordada.",
  marcos: "O Marcos ia te explicar o que é ser dono do resultado, mesmo sendo estagiário(a).",
  julia: "A Júlia ia te apresentar ao time e mostrar a quem recorrer em cada dúvida.",
  rafa: "O Rafa tem histórias de erro que valem semanas de aprendizado.",
  dani: "A Dani parece uma rival, mas podia virar uma das suas melhores aliadas.",
  nando: "O Nando estava tão perdido quanto você e topava dividir descobertas.",
  marcelo: "O Marcelo ia te contar a história do Sino do fechamento e como a empresa celebra.",
  teo: "O Téo traduz qualquer sigla e adora quando alguém o interrompe para perguntar.",
  sofia: "A Sofia precisava de um empurrão para mostrar o trabalho cedo, e você podia dar.",
};
