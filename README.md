# THE FIRST DAY

![THE FIRST DAY — Onboarding & People Experience](docs/assets/portfolio-banner.svg)

**O melhor trajeto para seu onboarding e seus primeiros dias.**

THE FIRST DAY é um protótipo de plataforma de onboarding corporativo que combina uma experiência gamificada para novos colaboradores com um painel de acompanhamento para RH e liderança.

A proposta é tornar os primeiros dias mais guiados, sociais e interativos — e dar à empresa visibilidade sobre tarefas, treinamentos, conexões, feedbacks e pontos que precisam de acompanhamento.

> **Status:** protótipo de portfólio / demonstração. Não é um produto pronto para produção e não possui backend, autenticação ou integração com sistemas corporativos.

## Visão do produto

O projeto parte de quatro desafios comuns na chegada de uma pessoa a uma empresa:

- pouca socialização nos primeiros dias;
- falta de orientação e acompanhamento;
- dificuldade para saber a quem recorrer;
- adaptação pouco estruturada.

A plataforma explora uma jornada interativa para aproximar o colaborador da equipe e dos processos. Em paralelo, o painel administrativo organiza indicadores que podem ajudar RH e gestores a acompanhar essa jornada.

## Experiências incluídas

### 1. Primeira semana — *Os Estagiários*

- Cutscene de recepção: Bia dá boas-vindas e apresenta a prancheta de objetivos.
- Exploração de escritório 2D top-down e interação com personagens e objetos.
- Nove funcionários fictícios, com diálogos, áreas, experiências e conexões.
- Missões principais e secundárias, pistas e caderneta de conhecimentos.
- Desafios de equipe e decisões contextualizadas.
- Evento surpresa com solicitação de cliente e decisão sob pressão.

### 2. Rede da Aurora

- Diretório de nove perfis profissionais totalmente fictícios.
- Consulta de trajetória, competências, curiosidades e conexões entre colegas.
- Possibilidade de construir uma rede de apoio para a etapa seguinte.

Os perfis são criações narrativas do projeto. Não representam pessoas reais e não são cópias de perfis do LinkedIn.

### 3. Fechamento do mês

- Segunda fase narrativa com três dias úteis restantes para uma meta comercial ambiciosa.
- Três contas e contextos B2B fictícios: LumePlay, Banco Horizonte e Rede Prisma.
- Quinze decisões — cinco por oportunidade — com feedback e consequências.
- Necessidade de envolver as pessoas certas antes de assumir compromissos comerciais.
- Registro das respostas e do resultado simulado no relatório da experiência.

Todos os nomes de empresas, contratos, valores, metas e resultados dessa fase são fictícios. Os valores não representam clientes, transações ou dados financeiros reais.

### 4. Supervisor Dashboard — THE FIRST DAY

Painel administrativo independente, com seções para:

- **Visão geral:** admissões, jornadas, tarefas, treinamentos e feedbacks.
- **Socialização:** buddy, primeiro contato e conexões entre áreas.
- **Acompanhamento:** tarefas, responsáveis, prazos e pendências.
- **Adaptação:** check-ins demonstrativos D+7, D+15 e D+30.
- **Impacto operacional:** plano de medição de retrabalho, horas de acompanhamento, tempo até autonomia, dúvidas recorrentes e retenção.
- **Dados do jogo:** importação e consulta dos relatórios JSON gerados pelas sessões.

O dashboard separa o conjunto corporativo fictício dos dados de sessão efetivamente exportados pelo jogo.

## Stack técnica

- **React 18** — interface e composição de componentes.
- **TypeScript** — tipagem do estado, conteúdo e relatórios.
- **Vite** — desenvolvimento e build.
- **Lucide React** — ícones.
- **CSS** — identidade visual e layouts responsivos.
- **localStorage** — persistência local dos relatórios de demonstração.

## Executar localmente

Requisitos: Node.js LTS (recomendado Node 20 ou superior) e npm.

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev

# 3. Gere o build de produção
npm run build

# 4. Visualize o build localmente
npm run preview
```

O Vite exibirá o endereço local, normalmente `http://localhost:5173`.

Para testar em um celular conectado à mesma rede Wi-Fi:

```bash
npm run dev:mobile
```

Depois, abra no celular o endereço de rede exibido pelo Vite. No Windows, também é possível executar `scripts/ABRIR-NO-CELULAR.bat`.

## Estrutura do projeto

```text
src/
├── App.tsx                 # Entrada e composição dos fluxos do jogo/painel
├── main.tsx                # Inicialização React
├── brand/                  # Marca, HUD e tela inicial
├── components/game/        # Cutscenes, diálogos, missões e desafios
├── game/                   # Estado, conteúdo, regras e mundo do jogo
│   └── world/              # Mapa, personagens e renderização top-down
└── supervisor/             # Dashboard, adaptadores e componentes de RH

docs/
├── ARCHITECTURE.md         # Organização e fluxo dos módulos
├── DATA-AND-PRIVACY.md     # Origem, limites e tratamento dos dados
├── DEMO-SCRIPT.md          # Roteiro sugerido para apresentar o produto
├── PORTFOLIO-PITCH.md      # Resumo do produto e do problema resolvido
├── ROADMAP.md              # Próximas evoluções
└── history/                # Documentação das versões e sprints
```

## Arquitetura resumida

```mermaid
flowchart TD
    A[THE FIRST DAY] --> B[Experiência do colaborador]
    A --> C[Supervisor Dashboard]
    B --> D[Primeira semana]
    D --> E[Rede da Aurora]
    E --> F[Fechamento do mês]
    D --> G[Relatório JSON da sessão]
    F --> G
    G --> H[Importação e adaptação dos dados]
    H --> C
    C --> I[Visão geral, socialização, acompanhamento, adaptação e impacto]
```

## Integridade dos dados e limitações

Este repositório contém dados demonstrativos. Antes de interpretar os indicadores, considere:

1. O conjunto corporativo de 42 admissões, check-ins, tarefas e taxas é **fictício** e serve para demonstrar como um dashboard poderia ser organizado.
2. Os relatórios do jogo descrevem decisões e ações dentro de uma simulação. Eles não são avaliações definitivas de competência ou desempenho profissional.
3. Os ganhos esperados — como menos retrabalho, menor sobrecarga ou adaptação mais rápida — ainda precisam ser medidos em um piloto com uma empresa.
4. Os relatórios são armazenados no navegador (`localStorage`) e podem ser exportados/importados em JSON. Não há sincronização entre dispositivos.
5. A rota separada do Supervisor Dashboard é apenas uma escolha de navegação. **Uma URL não divulgada não é controle de acesso.**
6. O projeto não implementa autenticação, autorização por perfil, backend, banco central, isolamento entre empresas ou trilhas de auditoria.

Antes de qualquer uso com dados reais, será necessário implementar controles de acesso, governança, segurança, retenção e exclusão de dados, além de avaliar as obrigações aplicáveis da LGPD.

## Documentação complementar

- [Arquitetura](docs/ARCHITECTURE.md)
- [Dados, privacidade e limitações](docs/DATA-AND-PRIVACY.md)
- [Roteiro de demonstração](docs/DEMO-SCRIPT.md)
- [Resumo para portfólio](docs/PORTFOLIO-PITCH.md)
- [Roadmap](docs/ROADMAP.md)
- [Metadados sugeridos para o GitHub](docs/PORTFOLIO-METADATA.md)
- [Checklist de autoria e licença](docs/OWNERSHIP-AND-LICENSE.md)
- [Histórico de desenvolvimento](docs/history/)

## Créditos, autoria e licença

Antes de tornar o repositório público, confirme a titularidade do código, conteúdo, marca e materiais visuais com todas as pessoas que contribuíram para o projeto. Registre corretamente as contribuições individuais e verifique as licenças de quaisquer recursos de terceiros.

**Licença ainda não definida.** Este repositório não concede, por enquanto, uma licença de uso, modificação ou redistribuição. Não adicione uma licença open-source sem autorização de todos os titulares.

---

**THE FIRST DAY** · Protótipo de onboarding gamificado e People Experience.
