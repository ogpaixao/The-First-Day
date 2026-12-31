import { useCallback, useEffect, useReducer, useState } from "react";
import ChallengeSheet from "./components/game/ChallengeSheet";
import DialogueSheet from "./components/game/DialogueSheet";
import DiaryDrawer from "./components/game/DiaryDrawer";
import EndOfDayScreen from "./components/game/EndOfDayScreen";
import MissionDrawer from "./components/game/MissionDrawer";
import ObjectInteractionSheet from "./components/game/ObjectInteractionSheet";
import ClientEventSheet from "./components/game/ClientEventSheet";
import ReceptionCutscene from "./components/game/ReceptionCutscene";
import EmployeeNetworkScreen from "./components/game/EmployeeNetworkScreen";
import MonthClosePhase from "./components/game/MonthClosePhase";
import BrandHud from "./brand/BrandHud";
import BrandStartScreen from "./brand/BrandStartScreen";
import Toast from "./components/game/Toast";
import { music, sfx } from "./game/audio";
import { CHALLENGE, CHALLENGE_TITLE, CONVERSATIONS, GAME_SUBTITLE, GAME_TITLE, NPCS } from "./game/content";
import { CLUES, INTERACTIVE_OBJECTS, NPC_CLUE_REWARDS, getMissions } from "./game/experience";
import { buildReport, initialState, reducer, summarize } from "./game/state";
import { saveGameReport } from "./game/reportStorage";
import { SUPERVISOR_ROUTE } from "./game/routes";
import type { PlayerAvatarId } from "./game/types";
import { renderAvatar } from "./game/world/Avatar";
import WorldView from "./game/world/WorldView";
import { SupervisorApp } from "./supervisor/SupervisorApp";

export default function App() {
  const isSupervisorRoute = typeof window !== "undefined" && window.location.pathname.replace(/\/$/, "") === SUPERVISOR_ROUTE;
  return isSupervisorRoute ? <SupervisorApp /> : <GameApp />;
}

function GameApp() {
  const [s, dispatch] = useReducer(reducer, initialState);
  const [diaryOpen, setDiaryOpen] = useState(false);
  const [missionOpen, setMissionOpen] = useState(false);
  const [seen, setSeen] = useState(0);
  const [muted, setMuted] = useState(false);
  const [arrivalOpen, setArrivalOpen] = useState(false);
  const [outroDone, setOutroDone] = useState(false);
  const [journeyScreen, setJourneyScreen] = useState<"game" | "network" | "month-close">("game");
  const [networkConnections, setNetworkConnections] = useState<string[]>([]);

  // Relógio: o dia passa mesmo sem conversar (1 min de jogo por segundo real), parado durante conversas.
  useEffect(() => {
    if (s.phase !== "play" || s.active || s.activeObject || s.eventActive || diaryOpen || missionOpen || arrivalOpen) return;
    const t = setInterval(() => dispatch({ type: "TICK", dt: 0.25 }), 250);
    return () => clearInterval(t);
  }, [s.phase, s.active, s.activeObject, s.eventActive, diaryOpen, missionOpen, arrivalOpen]);

  // Toast: toca o som certo e some sozinho.
  const toastK = s.toast?.k;
  const toastIcon = s.toast?.icon;
  useEffect(() => {
    if (toastK === undefined) return;
    sfx.play(toastIcon === "bell" ? "bell" : toastIcon === "lock" ? "locked" : "newEntry");
    const t = setTimeout(() => dispatch({ type: "TOAST_OFF" }), 2600);
    return () => clearTimeout(t);
  }, [toastK, toastIcon]);

  useEffect(() => {
    if (s.phase === "end") music.stop();
  }, [s.phase]);

  const onInteract = useCallback((id: string) => {
    if (id === "sala-aurora") dispatch({ type: "DOOR" });
    else if (INTERACTIVE_OBJECTS[id]) dispatch({ type: "OBJECT", id });
    else dispatch({ type: "TALK", id });
  }, []);

  const start = (avatar: PlayerAvatarId, participantLabel?: string) => {
    dispatch({ type: "START", avatar, participantLabel });
    setArrivalOpen(true);
    setOutroDone(false);
    setJourneyScreen("game");
    setNetworkConnections([]);
    music.start();
  };
  const toggleMute = () => {
    const m = !muted;
    setMuted(m);
    sfx.setMuted(m);
  };
  const openDiary = () => {
    setSeen(s.diary.length + s.clues.length);
    setDiaryOpen(true);
  };
  const closeDiary = useCallback(() => setDiaryOpen(false), []);
  const closeMissions = useCallback(() => setMissionOpen(false), []);
  const resolveClientEvent = useCallback((choiceId: string) => dispatch({ type: "CLIENT_EVENT_RESOLVE", choiceId }), []);
  const closeClientEvent = useCallback(() => dispatch({ type: "CLIENT_EVENT_CLOSE" }), []);
  const replay = () => {
    dispatch({ type: "RESET" });
    setDiaryOpen(false);
    setMissionOpen(false);
    setSeen(0);
    setArrivalOpen(false);
    setOutroDone(false);
    setJourneyScreen("game");
    setNetworkConnections([]);
  };

  const activeNpc = s.active ? NPCS.find((n) => n.id === s.active?.npcId) : undefined;
  const rewardClueId = s.active ? NPC_CLUE_REWARDS[s.active.npcId] : undefined;
  const rewardClue = rewardClueId ? CLUES[rewardClueId] : undefined;
  const missions = getMissions(s.met, s.clues, s.usedObjects, s.points.length);
  const missionBadge = missions.filter((mission) => !mission.done).length;
  const paused = s.phase !== "play" || !!s.active || !!s.activeObject || s.eventActive || diaryOpen || missionOpen || arrivalOpen;
  const playing = s.phase !== "start";

  if (journeyScreen === "network") {
    return <EmployeeNetworkScreen playerAvatar={s.avatar} renderAvatar={renderAvatar} initialConnections={networkConnections} onContinue={(ids) => { setNetworkConnections(ids); setJourneyScreen("month-close"); }} />;
  }
  if (journeyScreen === "month-close") {
    return <MonthClosePhase connectedIds={networkConnections} baseReport={buildReport(s)} onComplete={(monthReport) => saveGameReport({ ...buildReport(s), fechamentoMes: monthReport })} onRestart={replay} />;
  }

  return (
    <div className="app">
      {playing && <WorldView npcs={NPCS} onInteract={onInteract} playerLook={s.avatar} paused={paused} minutes={Math.floor(s.minutes / 10) * 10} focusUp={!!s.active || s.phase === "challenge"} speakerId={s.active?.npcId ?? null} knownClueIds={s.clues} />}
      {playing && (
        <BrandHud minutes={s.minutes} metCount={s.met.length} totalCount={NPCS.length} muted={muted} onToggleMute={toggleMute} onOpenDiary={openDiary} onOpenMissions={() => setMissionOpen(true)} missionBadge={missionBadge} diaryBadge={Math.max(0, s.diary.length + s.clues.length - seen)} />
      )}
      <Toast message={s.toast?.msg ?? ""} icon={s.toast?.icon} visible={!!s.toast?.on} />

      <DiaryDrawer open={diaryOpen} entries={s.diary} clues={s.clues} npcs={NPCS} renderAvatar={renderAvatar} onClose={closeDiary} />
      <MissionDrawer open={missionOpen} met={s.met} clues={s.clues} usedObjects={s.usedObjects} completedRounds={s.points.length} onClose={closeMissions} />

      {s.activeObject && <ObjectInteractionSheet objectId={s.activeObject} knownClueIds={s.clues} usedObjectIds={s.usedObjects} onCollect={() => dispatch({ type: "OBJECT_COLLECT" })} onClose={() => dispatch({ type: "OBJECT_CLOSE" })} />}
      {s.eventActive && <ClientEventSheet knownClueIds={s.clues} onResolve={resolveClientEvent} onClose={closeClientEvent} />}

      {s.active && activeNpc && (
        <DialogueSheet
          key={s.active.npcId}
          npc={activeNpc}
          conversation={CONVERSATIONS[s.active.npcId]}
          done={s.active.done}
          renderAvatar={renderAvatar}
          clueReward={rewardClue}
          onAnswer={(choiceId) => dispatch({ type: "ANSWER", choiceId })}
          onClose={() => dispatch({ type: "CLOSE" })}
        />
      )}

      {s.phase === "challenge" && CHALLENGE[s.round] && (
        <ChallengeSheet
          key={CHALLENGE[s.round].id}
          title={CHALLENGE_TITLE}
          round={CHALLENGE[s.round]}
          roundIndex={s.round}
          roundsTotal={CHALLENGE.length}
          knownNpcIds={s.met}
          knownClueIds={s.clues}
          npcs={NPCS}
          renderAvatar={renderAvatar}
          onChoose={(choiceId) => dispatch({ type: "PICK", choiceId })}
          onNext={() => dispatch({ type: "NEXT" })}
        />
      )}

      {arrivalOpen && (
        <ReceptionCutscene
          key="arrival"
          mode="arrival"
          playerAvatar={s.avatar}
          missions={missions}
          metCount={s.met.length}
          totalPeople={NPCS.length}
          renderAvatar={renderAvatar}
          onContinue={() => setArrivalOpen(false)}
        />
      )}
      {s.phase === "end" && !outroDone && (
        <ReceptionCutscene
          key="departure"
          mode="departure"
          playerAvatar={s.avatar}
          missions={missions}
          metCount={s.met.length}
          totalPeople={NPCS.length}
          renderAvatar={renderAvatar}
          onContinue={() => setOutroDone(true)}
        />
      )}
      {s.phase === "end" && outroDone && <EndOfDayScreen summary={summarize(s)} report={buildReport(s)} npcs={NPCS} renderAvatar={renderAvatar} onReplay={replay} onContinue={() => { const report = buildReport(s); saveGameReport(report); setJourneyScreen("network"); }} />}
      {s.phase === "start" && <BrandStartScreen title={GAME_TITLE} subtitle={GAME_SUBTITLE} onStart={start} renderAvatar={renderAvatar} teamSize={NPCS.length} />}
    </div>
  );
}
