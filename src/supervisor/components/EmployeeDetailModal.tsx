import type { HrReport } from "../../game/state";
import { formatDate, formatDuration, getReportLabel } from "../adapter";

export const EmployeeDetailModal = ({ report, onClose }: { report: HrReport; onClose: () => void }) => {
  const recommendations: string[] = [];
  const pendingMissions = report.missoes.filter((mission) => !mission.concluida).map((mission) => mission.titulo);
  if (report.pessoasConhecidas < report.totalPessoas) recommendations.push(`Apresentar as pessoas e áreas que não apareceram nesta sessão (${report.totalPessoas - report.pessoasConhecidas} contato(s) não realizado(s)).`);
  if (pendingMissions.length) recommendations.push(`Oferecer continuidade opcional para as missões pendentes: ${pendingMissions.join(", ")}.`);
  if (report.desafioScore < 70 && report.decisoesDesafio.length) recommendations.push("Revisar com o colaborador os feedbacks das decisões da reunião e discutir alternativas possíveis.");
  if (!report.eventoClienteResolvido) recommendations.push("Revisitar o cenário de alinhamento com o cliente e conversar sobre como responder a uma solicitação urgente.");
  if (report.fechamentoMes && !report.fechamentoMes.targetHit) recommendations.push("Revisar as oportunidades do fechamento: observar quais decisões ficaram em validação e quais áreas internas poderiam ter sido envolvidas mais cedo.");
  if (!recommendations.length) recommendations.push("O relatório não aponta etapas pendentes específicas. Uma conversa de acompanhamento pode confirmar como foi a experiência.");

  const events = [
    ...(report.startedAt ? [{ date: report.startedAt, title: "Experiência iniciada", detail: "Início da jornada de onboarding." }] : []),
    ...report.decisoesDialogo.map((decision, index) => ({ date: null, title: `Conversa ${index + 1}: ${decision.npcId}`, detail: `${decision.escolha || "Resposta registrada"} ${decision.feedback ? `— ${decision.feedback}` : decision.correta ? "(resposta alinhada ao conteúdo)" : "(resposta alternativa)"}` })),
    ...report.pistas.map((clue) => ({ date: null, title: `Pista: ${clue.titulo}`, detail: `Descoberta em ${clue.fonte}.` })),
    ...report.decisoesDesafio.map((decision, index) => ({ date: null, title: `Decisão da reunião ${index + 1}`, detail: `${decision.escolha} (${decision.pontos} pontos). ${decision.feedback}` })),
    ...(report.eventoClienteResolvido ? [{ date: null, title: "Evento do cliente resolvido", detail: `${report.decisaoEventoTexto ?? report.decisaoEvento ?? "Escolha não informada"}. ${report.feedbackEvento ?? ""} Pontuação: ${report.pontosEvento}/3.` }] : []),
    ...(report.completedAt ? [{ date: report.completedAt, title: "Experiência concluída", detail: `Duração registrada: ${formatDuration(report.durationSeconds)}.` }] : []),
    ...(report.fechamentoMes?.attempts.flatMap((attempt) => [
      { date: report.fechamentoMes?.completedAt ?? null, title: `${attempt.dayLabel}: ${attempt.accountName}`, detail: `${attempt.status === "signed" ? `Contrato assinado: ${new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(attempt.closedValue)}` : attempt.status === "validation" ? "Negociação em validação" : "Oportunidade permaneceu no pipeline"}. ${attempt.feedback}` },
      ...(attempt.questionAnswers ?? []).map((answer) => ({ date: null, title: `${attempt.accountName} · ${answer.questionTitle}`, detail: `${answer.choiceText} (${answer.score}/${answer.maxScore}). ${answer.feedback}` })),
    ]) ?? []),
  ];

  return <div className="sv-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="sv-detail-modal" role="dialog" aria-modal="true" aria-labelledby="sv-detail-title">
      <header className="sv-modal-header"><div><p className="sv-eyebrow">DETALHE DA SESSÃO</p><h2 id="sv-detail-title">{getReportLabel(report)}</h2><p>{report.reportId}</p></div><button className="sv-icon-button" onClick={onClose} aria-label="Fechar">×</button></header>
      <div className="sv-detail-summary"><div><span>Início</span><b>{formatDate(report.startedAt)}</b></div><div><span>Duração</span><b>{formatDuration(report.durationSeconds)}</b></div><div><span>Pessoas conhecidas</span><b>{report.pessoasConhecidas}/{report.totalPessoas}</b></div><div><span>Missões</span><b>{report.missoesConcluidas}/{report.totalMissoes}</b></div></div>
      {report.fechamentoMes && <article className="sv-panel sv-month-close-summary"><div className="sv-panel-heading"><div><h3>Fase 2 · Fechamento do mês</h3><p>Desempenho observado no cenário comercial fictício.</p></div><span className="sv-soft-label">{report.fechamentoMes.targetHit ? "Meta atingida" : "Meta não atingida"}</span></div><div className="sv-detail-summary"><div><span>Meta</span><b>{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(report.fechamentoMes.targetAcv)}</b></div><div><span>Novos contratos</span><b>{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(report.fechamentoMes.closedValue)}</b></div><div><span>Fechamento</span><b>{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(report.fechamentoMes.bookedAfter)}</b></div><div><span>Conexões mobilizadas</span><b>{report.fechamentoMes.connectionsAdded.length}</b></div><div><span>Perguntas respondidas</span><b>{report.fechamentoMes.answeredCount ?? report.fechamentoMes.attempts.reduce((sum, attempt) => sum + (attempt.questionAnswers?.length ?? 0), 0)}</b></div></div></article>}
      <div className="sv-detail-grid">
        <article className="sv-panel"><h3>Linha do tempo e evidências</h3>{events.length ? <ol className="sv-timeline">{events.map((item, index) => <li key={`${item.title}-${index}`}><span className="sv-timeline-dot"/><div><b>{item.title}</b>{item.date && <time>{formatDate(item.date)}</time>}<p>{item.detail}</p></div></li>)}</ol> : <p className="sv-empty-inline">Este relatório não contém eventos detalhados.</p>}</article>
        <div className="sv-detail-side">
          <article className="sv-panel"><h3>Indicadores observados</h3>{Object.entries({ Cultura: report.indicadores.cultura, Conexões: report.indicadores.conexoes, Colaboração: report.indicadores.colaboracao }).map(([label, value]) => <div className="sv-detail-metric" key={label}><div><span>{label}</span><b>{value}%</b></div><div className="sv-meter"><i style={{ width: `${value}%` }} /></div></div>)}</article>
          <article className="sv-panel"><h3>Pontos para acompanhamento</h3><ul className="sv-recommendations">{recommendations.map((recommendation) => <li key={recommendation}>{recommendation}</li>)}</ul><small>Recomendações orientativas baseadas apenas nos dados desta simulação.</small></article>
        </div>
      </div>
      <footer className="sv-modal-footer"><button className="sv-button sv-button-primary" onClick={onClose}>Fechar perfil</button></footer>
    </section>
  </div>;
};
