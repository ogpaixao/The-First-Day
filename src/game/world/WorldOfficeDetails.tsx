import { COLS, ROWS, TILE } from "./mapData";

/**
 * Cenografia complementar do escritório.
 * Camada puramente visual: não cria colisões, interações ou rotas.
 * O mapa e os móveis do Claude continuam sendo a fonte da verdade do gameplay.
 */
export default function WorldOfficeDetails() {
  const width = COLS * TILE;
  const height = ROWS * TILE;
  const squads = [
    { x: 2.15, color: "#5BAE91", tint: "#B9F5D7", label: "SQUAD A" },
    { x: 6.25, color: "#D39B57", tint: "#F6C779", label: "SQUAD B" },
    { x: 10.35, color: "#769BC8", tint: "#B8D5EE", label: "SQUAD C" },
  ];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", zIndex: 1 }}
    >
      <defs>
        <filter id="os-office-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <linearGradient id="os-office-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".82" />
          <stop offset="1" stopColor="#9DBAC5" stopOpacity=".38" />
        </linearGradient>
        <linearGradient id="os-office-route" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#168768" stopOpacity=".05" />
          <stop offset=".55" stopColor="#168768" stopOpacity=".7" />
          <stop offset="1" stopColor="#168768" stopOpacity=".05" />
        </linearGradient>
      </defs>

      {/* Faixas muito discretas sob os postos: orientam sem cobrir os móveis. */}
      {squads.map((squad) => (
        <g key={squad.label}>
          <rect
            x={squad.x * TILE}
            y={2.25 * TILE}
            width={3.5 * TILE}
            height={4.0 * TILE}
            rx="16"
            fill={squad.color}
            opacity=".035"
          />
          <rect
            x={squad.x * TILE + 4}
            y={2.25 * TILE + 4}
            width={3.5 * TILE - 8}
            height={4.0 * TILE - 8}
            rx="13"
            fill="none"
            stroke={squad.color}
            strokeWidth="1.2"
            strokeDasharray="3 9"
            opacity=".19"
          />
          <g transform={`translate(${(squad.x + 0.12) * TILE} ${2.28 * TILE})`}>
            <rect x="1" y="2" width="58" height="15" rx="5" fill="#17243A" opacity=".08" filter="url(#os-office-shadow)" />
            <rect width="58" height="14" rx="5" fill="#FFFFFF" fillOpacity=".82" stroke={squad.color} strokeOpacity=".42" />
            <circle cx="8" cy="7" r="2.4" fill={squad.tint} stroke={squad.color} strokeWidth=".7" />
            <text x="15" y="9.5" fill="#526274" fontFamily="DM Sans, system-ui, sans-serif" fontSize="5.8" fontWeight="800" letterSpacing=".35">{squad.label}</text>
          </g>
        </g>
      ))}

      {/* Linha de orientação discreta entre a recepção e o open office. */}
      <g opacity=".56">
        <path
          d={`M${8.95 * TILE} ${8.58 * TILE} V${7.02 * TILE}`}
          stroke="url(#os-office-route)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="2 9"
          fill="none"
        />
        <circle cx={8.95 * TILE} cy={6.96 * TILE} r="5" fill="#FFFFFF" stroke="#168768" strokeWidth="1.7" />
        <path d={`M${8.95 * TILE - 4} ${7.02 * TILE} l4 -5 4 5`} fill="none" stroke="#168768" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Marcador de boas-vindas no piso da recepção. */}
      <g transform={`translate(${7.05 * TILE} ${8.22 * TILE})`}>
        <rect x="2" y="3" width="111" height="23" rx="7" fill="#17243A" opacity=".09" filter="url(#os-office-shadow)" />
        <rect width="111" height="21" rx="7" fill="#FFFFFF" fillOpacity=".92" stroke="#D7E5E1" />
        <circle cx="11" cy="10.5" r="3" fill="#168768" />
        <text x="20" y="13.7" fill="#526A69" fontFamily="DM Sans, system-ui, sans-serif" fontSize="6.1" fontWeight="800" letterSpacing=".25">DIA 01 · COMECE AQUI</text>
      </g>

      {/* Leitor de crachá junto à porta da sala Aurora / War Room. */}
      <g transform={`translate(${16.25 * TILE} ${0.18 * TILE})`}>
        <rect x="2" y="3" width="17" height="39" rx="4" fill="#17243A" opacity=".1" />
        <rect width="15" height="37" rx="4" fill="url(#os-office-glass)" stroke="#91AAB4" strokeWidth="1.2" />
        <rect x="3" y="4" width="9" height="12" rx="2" fill="#23394F" />
        <circle cx="7.5" cy="23" r="3" fill="#5BAE91" />
        <path d="M4.5 30 H10.5" stroke="#8EA2A8" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Placa de pausa/café na parede livre, sem cobrir o letreiro da recepção. */}
      <g transform={`translate(${13.85 * TILE} ${7.12 * TILE})`}>
        <rect x="1" y="2" width="2.05" height="21" rx="5" fill="#17243A" opacity=".1" />
        <rect width="2.05" height="20" rx="5" fill="#24384F" />
        <path d="M8 7 h9 v7 h-9z M10 5 h5 M11 16 h4" transform="translate(0 0)" fill="none" stroke="#F6C779" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="24" y="9" fill="#F6C779" fontFamily="DM Sans, system-ui, sans-serif" fontSize="5.1" fontWeight="800" letterSpacing=".3">PAUSA</text>
        <text x="24" y="16" fill="#F7FAFB" fontFamily="DM Sans, system-ui, sans-serif" fontSize="6.4" fontWeight="800" letterSpacing=".2">CAFÉ</text>
      </g>
    </svg>
  );
}
