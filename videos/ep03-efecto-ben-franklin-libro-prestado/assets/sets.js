/* Modular full-bleed 720x1280 vertical location sets for AI Video Studio (ZERO repeated café!)
 * Used across serie-v2 (ep01..ep30) alongside window.Rig characters and Fluent 3D stickers. */
window.Sets = (() => {
  function svgCanyonBridge(p) {
    const pines = [35, 85, 130, 585, 635, 685]
      .map((x, i) => {
        const h = 150 + (i % 3) * 45;
        return `<polygon points="${x},${740 - h} ${x - 36},760 ${x + 36},760" fill="#0d1b20"/>`;
      })
      .join("");
    const planks = Array.from({ length: 13 })
      .map((_, i) => {
        const px = 98 + i * 42;
        const dip = Math.sin((i / 12) * Math.PI) * 58;
        const py = 740 + dip;
        return `<rect x="${px}" y="${py}" width="26" height="12" rx="3" fill="#5c3d28" stroke="#362113" stroke-width="2"/>
                <line x1="${px + 13}" y1="${py}" x2="${px + 13}" y2="${py - 84 + dip * 0.25}" stroke="#8c6747" stroke-width="2.5"/>`;
      })
      .join("");
    return `
      <defs>
        <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#101a2e"/>
          <stop offset="45%" stop-color="#2c3354"/>
          <stop offset="78%" stop-color="#6b444c"/>
          <stop offset="100%" stop-color="#0b1519"/>
        </linearGradient>
        <linearGradient id="${p}-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(226,232,240,0)"/>
          <stop offset="28%" stop-color="rgba(226,232,240,0.22)"/>
          <stop offset="100%" stop-color="rgba(15,23,42,0)"/>
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#${p}-sky)"/>
      <circle cx="520" cy="310" r="95" fill="rgba(251,191,36,0.16)"/>
      <circle cx="520" cy="310" r="46" fill="rgba(254,243,199,0.55)"/>
      <!-- Distant misty ridges -->
      <path d="M0,620 L140,460 L290,580 L450,430 L610,560 L720,490 L720,1280 L0,1280 Z" fill="#172436" opacity="0.82"/>
      <path d="M0,740 L170,600 L360,720 L540,590 L720,710 L720,1280 L0,1280 Z" fill="#0f1d24"/>
      <rect x="0" y="760" width="720" height="340" fill="url(#${p}-mist)"/>
      <!-- Deep canyon walls -->
      <path d="M0,680 L115,695 L130,1280 L0,1280 Z" fill="#0b1519"/>
      <path d="M720,680 L605,695 L590,1280 L720,1280 Z" fill="#0b1519"/>
      ${pines}
      <!-- Suspension bridge group (sways gently in GSAP) -->
      <g id="${p}-bridge">
        <rect x="68" y="575" width="24" height="235" rx="6" fill="#462b1c"/>
        <rect x="628" y="575" width="24" height="235" rx="6" fill="#462b1c"/>
        <path d="M0,615 Q360,745 720,615" fill="none" stroke="#a67c52" stroke-width="5"/>
        <path d="M0,645 Q360,795 720,645" fill="none" stroke="#855f3c" stroke-width="4"/>
        ${planks}
      </g>
      <!-- River far below -->
      <path d="M190,1150 Q360,1115 530,1150 L560,1280 L160,1280 Z" fill="#163547"/>
      <line id="${p}-rip1" x1="250" y1="1175" x2="365" y2="1175" stroke="rgba(186,230,253,0.35)" stroke-width="4" stroke-linecap="round"/>
      <line id="${p}-rip2" x1="340" y1="1215" x2="470" y2="1215" stroke="rgba(186,230,253,0.28)" stroke-width="4" stroke-linecap="round"/>
    `;
  }

  function svgParkBridge(p) {
    return `
      <defs>
        <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e2d38"/>
          <stop offset="60%" stop-color="#334c54"/>
          <stop offset="100%" stop-color="#1f332c"/>
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#${p}-sky)"/>
      <circle cx="170" cy="240" r="70" fill="rgba(226,232,240,0.14)"/>
      <!-- Soft park hills -->
      <path d="M0,670 Q180,560 390,660 T720,620 L720,1280 L0,1280 Z" fill="#233d35"/>
      <path d="M0,740 Q240,680 480,745 T720,720 L720,1280 L0,1280 Z" fill="#1a2f2a"/>
      <!-- Soft rounded trees -->
      <g fill="#26473d">
        <rect x="82" y="610" width="16" height="90" fill="#3a2a20"/>
        <circle cx="90" cy="575" r="56"/>
        <rect x="614" y="615" width="16" height="90" fill="#3a2a20"/>
        <circle cx="622" cy="580" r="52"/>
      </g>
      <!-- Flat safe concrete bridge -->
      <rect x="0" y="750" width="720" height="44" fill="#94a3b8"/>
      <rect x="0" y="794" width="720" height="12" fill="#64748b"/>
      <rect x="0" y="714" width="720" height="8" fill="#cbd5e1"/>
      <rect x="60" y="714" width="12" height="38" fill="#cbd5e1"/>
      <rect x="240" y="714" width="12" height="38" fill="#cbd5e1"/>
      <rect x="468" y="714" width="12" height="38" fill="#cbd5e1"/>
      <rect x="648" y="714" width="12" height="38" fill="#cbd5e1"/>
      <!-- Calm river beneath -->
      <rect x="0" y="806" width="720" height="474" fill="#163a47"/>
      <line id="${p}-w1" x1="90" y1="900" x2="270" y2="900" stroke="rgba(186,230,253,0.28)" stroke-width="5" stroke-linecap="round"/>
      <line id="${p}-w2" x1="410" y1="990" x2="610" y2="990" stroke="rgba(186,230,253,0.24)" stroke-width="5" stroke-linecap="round"/>
      <line id="${p}-w3" x1="180" y1="1090" x2="460" y2="1090" stroke="rgba(186,230,253,0.22)" stroke-width="5" stroke-linecap="round"/>
    `;
  }

  function svgCreamLab(p) {
    const dots = [];
    for (let x = 40; x <= 680; x += 64) {
      for (let y = 40; y <= 1240; y += 64) {
        dots.push(`<circle cx="${x}" cy="${y}" r="2.2" fill="rgba(28,18,13,0.10)"/>`);
      }
    }
    return `
      <rect width="720" height="1280" fill="#f7efe3"/>
      <circle cx="360" cy="520" r="320" fill="rgba(251,191,36,0.14)"/>
      ${dots.join("")}
      <rect x="0" y="1020" width="720" height="260" fill="#eadfd0"/>
      <line x1="0" y1="1020" x2="720" y2="1020" stroke="rgba(28,18,13,0.12)" stroke-width="2"/>
    `;
  }

  function svgBedroom(p, mood) {
    const isWarm = mood === "warm";
    const wallTop = isWarm ? "#2b1c18" : "#0e1522";
    const wallBot = isWarm ? "#3d2720" : "#182336";
    const floor = isWarm ? "#1f1410" : "#090f18";
    const winSky = isWarm ? "#1a1f36" : "#0a101b";
    const accent = isWarm ? "#fbbf24" : "#60a5fa";
    const lampGlow = isWarm ? "rgba(251,191,36,0.24)" : "rgba(96,165,250,0.22)";
    return `
      <defs>
        <linearGradient id="${p}-w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${wallTop}"/>
          <stop offset="100%" stop-color="${wallBot}"/>
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#${p}-w)"/>
      <!-- Apartment window showing night buildings -->
      <rect x="86" y="190" width="260" height="310" rx="14" fill="${winSky}" stroke="${isWarm ? "#5c3b2a" : "#25364f"}" stroke-width="10"/>
      <rect x="115" y="340" width="52" height="150" fill="#1e293b"/>
      <rect x="180" y="290" width="66" height="200" fill="#162030"/>
      <rect x="260" y="365" width="60" height="125" fill="#1e293b"/>
      <circle cx="135" cy="365" r="4" fill="${accent}" opacity="0.7"/>
      <circle cx="205" cy="330" r="4" fill="${accent}" opacity="0.8"/>
      <circle cx="222" cy="380" r="4" fill="#fde68a" opacity="0.6"/>
      <!-- Wall shelf + plant -->
      <rect x="420" y="320" width="220" height="14" rx="5" fill="${isWarm ? "#6b412c" : "#26374d"}"/>
      <rect x="445" y="266" width="22" height="54" rx="3" fill="${isWarm ? "#c9623f" : "#475569"}"/>
      <rect x="472" y="276" width="18" height="44" rx="3" fill="${isWarm ? "#35756d" : "#334155"}"/>
      <rect x="550" y="280" width="46" height="40" rx="6" fill="${isWarm ? "#b45309" : "#334155"}"/>
      <ellipse cx="573" cy="268" rx="32" ry="18" fill="${isWarm ? "#2f6b4f" : "#2a3f4a"}"/>
      <!-- Floor lamp glow -->
      <circle cx="620" cy="590" r="190" fill="${lampGlow}"/>
      <rect x="616" y="610" width="8" height="390" fill="#0f172a"/>
      <polygon points="575,610 665,610 648,548 592,548" fill="${accent}" opacity="0.85"/>
      <!-- Cozy floor & couch/desk silhouette -->
      <rect x="0" y="990" width="720" height="290" fill="${floor}"/>
      <line x1="0" y1="990" x2="720" y2="990" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
      <rect x="82" y="830" width="430" height="170" rx="28" fill="${isWarm ? "#4e2d20" : "#1e2c40"}"/>
      <rect x="62" y="895" width="470" height="110" rx="22" fill="${isWarm ? "#683b29" : "#263952"}"/>
    `;
  }

  function svgNightFairground(p) {
    const stars = [
      [80, 120], [160, 210], [260, 95], [390, 150], [520, 88], [640, 185], [110, 310], [600, 290], [320, 240],
    ]
      .map(([x, y], i) => `<circle id="${p}-st-${i}" cx="${x}" cy="${y}" r="${i % 2 === 0 ? 2.8 : 2}" fill="#fef3c7" opacity="0.7"/>`)
      .join("");
    const spokes = Array.from({ length: 10 })
      .map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const x2 = (360 + Math.cos(a) * 195).toFixed(1);
        const y2 = (430 + Math.sin(a) * 195).toFixed(1);
        return `<line x1="360" y1="430" x2="${x2}" y2="${y2}" stroke="rgba(251,191,36,0.52)" stroke-width="3"/>
                <circle cx="${x2}" cy="${y2}" r="11" fill="#fbbf24" stroke="#7c2d12" stroke-width="3"/>`;
      })
      .join("");
    const bulbs = Array.from({ length: 9 })
      .map((_, i) => {
        const bx = 55 + i * 76;
        const by = 640 + Math.sin((i / 8) * Math.PI) * 54;
        return `<circle cx="${bx}" cy="${by}" r="12" fill="rgba(251,191,36,0.28)"/>
                <circle cx="${bx}" cy="${by}" r="5" fill="#fef3c7"/>`;
      })
      .join("");
    return `
      <defs>
        <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b1024"/>
          <stop offset="52%" stop-color="#22193d"/>
          <stop offset="86%" stop-color="#4e2636"/>
          <stop offset="100%" stop-color="#140d12"/>
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#${p}-sky)"/>
      ${stars}
      <!-- Rotating glowing Ferris wheel -->
      <circle cx="360" cy="430" r="245" fill="rgba(251,191,36,0.08)"/>
      <g id="${p}-wheel">
        <circle cx="360" cy="430" r="195" fill="none" stroke="rgba(251,191,36,0.68)" stroke-width="6"/>
        <circle cx="360" cy="430" r="130" fill="none" stroke="rgba(251,146,60,0.42)" stroke-width="3"/>
        ${spokes}
        <circle cx="360" cy="430" r="18" fill="#fbbf24"/>
      </g>
      <!-- Wheel A-frame legs -->
      <line x1="360" y1="430" x2="220" y2="850" stroke="#1e1b2e" stroke-width="14"/>
      <line x1="360" y1="430" x2="500" y2="850" stroke="#1e1b2e" stroke-width="14"/>
      <!-- City skyline glow behind railing -->
      <rect x="0" y="750" width="720" height="530" fill="#120c14"/>
      <rect x="36" y="675" width="90" height="220" fill="#1b1526"/>
      <rect x="145" y="710" width="110" height="185" fill="#161121"/>
      <rect x="490" y="690" width="95" height="205" fill="#1b1526"/>
      <rect x="605" y="655" width="100" height="240" fill="#161121"/>
      <!-- String lights -->
      <path d="M0,625 Q360,720 720,625" fill="none" stroke="rgba(254,243,199,0.35)" stroke-width="2.5"/>
      ${bulbs}
      <!-- Grounded overlook terrace floor -->
      <rect x="0" y="998" width="720" height="282" fill="#140d10"/>
      <line x1="0" y1="998" x2="720" y2="998" stroke="rgba(251,191,36,0.28)" stroke-width="3"/>
    `;
  }

  return {
    svgCanyonBridge,
    svgParkBridge,
    svgCreamLab,
    svgBedroom,
    svgNightFairground,
  };
})();
