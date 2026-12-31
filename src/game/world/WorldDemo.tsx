import { useState } from "react";
import type { NpcInfo, PlayerAvatarId } from "../types";
import WorldView from "./WorldView";

const NPCS: NpcInfo[] = [
  { id: "bia", name: "Bia", role: "Recepcionista", color: "#FF4B4B" },
  { id: "marcelo", name: "Marcelo", role: "RH", color: "#8E8E93" },
  { id: "marcos", name: "Marcos", role: "Gestor", color: "#1899D6" },
  { id: "julia", name: "Júlia", role: "Buddy", color: "#FFC800" },
  { id: "teo", name: "Téo", role: "Mentor", color: "#58CC02" },
  { id: "rafa", name: "Rafa", role: "Veterano", color: "#CE82FF" },
  { id: "dani", name: "Dani", role: "Estagiária", color: "#2B2F3A" },
  { id: "nando", name: "Nando", role: "Estagiário", color: "#4A4F63" },
  { id: "sofia", name: "Sofia", role: "Estagiária", color: "#FF86D0" },
];

/** Só para testar o mundo sozinho: renderize <WorldDemo /> em qualquer página. */
export default function WorldDemo() {
  const [last, setLast] = useState("nada ainda");
  const [minutes, setMinutes] = useState(0);
  const [look, setLook] = useState<PlayerAvatarId>("p1");
  const [paused, setPaused] = useState(false);

  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ padding: 8, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", background: "#fff", fontSize: 14 }}>
        {(["p1", "p2", "p3", "p4"] as PlayerAvatarId[]).map((p) => (
          <button key={p} onClick={() => setLook(p)} style={{ fontWeight: look === p ? 800 : 400 }}>
            {p}
          </button>
        ))}
        <label>
          hora{" "}
          <input type="range" min={0} max={540} value={minutes} onChange={(e) => setMinutes(+e.target.value)} />
        </label>
        <button onClick={() => setPaused((v) => !v)}>{paused ? "retomar" : "pausar"}</button>
        <span>interagiu com: {last}</span>
      </div>
      <div style={{ position: "relative", flex: 1 }}>
        <WorldView npcs={NPCS} onInteract={setLast} playerLook={look} paused={paused} minutes={minutes} />
      </div>
    </div>
  );
}
