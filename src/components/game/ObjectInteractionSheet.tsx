import { ArrowUpRight, BookOpen, CheckCircle2, FileText, Lightbulb, X } from "lucide-react";
import { CLUES, INTERACTIVE_OBJECTS } from "../../game/experience";

interface ObjectInteractionSheetProps {
  objectId: string;
  knownClueIds: string[];
  usedObjectIds: string[];
  onCollect: () => void;
  onClose: () => void;
}

export default function ObjectInteractionSheet({ objectId, knownClueIds, usedObjectIds, onCollect, onClose }: ObjectInteractionSheetProps) {
  const item = INTERACTIVE_OBJECTS[objectId];
  if (!item) return null;
  const clue = CLUES[item.clueId];
  const discovered = knownClueIds.includes(item.clueId);
  const visited = usedObjectIds.includes(item.id);

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <section className="sheet experience-sheet" role="dialog" aria-modal="true" aria-label={item.title}>
        <div className="handle" />
        <div className="experience-eyebrow"><FileText size={14} /> {item.eyebrow}</div>
        <div className="experience-title-row">
          <div className="experience-object-icon"><BookOpen size={23} /></div>
          <div className="experience-title-copy">
            <h2>{item.title}</h2>
            <p>Você encontrou uma informação que pode ajudar na entrega.</p>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Fechar"><X size={20} /></button>
        </div>
        <p className="experience-narrative">{item.narrative}</p>
        <div className={`experience-clue ${discovered ? "is-known" : "is-new"}`}>
          <div className="experience-clue-icon">{discovered || visited ? <CheckCircle2 size={19} /> : <Lightbulb size={19} />}</div>
          <div>
            <small>{visited ? "OBJETO JÁ EXPLORADO" : discovered ? "INFORMAÇÃO JÁ CONHECIDA" : "NOVA PISTA DESCOBERTA"}</small>
            <b>{clue.title}</b>
            <p>{clue.summary}</p>
          </div>
        </div>
        {!visited && <p className="experience-time-note">Observar este objeto leva aproximadamente {item.minutes} minutos do expediente.</p>}
        {visited ? (
          <button className="btn btn-blue" onClick={onClose}>Continuar explorando <ArrowUpRight size={16} /></button>
        ) : (
          <button className="btn btn-green" onClick={onCollect}>{discovered ? "Registrar visita" : item.actionLabel}</button>
        )}
      </section>
    </>
  );
}
