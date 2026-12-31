import { useState } from "react";
import { ArrowRight, Check, ClipboardList, Sparkles, Users, Compass, Presentation } from "lucide-react";
import type { MissionProgress } from "../../game/experience";
import type { PlayerAvatarId, RenderAvatar } from "../../game/types";
import BrandMark from "../../brand/BrandMark";
import { sfx } from "../../game/audio";

export type ReceptionCutsceneMode = "arrival" | "departure";

interface ReceptionCutsceneProps {
  mode: ReceptionCutsceneMode;
  playerAvatar: PlayerAvatarId;
  missions: MissionProgress[];
  metCount: number;
  totalPeople: number;
  onContinue: () => void;
  renderAvatar: RenderAvatar;
}

const MAIN_ICONS = [Users, Compass, Presentation];

function Clipboard({ missions, handed, mode }: { missions: MissionProgress[]; handed: boolean; mode: ReceptionCutsceneMode }) {
  const destination = mode === "arrival" ? (handed ? "player" : "bia") : (handed ? "bia" : "player");
  const principal = missions.filter((mission) => mission.kind === "principal").slice(0, 3);

  return (
    <div className={`reception-clipboard reception-clipboard--${destination}`} aria-label="Prancheta com os objetivos do dia">
      <div className="reception-clipboard-clip"><span /></div>
      <div className="reception-clipboard-head">
        <span className="reception-clipboard-icon"><ClipboardList size={17} /></span>
        <span>MISSÃO 01 <b>·</b> REUNIÃO</span>
      </div>
      <h3>Meu dia</h3>
      <p className="reception-clipboard-sub">Prepare a proposta com a ajuda do time.</p>
      <div className="reception-clipboard-list">
        {principal.map((mission, index) => {
          const Icon = MAIN_ICONS[index] ?? Check;
          return (
            <div className={`reception-clipboard-row ${mission.done ? "is-done" : ""}`} key={mission.id}>
              <span className="reception-clipboard-row-icon">{mission.done ? <Check size={13} /> : <Icon size={13} />}</span>
              <span>{mission.title}</span>
              {mission.done && <small>OK</small>}
            </div>
          );
        })}
      </div>
      <div className="reception-clipboard-foot"><Sparkles size={12} /> Você pode consultar a prancheta quando quiser.</div>
    </div>
  );
}

export default function ReceptionCutscene({ mode, playerAvatar, missions, metCount, totalPeople, onContinue, renderAvatar }: ReceptionCutsceneProps) {
  const [step, setStep] = useState(0);
  const isArrival = mode === "arrival";
  const handed = step > 0;
  const totalSteps = 2;
  const text = isArrival
    ? step === 0
      ? "Oi! Você deve ser a pessoa nova. Eu sou a Bia, da recepção. Bem-vinda(o) à Aurora! Hoje tem uma reunião importante com o cliente — e você vai ajudar o time."
      : "Aqui está sua prancheta: ela reúne os objetivos do dia, inclusive preparar a proposta para a reunião. Pode consultar quando quiser. E sem pressão: ninguém espera que você saiba tudo no primeiro dia. 😊"
    : step === 0
      ? "Olha só, chegou ao fim do primeiro dia! A reunião foi concluída e sua prancheta está cheia de descobertas. Posso pegar?"
      : "Prancheta recebida! Você conheceu pessoas, descobriu como o time trabalha e encarou sua primeira missão. Amanhã tem mais — por hoje, missão cumprida! ✨";

  const advance = () => {
    if (step < totalSteps - 1) {
      sfx.play("newEntry");
      setStep((current) => current + 1);
    } else {
      sfx.play("correct");
      onContinue();
    }
  };

  return (
    <main className={`reception-scene reception-scene--${mode}`} role="dialog" aria-modal="true" aria-labelledby="reception-scene-title">
      <div className="reception-scene-glow reception-scene-glow--one" />
      <div className="reception-scene-glow reception-scene-glow--two" />
      <div className="reception-scene-frame">
        <header className="reception-scene-header">
          <div className="reception-scene-brand"><BrandMark /><span>OS <b>ESTAGIÁRIOS</b><small>PRIMEIRA SEMANA</small></span></div>
          <div className="reception-scene-chapter"><i /> {isArrival ? "CHEGADA · DIA 01" : "FECHAMENTO · DIA 01"}</div>
        </header>

        <section className="reception-scene-stage" aria-label="Recepção da empresa Aurora">
          <div className="reception-scene-window"><span /><span /><span /></div>
          <div className="reception-scene-wall-sign">AURORA <small>IDEIAS QUE MOVEM</small></div>
          <div className="reception-scene-plant reception-scene-plant--left"><i /><i /><i /><b /></div>
          <div className="reception-scene-plant reception-scene-plant--right"><i /><i /><i /><b /></div>
          <div className="reception-scene-desk"><span className="reception-scene-desk-front" /><span className="reception-scene-desk-label">RECEPÇÃO</span></div>

          <div className="reception-scene-character reception-scene-character--bia">
            <div className="reception-scene-avatar reception-scene-avatar--bia">{renderAvatar("bia", "happy", 142)}</div>
            <span className="reception-scene-nameplate"><b>Bia</b><small>RECEPÇÃO</small></span>
          </div>
          <div className="reception-scene-character reception-scene-character--player">
            <div className="reception-scene-avatar reception-scene-avatar--player">{renderAvatar(playerAvatar, "happy", 132)}</div>
            <span className="reception-scene-nameplate"><b>Você</b><small>ESTAGIÁRIO(A)</small></span>
          </div>
          <Clipboard missions={missions} handed={handed} mode={mode} />
        </section>

        <section className="reception-scene-dialogue" aria-live="polite">
          <div className="reception-scene-dialogue-avatar">{renderAvatar("bia", "happy", 66)}</div>
          <div className="reception-scene-dialogue-copy">
            <div className="reception-scene-speaker">BIA <span>·</span> RECEPÇÃO</div>
            <h1 id="reception-scene-title">{isArrival ? "Boas-vindas ao time!" : "Missão cumprida!"}</h1>
            <p key={`${mode}-${step}`} className="reception-scene-line">{text}</p>
            {!isArrival && step === 1 && (
              <div className="reception-scene-result">
                <span><b>{missions.filter((mission) => mission.done).length}/{missions.length}</b><small>objetivos concluídos</small></span>
                <i />
                <span><b>{metCount}/{totalPeople}</b><small>pessoas conhecidas</small></span>
              </div>
            )}
          </div>
          <div className="reception-scene-controls">
            <div className="reception-scene-dots" aria-label={`Etapa ${step + 1} de ${totalSteps}`}>
              {Array.from({ length: totalSteps }, (_, index) => <span key={index} className={index <= step ? "is-active" : ""} />)}
            </div>
            <button className="reception-scene-button" onClick={advance}>
              {isArrival ? (step === 0 ? "Ver minha prancheta" : "Começar meu dia") : (step === 0 ? "Devolver prancheta" : "Ver meu resumo")}
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
        <footer className="reception-scene-footer"><span>UM PASSO DE CADA VEZ.</span><span>{isArrival ? "VOCÊ NÃO PRECISA SABER TUDO AGORA." : "TODO PRIMEIRO DIA É UM APRENDIZADO."}</span></footer>
      </div>
    </main>
  );
}
