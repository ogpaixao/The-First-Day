export interface EmployeeProfile {
  id: string;
  fullName: string;
  headline: string;
  department: string;
  tenure: string;
  location: string;
  about: string;
  experience: { company: string; role: string; period: string; description: string }[];
  skills: string[];
  funFact: string;
  canHelpWith: string;
  connections: string[];
  accent: string;
}

/** Funcionários integralmente fictícios, criados para a demonstração do produto. */
export const EMPLOYEE_PROFILES: EmployeeProfile[] = [
  {
    id: "bia", fullName: "Beatriz Nogueira", headline: "Workplace & Operações | Faz a empresa funcionar por dentro", department: "Operações", tenure: "2 anos e 4 meses", location: "São Paulo · Híbrido",
    about: "Gosta de conectar pessoas antes mesmo de elas saberem que precisam se conhecer. É quem mantém a recepção, os espaços e a agenda coletiva funcionando sem transformar tudo em burocracia.",
    experience: [{ company: "Aurora", role: "Assistente de Workplace", period: "2024 — atual", description: "Experiência de escritório, eventos internos e apoio à integração de novas pessoas." }, { company: "Casa Norte Hotel", role: "Assistente de atendimento", period: "2022 — 2024", description: "Atendimento, organização de rotinas e resolução de imprevistos." }],
    skills: ["Organização", "Relacionamento", "Experiência do colaborador"], funFact: "Lembra como cada pessoa gosta do café — inclusive quem troca de ideia toda semana.",
    canHelpWith: "Encontra a pessoa certa, organiza agendas rápidas e ajuda a não deixar uma conversa importante morrer na caixa de entrada.", connections: ["marcelo", "julia", "rafa"], accent: "#D96D68",
  },
  {
    id: "marcos", fullName: "Marcos Vieira", headline: "Gerente de Novos Negócios | Estratégia comercial B2B", department: "Comercial", tenure: "4 anos e 2 meses", location: "São Paulo · Híbrido",
    about: "Lidera o time que transforma problemas de grandes empresas em projetos viáveis. Prefere uma proposta bem fundamentada a uma promessa que a operação não consegue cumprir.",
    experience: [{ company: "Aurora", role: "Gerente de Novos Negócios", period: "2023 — atual", description: "Estratégia de contas enterprise, negociação e planejamento de receita." }, { company: "Ponto Ágil", role: "Executivo de contas", period: "2020 — 2023", description: "Vendas consultivas de soluções digitais para médias empresas." }],
    skills: ["Vendas consultivas", "Negociação", "Planejamento de contas"], funFact: "Mantém um caderno com aprendizados de negociações que deram certo — e principalmente das que não deram.",
    canHelpWith: "Ajuda a priorizar oportunidades, entender limites comerciais e decidir quando envolver liderança.", connections: ["rafa", "teo", "sofia", "julia", "nando"], accent: "#3D83B8",
  },
  {
    id: "julia", fullName: "Júlia Martins", headline: "Customer Success | Onboarding e adoção de clientes", department: "Experiência do Cliente", tenure: "1 ano e 8 meses", location: "Campinas · Remoto",
    about: "Acompanha clientes desde a implantação até o uso cotidiano da plataforma. É boa em transformar um projeto cheio de etapas em uma jornada que as pessoas conseguem seguir.",
    experience: [{ company: "Aurora", role: "Analista de Customer Success", period: "2025 — atual", description: "Implantação, treinamento de administradores e acompanhamento de adoção." }, { company: "Aprender+, edtech", role: "Assistente de comunidade", period: "2023 — 2025", description: "Suporte a comunidades de aprendizagem e facilitação de encontros." }],
    skills: ["Onboarding", "Adoção", "Facilitação"], funFact: "Coleciona mapas de metrô de cidades que visita e usa isso para explicar jornadas complexas.",
    canHelpWith: "Ajuda a desenhar pilotos, planos de adoção, treinamento de gestores e implantação por etapas.", connections: ["bia", "marcelo", "sofia", "rafa"], accent: "#B68A27",
  },
  {
    id: "rafa", fullName: "Rafael Azevedo", headline: "Executivo de Contas Enterprise | Negociação e relacionamento", department: "Comercial", tenure: "5 anos e 1 mês", location: "São Paulo · Híbrido",
    about: "Conduz negociações complexas com diferentes áreas de uma mesma empresa. Costuma mapear quem usa, quem aprova, quem influencia e quem precisa confiar na entrega.",
    experience: [{ company: "Aurora", role: "Executivo de Contas Enterprise", period: "2022 — atual", description: "Gestão de contas estratégicas e condução de ciclos de venda complexos." }, { company: "Nuvem Base", role: "Account Executive", period: "2019 — 2022", description: "Vendas de software por assinatura e relacionamento com clientes corporativos." }],
    skills: ["Negociação enterprise", "Mapeamento de decisores", "Gestão de contas"], funFact: "Antes de cada reunião importante, escreve três perguntas que ainda não sabe responder.",
    canHelpWith: "Ajuda a mapear decisores, construir próximos passos e negociar sem perder o valor da solução.", connections: ["marcos", "dani", "nando", "julia", "bia"], accent: "#8C68B5",
  },
  {
    id: "dani", fullName: "Daniela Costa", headline: "Estagiária de Sales Development | Pesquisa de mercado", department: "Comercial", tenure: "8 meses", location: "São Paulo · Híbrido",
    about: "Pesquisa empresas, identifica sinais de mudança e prepara o primeiro contato do time comercial. Tem curiosidade por setores que estão contratando ou crescendo rápido.",
    experience: [{ company: "Aurora", role: "Estagiária de Sales Development", period: "2026 — atual", description: "Pesquisa de contas, organização de contatos e inteligência comercial." }, { company: "Empresa Júnior", role: "Projetos e relacionamento", period: "2024 — 2025", description: "Pesquisa de mercado e organização de apresentações para clientes." }],
    skills: ["Pesquisa de contas", "Prospecção", "Comunicação"], funFact: "Consegue reconhecer a identidade visual de dezenas de empresas só de olhar uma apresentação.",
    canHelpWith: "Ajuda a encontrar contexto público das empresas, mudanças recentes e hipóteses para uma conversa relevante.", connections: ["rafa", "nando", "sofia"], accent: "#434957",
  },
  {
    id: "nando", fullName: "Fernando Lima", headline: "Estagiário de Revenue Operations | Dados e previsibilidade", department: "Estratégia & Dados", tenure: "9 meses", location: "São Paulo · Híbrido",
    about: "Organiza informações do funil comercial para que o time saiba o que é oportunidade real, o que ainda é hipótese e qual é o próximo passo.",
    experience: [{ company: "Aurora", role: "Estagiário de Revenue Operations", period: "2026 — atual", description: "Higiene de CRM, relatórios de pipeline e análise de conversão." }, { company: "Liga de Mercado da Universidade", role: "Analista voluntário", period: "2024 — 2025", description: "Estudos de mercado e construção de dashboards." }],
    skills: ["Análise de dados", "CRM", "Forecast"], funFact: "Tem uma planilha para comparar preços de pão de queijo perto do escritório.",
    canHelpWith: "Ajuda a separar valor contratado, pipeline ponderado e previsão; também organiza métricas de um piloto.", connections: ["dani", "teo", "marcos", "rafa"], accent: "#596E92",
  },
  {
    id: "marcelo", fullName: "Marcelo Rocha", headline: "People Business Partner | Cultura e desenvolvimento", department: "Pessoas & Cultura", tenure: "3 anos e 6 meses", location: "São Paulo · Híbrido",
    about: "Trabalha com liderança e equipes para que mudanças organizacionais sejam compreendidas e adotadas. Gosta de transformar valores em práticas cotidianas.",
    experience: [{ company: "Aurora", role: "People Business Partner", period: "2023 — atual", description: "Cultura, desenvolvimento de lideranças e experiência de pessoas." }, { company: "Grupo Vereda", role: "Analista de RH", period: "2020 — 2023", description: "Treinamento, comunicação interna e desenvolvimento organizacional." }],
    skills: ["Cultura organizacional", "Gestão da mudança", "Desenvolvimento"], funFact: "É o guardião informal da playlist das comemorações do sino.",
    canHelpWith: "Ajuda a mapear impactos em pessoas, governança de dados de colaboradores e plano de comunicação da mudança.", connections: ["bia", "julia", "teo"], accent: "#85909E",
  },
  {
    id: "teo", fullName: "Teodoro Almeida", headline: "Líder de Soluções | Arquitetura e segurança", department: "Tecnologia", tenure: "3 anos e 10 meses", location: "São Paulo · Híbrido",
    about: "Faz a ponte entre as necessidades do cliente e o que a plataforma consegue entregar com segurança. Traduz questões técnicas sem esconder limitações.",
    experience: [{ company: "Aurora", role: "Líder de Soluções", period: "2023 — atual", description: "Arquitetura de soluções, integrações e validação técnica de projetos." }, { company: "Ponte Digital", role: "Engenheiro de software", period: "2019 — 2023", description: "Desenvolvimento de integrações e sistemas corporativos." }],
    skills: ["Arquitetura SaaS", "Integrações", "Segurança"], funFact: "Desmonta teclados mecânicos por hobby — e sempre sobra uma peça, segundo ele.",
    canHelpWith: "Ajuda a validar integração, cronograma técnico, requisitos de segurança e limites reais da plataforma.", connections: ["marcos", "nando", "marcelo", "sofia"], accent: "#4B9A70",
  },
  {
    id: "sofia", fullName: "Sofia Campos", headline: "Product Operations | Experiência e implantação", department: "Produto", tenure: "1 ano e 2 meses", location: "Rio de Janeiro · Remoto",
    about: "Conecta Produto, Tecnologia e Customer Success. Ajuda a transformar feedback de clientes em melhorias priorizadas e planos de implantação realistas.",
    experience: [{ company: "Aurora", role: "Analista de Product Operations", period: "2025 — atual", description: "Operação de produto, pesquisa com usuários e coordenação de lançamentos." }, { company: "Estúdio Modo", role: "Assistente de projetos", period: "2023 — 2025", description: "Organização de entregas digitais e pesquisa de experiência." }],
    skills: ["Pesquisa com usuários", "Roadmap", "Operação de produto"], funFact: "Desenha interfaces no guardanapo quando está esperando o almoço.",
    canHelpWith: "Ajuda a definir escopo de piloto, indicadores de adoção e compromissos de produto que podem ser assumidos.", connections: ["julia", "teo", "dani", "marcos"], accent: "#D47AA9",
  },
];

export const EMPLOYEE_BY_ID = Object.fromEntries(EMPLOYEE_PROFILES.map((profile) => [profile.id, profile])) as Record<string, EmployeeProfile>;
