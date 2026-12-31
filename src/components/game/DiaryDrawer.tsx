import { BookOpen, Lightbulb, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { fmtClock } from "../../game/format";
import type { DiaryEntry, NpcInfo, RenderAvatar } from "../../game/types";
import { CLUES } from "../../game/experience";

export interface DiaryDrawerProps {
  open: boolean;
  entries: DiaryEntry[];
  clues: string[];
  npcs: NpcInfo[];
  renderAvatar: RenderAvatar;
  onClose: () => void;
}

/** Sem totais, lacunas ou silhuetas: só o que o jogador já viveu. */
export default function DiaryDrawer({ open, entries, clues, npcs, renderAvatar, onClose }: DiaryDrawerProps) {
  const [tab, setTab] = useState<"people" | "codes" | "clues">("people");
  const ref = useRef<HTMLDivElement>(null);
  const byId = useMemo(() => new Map(npcs.map((n) => [n.id, n])), [npcs]);

  useEffect(() => {
    if (!open) return;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const codes = entries.filter((e) => e.insight);

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <aside ref={ref} className="drawer" role="dialog" aria-modal="true" aria-label="Caderneta" tabIndex={-1}>
        <div className="drawer-head">
          <BookOpen size={24} strokeWidth={2.5} color="#1CB0F6" />
          <h2>Caderneta</h2>
          <button className="close-btn" onClick={onClose} aria-label="Fechar caderneta">
            <X size={22} strokeWidth={2.5} />
          </button>
        </div>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === "people"} className={`tab${tab === "people" ? " on" : ""}`} onClick={() => setTab("people")}>
            Pessoas
          </button>
          <button role="tab" aria-selected={tab === "codes"} className={`tab${tab === "codes" ? " on" : ""}`} onClick={() => setTab("codes")}>
            Códigos
          </button>
          <button role="tab" aria-selected={tab === "clues"} className={`tab${tab === "clues" ? " on" : ""}`} onClick={() => setTab("clues")}>
            Pistas
          </button>
        </div>
        <div className="list">
          {tab === "people" &&
            (entries.length === 0 ? (
              <div className="empty">Ainda está em branco. Dê uma volta e se apresente.</div>
            ) : (
              entries.map((e) => {
                const n = byId.get(e.npcId);
                if (!n) return null;
                return (
                  <div className="card" key={e.npcId}>
                    <div className="card-av" style={{ background: `${n.color}26` }}>
                      {renderAvatar(n.id, "happy", 52)}
                    </div>
                    <div>
                      <b>{n.name}</b>
                      <small>{n.role}</small>
                      <p>{e.learned}</p>
                    </div>
                    <span className="when">{fmtClock(e.atMinutes)}</span>
                  </div>
                );
              })
            ))}
          {tab === "codes" &&
            (codes.length === 0 ? (
              <div className="empty">Os códigos da cultura aparecem aqui conforme você conversa.</div>
            ) : (
              codes.map((e) => (
                <div className="card" key={e.npcId}>
                  <div className="card-av" style={{ background: "#FFF3C4" }}>
                    <Lightbulb size={26} strokeWidth={2.5} color="#E5B400" />
                  </div>
                  <div>
                    <b>{e.insight}</b>
                    <small>com {byId.get(e.npcId)?.name}</small>
                  </div>
                </div>
              ))
            ))}
          {tab === "clues" &&
            (clues.length === 0 ? (
              <div className="empty">Observe o mural, a impressora, a estante, o sino, o bebedouro e a máquina de café. As descobertas aparecem aqui.</div>
            ) : (
              clues.map((id) => {
                const clue = CLUES[id];
                if (!clue) return null;
                return (
                  <div className="card clue-card" key={id}>
                    <div className="card-av clue-card-icon"><Lightbulb size={23} strokeWidth={2.3} /></div>
                    <div>
                      <b>{clue.title}</b>
                      <small>{clue.source}</small>
                      <p>{clue.detail}</p>
                    </div>
                  </div>
                );
              })
            ))}
        </div>
      </aside>
    </>
  );
}
