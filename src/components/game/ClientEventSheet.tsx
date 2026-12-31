import { AlertTriangle, CheckCircle2, Clock, MessageSquare, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { CLIENT_EVENT_CHOICES } from "../../game/experience";

interface ClientEventSheetProps {
  knownClueIds: string[];
  onResolve: (choiceId: string) => void;
  onClose: () => void;
}

export default function ClientEventSheet({ knownClueIds, onResolve, onClose }: ClientEventSheetProps) {
  const [seconds, setSeconds] = useState(30);
  const [picked, setPicked] = useState<string | null>(null);
  const hasTechnicalContext = knownClueIds.includes("technical-feasibility");
  const selected = CLIENT_EVENT_CHOICES.find((choice) => choice.id === picked);

  useEffect(() => {
    if (picked) return;
    const timer = window.setInterval(() => setSeconds((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [picked]);

  useEffect(() => {
    if (!picked && seconds === 0) {
      setPicked("clarify");
      onResolve("clarify");
    }
  }, [seconds, picked, onResolve]);

  const choose = (choiceId: string) => {
    if (picked) return;
    setPicked(choiceId);
    onResolve(choiceId);
  };

  const feedback = picked === "verify"
    ? hasTechnicalContext
      ? CLIENT_EVENT_CHOICES[1].feedbackWithClue
      : CLIENT_EVENT_CHOICES[1].feedbackWithoutClue
    : picked === "promise"
      ? CLIENT_EVENT_CHOICES[0].feedback
      : CLIENT_EVENT_CHOICES[2].feedback;

  return (
    <>
      <div className="scrim" />
      <section className="sheet experience-sheet event-sheet" role="dialog" aria-modal="true" aria-label="Mensagem urgente do cliente">
        <div className="handle" />
        <div className="event-topline">
          <span><AlertTriangle size={14} /> DEMANDA DO CLIENTE</span>
          {!picked && <span className="event-timer"><Clock size={14} /> {seconds}s</span>}
        </div>
        <div className="event-heading">
          <div className="event-icon"><MessageSquare size={23} /></div>
          <div><small>O CLIENTE VOLTOU</small><h2>Precisamos confirmar o prazo.</h2></div>
        </div>
        <blockquote className="event-message">“Pessoal, surgiu uma dúvida sobre o prazo de entrega. Conseguimos garantir essa proposta sem comprometer a qualidade?”</blockquote>
        {!picked ? (
          <>
            <p className="event-question">Como você responde?</p>
            <div className="event-choices">
              {CLIENT_EVENT_CHOICES.map((choice, index) => (
                <button className="event-choice" key={choice.id} onClick={() => choose(choice.id)}>
                  <span className="event-choice-number">{index + 1}</span>
                  <span><b>{choice.title}</b><small>{choice.detail}</small></span>
                </button>
              ))}
            </div>
            {hasTechnicalContext && <div className="event-context"><ShieldCheck size={16} /> Você já conversou com Téo e descobriu como validar a viabilidade técnica.</div>}
          </>
        ) : (
          <div className="event-result" role="status">
            <div className="event-result-icon"><CheckCircle2 size={22} /></div>
            <div>
              <small>RESPOSTA ENVIADA</small>
              <b>{selected?.title}</b>
              <p>{feedback}</p>
            </div>
            <button className="btn btn-green" onClick={onClose}>Voltar ao escritório</button>
          </div>
        )}
      </section>
    </>
  );
}
