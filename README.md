# THE FIRST DAY

**O melhor trajeto para seu onboarding e seus primeiros dias.**

THE FIRST DAY é um protótipo de plataforma de onboarding corporativo que combina uma jornada gamificada para novos colaboradores com um painel de acompanhamento para RH e liderança.

![THE FIRST DAY — Onboarding & People Experience](docs/assets/portfolio-banner.svg)

> **Status:** protótipo de portfólio e demonstração. Não é um produto pronto para produção e não possui backend, autenticação ou integração com sistemas corporativos.

## Problema

Os primeiros dias em uma empresa podem ser marcados por pouca socialização, falta de orientação e acompanhamento, dificuldade para saber a quem recorrer e adaptação pouco estruturada.

THE FIRST DAY explora uma experiência guiada, social e interativa para ajudar novos colaboradores a conhecer pessoas, processos e expectativas — enquanto oferece ao RH uma visão organizada das etapas de onboarding.

## Experiências incluídas

### 1. Primeira semana — Os Estagiários
- Cutscene de recepção: Bia dá boas-vindas e apresenta a prancheta de objetivos.
- Escritório 2D top-down com personagens e objetos interativos.
- Nove funcionários fictícios, com perfis, trajetórias e conexões profissionais.
- Missões, pistas, caderneta de conhecimentos e desafios em equipe.
- Evento surpresa com solicitação de cliente e decisão sob pressão.

### 2. Rede da Aurora
- Diretório de nove perfis profissionais totalmente fictícios.
- Consulta de trajetória, competências, curiosidades e conexões entre colegas.
- Construção de uma rede de apoio para a etapa seguinte.

Os perfis são criações narrativas do projeto. Não representam pessoas reais e não reproduzem perfis do LinkedIn.

### 3. Fechamento do mês
- Segunda fase narrativa com três dias úteis restantes para uma meta comercial ambiciosa.
- Três contas B2B fictícias: LumePlay, Banco Horizonte e Rede Prisma.
- Quinze decisões — cinco por oportunidade — com feedback e consequências.
- Registro das respostas e do resultado simulado no relatório da experiência.

Nomes de empresas, contratos, valores, metas e resultados são fictícios.

### 4. Supervisor Dashboard
Painel administrativo independente, com áreas para:
- Visão geral de admissões, jornadas, tarefas, treinamentos e feedbacks.
- Socialização: buddy, primeiro contato e conexões entre áreas.
- Acompanhamento de responsáveis, prazos e pendências.
- Adaptação: check-ins demonstrativos D+7, D+15 e D+30.
- Impacto operacional: plano de medição de retrabalho, horas de acompanhamento, tempo até autonomia, dúvidas recorrentes e retenção.
- Importação e consulta dos relatórios JSON gerados pelas sessões do jogo.

O painel separa dados corporativos demonstrativos dos dados de sessão efetivamente exportados pelo jogo.

## Stack técnica

- React 18, TypeScript e Vite.
- Lucide React.
- CSS responsivo e SVG.
- localStorage para persistência local de relatórios.

## Executar localmente

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
npm run build
npm run preview
```

Para testar em celular na mesma rede Wi-Fi:

```bash
npm run dev:mobile
```

## Estrutura

```text
src/
├── App.tsx
├── brand/                 # Marca, HUD e tela inicial
├── components/game/       # Cutscenes, diálogos, missões e desafios
├── game/                  # Estado, conteúdo, regras e mundo
│   └── world/              # Mapa e renderização top-down
└── supervisor/            # Dashboard e componentes administrativos

docs/                      # Arquitetura, privacidade, pitch e roadmap
.github/workflows/         # Build automatizado
```

## Integridade dos dados e limitações

- Os dados de 42 admissões, tarefas, check-ins e taxas do dashboard são **fictícios e demonstrativos**.
- Os relatórios do jogo descrevem ações em uma simulação; não são avaliações definitivas de competência ou desempenho profissional.
- Redução de retrabalho, sobrecarga e tempo de adaptação são impactos esperados que ainda precisam ser medidos em um piloto.
- Os relatórios ficam no navegador (localStorage) e podem ser exportados/importados em JSON.
- A rota separada do dashboard não é um controle de acesso.
- Não há backend, autenticação, autorização por perfil, isolamento entre empresas ou trilha de auditoria.

Antes de usar dados reais, serão necessários controles de acesso, segurança, governança e avaliação das obrigações aplicáveis da LGPD.

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Dados, privacidade e limitações](docs/DATA-AND-PRIVACY.md)
- [Roteiro de demonstração](docs/DEMO-SCRIPT.md)
- [Resumo para portfólio](docs/PORTFOLIO-PITCH.md)
- [Roadmap](docs/ROADMAP.md)
- [Checklist de autoria e licença](docs/OWNERSHIP-AND-LICENSE.md)
- [Histórico de desenvolvimento](docs/history/)

## Créditos, autoria e licença

Antes da publicação pública, confirme a titularidade do código, conteúdo, marca e materiais visuais com todas as pessoas que contribuíram. Registre corretamente as contribuições e verifique as licenças dos recursos de terceiros.

**Nenhuma licença open-source foi atribuída.** A publicação deste repositório não concede direitos de reutilização, modificação ou redistribuição além dos previstos pela legislação aplicável e pelos direitos dos titulares.

---

**THE FIRST DAY** · Protótipo de onboarding gamificado e People Experience.
