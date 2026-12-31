import { Check, Lightbulb, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sfx } from "../../game/audio";
import type { Choice, Conversation, Expression, NpcInfo, RenderAvatar } from "../../game/types";
import type { ClueDefinition } from "../../game/experience";

export interface DialogueSheetProps {
  npc: NpcInfo;
  conversation: Conversation;
  done: boolean;
  renderAvatar: RenderAvatar;
  clueReward?: ClueDefinition;
  onAnswer: (choiceId: string) => void;
  onClose: () => void;
}

type Phase = "lines" | "question" | "feedback" | "done";


export default function DialogueSheet({ npc, conversation, done, renderAvatar, clueReward, onAnswer, onClose }: DialogueSheetProps) {
  const [phase, setPhase] = useState<Phase>(done ? "done" : "lines");
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<Choice | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus();
    sfx.play("open");
  }, []);

  const best = conversation.choices.find((c) => c.correct);

  const choose = (c: Choice | undefined) => {
    if (!c || picked) return;
    setPicked(c);
    setPhase("feedback");
    sfx.play(c.correct ? "correct" : "wrong");
    try {
      navigator.vibrate?.(c.correct ? 10 : [10, 40, 10]);
    } catch {
      /* sem vibração neste aparelho */
    }
    onAnswer(c.id);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === "question" && (e.key === "1" || e.key === "2" || e.key === "3")) choose(conversation.choices[Number(e.key) - 1]);
      if (e.key === "Escape" && phase === "done") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  let expr: Expression = "neutral";
  if (phase === "lines") expr = conversation.lines[i]?.expression ?? "neutral";
  else if (phase === "feedback") expr = picked?.correct ? "happy" : "awkward";
  else if (phase === "done") expr = "happy";

  const next = () => {
    sfx.play("tap");
    if (i + 1 < conversation.lines.length) setI(i + 1);
    else setPhase("question");
  };

  return (
    <>
      <div className="scrim" onClick={phase === "done" ? onClose : undefined} />
      <div ref={ref} className="sheet" role="dialog" aria-modal="true" aria-label={`Conversa com ${npc.name}`} tabIndex={-1}>
        <div className="handle" />
        <div className="dlg-head">
          <div className="dlg-avatar" style={{ background: `${npc.color}26` }}>
            {renderAvatar(npc.id, expr, 72)}
          </div>
          <div>
            <div className="dlg-name">{npc.name}</div>
            <div className="dlg-role">{npc.role}</div>
          </div>
        </div>

        {phase === "lines" && (
          <>
            <div className="bubble" key={i}>
              {conversation.lines[i]?.text}
            </div>
            <div className="dots">
              {conversation.lines.map((_, k) => (
                <span key={k} className={`dot${k === i ? " on" : ""}`} />
              ))}
            </div>
            <button className="btn btn-blue" onClick={next}>
              Continuar
            </button>
          </>
        )}

        {phase === "question" && (
          <>
            <div className="question">{conversation.question}</div>
            <div className="choices">
              {conversation.choices.map((c, idx) => (
                <button key={c.id} className="choice" onClick={() => choose(c)}>
                  <span className="key">{idx + 1}</span>
                  <span>{c.text}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {phase === "feedback" && picked && (
          <>
            <div className={`choice picked-${picked.correct ? "ok" : "err"}`}>
              <span className="key">{picked.correct ? <Check size={16} strokeWidth={3.5} /> : <X size={16} strokeWidth={3.5} />}</span>
              <span>{picked.text}</span>
            </div>
            <div className={`feedback ${picked.correct ? "ok" : "err"}`} role="status">
              <h3>
                {picked.correct ? <Check size={22} strokeWidth={3.5} /> : <X size={22} strokeWidth={3.5} />}
                {picked.correct ? "Isso aí!" : "Quase!"}
              </h3>
              {!picked.correct && best && <p className="best">Melhor resposta: {picked.bestAnswer ?? best.text}</p>}
              <p>{picked.feedback}</p>
              {clueReward && (
                <div className="dialogue-clue-reward">
                  <div><Lightbulb size={17} /></div>
                  <span><small>NOVO CONHECIMENTO NA CADERNETA</small><b>{clueReward.title}</b><em>{clueReward.summary}</em></span>
                </div>
              )}
              <button className={`btn ${picked.correct ? "btn-green" : "btn-red"}`} onClick={onClose}>
                Continuar
              </button>
            </div>
          </>
        )}

        {phase === "done" && (
          <>
            <div className="bubble">{conversation.doneLine}</div>
            <div style={{ height: 14 }} />
            <button className="btn btn-blue" onClick={onClose}>
              Fechar
            </button>
          </>
        )}
      </div>
    </>
  );
}
