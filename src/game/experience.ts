import type { ChallengeChoice, Stat } from "./types";

export interface ClueDefinition {
  id: string;
  title: string;
  source: string;
  summary: string;
  detail: string;
  category: "briefing" | "processo" | "equipe" | "qualidade";
}

/** Conteúdo curto e acionável: cada pista deve ajudar em uma decisão posterior. */
export const CLUES: Record<string, ClueDefinition> = {
  "client-brief": {
    id: "client-brief",
    title: "Priorize o essencial do escopo",
    source: "Quadro do projeto",
    summary: "O cliente precisa de uma entrega enxuta, viável e com prazo claro.",
    detail: "Os post-its resumem o pedido: prazo curto e escopo enxuto. O que não é essencial pode ficar para uma próxima entrega. Antes de dividir o trabalho, confirme o que realmente precisa estar pronto.",
    category: "briefing",
  },
  "review-checklist": {
    id: "review-checklist",
    title: "Confira a fonte dos números",
    source: "Impressora do open space",
    summary: "Um dado antigo pode comprometer a proposta, mesmo quando a apresentação parece correta.",
    detail: "O rascunho traz uma planilha com um número riscado e uma fonte de dois anos atrás. Antes de enviar, confirme a data e a origem dos dados; depois confira números, responsáveis, prazo e clareza da mensagem.",
    category: "qualidade",
  },
  "scope-priority": {
    id: "scope-priority",
    title: "Prioridade antes de promessa",
    source: "Conversa com Marcos",
    summary: "Alinhe o resultado esperado antes de assumir uma entrega.",
    detail: "Ser dono do resultado não significa fazer tudo sozinho. Significa entender o que importa, mostrar o que já sabe e pedir alinhamento antes de prometer algo que o time não consegue cumprir.",
    category: "briefing",
  },
  "support-network": {
    id: "support-network",
    title: "Saiba a quem recorrer",
    source: "Conversa com Júlia",
    summary: "Encontrar a pessoa certa encurta o caminho e evita dúvidas circulando sem resposta.",
    detail: "A Júlia conhece o time e sabe quem pode ajudar em cada assunto. Use a rede: buddy para orientação, liderança para prioridades e especialistas para validar o trabalho.",
    category: "equipe",
  },
  "learn-by-example": {
    id: "learn-by-example",
    title: "Aprenda com quem já passou por isso",
    source: "Conversa com Rafa",
    summary: "Experiências e erros anteriores ajudam a antecipar problemas.",
    detail: "Perguntar como alguém começou e o que faria diferente transforma experiência em atalho para o time inteiro.",
    category: "processo",
  },
  collaboration: {
    id: "collaboration",
    title: "Colaboração não é competição",
    source: "Conversa com Dani",
    summary: "Uma troca de ajuda pode transformar uma relação competitiva em parceria.",
    detail: "O resultado do time não depende de uma pessoa ganhar da outra. Compartilhar contexto e dividir aprendizados aumenta a chance de todos entregarem bem.",
    category: "equipe",
  },
  "shared-learning": {
    id: "shared-learning",
    title: "Divida o que você descobrir",
    source: "Conversa com Nando",
    summary: "Quando duas pessoas compartilham dúvidas e descobertas, ambas avançam mais rápido.",
    detail: "Você não precisa fingir que sabe tudo. Tornar uma dúvida visível permite que alguém contribua e evita que o mesmo problema seja resolvido duas vezes.",
    category: "equipe",
  },
  "company-culture": {
    id: "company-culture",
    title: "Celebre e aprenda junto",
    source: "Conversa com Marcelo",
    summary: "As tradições reforçam o sentimento de equipe e ajudam a aprender com os resultados.",
    detail: "O sino do fechamento é um ritual coletivo: celebrar é reconhecer o esforço do time e também entender o que levou ao resultado.",
    category: "equipe",
  },
  "technical-feasibility": {
    id: "technical-feasibility",
    title: "Viabilidade técnica",
    source: "Conversa com Téo",
    summary: "Não basta a solução parecer boa no papel: ela precisa funcionar na prática.",
    detail: "Quando uma sigla, dependência ou requisito não estiver claro, pergunte. Validar a viabilidade antes de prometer evita retrabalho e compromissos impossíveis.",
    category: "processo",
  },
  "early-feedback": {
    id: "early-feedback",
    title: "Feedback antes da perfeição",
    source: "Conversa com Sofia",
    summary: "Mostrar uma versão inicial permite corrigir a rota antes que o prazo aperte.",
    detail: "Esperar a entrega ficar perfeita pode esconder um problema até ser tarde demais. Compartilhe uma versão suficientemente boa e peça uma revisão objetiva.",
    category: "qualidade",
  },
  "first-impression": {
    id: "first-impression",
    title: "A primeira conversa abre portas",
    source: "Conversa com Bia",
    summary: "Cumprimentar e se apresentar ajuda a construir sua rede desde o primeiro dia.",
    detail: "A recepção é um bom ponto de partida para entender o espaço e descobrir quem procurar. Uma apresentação simples já inicia uma relação profissional.",
    category: "equipe",
  },
  "client-impact": {
    id: "client-impact",
    title: "Mostre o impacto em números",
    source: "Conversa de corredor no bebedouro",
    summary: "O cliente decide mais rápido quando entende o impacto da proposta.",
    detail: "Duas pessoas comentam que uma apresentação ganha força quando mostra o impacto em números concretos. Não basta listar funcionalidades: conecte a solução ao resultado que importa para o cliente.",
    category: "briefing",
  },
  "presentation-story": {
    id: "presentation-story",
    title: "Conte a história em três passos",
    source: "Estante de manuais",
    summary: "Organize a apresentação em problema, solução e próximo passo.",
    detail: "O guia encontrado na estante sugere uma estrutura simples: comece pelo problema do cliente, apresente a solução e termine com o próximo passo. Essa ordem ajuda o público a acompanhar a proposta.",
    category: "qualidade",
  },
  "strategic-pause": {
    id: "strategic-pause",
    title: "Pausas curtas renovam o olhar",
    source: "Máquina de café",
    summary: "Uma pausa breve pode ajudar a perceber o que passou batido.",
    detail: "O café não ficou grande coisa, mas a pausa ajudou. Antes da revisão final, afaste-se por um instante e volte ao documento com olhos novos.",
    category: "processo",
  },
  "bell-tradition": {
    id: "bell-tradition",
    title: "Comemorar em time faz parte da cultura",
    source: "Sino do fechamento",
    summary: "Quando um negócio fecha, o time inteiro para e comemora junto.",
    detail: "A plaquinha ao lado do sino diz: “Fechou, tocou. O time inteiro para e comemora junto.” A celebração é coletiva e o aprendizado vem junto: reconhecer o esforço e entender o que levou ao resultado.",
    category: "equipe",
  },
};

export interface InteractiveObject {
  id: string;
  title: string;
  eyebrow: string;
  narrative: string;
  clueId: string;
  actionLabel: string;
  minutes: number;
  effects?: Partial<Record<Stat, number>>;
}

/** Seis pontos de exploração. A chave também é o id usado pelo mapa e pelo reducer. */
export const INTERACTIVE_OBJECTS: Record<string, InteractiveObject> = {
  "briefing-board": {
    id: "briefing-board",
    title: "Quadro do projeto",
    eyebrow: "MURAL DO PROJETO",
    narrative: "Os post-its resumem o pedido do cliente: prazo curto e escopo enxuto. Dá para separar o que é essencial do que pode esperar.",
    clueId: "client-brief",
    actionLabel: "Registrar prioridade na caderneta",
    minutes: 5,
  },
  "review-printer": {
    id: "review-printer",
    title: "Impressora",
    eyebrow: "OPEN SPACE",
    narrative: "Um rascunho esquecido na bandeja mostra uma planilha com um número riscado. A fonte dos dados tem dois anos. Vale conferir antes de usar.",
    clueId: "review-checklist",
    actionLabel: "Guardar alerta de revisão",
    minutes: 5,
  },
  "water-cooler": {
    id: "water-cooler",
    title: "Bebedouro",
    eyebrow: "CONVERSA DE CORREDOR",
    narrative: "Duas pessoas conversam baixinho: “O cliente decide rápido quando vê o impacto em números”. Você ouviu sem querer, mas ajudou.",
    clueId: "client-impact",
    actionLabel: "Registrar descoberta",
    minutes: 10,
  },
  "manual-shelf": {
    id: "manual-shelf",
    title: "Estante de manuais",
    eyebrow: "BIBLIOTECA DO TIME",
    narrative: "Entre os manuais, um guia de apresentações: “Comece pelo problema do cliente, depois a solução, depois o próximo passo”. Simples e direto.",
    clueId: "presentation-story",
    actionLabel: "Guardar estrutura de apresentação",
    minutes: 10,
  },
  "closing-bell": {
    id: "closing-bell",
    title: "Sino do fechamento",
    eyebrow: "CULTURA DA EMPRESA",
    narrative: "Uma plaquinha ao lado do sino: “Fechou, tocou. O time inteiro para e comemora junto.” Parece que aqui ninguém comemora sozinho.",
    clueId: "bell-tradition",
    actionLabel: "Registrar tradição da empresa",
    minutes: 5,
    effects: { cultura: 5 },
  },
  "coffee-machine": {
    id: "coffee-machine",
    title: "Máquina de café",
    eyebrow: "PAUSA E CONVIVÊNCIA",
    narrative: "O café sai fraco, mas a pausa faz bem. Com a cabeça fresca, fica mais fácil enxergar o que passou batido.",
    clueId: "strategic-pause",
    actionLabel: "Registrar a pausa estratégica",
    minutes: 15,
  },
};

export const NPC_CLUE_REWARDS: Record<string, string> = {
  bia: "first-impression",
  marcos: "scope-priority",
  julia: "support-network",
  rafa: "learn-by-example",
  dani: "collaboration",
  nando: "shared-learning",
  marcelo: "company-culture",
  teo: "technical-feasibility",
  sofia: "early-feedback",
};

export type MissionKind = "principal" | "secundaria";
export interface MissionProgress {
  id: string;
  kind: MissionKind;
  title: string;
  description: string;
  progress: number;
  total: number;
  done: boolean;
  reward: string;
}

/** Três objetivos principais e quatro secundários, inspirados na prévia do Claude. */
export function getMissions(
  met: string[],
  clues: string[],
  usedObjects: string[] = [],
  completedRounds = 0,
): MissionProgress[] {
  const main: MissionProgress[] = [
    {
      id: "m-contatos",
      kind: "principal",
      title: "Primeiros contatos",
      description: "Converse com pelo menos três pessoas do escritório.",
      progress: Math.min(3, met.length), total: 3, done: met.length >= 3,
      reward: "Construa sua rede desde o primeiro dia.",
    },
    {
      id: "m-entender",
      kind: "principal",
      title: "Entenda a empresa",
      description: "Descubra quatro pistas conversando ou observando o ambiente.",
      progress: Math.min(4, clues.length), total: 4, done: clues.length >= 4,
      reward: "Use o contexto para tomar decisões melhores.",
    },
    {
      id: "m-proposta",
      kind: "principal",
      title: "Entregue a proposta",
      description: "Conclua as três decisões da reunião do time.",
      progress: Math.min(3, completedRounds), total: 3, done: completedRounds >= 3,
      reward: "Transforme as descobertas em ação.",
    },
  ];
  const traditionsKnown = clues.includes("bell-tradition") || clues.includes("company-culture");
  const pauseCount = ["coffee-machine", "water-cooler"].filter((id) => usedObjects.includes(id)).length;
  const secondary: MissionProgress[] = [
    {
      id: "m-explorar", kind: "secundaria", title: "Explore o escritório",
      description: "Observe pelo menos quatro objetos do ambiente.",
      progress: Math.min(4, usedObjects.length), total: 4, done: usedObjects.length >= 4,
      reward: "Descubra informações que não aparecem nos diálogos.",
    },
    {
      id: "m-rede", kind: "secundaria", title: "Rede completa",
      description: "Converse com todas as nove pessoas do escritório.",
      progress: Math.min(9, met.length), total: 9, done: met.length >= 9,
      reward: "Conheça diferentes perspectivas do time.",
    },
    {
      id: "m-tradicoes", kind: "secundaria", title: "Tradições vivas",
      description: "Descubra como a empresa celebra seus resultados.",
      progress: traditionsKnown ? 1 : 0, total: 1, done: traditionsKnown,
      reward: "Entenda como a cultura aparece no dia a dia.",
    },
    {
      id: "m-pausa", kind: "secundaria", title: "Pausa estratégica",
      description: "Faça uma pausa para o café e observe uma conversa no corredor.",
      progress: pauseCount, total: 2, done: pauseCount >= 2,
      reward: "Volte à tarefa com um olhar renovado.",
    },
  ];
  return [...main, ...secondary];
}

export function countCompletedMissions(
  met: string[], clues: string[], usedObjects: string[] = [], completedRounds = 0,
): number {
  return getMissions(met, clues, usedObjects, completedRounds).filter((mission) => mission.done).length;
}

export function isChallengeChoiceUnlocked(choice: ChallengeChoice, knownNpcIds: string[], knownClueIds: string[]): boolean {
  const byNpc = !!choice.requiresAnyOf?.some((id) => knownNpcIds.includes(id));
  const byClue = !!choice.requiresCluesAnyOf?.some((id) => knownClueIds.includes(id));
  return (!choice.requiresAnyOf && !choice.requiresCluesAnyOf) || byNpc || byClue;
}

export const CLIENT_EVENT_AT = 210;
export const CLIENT_EVENT_CHOICES = [
  {
    id: "promise",
    title: "Confirmo o prazo agora para transmitir segurança.",
    detail: "Você responde rápido, mas assume um compromisso sem conferir a capacidade do time.",
    feedback: "Agilidade é importante, mas uma promessa sem validação pode comprometer a confiança do cliente.",
  },
  {
    id: "verify",
    title: "Valido a capacidade da equipe e retorno com um prazo realista.",
    detail: "Você verifica a viabilidade antes de assumir um compromisso.",
    feedbackWithClue: "Você usou o que aprendeu com Téo: uma solução precisa funcionar na prática antes de ser prometida.",
    feedbackWithoutClue: "Boa decisão. Mesmo sem todas as informações, validar a capacidade do time é melhor do que prometer no escuro.",
  },
  {
    id: "clarify",
    title: "Pergunto qual parte da entrega é inegociável antes de revisar o prazo.",
    detail: "Você busca contexto e protege a comunicação antes de responder.",
    feedback: "Você evitou assumir algo sem contexto. O próximo passo é transformar essa informação em um prazo viável.",
  },
] as const;

export function scoreClientEvent(choiceId: string, clues: string[]): number {
  if (choiceId === "verify") return clues.includes("technical-feasibility") ? 3 : 2;
  if (choiceId === "clarify") return 2;
  return 0;
}
