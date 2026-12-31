import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Building2, CalendarClock, Check, CircleAlert, Download, Handshake, LockKeyhole, ShieldCheck, Sparkles, Target, TrendingUp, Users, ClipboardCheck } from "lucide-react";
import { EMPLOYEE_BY_ID } from "../../game/employeeProfiles";
import type { MonthCloseAnswer, MonthCloseAttempt, MonthCloseReport } from "../../game/monthClose";
import { MONTH_CLOSE_QUESTION_COUNT, MONTH_CLOSE_SCENARIOS } from "../../game/monthCloseQuestions";
import type { MonthCloseChoice } from "../../game/monthCloseQuestions";
import type { HrReport } from "../../game/state";

const TARGET_ACV = 2_400_000;
const BOOKED_BEFORE = 1_860_000;
const GAP = TARGET_ACV - BOOKED_BEFORE;
const QUESTIONS_PER_ACCOUNT = 5;
const money = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);

function isSupported(accountId: string, connectedIds: string[]) {
  const scenario = MONTH_CLOSE_SCENARIOS.find((item) => item.accountId === accountId);
  if (!scenario) return { ok: false, matches: [] as string[], missing: [] as string[] };
  const matches = scenario.contactRule.ids.filter((id) => connectedIds.includes(id));
  const missing = scenario.contactRule.ids.filter((id) => !connectedIds.includes(id));
  return {
    ok: scenario.contactRule.mode === "all" ? matches.length === scenario.contactRule.ids.length : matches.length > 0,
    matches,
    missing,
  };
}

function getDealStatus(score: number, supportOk: boolean): MonthCloseAttempt["status"] {
  if (score >= 8 && supportOk) return "signed";
  if (score >= 6) return "validation";
  return "pipeline";
}

export default function MonthClosePhase({ connectedIds, baseReport, onComplete, onRestart }: { connectedIds: string[]; baseReport: HrReport; onComplete: (report: MonthCloseReport) => void; onRestart: () => void }) {
  const [screen, setScreen] = useState<"intro" | "question" | "answer-feedback" | "deal-feedback" | "result">("intro");
  const [dayIndex, setDayIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentAnswers, setCurrentAnswers] = useState<MonthCloseAnswer[]>([]);
  const [attempts, setAttempts] = useState<MonthCloseAttempt[]>([]);
  const [lastAnswer, setLastAnswer] = useState<MonthCloseAnswer | null>(null);
  const [lastAttempt, setLastAttempt] = useState<MonthCloseAttempt | null>(null);
  const [outcome, setOutcome] = useState<MonthCloseReport | null>(null);

  const scenario = MONTH_CLOSE_SCENARIOS[dayIndex];
  const question = scenario?.questions[questionIndex];
  const closedValueSoFar = attempts.reduce((total, attempt) => total + attempt.closedValue, 0);
  const currentBooked = BOOKED_BEFORE + closedValueSoFar;
  const currentGap = Math.max(0, TARGET_ACV - currentBooked);
  const currentScore = currentAnswers.reduce((total, answer) => total + answer.score, 0);
  const globalQuestionNumber = dayIndex * QUESTIONS_PER_ACCOUNT + questionIndex + 1;
  const reportWithPhase = useMemo(() => outcome ? { ...baseReport, fechamentoMes: outcome } : baseReport, [baseReport, outcome]);

  const buildAttempt = (answers: MonthCloseAnswer[]): MonthCloseAttempt => {
    const support = isSupported(scenario.accountId, connectedIds);
    const score = answers.reduce((sum, answer) => sum + answer.score, 0);
    const maxScore = answers.reduce((sum, answer) => sum + answer.maxScore, 0);
    const status = getDealStatus(score, support.ok);
    const closedValue = status === "signed" ? scenario.value : 0;
    const used = support.matches.map((id) => EMPLOYEE_BY_ID[id]?.fullName ?? id);
    const missing = support.missing.map((id) => EMPLOYEE_BY_ID[id]?.fullName ?? id);
    let feedback = `Você marcou ${score} de ${maxScore} pontos nas cinco decisões. `;
    if (status === "signed") feedback += `A oportunidade foi assinada por ${money(closedValue)}. As escolhas foram consistentes e você envolveu as conexões necessárias.`;
    else if (status === "validation") feedback += support.ok
      ? "A negociação avançou, mas ainda precisa de validação. Revise os pontos em que a proposta ficou incompleta antes de contabilizar o contrato."
      : `A condução teve bons fundamentos, mas a oportunidade permanece em validação porque faltou envolver ${missing.join(" e ")}.`;
    else feedback += "A oportunidade permaneceu no pipeline. As decisões indicam pontos a esclarecer antes de assumir um compromisso comercial.";

    return {
      dayLabel: scenario.dayLabel,
      accountId: scenario.accountId,
      accountName: scenario.accountName,
      sector: scenario.sector,
      contractValue: scenario.value,
      choiceId: "multi-question-assessment",
      choiceText: `${score}/${maxScore} pontos em ${answers.length} perguntas`,
      status,
      closedValue,
      contactsUsed: used,
      feedback,
      score,
      maxScore,
      questionAnswers: answers,
    };
  };

  const choose = (choice: MonthCloseChoice) => {
    if (!question) return;
    const answer: MonthCloseAnswer = {
      questionId: question.id,
      questionTitle: question.title,
      dimension: question.dimension,
      choiceId: choice.id,
      choiceText: choice.title,
      score: choice.score,
      maxScore: 2,
      feedback: choice.feedback,
    };
    const updatedAnswers = [...currentAnswers, answer];
    setCurrentAnswers(updatedAnswers);
    setLastAnswer(answer);

    if (updatedAnswers.length === scenario.questions.length) {
      const attempt = buildAttempt(updatedAnswers);
      setLastAttempt(attempt);
      setAttempts((current) => [...current, attempt]);
      setScreen("deal-feedback");
    } else {
      setScreen("answer-feedback");
    }
  };

  const advanceQuestion = () => {
    if (questionIndex < scenario.questions.length - 1) setQuestionIndex((current) => current + 1);
    setScreen("question");
  };

  const advanceAccount = () => {
    if (dayIndex < MONTH_CLOSE_SCENARIOS.length - 1) {
      setDayIndex((current) => current + 1);
      setQuestionIndex(0);
      setCurrentAnswers([]);
      setLastAnswer(null);
      setLastAttempt(null);
      setScreen("question");
      return;
    }

    const finalClosed = attempts.reduce((sum, attempt) => sum + attempt.closedValue, 0);
    const answered = attempts.reduce((sum, attempt) => sum + (attempt.questionAnswers?.length ?? 0), 0);
    const report: MonthCloseReport = {
      schemaVersion: 1,
      completedAt: new Date().toISOString(),
      targetAcv: TARGET_ACV,
      bookedBefore: BOOKED_BEFORE,
      gapBefore: GAP,
      closedValue: finalClosed,
      bookedAfter: BOOKED_BEFORE + finalClosed,
      targetHit: BOOKED_BEFORE + finalClosed >= TARGET_ACV,
      connectionsAdded: connectedIds,
      questionCount: MONTH_CLOSE_QUESTION_COUNT,
      answeredCount: answered,
      attempts,
    };
    setOutcome(report);
    onComplete(report);
    setScreen("result");
  };

  const downloadFullReport = () => {
    if (!outcome) return;
    const blob = new Blob([JSON.stringify(reportWithPhase, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `os-estagiarios-${baseReport.reportId}-jornada-completa.json`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const renderAccountProgress = () => <div className="month-days-progress">{MONTH_CLOSE_SCENARIOS.map((item, index) => <div key={item.dayLabel} className={index <= dayIndex ? "is-active" : ""}><span>{item.dayLabel}</span><i/></div>)}</div>;

  return (
    <main className="month-close-screen">
      <div className="chapter-shell month-close-shell">
        <header className="chapter-topbar"><div className="chapter-brand"><span className="chapter-brand-mark">A</span><span><b>AURORA</b><small>OPERAÇÕES COMERCIAIS</small></span></div><span className="month-close-label"><CalendarClock size={15}/> FECHAMENTO DO MÊS</span></header>

        {screen === "intro" && <section className="month-intro-layout">
          <div className="month-intro-copy"><p className="chapter-eyebrow"><Target size={14}/> NOVO CAPÍTULO · TRÊS DIAS ÚTEIS</p><h1>O mês ainda não acabou.<br/><em>Mas o prazo está.</em></h1><p className="chapter-lede">Três meses depois da sua chegada à Aurora, você foi convidado(a) a apoiar o time de Novos Negócios no fechamento do mês. A meta é grande. O trabalho não é vender a qualquer custo: é encontrar os clientes certos, envolver as pessoas certas e fechar o que a operação consegue entregar.</p><div className="month-intro-callout"><Sparkles size={18}/><span><b>Seu papel:</b> organizar contexto e conectar Comercial, Produto, Tecnologia e Customer Success para destravar três oportunidades enterprise.</span></div><div className="month-question-count"><ClipboardCheck size={17}/><span><b>15 decisões rápidas</b><small>5 perguntas por empresa · feedback imediato · cerca de 5 a 7 minutos</small></span></div><button className="chapter-primary-button" onClick={() => setScreen("question")}>Ver oportunidades <ArrowRight size={18}/></button></div>
          <div className="month-target-card"><div className="month-target-top"><span>META DO TIME · ACV ANUAL</span><span className="month-target-status"><i/> EM ABERTO</span></div><strong>{money(TARGET_ACV)}</strong><p>Novos contratos anuais assinados no mês</p><div className="month-target-bar"><i style={{ width: `${(BOOKED_BEFORE / TARGET_ACV) * 100}%` }}/></div><div className="month-target-numbers"><span><small>Já contratado</small><b>{money(BOOKED_BEFORE)}</b></span><span><small>Falta</small><b className="month-gap-value">{money(GAP)}</b></span></div><div className="month-target-foot"><LockKeyhole size={14}/> ACV = valor anual contratado, não receita mensal.</div></div>
          <div className="month-pipeline-preview"><div><span>PIPELINE PRIORITÁRIO</span><b>3 contas · 15 decisões</b></div>{MONTH_CLOSE_SCENARIOS.map((item) => <article key={item.accountId}><span className="month-company-logo" style={{ background: item.color }}>{item.logo}</span><span><b>{item.accountName}</b><small>{item.sector}</small></span><strong>{money(item.value)}</strong></article>)}</div>
        </section>}

        {screen === "question" && question && <section className="month-day-layout">
          <div className="month-day-main">
            {renderAccountProgress()}
            <div className="month-question-progress"><div><span>{scenario.dayLabel} · {scenario.accountName}</span><b>Pergunta {globalQuestionNumber} de {MONTH_CLOSE_QUESTION_COUNT}</b></div><div className="month-question-track"><i style={{ width: `${(globalQuestionNumber / MONTH_CLOSE_QUESTION_COUNT) * 100}%` }}/></div></div>
            <p className="chapter-eyebrow"><CalendarClock size={14}/> {scenario.dayTitle}</p>
            <article className="month-account-card"><div className="month-account-head"><span className="month-company-logo" style={{ background: scenario.color }}>{scenario.logo}</span><div><h2>{scenario.accountName}</h2><p>{scenario.sector}</p></div><strong>{money(scenario.value)}<small>ACV potencial</small></strong></div><p className="month-account-context">{scenario.context}</p><div className="month-objection"><span>O QUE O CLIENTE DISSE</span><p>{scenario.objection}</p></div></article>
            <div className="month-choice-heading"><span className="month-question-dimension">{question.dimension.toUpperCase()} · {questionIndex + 1}/{QUESTIONS_PER_ACCOUNT}</span><h2>{question.title}</h2><p>{question.prompt}</p></div>
            <p className="month-question-context">{question.context}</p>
            <div className="month-choice-list">{question.choices.map((choice, index) => <button className="month-choice" key={choice.id} onClick={() => choose(choice)}><span className="month-choice-index">{String.fromCharCode(65 + index)}</span><span><b>{choice.title}</b><small>{choice.detail}</small></span><ArrowRight size={17}/></button>)}</div>
          </div>
          <aside className="month-day-sidebar"><div className="month-mini-kpi"><span>CONTRATADO ATÉ AGORA</span><b>{money(currentBooked)}</b><div className="month-mini-progress"><i style={{ width: `${Math.min(100, currentBooked / TARGET_ACV * 100)}%` }}/></div><small>{Math.round(currentBooked / TARGET_ACV * 100)}% da meta</small></div><div className="month-mini-kpi month-mini-gap"><span>AINDA FALTA</span><b>{money(currentGap)}</b><small>Meta mensal: {money(TARGET_ACV)}</small></div><div className="month-mini-kpi"><span>SEU PROGRESSO NESTA CONTA</span><b>{currentScore}/{currentAnswers.length * 2}</b><small>{currentAnswers.length} de 5 perguntas respondidas</small></div><div className="month-support-box"><Users size={18}/><b>Sua rede de apoio</b><p>Você adicionou {connectedIds.length} conexões antes do fechamento.</p><div>{connectedIds.slice(0, 5).map((id) => <span key={id} title={EMPLOYEE_BY_ID[id]?.fullName}>{EMPLOYEE_BY_ID[id]?.fullName.split(" ")[0]}</span>)}{connectedIds.length > 5 && <span>+{connectedIds.length - 5}</span>}</div><small className="month-contact-rule">Para esta conta: {scenario.contactRule.label}</small></div><p className="month-sidebar-note"><ShieldCheck size={14}/> Fechar com responsabilidade vale mais do que prometer algo que a equipe não pode entregar.</p></aside>
        </section>}

        {screen === "answer-feedback" && lastAnswer && <section className="month-feedback-layout">
          <div className={`month-answer-score ${lastAnswer.score === 2 ? "good" : lastAnswer.score === 1 ? "partial" : "review"}`}>{lastAnswer.score}/2</div>
          <p className="chapter-eyebrow">RESPOSTA REGISTRADA · {lastAnswer.dimension.toUpperCase()}</p>
          <h1>{lastAnswer.score === 2 ? "Boa decisão." : lastAnswer.score === 1 ? "Há um ponto para complementar." : "Vale olhar por outro ângulo."}</h1>
          <p className="chapter-lede">{lastAnswer.feedback}</p>
          <div className="month-feedback-summary"><span><small>Empresa</small><b>{scenario.accountName}</b></span><span><small>Pergunta</small><b>{questionIndex + 1} de 5</b></span><span><small>Pontuação acumulada</small><b>{currentScore}/10</b></span></div>
          <button className="chapter-primary-button" onClick={advanceQuestion}>Continuar <ArrowRight size={18}/></button>
        </section>}

        {screen === "deal-feedback" && lastAttempt && <section className="month-feedback-layout">
          <div className={`month-feedback-icon ${lastAttempt.status}`}>{lastAttempt.status === "signed" ? <Handshake size={36}/> : lastAttempt.status === "validation" ? <CircleAlert size={36}/> : <TrendingUp size={36}/>}</div>
          <p className="chapter-eyebrow">{lastAttempt.dayLabel} · RESULTADO DA CONTA</p>
          <h1>{lastAttempt.status === "signed" ? "Contrato assinado!" : lastAttempt.status === "validation" ? "A negociação avançou." : "A oportunidade continua aberta."}</h1>
          <p className="chapter-lede">{lastAttempt.feedback}</p>
          <div className="month-account-score"><strong>{lastAttempt.score}/{lastAttempt.maxScore}</strong><span>pontos nas cinco decisões</span></div>
          <div className="month-feedback-summary"><span><small>Conta</small><b>{lastAttempt.accountName}</b></span><span><small>Valor contabilizado</small><b>{money(lastAttempt.closedValue)}</b></span><span><small>Contatos envolvidos</small><b>{lastAttempt.contactsUsed.length ? lastAttempt.contactsUsed.join(", ") : "Nenhum"}</b></span></div>
          <div className="month-answer-recap">{lastAttempt.questionAnswers?.map((answer) => <div key={answer.questionId}><span className={answer.score === 2 ? "good" : answer.score === 1 ? "partial" : "review"}>{answer.score}/2</span><p><b>{answer.questionTitle}</b><small>{answer.choiceText}</small></p></div>)}</div>
          <button className="chapter-primary-button" onClick={advanceAccount}>{dayIndex < MONTH_CLOSE_SCENARIOS.length - 1 ? "Avançar para o próximo dia" : "Fechar o mês"} <ArrowRight size={18}/></button>
        </section>}

        {screen === "result" && outcome && <section className="month-result-layout">
          <div className={`month-result-icon ${outcome.targetHit ? "is-hit" : ""}`}>{outcome.targetHit ? <BadgeCheck size={42}/> : <Target size={42}/>}</div>
          <p className="chapter-eyebrow">FECHAMENTO CONCLUÍDO · {outcome.answeredCount ?? MONTH_CLOSE_QUESTION_COUNT} DECISÕES REGISTRADAS</p>
          <h1>{outcome.targetHit ? "Meta alcançada. E sem atalhos." : "O mês fechou. O aprendizado continua."}</h1>
          <p className="chapter-lede">{outcome.targetHit ? `${outcome.attempts.filter((attempt) => attempt.status === "signed").length} oportunidades viraram contratos porque o time combinou contexto, validação e uma proposta viável.` : "Nem todas as oportunidades viraram contrato. O painel registra onde a negociação avançou e quais conexões ou validações poderiam ter ajudado."}</p>
          <div className="month-result-kpis"><div><span>Meta</span><b>{money(outcome.targetAcv)}</b></div><div><span>Antes do fechamento</span><b>{money(outcome.bookedBefore)}</b></div><div><span>Novos contratos</span><b>{money(outcome.closedValue)}</b></div><div className={outcome.targetHit ? "hit" : "gap"}><span>Fechamento do mês</span><b>{money(outcome.bookedAfter)}</b></div></div>
          <div className="month-final-progress"><div><span>Realização da meta</span><b>{Math.min(100, Math.round(outcome.bookedAfter / outcome.targetAcv * 100))}%</b></div><div className="month-target-bar"><i style={{ width: `${Math.min(100, outcome.bookedAfter / outcome.targetAcv * 100)}%` }}/></div></div>
          <div className="month-result-deals">{outcome.attempts.map((attempt) => <article key={attempt.accountId}><span className={`month-deal-status ${attempt.status}`}>{attempt.status === "signed" ? <Check size={13}/> : attempt.status === "validation" ? <CircleAlert size={13}/> : <TrendingUp size={13}/>}</span><div><b>{attempt.accountName}</b><small>{attempt.choiceText}</small></div><strong>{attempt.status === "signed" ? money(attempt.closedValue) : attempt.status === "validation" ? "Em validação" : "No pipeline"}</strong></article>)}</div>
          <div className="month-result-actions"><button className="chapter-primary-button" onClick={downloadFullReport}><Download size={17}/> Baixar relatório completo</button><button className="chapter-text-button" onClick={onRestart}>Voltar ao início</button></div>
        </section>}

        <div className="month-close-bottom-note"><Building2 size={14}/> Aurora, clientes, valores e resultados são fictícios e fazem parte do cenário de treinamento.</div>
      </div>
    </main>
  );
}
