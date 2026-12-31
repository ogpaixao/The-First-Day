import type { HrReport } from "../../game/state";

export const LearningMapTab = ({ reports }: { reports: HrReport[] }) => {
  const total = reports.length;
  const mean = (key: "cultura" | "conexoes" | "colaboracao") => total ? Math.round(reports.reduce((sum, report) => sum + report.indicadores[key], 0) / total) : 0;
  const dimensions = [
    { key: "cultura" as const, label: "Cultura", text: "Indicador de respostas e interações relacionadas aos códigos da empresa.", evidence: "Indicador cultura no relatório do jogo" },
    { key: "conexoes" as const, label: "Conexões", text: "Indicador de contatos e construção da rede inicial.", evidence: "Indicador conexões no relatório do jogo" },
    { key: "colaboracao" as const, label: "Colaboração", text: "Indicador de escolhas alinhadas à cooperação e ao trabalho em equipe.", evidence: "Indicador colaboração no relatório do jogo" },
  ];
  const averageClues = total ? (reports.reduce((sum, report) => sum + report.pistasDescobertas, 0) / total).toFixed(1) : "0";
  const averageMissions = total ? (reports.reduce((sum, report) => sum + report.missoesConcluidas, 0) / total).toFixed(1) : "0";

  return <section className="sv-learning">
    <div className="sv-section-heading"><div><p className="sv-eyebrow">EVIDÊNCIAS DE APRENDIZAGEM</p><h2>Mapa de aprendizagem</h2><p>Somente dimensões que o jogo registra atualmente são exibidas como indicadores.</p></div></div>
    <div className="sv-learning-grid">
      {dimensions.map((dimension) => {
        const value = mean(dimension.key);
        return <article className="sv-panel sv-learning-card" key={dimension.key}><div className="sv-learning-card-top"><span>{dimension.label}</span><strong>{value}%</strong></div><div className="sv-meter sv-meter-large"><i style={{ width: `${value}%` }} /></div><p>{dimension.text}</p><small>Fonte: {dimension.evidence} · {total} sessões</small></article>;
      })}
    </div>
    <div className="sv-learning-grid sv-learning-secondary">
      <article className="sv-panel"><span className="sv-kpi-label">Pistas descobertas</span><strong className="sv-secondary-value">{averageClues}</strong><p>Média de pistas por sessão, entre até 15 disponíveis.</p></article>
      <article className="sv-panel"><span className="sv-kpi-label">Missões concluídas</span><strong className="sv-secondary-value">{averageMissions}</strong><p>Média de missões concluídas, entre até 7 disponíveis.</p></article>
    </div>
    <div className="sv-integrity-note"><b>Como interpretar:</b> estes dados descrevem ações e escolhas feitas em uma simulação curta. Não são testes psicométricos, diagnóstico de competências nem previsão de desempenho profissional.</div>
  </section>;
};
