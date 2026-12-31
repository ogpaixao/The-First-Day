import { ArrowRight, Check, ClipboardList, Target, X } from "lucide-react";
import { getMissions } from "../../game/experience";

interface MissionDrawerProps {
  open: boolean;
  met: string[];
  clues: string[];
  usedObjects: string[];
  completedRounds: number;
  onClose: () => void;
}

export default function MissionDrawer({ open, met, clues, usedObjects, completedRounds, onClose }: MissionDrawerProps) {
  if (!open) return null;
  const missions = getMissions(met, clues, usedObjects, completedRounds);
  const completed = missions.filter((mission) => mission.done).length;
  const groups = [
    { id: "principal", title: "OBJETIVOS PRINCIPAIS", items: missions.filter((mission) => mission.kind === "principal") },
    { id: "secundaria", title: "DESCOBERTAS EXTRAS", items: missions.filter((mission) => mission.kind === "secundaria") },
  ];

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <aside className="drawer mission-drawer" role="dialog" aria-modal="true" aria-label="Meu dia">
        <div className="drawer-head">
          <Target size={23} color="#168768" />
          <h2>Meu dia</h2>
          <button className="close-btn" onClick={onClose} aria-label="Fechar missões"><X size={21} /></button>
        </div>
        <div className="mission-progress-head">
          <div><small>OBJETIVOS DO PRIMEIRO DIA</small><b>{completed} de {missions.length} concluídos</b></div>
          <div className="mission-progress-ring">{Math.round((completed / missions.length) * 100)}%</div>
        </div>
        <div className="mission-overall-track"><span style={{ width: `${(completed / missions.length) * 100}%` }} /></div>
        <div className="mission-list">
          {groups.map((group) => (
            <section className="mission-section" key={group.id}>
              <h3 className="mission-section-title">{group.title}</h3>
              {group.items.map((mission, index) => (
                <article className={`mission-card ${mission.done ? "done" : ""}`} key={mission.id}>
                  <div className="mission-card-top">
                    <div className="mission-status-icon">{mission.done ? <Check size={17} /> : <span>{index + 1}</span>}</div>
                    <div className="mission-copy">
                      <small>{mission.done ? "CONCLUÍDA" : "OBJETIVO"}</small>
                      <h3>{mission.title}</h3>
                    </div>
                    {!mission.done && <ArrowRight size={15} className="mission-lock" />}
                  </div>
                  <p>{mission.description}</p>
                  <div className="mission-track"><span style={{ width: `${(mission.progress / mission.total) * 100}%` }} /></div>
                  <div className="mission-foot"><span>{mission.progress}/{mission.total}</span><span>{mission.done ? "Conquista registrada" : mission.reward}</span></div>
                </article>
              ))}
            </section>
          ))}
        </div>
        <div className="mission-tip"><ClipboardList size={17} /><span>Explore o escritório e converse com as pessoas. Algumas descobertas só aparecem quando você presta atenção ao ambiente.</span></div>
      </aside>
    </>
  );
}
