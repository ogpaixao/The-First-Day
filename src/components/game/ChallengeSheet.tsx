import { Check, Lock, Users, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sfx } from "../../game/audio";
import type { ChallengeChoice, ChallengeRound, NpcInfo, RenderAvatar } from "../../game/types";
import { CLUES, isChallengeChoiceUnlocked } from "../../game/experience";

export interface ChallengeSheetProps {
  title: string;
  round: ChallengeRound;
  roundIndex: number;
  roundsTotal: number;
  knownNpcIds: string[];
  knownClueIds: string[];
  npcs: NpcInfo[];
  renderAvatar: RenderAvatar;
  onChoose: (choiceId: string) => void;
  onNext: () => void;
}

/** Use key={round.id} no pai para reiniciar o estado a cada rodada. */
export default function ChallengeSheet({ title, round, roundIndex, roundsTotal, knownNpcIds, knownClueIds, npcs, renderAvatar, onChoose, onNext }: ChallengeSheetProps) {
  const [picked, setPicked] = useState<ChallengeChoice | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const isLocked = (c: ChallengeChoice) => !isChallengeChoiceUnlocked(c, knownNpcIds, knownClueIds);
  const helperOf = (c: ChallengeChoice) => {
    const id = c.requiresAnyOf?.find((x) => knownNpcIds.includes(x));
    return npcs.find((n) => n.id === id);
  };
  const clueHelperOf = (c: ChallengeChoice) => {
    const id = c.requiresCluesAnyOf?.find((x) => knownClueIds.includes(x));
    return id ? CLUES[id] : undefined;
  };

  const pick = (c: ChallengeChoice) => {
    if (picked) return;
    if (isLocked(c)) {
      sfx.play("locked");
      return;
    }
    setPicked(c);
    sfx.play(c.points >= 2 ? "correct" : "wrong");
    try {
      navigator.vibrate?.(c.points >= 2 ? 10 : [10, 40, 10]);
    } catch {
      /* sem vibração neste aparelho */
    }
    onChoose(c.id);
  };

  useEffect(() => {
    ref.current?.focus();
    sfx.play("open");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const idx = Number(e.key) - 1;
      if (!picked && idx >= 0 && idx < round.choices.length) pick(round.choices[idx]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const good = (picked?.points ?? 0) >= 2;
  const last = roundIndex + 1 >= roundsTotal;

  return (
    <>
      <div className="scrim" />
      <div ref={ref} className="sheet" role="dialog" aria-modal="true" aria-label="Desafio em equipe" tabIndex={-1}>
        <div className="handle" />
        <div className="ch-head">
          <div className="ch-ic">
            <Users size={22} strokeWidth={2.5} color="#fff" />
          </div>
          <div>
            <small>Desafio em equipe</small>
            <b>{title}</b>
          </div>
        </div>
        <div className="steps" aria-label={`Etapa ${roundIndex + 1} de ${roundsTotal}`}>
          {Array.from({ length: roundsTotal }, (_, k) => (
            <i key={k} className={k <= roundIndex ? "on" : ""} />
          ))}
        </div>
        <div className="question">{round.prompt}</div>

        {!picked && (
          <div className="choices">
            {round.choices.map((c, idx) => {
              const locked = isLocked(c);
              const helper = !locked ? helperOf(c) : undefined;
              const clueHelper = !locked ? clueHelperOf(c) : undefined;
              const missingClueId = c.requiresCluesAnyOf?.find((id) => !knownClueIds.includes(id));
              const missingClue = missingClueId ? CLUES[missingClueId] : undefined;
              return (
                <button key={c.id} className={`choice${locked ? " locked" : ""}`} aria-disabled={locked} onClick={() => pick(c)}>
                  <span className="key">{locked ? <Lock size={16} strokeWidth={2.8} /> : idx + 1}</span>
                  <span>
                    {c.text}
                    {locked && <span className="sub">{missingClue ? c.requiresAnyOf ? `Converse com alguém do time ou investigue: ${missingClue.title}.` : `Investigue: ${missingClue.title}.` : "Converse com alguém do time que possa ajudar nessa decisão."}</span>}
                    {helper && (
                      <span className="chip">
                        <span className="chip-av">{renderAvatar(helper.id, "happy", 22)}</span>
                        com ajuda de {helper.name}
                      </span>
                    )}
                    {clueHelper && <span className="chip clue-chip"><span className="chip-av">✦</span> pista: {clueHelper.title}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {picked && (
          <>
            <div className={`choice picked-${good ? "ok" : "err"}`}>
              <span className="key">{good ? <Check size={16} strokeWidth={3.5} /> : <X size={16} strokeWidth={3.5} />}</span>
              <span>{picked.text}</span>
            </div>
            <div className={`feedback ${good ? "ok" : "err"}`} role="status">
              <h3>
                {good ? <Check size={22} strokeWidth={3.5} /> : <X size={22} strokeWidth={3.5} />}
                {good ? "Boa decisão!" : "Dá para melhorar"}
              </h3>
              <p>{picked.feedback}</p>
              <button className={`btn ${good ? "btn-green" : "btn-red"}`} onClick={onNext}>
                {last ? "Ver como foi o dia" : "Continuar"}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
