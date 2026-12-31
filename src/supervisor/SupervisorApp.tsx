import { useEffect, useMemo, useState } from "react";
import type { HrReport } from "../game/state";
import { readStoredReports, saveImportedReports } from "../game/reportStorage";
import { mockReports } from "./mockData";
import { ImportExportModal } from "./components/ImportExportModal";
import { EnterpriseOverviewTab } from "./components/EnterpriseOverviewTab";
import { SocializationTab } from "./components/SocializationTab";
import { FollowUpTab } from "./components/FollowUpTab";
import { AdaptationTab } from "./components/AdaptationTab";
import { ImpactTab } from "./components/ImpactTab";
import { GameDataTab } from "./components/GameDataTab";
import "./supervisor.css";

type Tab = "overview" | "socialization" | "followup" | "adaptation" | "impact" | "game";

export const SupervisorApp = () => {
  const [realReports, setRealReports] = useState<HrReport[]>(() => readStoredReports());
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const reports = useMemo(() => realReports.length ? realReports : mockReports, [realReports]);
  const isGameDemo = realReports.length === 0;

  useEffect(() => {
    try { window.localStorage.setItem("os-estagiarios:supervisor-last-opened", new Date().toISOString()); }
    catch { setStorageWarning(true); }
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    return () => { robots.remove(); };
  }, []);

  const handleImport = (newReports: HrReport[]) => setRealReports(saveImportedReports(newReports));
  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Visão geral" },
    { id: "socialization", label: "Socialização" },
    { id: "followup", label: "Acompanhamento" },
    { id: "adaptation", label: "Adaptação" },
    { id: "impact", label: "Impacto operacional" },
    { id: "game", label: "Dados do jogo" },
  ];

  return <div className="supervisor-container">
    <header className="sv-header">
      <a className="sv-brand" href="/" aria-label="Voltar à experiência"><span className="sv-brand-mark">TFD</span><span><b>THE FIRST DAY</b><small>PEOPLE EXPERIENCE WORKSPACE</small></span></a>
      <div className="sv-header-right"><span className="sv-environment">AMBIENTE DE DEMONSTRAÇÃO</span><button className="sv-button sv-button-secondary" onClick={() => setIsImportOpen(true)}>Importar dados do jogo</button><a className="sv-button sv-button-primary" href="/">Voltar à experiência ↗</a></div>
    </header>
    <main className="sv-main">
      <div className="sv-page-title"><div><p className="sv-eyebrow">PEOPLE EXPERIENCE / ONBOARDING INTELLIGENCE</p><h1>O melhor trajeto para seu onboarding e seus primeiros dias.</h1><p>Acompanhe socialização, orientação, adaptação e os pontos de apoio nos primeiros dias.</p></div><div className="sv-data-state"><i className="demo"/>Dados corporativos demonstrativos</div></div>
      <div className="sv-notice sv-enterprise-notice"><b>Base demonstrativa.</b> As tabelas corporativas usam dados fictícios para ilustrar como uma empresa poderia acompanhar o onboarding. Os relatórios reais do jogo ficam separados em “Dados do jogo”.</div>
      {storageWarning && <div className="sv-notice"><b>Armazenamento local indisponível.</b> Os relatórios importados permanecem apenas em memória. Exporte os dados antes de fechar a página.</div>}
      <nav className="sv-tabs sv-enterprise-tabs" aria-label="Seções do painel">{tabs.map((tab) => <button key={tab.id} className={activeTab === tab.id ? "active" : ""} onClick={() => setActiveTab(tab.id)}>{tab.label}{tab.id === "game" && <span>{reports.length}</span>}</button>)}</nav>
      <div className="sv-content">
        {activeTab === "overview" && <EnterpriseOverviewTab/>}
        {activeTab === "socialization" && <SocializationTab/>}
        {activeTab === "followup" && <FollowUpTab/>}
        {activeTab === "adaptation" && <AdaptationTab/>}
        {activeTab === "impact" && <ImpactTab/>}
        {activeTab === "game" && <GameDataTab reports={reports}/>}
      </div>
      <footer className="sv-footer"><span>THE FIRST DAY · PEOPLE EXPERIENCE</span><span>Dados demonstrativos não equivalem a resultados comprovados nem a avaliação de desempenho profissional.</span></footer>
    </main>
    {isImportOpen && <ImportExportModal reports={reports} onImport={handleImport} onClose={() => setIsImportOpen(false)}/>}
    {isGameDemo && <div className="sv-data-source-floating">Sessões do jogo: demonstração · importe JSON para visualizar resultados registrados</div>}
  </div>;
};
