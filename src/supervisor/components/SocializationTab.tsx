import { demoSocializationByArea, demoCorporateSummary } from "../demoCorporateData";

export const SocializationTab = () => {
  const s = demoCorporateSummary;
  return <section className="sv-enterprise-section">
    <div className="sv-section-heading"><div><p className="sv-eyebrow">PROBLEMA 01 · FALTA DE SOCIALIZAÇÃO</p><h2>Integração e conexões</h2><p>Visibilidade sobre os primeiros vínculos, pessoas de referência e interação entre áreas.</p></div><span className="sv-sample-pill">Dataset demonstrativo</span></div>
    <div className="sv-enterprise-kpis sv-enterprise-kpis-compact">
      <article className="sv-enterprise-kpi"><span>Buddy atribuído</span><strong>{s.buddyAssigned}/{s.employees}</strong><small>{s.buddyAssignmentRate}% dos novos colaboradores</small></article>
      <article className="sv-enterprise-kpi"><span>Primeiro contato no D+1</span><strong>{s.firstDayConnection}/{s.employees}</strong><small>{s.firstDayConnectionRate}% registraram interação</small></article>
      <article className="sv-enterprise-kpi"><span>Sem buddy registrado</span><strong>{s.employees - s.buddyAssigned}</strong><small>Fila sugerida para acompanhamento</small></article>
      <article className="sv-enterprise-kpi"><span>Conexão entre áreas</span><strong>62%</strong><small>Indicador fictício do ciclo</small></article>
    </div>
    <article className="sv-panel">
      <div className="sv-panel-heading"><div><h3>Conexões por departamento</h3><p>Distribuição das interações registradas no ciclo demonstrativo.</p></div><span className="sv-soft-label">42 admissões</span></div>
      <div className="sv-table-scroll"><table className="sv-table sv-corporate-table"><thead><tr><th>DEPARTAMENTO</th><th>ADMISSÕES</th><th>BUDDY ATRIBUÍDO</th><th>CONTATO NO D+1</th><th>CONEXÃO ENTRE ÁREAS</th></tr></thead><tbody>{demoSocializationByArea.map((row) => <tr key={row.area}><td><b>{row.area}</b></td><td>{row.people}</td><td>{row.buddy}/{row.people} <small>{Math.round(row.buddy / row.people * 100)}%</small></td><td>{row.firstDay}/{row.people} <small>{Math.round(row.firstDay / row.people * 100)}%</small></td><td>{row.crossArea}/{row.people} <small>{Math.round(row.crossArea / row.people * 100)}%</small></td></tr>)}</tbody></table></div>
    </article>
    <div className="sv-enterprise-grid sv-enterprise-grid-two">
      <article className="sv-panel"><h3>O que este painel ajuda a identificar</h3><ul className="sv-clean-list"><li>Quem ainda não tem uma pessoa de referência atribuída.</li><li>Em quais áreas o primeiro contato está acontecendo depois do prazo definido.</li><li>Se o onboarding está promovendo conexões além da equipe direta.</li></ul></article>
      <article className="sv-panel"><h3>Como a THE FIRST DAY contribui</h3><ul className="sv-clean-list"><li>Missões que incentivam conversas contextualizadas.</li><li>Personagens e situações que simulam interações reais entre colegas.</li><li>Rede profissional navegável para ajudar a descobrir quem procurar.</li></ul></article>
    </div>
    <div className="sv-enterprise-footnote">Não classificamos timidez nem inferimos traços de personalidade. Podemos acompanhar apenas participação voluntária, atribuição de buddy e contatos efetivamente registrados.</div>
  </section>;
};
