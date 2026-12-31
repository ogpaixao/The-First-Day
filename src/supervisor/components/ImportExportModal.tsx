import { useState } from "react";
import type { HrReport } from "../../game/state";
import { parseReportPayload, safeCsvCell } from "../adapter";

export const ImportExportModal = ({ reports, onImport, onClose }: { reports: HrReport[]; onImport: (data: HrReport[]) => void; onClose: () => void }) => {
  const [jsonInput, setJsonInput] = useState("");
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const processText = (raw: string) => {
    const result = parseReportPayload(raw);
    if (result.reports.length) {
      onImport(result.reports);
      setFeedback({ kind: result.errors.length ? "error" : "success", text: `${result.reports.length} relatório(s) válido(s) importado(s). ${result.errors.join(" ")}` });
      setJsonInput("");
    } else {
      setFeedback({ kind: "error", text: result.errors.join(" ") || "Nenhum relatório reconhecido." });
    }
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    const allReports: HrReport[] = [];
    const errors: string[] = [];
    for (const file of Array.from(files)) {
      try {
        const result = parseReportPayload(await file.text());
        allReports.push(...result.reports);
        errors.push(...result.errors.map((error) => `${file.name}: ${error}`));
      } catch {
        errors.push(`${file.name}: não foi possível ler o arquivo.`);
      }
    }
    if (allReports.length) onImport(allReports);
    setFeedback({ kind: allReports.length ? (errors.length ? "error" : "success") : "error", text: `${allReports.length} relatório(s) válido(s) importado(s). ${errors.join(" ")}`.trim() });
    setBusy(false);
  };

  const download = (content: string, mime: string, filename: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const exportCsv = () => {
    const headers = ["Código da sessão", "Identificador", "Início", "Conclusão", "Duração (segundos)", "Pessoas conhecidas", "Pistas descobertas", "Missões concluídas", "Total de missões", "Cultura (%)", "Conexões (%)", "Colaboração (%)", "Desafio (%)", "Evento do cliente"];
    const rows = reports.map((report) => [report.reportId, report.participantLabel ?? "Não informado", report.startedAt ?? "", report.completedAt ?? "", report.durationSeconds ?? "", report.pessoasConhecidas, report.pistasDescobertas, report.missoesConcluidas, report.totalMissoes, report.indicadores.cultura, report.indicadores.conexoes, report.indicadores.colaboracao, report.desafioScore, report.eventoClienteResolvido ? "Sim" : "Não"]);
    const csv = [headers, ...rows].map((row) => row.map(safeCsvCell).join(",")).join("\r\n");
    download(`\uFEFF${csv}`, "text/csv;charset=utf-8", `os-estagiarios-turma-${Date.now()}.csv`);
  };

  const exportJson = () => download(JSON.stringify(reports.filter((report) => !report.modoDemonstracao), null, 2), "application/json", `os-estagiarios-relatorios-${Date.now()}.json`);

  return <div className="sv-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="sv-import-modal" role="dialog" aria-modal="true" aria-labelledby="sv-import-title">
      <header className="sv-modal-header"><div><p className="sv-eyebrow">DADOS DA EXPERIÊNCIA</p><h2 id="sv-import-title">Importar e exportar</h2><p>Use o JSON gerado na tela final de Os Estagiários.</p></div><button className="sv-icon-button" onClick={onClose} aria-label="Fechar">×</button></header>
      <div className="sv-import-content">
        <label className="sv-upload-zone"><input type="file" accept="application/json,.json" multiple onChange={(event) => { void handleFiles(event.target.files); event.currentTarget.value = ""; }}/><span className="sv-upload-icon">↑</span><b>{busy ? "Lendo arquivos…" : "Selecionar arquivos JSON"}</b><small>Você pode importar vários relatórios de uma vez.</small></label>
        <div className="sv-or-divider"><span>ou cole o conteúdo</span></div>
        <label className="sv-json-label" htmlFor="sv-json-input">JSON do relatório</label><textarea id="sv-json-input" value={jsonInput} onChange={(event) => setJsonInput(event.target.value)} placeholder={'Cole aqui o JSON copiado da tela final do jogo…'} rows={8}/>
        {feedback && <div className={`sv-import-feedback ${feedback.kind}`} role="status">{feedback.text}</div>}
        <button className="sv-button sv-button-primary sv-full-button" disabled={!jsonInput.trim()} onClick={() => processText(jsonInput)}>Validar e importar JSON</button>
        <div className="sv-export-row"><div><b>Exportar dados da turma</b><small>{reports.filter((report) => !report.modoDemonstracao).length} relatório(s) real(is) disponíveis</small></div><div className="sv-export-actions"><button className="sv-button sv-button-secondary" onClick={exportJson}>Baixar JSON</button><button className="sv-button sv-button-secondary" onClick={exportCsv}>Baixar CSV</button></div></div>
        <p className="sv-privacy-note">Os arquivos são processados neste navegador. Esta versão de demonstração não envia os dados a um servidor e não substitui autenticação, controle de acesso ou armazenamento corporativo seguro.</p>
      </div>
    </section>
  </div>;
};
