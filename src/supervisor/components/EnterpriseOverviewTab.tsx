import { demoCorporateSummary, demoFollowUpRows, demoTaskTrainingSummary, demoSupportSignals } from "../demoCorporateData";

const pct = (value: number, total: number) => total ? Math.round((value / total) * 100) : 0;

export const EnterpriseOverviewTab = () => {
  const s = demoCorporateSummary;
  const cards = [
    { label: "Novos colaboradores", value: String(s.employees), helper: "Admissões no ciclo demonstrativo" },
    { label: "Jornada da 1ª semana", value: `${s.firstWeekCompletionRate}%`, helper: `${s.firstWeekCompleted} de ${s.employees} concluíram o checklist` },
    { label: "Buddy / pessoa de referência", value: `${s.buddyAssignmentRate}%`, helper: `${s.buddyAssigned} de ${s.employees} com vínculo registrado` },
    { label: "Treinamentos concluídos", value: `${s.trainingCompletionRate}%`, helper: `${s.trainingCompleted} de ${s.trainingAssigned} atividades` },
    { label: "Feedbacks registrados", value: `${s.feedbackRate}%`, helper: `${s.feedbackRegistered} de ${s.feedbackExpected} previstos` },
    { label: "Acompanhamentos pendentes", value: String(s.pendingFollowUps), helper: "Itens que exigem atenção da equipe" },
  ];

  return <section className="sv-enterprise-overview">
    <div className="sv-demo-banner"><span className="sv-demo-banner-tag">DEMONSTRAÇÃO</span><div><b>Dataset corporativo fictício para apresentação</b><p>Os números abaixo simulam tabelas que poderiam existir em uma operação de RH. Não são resultados medidos pela THE FIRST DAY.</p></div><span className="sv-demo-cohort">{s.cohortLabel}</span></div>
    <div className="sv-problem-ribbon"><span>DESAFIOS QUE A JORNADA AJUDA A ACOMPANHAR</span><div><b>Socialização inicial</b><b>Orientação e acompanhamento</b><b>Adaptação aos primeiros dias</b><b>Participação voluntária</b></div></div>
    <div className="sv-enterprise-kpis">{cards.map((card) => <article className="sv-enterprise-kpi" key={card.label}><span>{card.label}</span><strong>{card.value}</strong><small>{card.helper}</small></article>)}</div>

    <div className="sv-enterprise-grid sv-enterprise-grid-main">
      <article className="sv-panel">
        <div className="sv-panel-heading"><div><h3>Jornada de integração</h3><p>Visão sintética das etapas acompanhadas pelo RH.</p></div><span className="sv-soft-label">Ciclo atual</span></div>
        <div className="sv-journey-steps">
          {[
            { label: "Admissão e acessos", done: 40, total: 42, note: "Preparação inicial" },
            { label: "Primeiro contato com a equipe", done: 34, total: 42, note: "Socialização" },
            { label: "Treinamentos iniciais", done: 36, total: 42, note: "Orientação" },
            { label: "Check-in com liderança", done: 29, total: 42, note: "Acompanhamento" },
            { label: "Plano de 30 dias", done: 9, total: 22, note: "Adaptação" },
          ].map((step, index) => <div className="sv-journey-step" key={step.label}><div className="sv-journey-index">0{index + 1}</div><div className="sv-journey-copy"><div><b>{step.label}</b><span>{step.note}</span></div><div className="sv-journey-bar"><i style={{ width: `${pct(step.done, step.total)}%` }}/></div></div><strong>{step.done}/{step.total}</strong></div>)}
        </div>
      </article>
      <article className="sv-panel">
        <div className="sv-panel-heading"><div><h3>Sinais para acompanhamento</h3><p>Filas de trabalho que pedem atenção.</p></div><span className="sv-soft-label">{demoSupportSignals.reduce((a, b) => a + b.count, 0)} ocorrências</span></div>
        <div className="sv-signal-list">{demoSupportSignals.map((item) => <div className="sv-signal-row" key={item.signal}><div><b>{item.signal}</b><p>{item.recommended}</p></div><strong>{item.count}</strong></div>)}</div>
        <div className="sv-panel-foot">Sinais operacionais fictícios; recomendações de apoio, não avaliações individuais.</div>
      </article>
    </div>

    <div className="sv-platform-pillars">
      <div><span className="sv-pillar-number">01</span><b>Missões adaptadas</b><p>Objetivos e trilhas organizados conforme a jornada e o contexto da empresa.</p></div>
      <div><span className="sv-pillar-number">02</span><b>Desafios interativos</b><p>Situações práticas para experimentar decisões, processos e prioridades.</p></div>
      <div><span className="sv-pillar-number">03</span><b>Socialização guiada</b><p>Interações contextualizadas com colegas e pessoas de referência.</p></div>
      <div><span className="sv-pillar-number">04</span><b>Personalização por empresa</b><p>Conteúdos, personagens, linguagem e processos adaptáveis a cada segmento.</p></div>
    </div>

    <div className="sv-enterprise-grid">
      <article className="sv-panel">
        <div className="sv-panel-heading"><div><h3>Tarefas, treinamentos e feedbacks</h3><p>Conclusão por tipo de atividade.</p></div></div>
        <div className="sv-table-scroll"><table className="sv-table sv-corporate-table"><thead><tr><th>ATIVIDADE</th><th>TIPO</th><th>CONCLUÍDAS</th><th>PENDÊNCIAS</th><th>RESPONSÁVEL</th></tr></thead><tbody>{demoTaskTrainingSummary.map((row) => <tr key={row.name}><td><b>{row.name}</b></td><td>{row.category}</td><td>{row.completed}/{row.assigned} <small>{pct(row.completed, row.assigned)}%</small></td><td><span className={row.overdue > 4 ? "sv-status-warn" : "sv-status-neutral"}>{row.overdue}</span></td><td>{row.owner}</td></tr>)}</tbody></table></div>
      </article>
      <article className="sv-panel">
        <div className="sv-panel-heading"><div><h3>Próximos itens</h3><p>Exemplo de fila de acompanhamento.</p></div></div>
        <div className="sv-mini-followups">{demoFollowUpRows.slice(0, 5).map((row) => <div className="sv-mini-followup" key={row.code + row.task}><div><b>{row.task}</b><span>{row.code} · {row.area} · {row.due}</span></div><em className={row.status === "Atrasado" ? "late" : row.status === "Concluído" ? "done" : "pending"}>{row.status}</em></div>)}</div>
      </article>
    </div>
    <div className="sv-enterprise-footnote">A plataforma demonstra como organizar tarefas, treinamentos, socialização e feedbacks. Para medir redução de retrabalho ou sobrecarga, é necessário estabelecer uma linha de base e acompanhar dados reais em um piloto.</div>
  </section>;
};
