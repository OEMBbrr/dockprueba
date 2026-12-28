/* 30 LOCACIONES ÚNICAS full-bleed 720x1280 (cero repetición de cafetería).
 * Cada episodio de serie-v2 usa su propio escenario principal + mundos secundarios (cream_lab, bedroom, fairground, park_bridge). */
window.Sets30 = (() => {
  const grad = (id, stops) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;

  function tvStudio(p) {
    const lights = [110, 235, 360, 485, 610]
      .map((x, i) => `<polygon points="${x},0 ${x - 78},820 ${x + 78},820" fill="rgba(251,191,36,${i === 2 ? 0.16 : 0.08})"/><circle cx="${x}" cy="34" r="14" fill="#fef3c7"/>`)
      .join("");
    return `<defs>${grad(p + "g", [["0%", "#111633"], ["55%", "#1f1d4c"], ["100%", "#0a0c1c"]])}</defs>
      <rect width="720" height="1280" fill="url(#${p}g)"/>
      ${lights}
      <rect x="64" y="210" width="592" height="220" rx="22" fill="#0d1330" stroke="#60a5fa" stroke-width="5"/>
      <rect x="86" y="232" width="548" height="176" rx="14" fill="rgba(96,165,250,0.08)"/>
      <circle cx="360" cy="705" r="245" fill="rgba(244,114,182,0.10)"/>
      <!-- Two contestant podiums -->
      <rect x="118" y="805" width="136" height="215" rx="14" fill="#1e2956" stroke="#60a5fa" stroke-width="4"/>
      <rect x="140" y="832" width="92" height="44" rx="8" fill="#0f172a"/>
      <rect x="466" y="805" width="136" height="215" rx="14" fill="#3a1c3f" stroke="#f472b6" stroke-width="4"/>
      <rect x="488" y="832" width="92" height="44" rx="8" fill="#0f172a"/>
      <ellipse cx="360" cy="1025" rx="340" ry="48" fill="#161d40" stroke="rgba(251,191,36,0.35)" stroke-width="3"/>
      <rect x="0" y="1025" width="720" height="255" fill="#0a0e22"/>`;
  }

  function colonialLibrary(p) {
    const books = (y, seed) =>
      Array.from({ length: 14 })
        .map((_, i) => {
          const cols = ["#7c2d12", "#1e3a5f", "#3f4f2f", "#5b2142", "#92400e", "#2d3b4e"];
          const h = 58 + ((i * 7 + seed) % 24);
          return `<rect x="${44 + i * 44}" y="${y - h}" width="36" height="${h}" rx="3" fill="${cols[(i + seed) % cols.length]}" stroke="rgba(0,0,0,0.3)" stroke-width="1.5"/>`;
        })
        .join("");
    return `<defs>${grad(p + "g", [["0%", "#1b110c"], ["60%", "#2d1d13"], ["100%", "#120a07"]])}</defs>
      <rect width="720" height="1280" fill="url(#${p}g)"/>
      <circle cx="360" cy="540" r="290" fill="rgba(251,191,36,0.14)"/>
      <!-- Tall wooden bookcases -->
      <rect x="26" y="110" width="668" height="840" rx="10" fill="#1f130c" stroke="#5a3822" stroke-width="10"/>
      ${[240, 355, 470, 585, 700].map((sy, idx) => `${books(sy, idx * 3)}<rect x="26" y="${sy}" width="668" height="16" fill="#4f311e"/>`).join("")}
      <!-- Arch window halo behind desk -->
      <path d="M235,340 C235,195 485,195 485,340 L485,680 L235,680 Z" fill="rgba(254,243,199,0.06)" stroke="#7c4e2e" stroke-width="6"/>
      <!-- Heavy oak reading desk -->
      <rect x="0" y="950" width="720" height="330" fill="#1a0f0a"/>
      <rect x="110" y="885" width="500" height="38" rx="10" fill="#5e3a24" stroke="#855638" stroke-width="2"/>
      <rect x="145" y="923" width="430" height="135" fill="#3a2315"/>
      <circle cx="360" cy="842" r="46" fill="rgba(251,191,36,0.22)"/>`;
  }

  function labVault(p) {
    const rings = [110, 195, 285].map((r, i) => `<circle cx="360" cy="480" r="${r}" fill="none" stroke="rgba(167,139,250,${0.32 - i * 0.08})" stroke-width="2.5" stroke-dasharray="12 10"/>`).join("");
    return `<defs>${grad(p + "g", [["0%", "#0f0d24"], ["55%", "#1d1842"], ["100%", "#0a0918"]])}</defs>
      <rect width="720" height="1280" fill="url(#${p}g)"/>
      ${rings}
      <!-- 3 glowing vault arches representing 3 tiers of 36 questions -->
      <path d="M62,340 C62,250 226,250 226,340 L226,955 L62,955 Z" fill="rgba(96,165,250,0.08)" stroke="#60a5fa" stroke-width="4"/>
      <path d="M278,285 C278,195 442,195 442,285 L442,955 L278,955 Z" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" stroke-width="5"/>
      <path d="M494,340 C494,250 658,250 658,340 L658,955 L494,955 Z" fill="rgba(244,114,182,0.10)" stroke="#f472b6" stroke-width="4"/>
      <rect x="0" y="955" width="720" height="325" fill="#0d0b1e"/>
      <line x1="0" y1="955" x2="720" y2="955" stroke="rgba(167,139,250,0.4)" stroke-width="3"/>`;
  }

  function mindBrowser(p) {
    const tabs = [0, 1, 2, 3, 4]
      .map((i) => `<rect x="${70 + i * 116}" y="${170}" width="106" height="44" rx="12" fill="${i === 2 ? "#f43f5e" : "#1e293b"}" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>`)
      .join("");
    return `<defs>${grad(p + "g", [["0%", "#0d1220"], ["60%", "#181d38"], ["100%", "#090b14"]])}</defs>
      <rect width="720" height="1280" fill="url(#${p}g)"/>
      <circle cx="520" cy="360" r="240" fill="rgba(244,63,94,0.14)"/>
      <circle cx="190" cy="640" r="210" fill="rgba(56,189,248,0.12)"/>
      <!-- Giant floating browser chrome -->
      <rect x="46" y="150" width="628" height="820" rx="28" fill="#11162a" stroke="rgba(148,163,184,0.34)" stroke-width="3"/>
      ${tabs}
      <line x1="46" y1="226" x2="674" y2="226" stroke="rgba(148,163,184,0.22)" stroke-width="2"/>
      <rect x="86" y="256" width="548" height="36" rx="18" fill="rgba(255,255,255,0.06)"/>
      <rect x="0" y="970" width="720" height="310" fill="#080a12"/>`;
  }

  function radioBooth(p) {
    const bars = Array.from({ length: 17 })
      .map((_, i) => {
        const h = 38 + Math.abs(Math.sin(i * 0.7)) * 110;
        return `<rect x="${92 + i * 32}" y="${420 - h / 2}" width="18" height="${h}" rx="9" fill="${i % 3 === 0 ? "#fbbf24" : "#34d399"}" opacity="0.72"/>`;
      })
      .join("");
    return `<defs>${grad(p + "g", [["0%", "#0d161b"], ["60%", "#16262e"], ["100%", "#090f12"]])}</defs>
      <rect width="720" height="1280" fill="url(#${p}g)"/>
      <rect x="52" y="140" width="616" height="84" rx="16" fill="#2b0f12" stroke="#f87171" stroke-width="4"/>
      <text x="360" y="196" text-anchor="middle" fill="#fecaca" font-family="Outfit,sans-serif" font-size="38" font-weight="900" letter-spacing="8">ON AIR</text>
      <g id="${p}-waves">${bars}</g>
      <!-- Acoustic foam grid -->
      <rect x="0" y="610" width="720" height="350" fill="#101b21"/>
      <rect x="0" y="960" width="720" height="320" fill="#0b1116"/>
      <rect x="120" y="880" width="480" height="36" rx="10" fill="#2a3a42"/>`;
  }

  function simpleWorld(p, top, mid, bot, shapes) {
    return `<defs>${grad(p + "g", [["0%", top], ["58%", mid], ["100%", bot]])}</defs><rect width="720" height="1280" fill="url(#${p}g)"/>${shapes}`;
  }

  return {
    canyon_bridge: (p) => window.Sets.svgCanyonBridge(p),
    tv_studio: tvStudio,
    colonial_library: colonialLibrary,
    lab_vault: labVault,
    mind_browser: mindBrowser,
    radio_booth: radioBooth,
    negotiation_room: (p) => simpleWorld(p, "#0d1522", "#172638", "#0a1019", '<rect x="64" y="180" width="592" height="440" fill="rgba(186,230,253,0.06)" stroke="#334155" stroke-width="6"/><ellipse cx="360" cy="950" rx="280" ry="60" fill="#243449"/>'),
    cinema_hall: (p) => simpleWorld(p, "#140b16", "#2b1222", "#0b070c", '<polygon points="360,120 40,860 680,860" fill="rgba(251,191,36,0.12)"/><rect x="80" y="180" width="560" height="320" rx="12" fill="#f8fafc" opacity="0.14"/><rect x="0" y="950" width="720" height="330" fill="#3a0d16"/>'),
    improv_stage: (p) => simpleWorld(p, "#1c0b12", "#3a121f", "#12080a", '<rect x="0" y="0" width="110" height="990" fill="#7f1d1d"/><rect x="610" y="0" width="110" height="990" fill="#7f1d1d"/><polygon points="300,0 420,0 590,1040 130,1040" fill="rgba(251,191,36,0.16)"/><rect x="0" y="980" width="720" height="300" fill="#291712"/>'),
    roller_coaster: (p) => simpleWorld(p, "#0e1b36", "#263868", "#10172b", '<path d="M0,780 Q150,360 320,660 T640,420 T720,620" fill="none" stroke="#f472b6" stroke-width="10"/><path d="M0,805 Q150,385 320,685 T640,445 T720,645" fill="none" stroke="#fbbf24" stroke-width="4"/><rect x="0" y="980" width="720" height="300" fill="#0b1020"/>'),
    photo_filmstrip: (p) => simpleWorld(p, "#18100d", "#2c1914", "#0e0807", '<rect x="30" y="0" width="44" height="1280" fill="#090605"/><rect x="646" y="0" width="44" height="1280" fill="#090605"/><circle cx="360" cy="480" r="240" fill="rgba(239,68,68,0.14)"/>'),
    aerial_plaza: (p) => simpleWorld(p, "#142129", "#1d323b", "#0f1a20", '<circle cx="360" cy="560" r="105" fill="none" stroke="#f472b6" stroke-width="4"/><circle cx="360" cy="560" r="200" fill="none" stroke="#fbbf24" stroke-width="4"/><circle cx="360" cy="560" r="300" fill="none" stroke="#60a5fa" stroke-width="3" stroke-dasharray="10 10"/>'),
    mirror_gallery: (p) => simpleWorld(p, "#0e1726", "#1d2e44", "#0b111c", '<rect x="90" y="160" width="230" height="720" rx="16" fill="rgba(186,230,253,0.08)" stroke="#93c5fd" stroke-width="5"/><rect x="400" y="160" width="230" height="720" rx="16" fill="rgba(186,230,253,0.08)" stroke="#93c5fd" stroke-width="5"/>'),
    quadrant_board: (p) => simpleWorld(p, "#f7efe3", "#f1e6d6", "#e7d8c5", '<line x1="360" y1="180" x2="360" y2="900" stroke="#1c120d" stroke-width="4" opacity="0.4"/><line x1="70" y1="540" x2="650" y2="540" stroke="#1c120d" stroke-width="4" opacity="0.4"/>'),
    chess_hall: (p) => simpleWorld(p, "#121218", "#232333", "#0b0b10", '<rect x="0" y="900" width="720" height="380" fill="#18181f"/><polygon points="60,900 220,900 180,1280 0,1280" fill="#f1f5f9" opacity="0.16"/><polygon points="360,900 520,900 580,1280 340,1280" fill="#f1f5f9" opacity="0.16"/>'),
    observatory: (p) => simpleWorld(p, "#070b1a", "#141d3d", "#0b1124", '<circle cx="360" cy="400" r="240" fill="none" stroke="rgba(254,243,199,0.28)" stroke-width="4"/><circle cx="180" cy="240" r="5" fill="#fef3c7"/><circle cx="540" cy="290" r="6" fill="#fde68a"/><circle cx="420" cy="180" r="4" fill="#93c5fd"/>'),
    four_doors: (p) => simpleWorld(p, "#161426", "#231e38", "#0c0a14", ['#ef4444','#94a3b8','#60a5fa','#34d399'].map((c,i)=>`<rect x="${42+i*168}" y="300" width="132" height="580" rx="16" fill="rgba(255,255,255,0.05)" stroke="${c}" stroke-width="5"/>`).join("")),
    radar_deck: (p) => simpleWorld(p, "#06161d", "#0d2933", "#061116", '<circle cx="360" cy="520" r="270" fill="none" stroke="rgba(52,211,153,0.34)" stroke-width="3"/><circle cx="360" cy="520" r="180" fill="none" stroke="rgba(52,211,153,0.26)" stroke-width="3"/><circle cx="360" cy="520" r="90" fill="none" stroke="rgba(52,211,153,0.22)" stroke-width="3"/>'),
    art_museum: (p) => simpleWorld(p, "#f5f1eb", "#ece5da", "#ddd4c7", '<rect x="110" y="210" width="210" height="270" fill="#1e293b" stroke="#a16207" stroke-width="10"/><rect x="400" y="210" width="210" height="270" fill="#7c2d12" stroke="#a16207" stroke-width="10"/>'),
    subway_station: (p) => simpleWorld(p, "#10161e", "#1c2633", "#090d12", '<rect x="0" y="420" width="720" height="22" fill="#facc15"/><rect x="0" y="920" width="720" height="360" fill="#18202c"/><line x1="0" y1="920" x2="720" y2="920" stroke="#facc15" stroke-width="8"/>'),
    spotlit_runway: (p) => simpleWorld(p, "#0e0c14", "#221a2e", "#08060c", '<polygon points="240,0 480,0 640,1150 80,1150" fill="rgba(251,191,36,0.18)"/><circle cx="360" cy="970" r="160" fill="rgba(251,191,36,0.22)"/>'),
    restaurant_terrace: (p) => simpleWorld(p, "#151226", "#2c1e30", "#110c14", '<circle cx="140" cy="240" r="5" fill="#fde68a"/><circle cx="560" cy="200" r="5" fill="#fde68a"/><rect x="200" y="850" width="320" height="26" rx="10" fill="#633a27"/>'),
    luxury_vault: (p) => simpleWorld(p, "#0e1318", "#1f2730", "#080b0e", '<rect x="190" y="260" width="340" height="520" rx="22" fill="rgba(251,191,36,0.06)" stroke="#fbbf24" stroke-width="5"/><polygon points="290,0 430,0 530,260 190,260" fill="rgba(254,243,199,0.14)"/>'),
    rooftop_lounge: (p) => simpleWorld(p, "#121830", "#2f2448", "#120d1a", '<rect x="0" y="920" width="720" height="360" fill="#16111e"/><rect x="60" y="640" width="110" height="280" fill="#1f1930"/><rect x="540" y="580" width="120" height="340" fill="#1f1930"/>'),
    marble_atrium: (p) => simpleWorld(p, "#e9e3d8", "#dcd3c4", "#cbc0ae", '<rect x="70" y="100" width="84" height="900" fill="#f5f1eb"/><rect x="566" y="100" width="84" height="900" fill="#f5f1eb"/><rect x="260" y="840" width="200" height="180" fill="#f5f1eb"/>'),
    campfire_woods: (p) => simpleWorld(p, "#08121c", "#12262e", "#0d100c", '<circle cx="360" cy="860" r="260" fill="rgba(251,146,60,0.20)"/><polygon points="90,460 20,760 160,760" fill="#0d1b1d"/><polygon points="620,420 550,760 690,760" fill="#0d1b1d"/>'),
    house_party: (p) => simpleWorld(p, "#190f2b", "#2e1a4a", "#10091c", '<circle cx="190" cy="400" r="140" fill="rgba(244,114,182,0.18)"/><circle cx="520" cy="560" r="150" fill="rgba(56,189,248,0.16)"/><circle cx="360" cy="820" r="110" fill="rgba(251,191,36,0.14)"/>'),
    detective_board: (p) => simpleWorld(p, "#241911", "#362519", "#1a120c", '<rect x="56" y="170" width="608" height="720" rx="18" fill="#5c3d28" stroke="#855a3b" stroke-width="10"/><line x1="160" y1="290" x2="540" y2="410" stroke="#ef4444" stroke-width="4"/><line x1="540" y1="410" x2="260" y2="660" stroke="#ef4444" stroke-width="4"/>'),
    city_rain_crosswalk: (p) => simpleWorld(p, "#0c1324", "#1b1d36", "#0b0d14", '<rect x="80" y="920" width="90" height="24" fill="#cbd5e1" opacity="0.6"/><rect x="230" y="920" width="90" height="24" fill="#cbd5e1" opacity="0.6"/><rect x="380" y="920" width="90" height="24" fill="#cbd5e1" opacity="0.6"/><rect x="530" y="920" width="90" height="24" fill="#cbd5e1" opacity="0.6"/>'),
    horizon_summit: (p) => simpleWorld(p, "#161d3b", "#6e4254", "#fb923c", '<circle cx="360" cy="700" r="170" fill="#fde68a" opacity="0.72"/><path d="M0,780 L220,660 L440,760 L720,620 L720,1280 L0,1280 Z" fill="#1e1b2c"/>'),
  };
})();
