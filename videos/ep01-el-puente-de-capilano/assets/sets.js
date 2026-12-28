/* Modular full-bleed 720x1280 vertical location sets for AI Video Studio (ZERO repeated café!)
 * Used across serie-v2 (ep01..ep30) alongside window.Rig characters and Fluent 3D stickers. */
window.Sets = (() => {
  function svgCanyonBridge(p) {
    // Pinos escalonados multicapa (no triángulos planos) en ambos barrancos
    const pine = (x, baseY, h, col) => {
      const w = h * 0.30;
      return `<g>
        <rect x="${(x - 4).toFixed(1)}" y="${(baseY - 22).toFixed(1)}" width="8" height="28" fill="#181210"/>
        <polygon points="${x},${baseY - h * 0.48} ${x - w},${baseY - 12} ${x + w},${baseY - 12}" fill="${col}"/>
        <polygon points="${x},${baseY - h * 0.78} ${x - w * 0.78},${baseY - h * 0.34} ${x + w * 0.78},${baseY - h * 0.34}" fill="${col}"/>
        <polygon points="${x},${baseY - h} ${x - w * 0.56},${baseY - h * 0.62} ${x + w * 0.56},${baseY - h * 0.62}" fill="${col}"/>
      </g>`;
    };
    const pines = [
      pine(22, 742, 165, "#0d2224"), pine(62, 756, 130, "#102b2c"), pine(106, 766, 98, "#123232"),
      pine(696, 744, 172, "#0d2224"), pine(656, 758, 134, "#102b2c"), pine(612, 768, 102, "#123232"),
      pine(166, 610, 74, "#182d38"), pine(546, 608, 78, "#182d38"),
    ].join("");
    const stars = [[64,142],[148,96],[244,168],[338,112],[448,184],[604,130],[672,212],[392,248],[198,292]]
      .map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2===0?2.4:1.6}" fill="#fef3c7" opacity="${i%2===0?0.65:0.4}"/>`).join("");

    // Tablas continuas siguiendo curva catenaria real (y=730 en torres -> 780 en centro)
    const yDeck = (x) => {
      const t = (x - 76) / 568;
      return 718 + Math.sin(Math.max(0, Math.min(1, t)) * Math.PI) * 52;
    };
    const yRail = (x) => yDeck(x) - 64;
    const deckPts = [];
    const railPts = [];
    const midPts = [];
    for (let i = 0; i <= 28; i++) {
      const x = 76 + i * (568 / 28);
      deckPts.push(`${x.toFixed(1)},${yDeck(x).toFixed(1)}`);
      railPts.push(`${x.toFixed(1)},${yRail(x).toFixed(1)}`);
      midPts.push(`${x.toFixed(1)},${(yDeck(x) - 32).toFixed(1)}`);
    }
    const slats = [];
    for (let i = 0; i <= 24; i++) {
      const x = 86 + i * (548 / 24);
      const yd = yDeck(x);
      const yr = yRail(x);
      const shadow = i % 2 === 0 ? "#8a5c38" : "#6f4729";
      // Cable tensor vertical + poste lateral + tablón de madera con canto
      slats.push(
        `<line x1="${x.toFixed(1)}" y1="${yr.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yd.toFixed(1)}" stroke="#cbd5e1" stroke-width="1.8" opacity="0.72"/>` +
        `<rect x="${(x - 10).toFixed(1)}" y="${(yd - 4).toFixed(1)}" width="20" height="10" rx="2" fill="${shadow}" stroke="#3b2313" stroke-width="1.5"/>` +
        `<rect x="${(x - 10).toFixed(1)}" y="${(yd + 4).toFixed(1)}" width="20" height="6" rx="1" fill="#3a2314"/>`
      );
    }

    return `
      <defs>
        <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b1326"/>
          <stop offset="40%" stop-color="#1e2d4c"/>
          <stop offset="68%" stop-color="#5a3b4e"/>
          <stop offset="86%" stop-color="#22303c"/>
          <stop offset="100%" stop-color="#091318"/>
        </linearGradient>
        <linearGradient id="${p}-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(226,232,240,0)"/>
          <stop offset="35%" stop-color="rgba(226,232,240,0.26)"/>
          <stop offset="72%" stop-color="rgba(186,230,253,0.14)"/>
          <stop offset="100%" stop-color="rgba(15,23,42,0)"/>
        </linearGradient>
        <linearGradient id="${p}-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#154c61"/>
          <stop offset="100%" stop-color="#0b2836"/>
        </linearGradient>
        <radialGradient id="${p}-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fffbeb" stop-opacity="0.95"/>
          <stop offset="35%" stop-color="#fde68a" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#${p}-sky)"/>
      ${stars}
      <!-- Luna cálida con halo atmosférico -->
      <circle cx="520" cy="300" r="145" fill="url(#${p}-moon)"/>
      <circle cx="520" cy="300" r="40" fill="#fef3c7" opacity="0.9"/>
      <!-- 3 planos de montañas con perspectiva atmosférica -->
      <path d="M0,565 L105,465 L210,540 L330,425 L470,548 L590,452 L720,535 L720,1280 L0,1280 Z" fill="#1b263d" opacity="0.88"/>
      <path d="M0,645 L130,545 L265,638 L395,552 L530,636 L655,548 L720,618 L720,1280 L0,1280 Z" fill="#132632" opacity="0.94"/>
      <path d="M0,725 L155,610 L315,722 L475,622 L620,708 L720,652 L720,1280 L0,1280 Z" fill="#0e1e26"/>
      <!-- Neblina flotante del cañón -->
      <rect x="0" y="750" width="720" height="330" fill="url(#${p}-mist)"/>
      <ellipse cx="280" cy="910" rx="260" ry="52" fill="rgba(226,232,240,0.09)"/>
      <ellipse cx="470" cy="965" rx="230" ry="44" fill="rgba(226,232,240,0.07)"/>
      <!-- Acantilados rocosos con aristas -->
      <path d="M0,685 L78,700 L122,790 L132,1280 L0,1280 Z" fill="#0a161b"/>
      <path d="M0,685 L78,700 L96,745 L42,840 L0,820 Z" fill="#13262e" opacity="0.7"/>
      <path d="M720,685 L642,700 L598,790 L588,1280 L720,1280 Z" fill="#0a161b"/>
      <path d="M720,685 L642,700 L624,745 L678,840 L720,820 Z" fill="#13262e" opacity="0.7"/>
      ${pines}
      <!-- Puente colgante Capilano (torres en A, cables dobles, tirantes y pasarela curva) -->
      <g id="${p}-bridge">
        <!-- Cables traseros + sombras suaves -->
        <polyline points="0,636 76,580 ${railPts.join(" ")} 644,580 720,636" fill="none" stroke="rgba(15,23,42,0.5)" stroke-width="10" stroke-linecap="round"/>
        <!-- Torre izquierda en madera con cruceta -->
        <line x1="60" y1="752" x2="72" y2="556" stroke="#4f2f1d" stroke-width="14" stroke-linecap="round"/>
        <line x1="94" y1="752" x2="82" y2="556" stroke="#3b2314" stroke-width="14" stroke-linecap="round"/>
        <rect x="54" y="552" width="46" height="14" rx="4" fill="#6b4229"/>
        <line x1="64" y1="628" x2="90" y2="628" stroke="#6b4229" stroke-width="7"/>
        <line x1="62" y1="688" x2="92" y2="688" stroke="#6b4229" stroke-width="7"/>
        <!-- Farol cálido izq -->
        <circle cx="77" cy="540" r="24" fill="rgba(251,191,36,0.28)"/>
        <rect x="70" y="530" width="14" height="18" rx="3" fill="#fde68a" stroke="#78350f" stroke-width="2"/>
        <!-- Torre derecha en madera con cruceta -->
        <line x1="626" y1="752" x2="638" y2="556" stroke="#3b2314" stroke-width="14" stroke-linecap="round"/>
        <line x1="660" y1="752" x2="648" y2="556" stroke="#4f2f1d" stroke-width="14" stroke-linecap="round"/>
        <rect x="620" y="552" width="46" height="14" rx="4" fill="#6b4229"/>
        <line x1="630" y1="628" x2="656" y2="628" stroke="#6b4229" stroke-width="7"/>
        <line x1="628" y1="688" x2="658" y2="688" stroke="#6b4229" stroke-width="7"/>
        <!-- Farol cálido der -->
        <circle cx="643" cy="540" r="24" fill="rgba(251,191,36,0.28)"/>
        <rect x="636" y="530" width="14" height="18" rx="3" fill="#fde68a" stroke="#78350f" stroke-width="2"/>
        <!-- Cable guía central + cable principal de acero -->
        <polyline points="${midPts.join(" ")}" fill="none" stroke="#94a3b8" stroke-width="2.5" opacity="0.65"/>
        <polyline points="0,636 76,568 ${railPts.join(" ")} 644,568 720,636" fill="none" stroke="#e2e8f0" stroke-width="4.5" stroke-linejoin="round"/>
        <polyline points="0,656 76,588 ${deckPts.map((pt)=>{const[a,b]=pt.split(",");return`${a},${(Number(b)-58).toFixed(1)}`;}).join(" ")} 644,588 720,656" fill="none" stroke="#a67c52" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- Base continua de la pasarela + tablones individuales -->
        <polyline points="${deckPts.join(" ")}" fill="none" stroke="#2d1a0f" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
        ${slats.join("")}
      </g>
      <!-- Río profundo entre neblina -->
      <path d="M180,1132 Q360,1098 540,1132 L585,1280 L135,1280 Z" fill="url(#${p}-water)"/>
      <path d="M235,1148 Q360,1122 485,1148" fill="none" stroke="rgba(186,230,253,0.22)" stroke-width="6"/>
      <line id="${p}-rip1" x1="250" y1="1175" x2="365" y2="1175" stroke="rgba(186,230,253,0.45)" stroke-width="4" stroke-linecap="round"/>
      <line id="${p}-rip2" x1="340" y1="1215" x2="470" y2="1215" stroke="rgba(186,230,253,0.34)" stroke-width="4" stroke-linecap="round"/>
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
