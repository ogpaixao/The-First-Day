import { Building2, Check, Clock, Footprints, MessageCircle } from "lucide-react";
import { useState } from "react";
import { sfx } from "../../game/audio";
import type { PlayerAvatarId, RenderAvatar } from "../../game/types";

const IDS: PlayerAvatarId[] = ["p1", "p2", "p3", "p4"];

export interface StartScreenProps {
  title: string;
  subtitle: string;
  onStart: (avatarId: PlayerAvatarId) => void;
  renderAvatar: RenderAvatar;
}

export default function StartScreen({ title, subtitle, onStart, renderAvatar }: StartScreenProps) {
  const [step, setStep] = useState<"intro" | "avatar">("intro");
  const [sel, setSel] = useState<PlayerAvatarId | null>(null);

  return (
    <main className="start">
      {step === "intro" ? (
        <section className="start-card">
          <div className="logo" aria-hidden="true">
            <Building2 size={44} strokeWidth={2.5} color="#fff" />
          </div>
          <h1>{title}</h1>
          <p className="sub">{subtitle}</p>
          <ul className="how">
            <li>
              <Footprints size={22} strokeWidth={2.5} /> Toque no chão para andar
            </li>
            <li>
              <MessageCircle size={22} strokeWidth={2.5} /> Converse com as pessoas, como na vida real
            </li>
            <li>
              <Clock size={22} strokeWidth={2.5} /> Seu dia vai das 9h às 18h
            </li>
          </ul>
          <button
            className="btn btn-green"
            onClick={() => {
              sfx.play("tap");
              setStep("avatar");
            }}
          >
            Começar
          </button>
        </section>
      ) : (
        <section className="start-card">
          <h2>Escolha seu avatar</h2>
          <div className="pick" role="radiogroup" aria-label="Avatares">
            {IDS.map((id, i) => (
              <button
                key={id}
                role="radio"
                aria-checked={sel === id}
                aria-label={`Avatar ${i + 1}`}
                className={sel === id ? "sel" : ""}
                onClick={() => {
                  sfx.play("tap");
                  setSel(id);
                }}
              >
                {renderAvatar(id, "happy", 96)}
                {sel === id && (
                  <span className="tick">
                    <Check size={16} strokeWidth={3.5} color="#fff" />
                  </span>
                )}
              </button>
            ))}
          </div>
          <button className="btn btn-green" disabled={!sel} onClick={() => sel && onStart(sel)}>
            Confirmar
          </button>
        </section>
      )}
    </main>
  );
}
