export interface MonthCloseChoice {
  id: string;
  title: string;
  detail: string;
  score: 0 | 1 | 2;
  feedback: string;
}

export interface MonthCloseQuestion {
  id: string;
  title: string;
  prompt: string;
  context: string;
  dimension: string;
  choices: MonthCloseChoice[];
}

export interface MonthCloseScenario {
  dayLabel: string;
  dayTitle: string;
  accountId: string;
  accountName: string;
  sector: string;
  value: number;
  logo: string;
  color: string;
  context: string;
  objection: string;
  contactRule: { ids: string[]; mode: "any" | "all"; label: string };
  questions: MonthCloseQuestion[];
}

const q = (
  id: string,
  title: string,
  prompt: string,
  context: string,
  dimension: string,
  choices: MonthCloseChoice[],
): MonthCloseQuestion => ({ id, title, prompt, context, dimension, choices });

export const MONTH_CLOSE_SCENARIOS: MonthCloseScenario[] = [
  {
    dayLabel: "D–3",
    dayTitle: "Priorize o valor, não a pressa",
    accountId: "lumeplay",
    accountName: "LumePlay",
    sector: "Entretenimento & streaming",
    value: 320_000,
    logo: "L",
    color: "#7456C7",
    context: "A LumePlay está ampliando as equipes de conteúdo e tecnologia. Precisa integrar cerca de 420 novas pessoas, mas quer colocar a plataforma no ar sem comprometer segurança ou experiência.",
    objection: "“Conseguimos colocar tudo em produção em 15 dias? Nosso calendário de lançamentos não pode escorregar.”",
    contactRule: { ids: ["sofia", "teo"], mode: "any", label: "Produto ou Tecnologia (Sofia ou Téo)" },
    questions: [
      q("lume-01", "Entenda a urgência", "Antes de responder ao prazo, o que você precisa descobrir?", "A diretora de Pessoas diz que o lançamento precisa acontecer em 15 dias, mas não explicou o que precisa estar pronto nessa data.", "Descoberta", [
        { id: "lume-01-a", title: "Separar o que é indispensável do que pode entrar depois", detail: "Entender público, entregas críticas, dependências e o motivo do prazo.", score: 2, feedback: "Boa descoberta: você transformou uma data apertada em requisitos que podem ser priorizados." },
        { id: "lume-01-b", title: "Enviar o cronograma padrão da Aurora", detail: "Mostrar como normalmente funciona uma implantação.", score: 1, feedback: "O cronograma ajuda, mas ainda não responde o que a LumePlay realmente precisa colocar no ar." },
        { id: "lume-01-c", title: "Confirmar que tudo ficará pronto em 15 dias", detail: "Dar segurança antes de mapear as dependências.", score: 0, feedback: "A promessa antecipada cria risco. Primeiro é necessário entender escopo e capacidade." },
      ]),
      q("lume-02", "Defina um primeiro escopo", "Qual desenho de implantação equilibra velocidade e qualidade?", "A empresa quer incluir Pessoas, Conteúdo e Tecnologia, mas as três áreas têm rotinas e necessidades diferentes.", "Escopo e priorização", [
        { id: "lume-02-a", title: "Piloto de 30 dias com duas áreas e critérios de expansão", detail: "Começar com um grupo representativo e validar a jornada antes de ampliar.", score: 2, feedback: "Um piloto delimitado permite aprender rápido sem assumir uma implantação total no escuro." },
        { id: "lume-02-b", title: "Entregar primeiro apenas a apresentação institucional", detail: "Reduzir o escopo sem combinar como a experiência será validada.", score: 1, feedback: "É um início possível, mas faltam critérios para saber se resolve o problema do cliente." },
        { id: "lume-02-c", title: "Ativar as 420 pessoas ao mesmo tempo", detail: "Manter toda a ambição original para atender ao pedido de velocidade.", score: 0, feedback: "O lançamento simultâneo amplia o risco de falhas e baixa adesão antes de validar a experiência." },
      ]),
      q("lume-03", "Mapeie quem precisa participar", "Quem deve validar a proposta antes de fechar o plano?", "A diretora de Pessoas é patrocinadora, mas Tecnologia cuida das integrações e Produto precisa avaliar a experiência.", "Stakeholders", [
        { id: "lume-03-a", title: "Reunir Pessoas, Produto e Tecnologia em uma conversa objetiva", detail: "Definir responsáveis, dependências e critérios de decisão.", score: 2, feedback: "Você mapeou quem decide, quem implementa e quem será responsável pela experiência." },
        { id: "lume-03-b", title: "Seguir apenas com a patrocinadora", detail: "Manter velocidade e envolver outras áreas depois da assinatura.", score: 1, feedback: "A patrocinadora é importante, mas as áreas que executarão o projeto precisam validar o plano." },
        { id: "lume-03-c", title: "Enviar a proposta para toda a empresa", detail: "Buscar aprovação ampla por e-mail sem responsáveis definidos.", score: 0, feedback: "Muitos destinatários sem papéis claros tendem a gerar silêncio, retrabalho e atrasos." },
      ]),
      q("lume-04", "Escolha como medir o piloto", "Quais evidências mostram que a implantação está funcionando?", "A LumePlay quer acompanhar se as pessoas realmente conseguem concluir a jornada, não apenas se abriram a plataforma.", "Valor e mensuração", [
        { id: "lume-04-a", title: "Ativação, conclusão, dúvidas recorrentes e feedback dos participantes", detail: "Combinar dados de uso com sinais de compreensão e experiência.", score: 2, feedback: "Você escolheu indicadores que combinam comportamento observado e percepção do participante." },
        { id: "lume-04-b", title: "Número de acessos e visualizações", detail: "Usar volume de visitas como principal sinal de sucesso.", score: 1, feedback: "Acessos ajudam a medir alcance, mas não demonstram conclusão nem compreensão." },
        { id: "lume-04-c", title: "Considerar o piloto bem-sucedido se ninguém reclamar", detail: "Não definir indicadores antes da implantação.", score: 0, feedback: "Sem critérios prévios, será difícil avaliar o resultado ou decidir se vale escalar." },
      ]),
      q("lume-05", "Negocie o próximo passo", "Como você deve formalizar a proposta?", "A cliente gostou do piloto, mas precisa de um compromisso claro de prazo, escopo e responsabilidades.", "Compromisso comercial", [
        { id: "lume-05-a", title: "Enviar plano por etapas com responsáveis, premissas e marco de decisão", detail: "Registrar o que será entregue, o que depende do cliente e como será avaliado.", score: 2, feedback: "A proposta ficou verificável: expectativas, responsabilidades e critérios estão claros." },
        { id: "lume-05-b", title: "Conceder desconto para compensar a incerteza", detail: "Usar preço para acelerar uma decisão ainda não amadurecida.", score: 1, feedback: "Preço pode ser negociado, mas não substitui clareza sobre implantação e valor." },
        { id: "lume-05-c", title: "Assinar e resolver os detalhes depois", detail: "Priorizar o fechamento sem registrar premissas.", score: 0, feedback: "Um contrato sem escopo operacional claro pode virar uma implantação problemática." },
      ]),
    ],
  },
  {
    dayLabel: "D–2",
    dayTitle: "Confiança também faz parte do contrato",
    accountId: "banco-horizonte",
    accountName: "Banco Horizonte",
    sector: "Serviços financeiros",
    value: 280_000,
    logo: "H",
    color: "#267F78",
    context: "O Banco Horizonte quer levar o onboarding digital para novas equipes. Segurança, Jurídico e Pessoas precisam aprovar tratamento de dados e controles de acesso antes da assinatura.",
    objection: "“Precisamos de evidências sobre acesso, retenção e auditoria. Não podemos aprovar uma promessa genérica de conformidade.”",
    contactRule: { ids: ["teo", "marcelo"], mode: "all", label: "Téo (Tecnologia) e Marcelo (Pessoas & Cultura)" },
    questions: [
      q("bank-01", "Delimite os dados", "Qual é a primeira providência para responder à área de Segurança?", "O banco quer entender quais informações dos colaboradores serão coletadas e para qual finalidade.", "Governança de dados", [
        { id: "bank-01-a", title: "Inventariar dados, finalidades, acessos e prazos de retenção", detail: "Documentar o ciclo de vida das informações antes de assumir compromissos.", score: 2, feedback: "Você começou pelo que precisa ser conhecido e documentado para avaliar riscos." },
        { id: "bank-01-b", title: "Enviar a política padrão sem mapear o caso", detail: "Compartilhar documentação institucional como primeira resposta.", score: 1, feedback: "A política ajuda, mas o banco precisa entender como ela se aplica ao projeto concreto." },
        { id: "bank-01-c", title: "Solicitar uma base completa de colaboradores para testar", detail: "Usar dados reais antes de definir necessidade e controles.", score: 0, feedback: "Dados reais não devem ser usados sem finalidade, necessidade e controles definidos." },
      ]),
      q("bank-02", "Desenhe os controles de acesso", "Qual abordagem deve ser apresentada à equipe técnica?", "O banco exige que cada perfil veja somente o que precisa para executar sua função.", "Segurança", [
        { id: "bank-02-a", title: "Perfis por função, menor privilégio e trilhas de auditoria", detail: "Validar controles, registros e responsabilidades com Tecnologia.", score: 2, feedback: "A proposta responde ao requisito com controles verificáveis e responsáveis definidos." },
        { id: "bank-02-b", title: "Usar uma conta compartilhada para simplificar o acesso", detail: "Reduzir esforço de implantação em troca de rastreabilidade.", score: 0, feedback: "Contas compartilhadas prejudicam a rastreabilidade e não atendem ao princípio de menor privilégio." },
        { id: "bank-02-c", title: "Explicar que a plataforma é segura", detail: "Usar uma declaração genérica sem evidências técnicas.", score: 1, feedback: "A intenção é boa, mas a objeção exige evidências concretas, não apenas uma afirmação." },
      ]),
      q("bank-03", "Proteja a experiência das pessoas", "Como tratar informações que não são necessárias ao onboarding?", "O cliente pergunta se pode enriquecer os perfis com dados que não têm relação com a jornada de integração.", "Privacidade e minimização", [
        { id: "bank-03-a", title: "Coletar somente o necessário e explicar a finalidade", detail: "Rever cada campo e remover o que não for útil à experiência.", score: 2, feedback: "Minimização reduz exposição e torna a finalidade mais transparente." },
        { id: "bank-03-b", title: "Coletar tudo agora para usar em análises futuras", detail: "Ampliar o conjunto de dados sem finalidade definida.", score: 0, feedback: "Guardar dados por conveniência cria risco e não demonstra necessidade." },
        { id: "bank-03-c", title: "Deixar a decisão para depois da contratação", detail: "Adiar a discussão de privacidade para a implantação.", score: 1, feedback: "A decisão precisa ser esclarecida antes da contratação, não empurrada para depois." },
      ]),
      q("bank-04", "Organize a aprovação interna", "Como evitar que a negociação fique parada entre as áreas?", "Segurança, Jurídico, Pessoas e Compras têm critérios diferentes e nenhum responsável consolidou as pendências.", "Gestão de stakeholders", [
        { id: "bank-04-a", title: "Montar uma matriz de pendências, responsáveis e prazos", detail: "Fazer uma reunião curta com os pontos focais de cada área.", score: 2, feedback: "Você tornou a aprovação rastreável e deu a cada área uma próxima ação clara." },
        { id: "bank-04-b", title: "Pedir ao patrocinador para cobrar todas as áreas", detail: "Concentrar a pressão em uma pessoa sem esclarecer pendências.", score: 1, feedback: "O patrocinador pode destravar a agenda, mas ainda é preciso organizar o trabalho." },
        { id: "bank-04-c", title: "Enviar mensagens separadas sem consolidar respostas", detail: "Manter várias conversas paralelas.", score: 0, feedback: "Conversas fragmentadas aumentam o risco de respostas conflitantes e itens esquecidos." },
      ]),
      q("bank-05", "Defina o compromisso possível", "Qual próximo passo permite avançar sem prometer conformidade antecipadamente?", "O banco quer uma data de decisão, mas a validação técnica e jurídica ainda não terminou.", "Fechamento responsável", [
        { id: "bank-05-a", title: "Formalizar um piloto condicionado às validações e evidências", detail: "Registrar critérios de aceite e pontos que precisam de aprovação.", score: 2, feedback: "Você avançou com transparência e preservou o direito de validar requisitos antes da expansão." },
        { id: "bank-05-b", title: "Assinar primeiro e negociar controles depois", detail: "Tratar governança como detalhe operacional.", score: 0, feedback: "Governança é condição da decisão do cliente, não um detalhe posterior." },
        { id: "bank-05-c", title: "Suspender toda conversa até existir aprovação final", detail: "Evitar qualquer planejamento enquanto as áreas avaliam.", score: 1, feedback: "Evitar promessas é correto, mas ainda é possível organizar evidências e próximos passos." },
      ]),
    ],
  },
  {
    dayLabel: "D–1",
    dayTitle: "Escalar começa por uma boa implantação",
    accountId: "rede-prisma",
    accountName: "Rede Prisma",
    sector: "Varejo · 180 lojas",
    value: 190_000,
    logo: "P",
    color: "#D18A36",
    context: "A Rede Prisma quer preparar 180 gerentes de loja para um novo ciclo de operação. O prazo é curto e a liderança teme que um lançamento simultâneo gere baixa adesão nas unidades.",
    objection: "“Precisamos chegar às 180 lojas de uma vez. Como garantimos que os gerentes realmente vão usar a solução?”",
    contactRule: { ids: ["julia", "rafa"], mode: "any", label: "Customer Success ou Executivo de Contas (Júlia ou Rafa)" },
    questions: [
      q("retail-01", "Planeje a expansão", "Qual desenho de rollout reduz risco sem perder velocidade?", "A Rede Prisma tem 180 lojas distribuídas em regiões com rotinas diferentes.", "Implantação em escala", [
        { id: "retail-01-a", title: "Piloto em lojas de perfis diferentes e expansão por ondas", detail: "Escolher unidades representativas e definir critérios para cada etapa.", score: 2, feedback: "Você considerou a diversidade operacional antes de escalar." },
        { id: "retail-01-b", title: "Começar só pela loja de maior faturamento", detail: "Usar uma unidade de destaque como referência única.", score: 1, feedback: "Uma loja importante pode gerar visibilidade, mas talvez não represente as demais realidades." },
        { id: "retail-01-c", title: "Ativar as 180 lojas na mesma manhã", detail: "Priorizar alcance sem preparar suporte ou multiplicadores.", score: 0, feedback: "Uma onda única sem suporte aumenta o risco de baixa adesão e sobrecarga." },
      ]),
      q("retail-02", "Considere a rotina de loja", "Como tornar a jornada compatível com a rotina dos gerentes?", "Os gerentes têm turnos, picos de atendimento e pouco tempo disponível para treinamentos longos.", "Experiência do usuário", [
        { id: "retail-02-a", title: "Jornadas curtas, mobile-first e acesso em janelas combinadas", detail: "Validar dispositivos e horários com representantes das lojas.", score: 2, feedback: "Você adaptou a experiência à rotina real e validou as condições de acesso." },
        { id: "retail-02-b", title: "Agendar uma sessão longa igual para todos", detail: "Usar um formato único para simplificar a operação.", score: 1, feedback: "Padronização facilita a gestão, mas pode conflitar com escalas e horários de pico." },
        { id: "retail-02-c", title: "Enviar um manual extenso por e-mail", detail: "Transferir a responsabilidade de aprendizagem para cada gerente.", score: 0, feedback: "O material pode apoiar, mas não substitui uma jornada acessível e acompanhada." },
      ]),
      q("retail-03", "Mobilize líderes locais", "Quem pode sustentar a adoção depois do lançamento?", "A equipe central não consegue acompanhar individualmente todas as lojas.", "Gestão da mudança", [
        { id: "retail-03-a", title: "Preparar gerentes multiplicadores e um canal de apoio", detail: "Treinar representantes por região e combinar como escalar dúvidas.", score: 2, feedback: "Você criou uma rede local de apoio sem depender somente da equipe central." },
        { id: "retail-03-b", title: "Pedir que cada gerente descubra sozinho", detail: "Dar autonomia sem oferecer referência ou suporte.", score: 1, feedback: "Autonomia importa, mas precisa de orientação e um canal para resolver impedimentos." },
        { id: "retail-03-c", title: "Centralizar todas as dúvidas no diretor", detail: "Usar um único ponto de contato para toda a operação.", score: 0, feedback: "Um único ponto de contato tende a virar gargalo em uma rede de 180 lojas." },
      ]),
      q("retail-04", "Acompanhe a adoção", "Quais dados mostram se as lojas estão avançando?", "A diretoria quer saber não só quantos acessaram, mas quais unidades precisam de ajuda.", "Adoção e acompanhamento", [
        { id: "retail-04-a", title: "Acompanhar ativação e conclusão por loja, com motivos de bloqueio", detail: "Combinar indicadores de progresso com registro de dificuldades.", score: 2, feedback: "A leitura por unidade ajuda a direcionar apoio onde existe uma barreira concreta." },
        { id: "retail-04-b", title: "Comparar apenas o total de acessos da rede", detail: "Usar um número agregado sem identificar diferenças entre lojas.", score: 1, feedback: "O agregado mostra alcance, mas esconde unidades que podem estar ficando para trás." },
        { id: "retail-04-c", title: "Cobrar conclusão sem investigar obstáculos", detail: "Usar pressão como principal mecanismo de adoção.", score: 0, feedback: "Cobrança sem diagnóstico não resolve falta de tempo, acesso ou apoio local." },
      ]),
      q("retail-05", "Feche o plano de escala", "Qual compromisso final deve constar na proposta?", "O piloto teve boa adesão e o cliente quer saber como chegar às 180 lojas.", "Expansão sustentável", [
        { id: "retail-05-a", title: "Expandir por ondas após critérios de sucesso acordados", detail: "Definir responsáveis, suporte, metas por etapa e revisão após cada onda.", score: 2, feedback: "Você conectou escala a evidências e preparou uma expansão sustentável." },
        { id: "retail-05-b", title: "Garantir a ativação de todas as lojas em uma data fixa", detail: "Assumir um compromisso sem considerar aprendizados do piloto.", score: 0, feedback: "A data isolada não garante adoção e ignora diferenças entre as unidades." },
        { id: "retail-05-c", title: "Manter o piloto indefinidamente", detail: "Evitar decidir sobre expansão mesmo com evidências favoráveis.", score: 1, feedback: "O piloto precisa gerar uma decisão. Sem critérios para avançar, o aprendizado perde força." },
      ]),
    ],
  },
];

export const MONTH_CLOSE_QUESTION_COUNT = MONTH_CLOSE_SCENARIOS.reduce((sum, scenario) => sum + scenario.questions.length, 0);
