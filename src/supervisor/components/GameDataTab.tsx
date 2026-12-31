import { useState } from "react";
import type { HrReport } from "../../game/state";
import { OverviewTab } from "./OverviewTab";
import { LearningMapTab } from "./LearningMapTab";
import { EmployeesTab } from "./EmployeesTab";

export const GameDataTab = ({ reports }: { reports: HrReport[] }) => {
  const [subTab, setSubTab] = useState<"summary" | "learning" | "sessions">("summary");
  return <section className="sv-enterprise-section">
    <div className="sv-section-heading"><div><p className="sv-eyebrow">DADOS REGISTRADOS PELA EXPERIÊNCIA</p><h2>THE FIRST DAY · sessões do jogo</h2><p>Esta área contém somente eventos e indicadores efetivamente registrados nos relatórios importados.</p></div><span className="sv-sample-pill">{reports.length} relatório(s)</span></div>
    <nav className="sv-subtabs"><button className={subTab === "summary" ? "active" : ""} onClick={() => setSubTab("summary")}>Resumo das sessões</button><button className={subTab === "learning" ? "active" : ""} onClick={() => setSubTab("learning")}>Evidências de aprendizagem</button><button className={subTab === "sessions" ? "active" : ""} onClick={() => setSubTab("sessions")}>Sessões e detalhes</button></nav>
    <div className="sv-game-data-content">{subTab === "summary" && <OverviewTab reports={reports}/ >}{subTab === "learning" && <LearningMapTab reports={reports}/ >}{subTab === "sessions" && <EmployeesTab reports={reports}/ >}</div>
    <div className="sv-enterprise-footnote">Não misturamos dados demonstrativos do painel corporativo com os resultados reais das simulações. Importe relatórios na opção “Importar dados” para atualizar esta área.</div>
  </section>;
};
