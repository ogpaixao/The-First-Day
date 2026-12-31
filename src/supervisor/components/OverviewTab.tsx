import type { CSSProperties } from "react";
import type { HrReport } from "../../game/state";
import { formatDuration } from "../adapter";

export const OverviewTab = ({ reports }: { reports: HrReport[] }) => {
  const total = reports.length;
  const avg = (pick: (report: HrReport) => number) => total ? Math.round(reports.reduce((sum, report) => sum + pick(report), 0) / total) : 0;
  const durationReports = reports.filter((report) => report.durationSeconds !== null);
  const averageDuration = durationReports.length
    ? Math.round(durationReports.reduce((sum, report) => sum + (report.durationSeconds ?? 0), 0) / durationReports.length)
    : null;
  const eventResolved = reports.filter((report) => report.eventoClienteResolvido).length;
  const missionRate = reports.reduce((sum, report) => sum + (report.totalMissoes ? report.missoesConcluidas / report.totalMissoes : 0), 0);
  const monthCloseReports = reports.filter((report) => report.fechamentoMes);
  const monthCloseWins = monthCloseReports.filter((report) => report.fechamentoMes?.targetHit).length;
  const monthQuestionsAnswered = monthCloseReports.reduce((sum, report) => sum + (report.fechamentoMes?.answeredCount ?? report.fechamentoMes?.attempts.reduce((attemptSum, attempt) => attemptSum + (attempt.questionAnswers?.length ?? 0), 0) ?? 0), 0);
  const metrics = [
    { label: "Relatórios recebidos", value: String(total), helper: "Sessões importadas ou salvas neste navegador" },
    { label: "Pessoas conhecidas", value: `${avg((report) => report.pessoasConhecidas)}/${avg((report) => report.totalPessoas)}`, helper: "Média por sessão" },
    { label: "Missões concluídas", value: `${Math.round((missionRate / Math.max(1, total)) * 100)}%`, helper: "Média de conclusão das 7 missões" },
    { label: "Pistas descobertas", value: String(avg((report) => report.pistasDescobertas)), helper: "Média por sessão" },
    { label: "Evento do cliente", value: `${total ? Math.round((eventResolved / total) * 100) : 0}%`, helper: `${eventResolved} de ${total} sessões resolveram o evento` },
    { label: "Tempo de sessão", value: formatDuration(averageDuration), helper: `${durationReports.length} sessões com duração registrada` },
    { label: "Fase 2 · meta comercial", value: `${monthCloseReports.length ? Math.round(monthCloseWins / monthCloseReports.length * 100) : 0}%`, helper: `${monthCloseWins} de ${monthCloseReports.length} jornadas com fechamento registrado atingiram a meta fictícia` },
    { label: "Decisões no fechamento", value: String(monthQuestionsAnswered), helper: "Perguntas respondidas nas simulações comerciais" },
  ];

  return (
    <section className="sv-overview">
      <div className="sv-section-heading"><div><p className="sv-eyebrow">PANORAMA DA JORNADA</p><h2>Visão geral</h2><p>Indicadores observados diretamente nas simulações importadas.</p></div><span className="sv-sample-pill">{total} {total === 1 ? "relatório" : "relatórios"}</span></div>
      <div className="sv-kpi-grid">
        {metrics.map((metric) => <article className="sv-kpi" key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.helper}</small></article>)}
      </div>
      <div className="sv-overview-bottom">
        <article className="sv-panel sv-panel-wide">
          <div className="sv-panel-heading"><div><h3>Indicadores observados</h3><p>Médias dos percentuais registrados pelo jogo.</p></div><span className="sv-soft-label">Base: {total} sessões</span></div>
          {([
            ["Cultura", "cultura", "Relação com os princípios e códigos apresentados"],
            ["Conexões", "conexoes", "Construção da rede inicial de contatos"],
            ["Colaboração", "colaboracao", "Respostas alinhadas ao trabalho em equipe"],
          ] as const).map(([label, key, description]) => {
            const value = avg((report) => report.indicadores[key]);
            return <div className="sv-metric-row" key={key}><div className="sv-metric-copy"><b>{label}</b><span>{description}</span></div><div className="sv-meter"><i style={{ width: `${Math.min(100, value)}%` }} /></div><strong>{value}%</strong></div>;
          })}
        </article>
        <article className="sv-panel">
          <h3>Desafio em equipe</h3><p className="sv-panel-intro">Pontuação média nas três decisões da reunião. Não representa avaliação profissional.</p>
          <div className="sv-score-ring" style={{ ["--score" as string]: `${avg((report) => report.desafioScore)}%` } as CSSProperties}><div><strong>{avg((report) => report.desafioScore)}%</strong><span>Média do desafio</span></div></div>
          <div className="sv-panel-foot">Resultado observado durante a simulação.</div>
        </article>
      </div>
    </section>
  );
};
