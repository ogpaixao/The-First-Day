# Supervisor Dashboard V1 — Os Estagiários

## O que foi integrado

O módulo do Gemini foi aproveitado como ponto de partida visual e estrutural, mas seus tipos e cálculos foram adaptados ao relatório que o jogo efetivamente produz.

### Acesso

- Jogo: `/`
- Painel do supervisor: `/aurora-backoffice-7f3c9a`
- Não há link para o painel em nenhuma tela da jornada do colaborador. O endereço deve ser digitado diretamente por quem administra a demonstração.

### Fluxo de dados

1. Na seleção de avatar, o colaborador pode informar um identificador interno opcional (por exemplo, `COLAB-024`). Não é necessário informar nome ou dado pessoal.
2. Ao iniciar, o jogo cria um código único de sessão e registra o horário de início.
3. Durante a experiência, o jogo registra escolhas de diálogo, pistas, objetos, decisões das três rodadas e decisão do evento do cliente.
4. Ao concluir a reunião, o relatório recebe horário de conclusão e duração aproximada da sessão.
5. A tela final salva automaticamente o relatório no `localStorage` do mesmo navegador/origem. Também oferece copiar e baixar o JSON.
6. O painel lê os relatórios salvos localmente e permite importar um ou vários arquivos JSON de outros dispositivos. A rota não aparece como link na interface do colaborador e recebe a instrução `noindex, nofollow`; isso não substitui autenticação.

## Métricas reais disponíveis na V1

- Pessoas conhecidas / total de NPCs.
- Respostas alinhadas / conversas realizadas.
- Códigos culturais registrados.
- Indicadores já existentes no jogo: cultura, conexões e colaboração.
- Pontuação do desafio e decisões escolhidas nas três rodadas.
- Missões concluídas e progresso de cada missão.
- Pistas descobertas e suas fontes.
- Objetos explorados.
- Evento do cliente: conclusão, escolha, feedback e pontuação.
- Horário de início, conclusão, duração e identificador da sessão.

O dashboard **não** exibe pontuações de comunicação, adaptabilidade, resolução de problemas ou feedback como competências medidas, pois o jogo ainda não calcula essas dimensões de forma válida. Também não atribui departamento quando essa informação não é coletada.

## Funcionalidades do painel

- Visão geral com médias calculadas a partir dos relatórios carregados.
- Mapa de aprendizagem baseado exclusivamente nos três indicadores do jogo e em dados de pistas/missões.
- Busca de sessões por identificador.
- Detalhe individual com evidências, escolhas, pistas, decisões e recomendações orientativas.
- Importação por colagem de JSON ou múltiplos arquivos `.json`.
- Normalização de relatórios antigos emitidos pelo jogo, quando preservam o contrato-base do RH.
- Exportação de CSV (com proteção contra fórmulas em células) e JSON.
- Persistência local e deduplicação por `reportId`.
- Dados fictícios de demonstração claramente sinalizados, exibidos apenas quando ainda não há relatórios reais.

## Testar em apresentação

### Mesmo navegador

1. Abra o jogo e conclua uma partida.
2. Informe um identificador interno opcional na seleção de avatar.
3. Na tela final, clique em **Abrir painel do supervisor**.
4. O painel deve carregar automaticamente a sessão salva no navegador.

### Importar de outro aparelho ou navegador

1. Na tela final do jogo, clique em **Baixar JSON** ou **Copiar relatório**.
2. No painel, clique em **Importar dados**.
3. Selecione um ou vários arquivos JSON ou cole o conteúdo copiado.
4. Os relatórios reais substituem os cartões demonstrativos na visualização.

### Exportação

Na janela **Importar dados**, use **Baixar CSV** para planilha ou **Baixar JSON** para exportar o conjunto de relatórios reais carregados.

## Limitações conhecidas

- O `localStorage` é local ao navegador, dispositivo e origem. Não sincroniza automaticamente entre pessoas ou dispositivos.
- Esta versão não tem backend, autenticação, perfis de acesso, isolamento entre empresas ou banco corporativo.
- O identificador do colaborador é opcional e informado no próprio dispositivo; o produto ainda não valida a identidade em um diretório de RH.
- Dados demonstrativos são fictícios e devem ser removidos/substituídos antes de qualquer análise real.
- As métricas representam evidências de uma simulação curta, não uma avaliação definitiva de competência ou desempenho profissional.
- Para operação B2B, a próxima fase deverá implementar autenticação, tenant/empresa, persistência central, consentimento/base legal e política de retenção conforme LGPD.

## Decisões de integração

- Não foi copiado o modelo de seis competências do Gemini porque essas dimensões não existem no relatório real do jogo.
- O painel usa `HrReport` do jogo como contrato-base.
- O dashboard foi adicionado como módulo independente em `src/supervisor/` e selecionado pela rota interna `/aurora-backoffice-7f3c9a`, sem link visível no jogo. O caminho oculto não substitui autenticação ou autorização.
- O jogo foi mantido no caminho raiz, preservando mapa, cutscene, diálogos, desafios e mecânicas atuais.
