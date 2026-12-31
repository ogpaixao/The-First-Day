import { ArrowLeft, ArrowRight, BadgeCheck, Clock3, Compass, Footprints, MessageCircle, Sparkles, Users } from "lucide-react";
import { useState } from "react";
import { sfx } from "../game/audio";
import type { PlayerAvatarId, RenderAvatar } from "../game/types";
import BrandMark from "./BrandMark";

const IDS: PlayerAvatarId[] = ["p1", "p2", "p3", "p4"];

export interface BrandStartScreenProps {
  title: string;
  subtitle: string;
  onStart: (avatarId: PlayerAvatarId, participantLabel?: string) => void;
  renderAvatar: RenderAvatar;
  teamSize: number;
}

export default function BrandStartScreen({ title, subtitle, onStart, renderAvatar, teamSize }: BrandStartScreenProps) {
  const [step, setStep] = useState<"intro" | "avatar">("intro");
  const [sel, setSel] = useState<PlayerAvatarId | null>(null);
  const [participantLabel, setParticipantLabel] = useState("");

  const goToAvatar = () => {
    sfx.play("tap");
    setStep("avatar");
  };

  return (
    <main className={`brand-start ${step === "avatar" ? "is-avatar-step" : ""}`}>
      <div className="brand-start-noise" aria-hidden="true" />
      <div className="brand-orb brand-orb-one" aria-hidden="true" />
      <div className="brand-orb brand-orb-two" aria-hidden="true" />

      <div className="brand-start-frame">
        <header className="brand-topbar">
          <div className="brand-lockup">
            <BrandMark className="brand-mark" />
            <span className="brand-wordmark">OS <b>ESTAGIÁRIOS</b><small>PRIMEIRA SEMANA</small></span>
          </div>
          <span className="brand-topline">PROGRAMA DE ESTÁGIO <i /> TURMA 001</span>
        </header>

        {step === "intro" ? (
          <section className="brand-hero" aria-labelledby="brand-hero-title">
            <div className="brand-hero-copy">
              <div className="brand-eyebrow"><span className="brand-eyebrow-dot" /> SEU PRIMEIRO DIA COMEÇA AGORA</div>
              <h1 id="brand-hero-title">{title}<span>.</span></h1>
              <p className="brand-hero-subtitle">Você chegou como estagiário. Agora é hora de conhecer o time, entender a cultura e mostrar como você faz acontecer.</p>
              <p className="brand-hero-caption">{subtitle}</p>

              <div className="brand-facts">
                <div className="brand-fact"><span className="brand-fact-icon"><Clock3 size={17} /></span><span><b>09h — 18h</b><small>Um dia para explorar</small></span></div>
                <div className="brand-fact"><span className="brand-fact-icon"><Users size={17} /></span><span><b>{teamSize} pessoas</b><small>Novas conexões</small></span></div>
                <div className="brand-fact"><span className="brand-fact-icon"><Compass size={17} /></span><span><b>1 missão</b><small>Seu primeiro desafio</small></span></div>
              </div>

              <button className="brand-primary-btn" onClick={goToAvatar}>
                Entrar no escritório <ArrowRight size={19} strokeWidth={2.3} />
              </button>
              <div className="brand-safe-note"><BadgeCheck size={15} /> Seu crachá, seu time e seu primeiro desafio começam aqui.</div>
            </div>

            <aside className="brand-preview" aria-label="Prévia da jornada">
              <div className="brand-preview-top"><span>DENTRO DO ESCRITÓRIO</span><span className="brand-live"><i /> EXPERIÊNCIA INTERATIVA</span></div>
              <div className="brand-preview-art">
                <div className="brand-art-grid" />
                <div className="brand-art-orbit orbit-a" />
                <div className="brand-art-orbit orbit-b" />
                <div className="brand-art-avatar">{renderAvatar("p1", "happy", 154)}</div>
                <div className="brand-art-sticker sticker-welcome"><Sparkles size={14} /> BEM-VINDO(A)</div>
                <div className="brand-art-sticker sticker-level">NÍVEL 01 <b>ESTAGIÁRIO</b></div>
                <div className="brand-art-caption"><b>Seu primeiro dia.</b><span>Seu lugar no time começa aqui.</span></div>
              </div>
              <div className="brand-preview-steps">
                <div className="brand-step-row"><span className="brand-step-number">01</span><span className="brand-step-icon"><Footprints size={16} /></span><span><b>Explore o escritório</b><small>Descubra onde tudo acontece</small></span><span className="brand-step-state">INÍCIO</span></div>
                <div className="brand-step-row"><span className="brand-step-number">02</span><span className="brand-step-icon"><MessageCircle size={16} /></span><span><b>Conheça o time</b><small>Aprenda com quem já está aqui</small></span></div>
                <div className="brand-step-row"><span className="brand-step-number">03</span><span className="brand-step-icon"><BadgeCheck size={16} /></span><span><b>Conclua sua missão</b><small>Coloque a cultura em prática</small></span></div>
              </div>
              <div className="brand-preview-foot"><span>SEU PRIMEIRO DIA É SÓ O COMEÇO</span><span>→</span></div>
            </aside>
          </section>
        ) : (
          <section className="brand-avatar-layout" aria-labelledby="brand-avatar-title">
            <div className="brand-avatar-copy">
              <button className="brand-back-btn" onClick={() => setStep("intro")}><ArrowLeft size={16} /> Voltar</button>
              <div className="brand-eyebrow"><span className="brand-eyebrow-dot" /> MONTE SEU CRACHÁ DE ESTAGIÁRIO</div>
              <h1 id="brand-avatar-title">Qual será sua <em>identidade</em> no time?</h1>
              <p>Escolha seu personagem, pegue seu crachá e entre no escritório. Seu primeiro desafio está esperando.</p>
              <div className="brand-avatar-selected">
                <span className="brand-avatar-selected-art">{renderAvatar(sel ?? "p1", "happy", 84)}</span>
                <span><small>SEU AVATAR</small><b>{sel ? "Pronto para começar" : "Escolha uma opção ao lado"}</b></span>
                {sel && <BadgeCheck className="brand-selected-check" size={20} />}
              </div>
            </div>
            <div className="brand-avatar-panel">
              <div className="brand-avatar-panel-head"><span>ESCOLHA SEU AVATAR</span><span>01 / 04</span></div>
              <div className="brand-avatar-grid" role="radiogroup" aria-label="Avatares">
                {IDS.map((id, i) => (
                  <button key={id} role="radio" aria-checked={sel === id} aria-label={`Avatar ${i + 1}`} className={`brand-avatar-option ${sel === id ? "selected" : ""}`} onClick={() => { sfx.play("tap"); setSel(id); }}>
                    <span className="brand-avatar-art">{renderAvatar(id, "happy", 106)}</span>
                    <span className="brand-avatar-label">PERSONAGEM 0{i + 1}</span>
                    {sel === id && <span className="brand-avatar-check"><BadgeCheck size={17} /></span>}
                  </button>
                ))}
              </div>
              <label className="brand-participant-field">
                <span>Identificador do colaborador <small>OPCIONAL</small></span>
                <input
                  value={participantLabel}
                  onChange={(event) => setParticipantLabel(event.target.value.slice(0, 60))}
                  placeholder="Ex.: COLAB-024 ou Turma 01"
                  maxLength={60}
                  autoComplete="off"
                />
                <small>Use um código interno. Não é necessário informar seu nome.</small>
              </label>
              <button className="brand-primary-btn brand-confirm-btn" disabled={!sel} onClick={() => sel && onStart(sel, participantLabel.trim())}>Pegar meu crachá <ArrowRight size={19} /></button>
              <p className="brand-avatar-hint">Seu personagem está pronto para entrar no escritório.</p>
            </div>
          </section>
        )}

        <footer className="brand-footer"><span>OS ESTAGIÁRIOS <i /> PRIMEIRA SEMANA</span><span>FEITO PARA APRENDER FAZENDO</span></footer>
      </div>
    </main>
  );
}
