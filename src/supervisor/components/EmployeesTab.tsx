import { useMemo, useState } from "react";
import type { HrReport } from "../../game/state";
import { formatDate, getProgress, getReportLabel } from "../adapter";
import { EmployeeDetailModal } from "./EmployeeDetailModal";

export const EmployeesTab = ({ reports }: { reports: HrReport[] }) => {
  const [selectedReport, setSelectedReport] = useState<HrReport | null>(null);
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => reports.filter((report) => `${getReportLabel(report)} ${report.reportId}`.toLowerCase().includes(query.toLowerCase())), [reports, query]);

  return <section className="sv-employees">
    <div className="sv-section-heading"><div><p className="sv-eyebrow">REGISTROS IMPORTADOS</p><h2>Sessões e colaboradores</h2><p>Use um identificador interno opcional para relacionar a sessão ao cadastro da empresa.</p></div><span className="sv-sample-pill">{filtered.length} registros</span></div>
    <div className="sv-table-panel"><div className="sv-table-toolbar"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por identificador ou código" aria-label="Buscar colaborador"/><span>Os relatórios representam sessões concluídas, pois são gerados na tela final do jogo.</span></div>
      <div className="sv-table-scroll"><table className="sv-table"><thead><tr><th>IDENTIFICADOR</th><th>DATA DA SESSÃO</th><th>CONTATOS</th><th>PISTAS</th><th>MISSÕES</th><th>DESAFIO</th><th/></tr></thead><tbody>
        {filtered.map((report) => <tr key={report.reportId}><td><b>{getReportLabel(report)}</b><small>{report.reportId}{report.modoDemonstracao ? " · DEMONSTRAÇÃO" : ""}</small></td><td>{formatDate(report.completedAt ?? report.startedAt)}</td><td>{report.pessoasConhecidas}/{report.totalPessoas}</td><td>{report.pistasDescobertas}/{report.pistasTotal}</td><td><span className="sv-progress-cell">{getProgress(report)}%</span><small>{report.missoesConcluidas}/{report.totalMissoes} concluídas</small></td><td>{report.desafioScore}%</td><td><button className="sv-button sv-button-small sv-button-secondary" onClick={() => setSelectedReport(report)}>Ver detalhes</button></td></tr>)}
        {!filtered.length && <tr><td colSpan={7} className="sv-empty-table">Nenhuma sessão corresponde à busca.</td></tr>}
      </tbody></table></div>
    </div>
    {selectedReport && <EmployeeDetailModal report={selectedReport} onClose={() => setSelectedReport(null)} />}
  </section>;
};
