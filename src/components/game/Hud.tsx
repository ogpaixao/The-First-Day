import { BookOpen, Moon, Sun, Sunset, Users, Volume2, VolumeX } from "lucide-react";
import { fmtClock } from "../../game/format";

export interface HudProps {
  minutes: number;
  metCount: number;
  muted: boolean;
  onToggleMute: () => void;
  onOpenDiary: () => void;
  diaryBadge: number;
}

/** Sem total, sem barra de progresso e sem objetivo: o jogador descobre as pessoas conversando. */
export default function Hud({ minutes, metCount, muted, onToggleMute, onOpenDiary, diaryBadge }: HudProps) {
  const h = 9 + minutes / 60;
  const DayIcon = h < 16 ? Sun : h < 18 ? Sunset : Moon;
  const people = metCount === 1 ? "pessoa" : "pessoas";
  return (
    <header className="hud">
      <div className="pill glass" aria-label={`Hora: ${fmtClock(minutes)}`}>
        <DayIcon size={20} strokeWidth={2.5} color="#FF9600" />
        <span>{fmtClock(minutes)}</span>
      </div>
      <div className="pill glass">
        <Users size={20} strokeWidth={2.5} color="#1CB0F6" />
        <span className="long">
          Você conheceu {metCount} {people}
        </span>
        <span className="short">
          {metCount} {people}
        </span>
      </div>
      <div className="hud-spacer" />
      <button className="icon-btn glass" onClick={onOpenDiary} aria-label="Abrir caderneta">
        <BookOpen size={22} strokeWidth={2.5} />
        {diaryBadge > 0 && <span className="badge">{diaryBadge}</span>}
      </button>
      <button className="icon-btn glass" onClick={onToggleMute} aria-label={muted ? "Ativar som" : "Silenciar"}>
        {muted ? <VolumeX size={22} strokeWidth={2.5} /> : <Volume2 size={22} strokeWidth={2.5} />}
      </button>
    </header>
  );
}
