import { BookOpen, ClipboardList, Moon, Sun, Sunset, Volume2, VolumeX } from "lucide-react";
import { fmtClock } from "../game/format";
import BrandMark from "./BrandMark";

export interface BrandHudProps {
  minutes: number;
  metCount: number;
  totalCount: number;
  muted: boolean;
  onToggleMute: () => void;
  onOpenDiary: () => void;
  onOpenMissions: () => void;
  missionBadge: number;
  diaryBadge: number;
}

/** HUD da camada de marca. Mantém a mesma API do HUD original para troca reversível. */
export default function BrandHud({ minutes, metCount, totalCount, muted, onToggleMute, onOpenDiary, onOpenMissions, missionBadge, diaryBadge }: BrandHudProps) {
  const h = 9 + minutes / 60;
  const DayIcon = h < 16 ? Sun : h < 18 ? Sunset : Moon;
  return (
    <header className="brand-hud">
      <div className="brand-hud-identity"><BrandMark className="brand-hud-mark" /><span><b>OS ESTAGIÁRIOS</b><small>PROGRAMA DE ESTÁGIO</small></span></div>
      <div className="brand-hud-center">
        <div className="brand-hud-progress"><span style={{ width: `${Math.min(100, (metCount / Math.max(1, totalCount)) * 100)}%` }} /></div>
        <span>{metCount}/{totalCount} <small>CONEXÕES</small></span>
      </div>
      <div className="brand-hud-actions">
        <div className="brand-hud-time"><DayIcon size={16} /><span>{fmtClock(minutes)}</span></div>
        <button className="brand-hud-button" onClick={onOpenMissions} aria-label="Abrir missões"><ClipboardList size={18} />{missionBadge > 0 && <i>{missionBadge}</i>}</button>
        <button className="brand-hud-button" onClick={onOpenDiary} aria-label="Abrir caderneta"><BookOpen size={18} />{diaryBadge > 0 && <i>{diaryBadge}</i>}</button>
        <button className="brand-hud-button" onClick={onToggleMute} aria-label={muted ? "Ativar som" : "Silenciar"}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
      </div>
    </header>
  );
}
