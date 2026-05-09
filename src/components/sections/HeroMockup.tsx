// Enterprise dashboard UI mockup — communicates "we build real software"
const HeroMockup = () => {
  return (
    <div
      className="relative rounded-xl sm:rounded-2xl overflow-hidden max-w-full"
      style={{
        border: '1px solid var(--c-border)',
        boxShadow: '0 24px 64px rgba(15,42,74,0.12), 0 4px 16px rgba(15,42,74,0.06)',
        background: 'var(--c-surface)',
      }}
    >
      <svg
        viewBox="0 0 480 320"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-auto min-h-[11rem] sm:min-h-0 align-middle"
        aria-hidden="true"
      >
        {/* App header bar */}
        <rect width="480" height="40" fill="#0F2A4A" />
        {/* Nav items */}
        <circle cx="20" cy="20" r="6" fill="rgba(255,255,255,0.15)" />
        <rect x="36" y="15" width="60" height="10" rx="5" fill="rgba(255,255,255,0.2)" />
        <rect x="104" y="15" width="40" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
        <rect x="152" y="15" width="40" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
        <rect x="200" y="15" width="40" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
        {/* Right side nav */}
        <rect x="390" y="14" width="72" height="12" rx="6" fill="#1A6FE8" />
        <rect x="356" y="16" width="28" height="8" rx="4" fill="rgba(255,255,255,0.12)" />

        {/* Sidebar */}
        <rect x="0" y="40" width="56" height="280" fill="#F1F5F9" />
        {/* Sidebar items */}
        {[60, 90, 120, 150, 180, 210].map((y, i) => (
          <g key={i}>
            <rect x="10" y={y} width="36" height="20" rx="4" fill={i === 0 ? '#EBF2FF' : 'transparent'} />
            <rect x="16" y={y + 5} width="10" height="10" rx="2" fill={i === 0 ? '#1A6FE8' : '#8EA3B8'} />
          </g>
        ))}

        {/* Main content area */}
        <rect x="56" y="40" width="424" height="280" fill="#F8FAFC" />

        {/* Page title */}
        <rect x="72" y="56" width="100" height="10" rx="5" fill="#0F2A4A" />
        <rect x="72" y="72" width="64" height="7" rx="3.5" fill="#8EA3B8" />

        {/* KPI Cards row */}
        {[0, 1, 2, 3].map((i) => {
          const x = 72 + i * 98;
          const colors = ['#1A6FE8', '#16A34A', '#0F2A4A', '#7C3AED'];
          const labels = ['Revenue', 'Clients', 'Projects', 'Growth'];
          const values = ['₹4.2CR', '247', '18', '+32%'];
          return (
            <g key={i}>
              <rect x={x} y="90" width="88" height="56" rx="8" fill="white" stroke="#DDE4ED" strokeWidth="1" />
              <rect x={x + 8} y="98" width="16" height="16" rx="4" fill={colors[i] + '22'} />
              <rect x={x + 11} y="102" width="10" height="8" rx="2" fill={colors[i]} />
              <rect x={x + 8} y="120" width="44" height="8" rx="4" fill="#0F2A4A" />
              <rect x={x + 8} y="133" width="32" height="6" rx="3" fill="#8EA3B8" />
              {/* Invisible for TS */}
              <title>{labels[i]}: {values[i]}</title>
            </g>
          );
        })}

        {/* Bar chart card */}
        <rect x="72" y="158" width="200" height="112" rx="8" fill="white" stroke="#DDE4ED" strokeWidth="1" />
        <rect x="84" y="166" width="80" height="8" rx="4" fill="#0F2A4A" />
        <rect x="84" y="178" width="48" height="6" rx="3" fill="#8EA3B8" />
        {/* Bar chart */}
        {[
          { x: 84,  h: 44, v: 0.6 },
          { x: 104, h: 58, v: 0.8 },
          { x: 124, h: 36, v: 0.5 },
          { x: 144, h: 66, v: 0.9 },
          { x: 164, h: 50, v: 0.68 },
          { x: 184, h: 72, v: 1.0 },
          { x: 204, h: 62, v: 0.85 },
          { x: 224, h: 55, v: 0.75 },
          { x: 244, h: 68, v: 0.93 },
        ].map((bar, i) => (
          <g key={i}>
            <rect x={bar.x} y={252 - bar.h} width="16" height={bar.h} rx="3" fill={i === 5 ? '#1A6FE8' : '#EBF2FF'} />
          </g>
        ))}
        {/* X axis */}
        <line x1="84" y1="252" x2="260" y2="252" stroke="#DDE4ED" strokeWidth="1" />

        {/* Line chart card */}
        <rect x="280" y="158" width="196" height="112" rx="8" fill="white" stroke="#DDE4ED" strokeWidth="1" />
        <rect x="292" y="166" width="88" height="8" rx="4" fill="#0F2A4A" />
        <rect x="292" y="178" width="60" height="6" rx="3" fill="#8EA3B8" />
        {/* Line chart */}
        <polyline
          points="292,234 312,222 332,238 352,210 372,218 392,200 412,208 432,196 452,204 468,192"
          stroke="#1A6FE8"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="292,244 312,240 332,248 352,236 372,242 392,230 412,238 432,226 452,234 468,222"
          stroke="#DDE4ED"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dot at current */}
        <circle cx="452" cy="226" r="4" fill="white" stroke="#1A6FE8" strokeWidth="2" />
        {/* Tooltip */}
        <rect x="430" y="208" width="50" height="18" rx="4" fill="#0F2A4A" />
        <rect x="436" y="213" width="38" height="6" rx="3" fill="rgba(255,255,255,0.5)" />

        {/* Table / data rows */}
        <rect x="72" y="278" width="404" height="28" rx="4" fill="white" stroke="#DDE4ED" strokeWidth="1" />
        {/* Header row */}
        <rect x="80" y="283" width="48" height="6" rx="3" fill="#8EA3B8" />
        <rect x="160" y="283" width="60" height="6" rx="3" fill="#8EA3B8" />
        <rect x="280" y="283" width="48" height="6" rx="3" fill="#8EA3B8" />
        <rect x="400" y="283" width="36" height="6" rx="3" fill="#8EA3B8" />
        {/* Status pill */}
        <rect x="396" y="280" width="48" height="12" rx="6" fill="#ECFDF5" />
        <rect x="402" y="283" width="36" height="6" rx="3" fill="#16A34A" />
      </svg>
    </div>
  );
};

export default HeroMockup;
