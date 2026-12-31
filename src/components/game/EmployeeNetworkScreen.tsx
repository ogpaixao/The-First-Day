import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Check, ChevronRight, Link2, MapPin, Network, Sparkles, Users } from "lucide-react";
import type { PlayerAvatarId, RenderAvatar } from "../../game/types";
import { EMPLOYEE_BY_ID, EMPLOYEE_PROFILES } from "../../game/employeeProfiles";

interface EmployeeNetworkScreenProps {
  playerAvatar: PlayerAvatarId;
  renderAvatar: RenderAvatar;
  initialConnections?: string[];
  onContinue: (connectedIds: string[]) => void;
}

export default function EmployeeNetworkScreen({ playerAvatar, renderAvatar, initialConnections = [], onContinue }: EmployeeNetworkScreenProps) {
  const [selectedId, setSelectedId] = useState("marcos");
  const [connectedIds, setConnectedIds] = useState<string[]>(initialConnections);
  const [viewedIds, setViewedIds] = useState<string[]>(["marcos"]);
  const selected = EMPLOYEE_BY_ID[selectedId];
  const connectionCount = connectedIds.length;
  const connections = useMemo(() => selected?.connections.map((id) => EMPLOYEE_BY_ID[id]).filter(Boolean) ?? [], [selected]);

  const selectProfile = (id: string) => {
    setSelectedId(id);
    setViewedIds((current) => current.includes(id) ? current : [...current, id]);
  };
  const toggleConnection = (id: string) => {
    setConnectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <main className="employee-network-screen">
      <div className="chapter-shell">
        <header className="chapter-topbar">
          <div className="chapter-brand"><span className="chapter-brand-mark">A</span><span><b>AURORA</b><small>REDE INTERNA</small></span></div>
          <span className="fictional-tag"><BadgeCheck size={14}/> AMBIENTE FICTÍCIO DE DEMONSTRAÇÃO</span>
        </header>

        <section className="network-intro">
          <div>
            <p className="chapter-eyebrow"><Network size={14}/> UM TEMPO DEPOIS · SUA REDE DE TRABALHO</p>
            <h1>Conheça quem faz a <em>Aurora</em> acontecer.</h1>
            <p className="chapter-lede">Alguns meses se passaram desde sua primeira semana. Agora você já sabe que nenhum projeto importante acontece sozinho. Explore os perfis, descubra no que cada pessoa é boa e monte sua rede para o próximo desafio.</p>
          </div>
          <aside className="network-your-card">
            <div className="network-you-avatar">{renderAvatar(playerAvatar, "happy", 66)}</div>
            <div><small>SUA REDE</small><b>{connectionCount} conexões</b><span>{viewedIds.length} de {EMPLOYEE_PROFILES.length} perfis vistos</span></div>
          </aside>
        </section>

        <div className="network-layout">
          <section className="network-directory">
            <div className="chapter-section-heading"><div><span>TIME AURORA</span><h2>Pessoas e conexões</h2></div><span className="chapter-count">{EMPLOYEE_PROFILES.length} profissionais</span></div>
            <div className="network-employee-grid">
              {EMPLOYEE_PROFILES.map((profile) => {
                const isSelected = selectedId === profile.id;
                const isConnected = connectedIds.includes(profile.id);
                const wasViewed = viewedIds.includes(profile.id);
                return (
                  <button key={profile.id} className={`network-employee-card ${isSelected ? "is-selected" : ""}`} onClick={() => selectProfile(profile.id)} aria-pressed={isSelected}>
                    <span className="network-card-avatar" style={{ background: `${profile.accent}20` }}>{renderAvatar(profile.id, "happy", 54)}</span>
                    <span className="network-card-copy"><b>{profile.fullName}</b><small>{profile.headline.split("|")[0].trim()}</small><span>{profile.department}</span></span>
                    <span className="network-card-status">{isConnected ? <><Check size={12}/> Conectado</> : wasViewed ? "Visto" : <ChevronRight size={14}/>}</span>
                  </button>
                );
              })}
            </div>
            <div className="network-note"><Sparkles size={16}/><span><b>Dica:</b> não precisa conhecer todo mundo de uma vez. Mas, quando o prazo aperta, saber quem pode ajudar faz diferença.</span></div>
          </section>

          {selected && (
            <aside className="network-profile-panel" aria-live="polite">
              <div className="network-profile-banner" style={{ background: `linear-gradient(125deg, ${selected.accent} 0%, #25364A 100%)` }}>
                <div className="network-profile-avatar">{renderAvatar(selected.id, "happy", 92)}</div>
                <span className="network-profile-dept">{selected.department.toUpperCase()}</span>
              </div>
              <div className="network-profile-content">
                <div className="network-profile-name-row"><div><h2>{selected.fullName}</h2><p>{selected.headline}</p></div><span className="network-online-dot" title="Perfil fictício"/></div>
                <div className="network-profile-meta"><span><BriefcaseBusiness size={13}/>{selected.tenure} na Aurora</span><span><MapPin size={13}/>{selected.location}</span></div>
                <p className="network-profile-about">{selected.about}</p>
                <div className="network-profile-section"><h3>Experiência</h3>{selected.experience.map((item) => <div className="network-experience" key={`${item.company}-${item.role}`}><span className="network-experience-mark">{item.company === "Aurora" ? "A" : item.company.slice(0, 1)}</span><div><b>{item.role}</b><small>{item.company} · {item.period}</small><p>{item.description}</p></div></div>)}</div>
                <div className="network-profile-section"><h3>Competências</h3><div className="network-skill-list">{selected.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
                <div className="network-fun-fact"><Sparkles size={16}/><p><b>Curiosidade</b>{selected.funFact}</p></div>
                <div className="network-profile-section network-help-section"><h3>Como pode ajudar no fechamento?</h3><p>{selected.canHelpWith}</p></div>
                <div className="network-profile-section"><h3>Conexões próximas</h3><div className="network-connection-list">{connections.map((person) => <button key={person.id} onClick={() => selectProfile(person.id)}><span style={{ background: `${person.accent}22` }}>{renderAvatar(person.id, "happy", 26)}</span><b>{person.fullName.split(" ")[0]}</b><ChevronRight size={13}/></button>)}</div></div>
                <button className={`network-connect-button ${connectedIds.includes(selected.id) ? "is-connected" : ""}`} onClick={() => toggleConnection(selected.id)}>
                  {connectedIds.includes(selected.id) ? <><Check size={17}/> Conectado à sua rede</> : <><Link2 size={17}/> Adicionar à minha rede</>}
                </button>
              </div>
            </aside>
          )}
        </div>

        <footer className="chapter-footer"><span><Users size={15}/> UMA BOA REDE É FEITA DE TROCAS.</span><button onClick={() => onContinue(connectedIds)}>Avançar para o fechamento do mês <ArrowRight size={17}/></button></footer>
      </div>
    </main>
  );
}
