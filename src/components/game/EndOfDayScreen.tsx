import { Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import type { HrReport } from "../../game/state";
import type { DaySummary, NpcInfo, RenderAvatar, Stat } from "../../game/types";
import { saveGameReport } from "../../game/reportStorage";

export interface EndOfDayScreenProps {
  summary: DaySummary;
  report?: HrReport;
  npcs: NpcInfo[];
  renderAvatar: RenderAvatar;
  onReplay: () => void;
  onContinue: () => void;
}

const STATS: { key: Stat; label: string; color: string }[] = [
  { key: "cultura", label: "Cultura", color: "#1CB0F6" },
  { key: "conexoes", label: "Conexões", color: "#FF9600" },
  { key: "colaboracao", label: "Colaboração", color: "#CE82FF" },
];
const CONFETTI = ["#58CC02", "#1CB0F6", "#FFC800", "#FF4B4B", "#CE82FF"];
const RING = 2 * Math.PI * 34;

export default function EndOfDayScreen({ summary, report, npcs, renderAvatar, onReplay, onContinue }: EndOfDayScreenProps) {
  const [shown, setShown] = useState(0);
  const [copied, setCopied] = useState(false);
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (report) saveGameReport(report);
  }, [report]);

  useEffect(() => {
    const t = setTimeout(() => setGo(true), 150);
    let n = 0;
    const iv = setInterval(() => {
      n += 1;
      setShown(Math.min(n, summary.metCount));
      if (n >= summary.metCount) clearInterval(iv);
    }, 280);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
    };
  }, [summary.metCount]);

  const avg = (summary.stats.cultura + summary.stats.conexoes + summary.stats.colaboracao + summary.challengeScore) / 4;
  const verdict =
    avg >= 80
      ? "Você já pensa como dono do time. Bem-vindo(a)!"
      : avg >= 50
        ? "Bom começo! Falta ganhar confiança para perguntar e propor."
        : "A primeira semana é de aprender. Jogue de novo e descubra as melhores respostas.";
  const byId = new Map(npcs.map((n) => [n.id, n]));
  const copy = () => {
    const p = navigator.clipboard?.writeText(JSON.stringify(report, null, 2));
    if (p) p.then(() => setCopied(true)).catch(() => setCopied(false));
  };
  const downloadJson = () => {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `os-estagiarios-${report.reportId}.json`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <main className="end">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, background: CONFETTI[i % 5], animationDuration: `${3.2 + (i % 5) * 0.5}s`, animationDelay: `${(i % 8) * 0.35}s` }} />
        ))}
      </div>

      <section className="end-card">
        <h1>Fim do primeiro dia</h1>
        <div className="reveal" aria-live="polite">
          <div className="big-count">{shown}</div>
          <p>de {summary.totalNpcs} pessoas conhecidas</p>
        </div>
      </section>

      <section className="end-card">
        <h2>O que você perdeu</h2>
        {summary.missed.length === 0 ? (
          <div className="ring-wrap">
            <Trophy size={40} strokeWidth={2.5} color="#E5B400" />
            <p>Você conversou com todo mundo.</p>
          </div>
        ) : (
          <div className="list" style={{ padding: 0 }}>
            {summary.missed.map((m) => {
              const n = byId.get(m.npcId);
              if (!n) return null;
              return (
                <div className="card" key={m.npcId}>
                  <div className="card-av" style={{ background: `${n.color}26` }}>
                    {renderAvatar(n.id, "happy", 52)}
                  </div>
                  <div>
                    <b>{n.name}</b>
                    <p>{m.teaser}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="end-card">
        <h2>Seu dia em números</h2>
        {STATS.map((s) => (
          <div className="stat" key={s.key}>
            <div>
              <span>{s.label}</span>
              <span>{summary.stats[s.key]}%</span>
            </div>
            <div className="bar">
              <i style={{ width: go ? `${summary.stats[s.key]}%` : 0, background: s.color }} />
            </div>
          </div>
        ))}
        <div className="ring-wrap">
          <svg className="ring" width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="34" fill="none" stroke="#E5E5EA" strokeWidth="10" />
            <circle
              cx="42"
              cy="42"
              r="34"
              fill="none"
              stroke="#58CC02"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={RING}
              strokeDashoffset={go ? RING * (1 - summary.challengeScore / 100) : RING}
              transform="rotate(-90 42 42)"
            />
            <text x="42" y="48" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1C1C1E">
              {summary.challengeScore}
            </text>
          </svg>
          <p>
            <b>Desafio em equipe</b>
            <br />
            {verdict}
          </p>
        </div>
      </section>

      {report && (
        <section className="end-card">
          <h2>Visão do RH</h2>
          <div className="kpis">
            <div className="kpi">
              <b>
                {report.pessoasConhecidas}/{report.totalPessoas}
              </b>
              <span>pessoas na rede inicial</span>
            </div>
            <div className="kpi">
              <b>{report.primeiraConversaAs ?? "—"}</b>
              <span>primeira conversa do dia</span>
            </div>
            <div className="kpi">
              <b>
                {report.respostasAlinhadas}/{report.totalConversas}
              </b>
              <span>respostas alinhadas à cultura</span>
            </div>
            <div className="kpi">
              <b>{report.codigosAprendidos}</b>
              <span>códigos da cultura aprendidos</span>
            </div>
            <div className="kpi">
              <b>{report.pistasDescobertas}/{report.pistasTotal}</b>
              <span>pistas descobertas</span>
            </div>
            <div className="kpi">
              <b>{report.objetosExplorados}/{report.totalObjetos}</b>
              <span>objetos explorados</span>
            </div>
            <div className="kpi">
              <b>{report.missoesConcluidas}/{report.totalMissoes}</b>
              <span>missões concluídas</span>
            </div>
            <div className="kpi">
              <b>{report.eventoClienteResolvido ? report.decisaoEvento === "verify" ? "Validação" : report.decisaoEvento === "clarify" ? "Esclarecimento" : "Promessa" : "—"}</b>
              <span>decisão ao cliente · {report.eventoClienteResolvido ? `${report.pontosEvento}/3` : "não realizada"}</span>
            </div>
          </div>
          <div className="end-report-actions">
            <button className="btn btn-blue" onClick={copy}>
              {copied ? "Relatório copiado" : "Copiar relatório"}
            </button>
            <button className="btn btn-outline" onClick={downloadJson}>Baixar JSON</button>
          </div>
        </section>
      )}

      <section className="end-card end-next-chapter-card">
        <div className="end-next-chapter-copy"><span>PRÓXIMA ETAPA</span><b>Uma nova fase começa daqui a alguns meses.</b><small>Conheça melhor as pessoas da Aurora e prepare sua rede para o fechamento do mês.</small></div>
        <div className="end-next-chapter-actions">
          <button className="btn btn-green" onClick={onContinue}>Conhecer minha rede <span aria-hidden="true">→</span></button>
          <button className="btn btn-outline" onClick={onReplay}>Jogar primeira fase novamente</button>
        </div>
      </section>
    </main>
  );
}
