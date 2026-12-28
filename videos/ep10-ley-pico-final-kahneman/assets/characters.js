/* Shared deterministic SVG character rigs, vertical 720x1280 café sets, and visual-metaphor props
 * for "Dos sillas, misma noche" (9:16 pure visual storytelling — show, don't tell). */
window.Rig = (() => {
  const PALETTES = {
    cold: {
      wallTop: "#09121e",
      wallBot: "#142437",
      dado: "#0d1725",
      floor: "#060b12",
      windowSky: "#070e18",
      windowFrame: "#1f3247",
      lampColor: "#93c5fd",
      lampGlow: "rgba(96, 165, 250, 0.24)",
      tableTop: "#243449",
      tableEdge: "#172333",
      bokeh: ["#3b82f6", "#64748b", "#93c5fd", "#475569"],
      steam: "rgba(186, 230, 253, 0.38)",
      plant: "#0d1b29",
    },
    warm: {
      wallTop: "#1a100c",
      wallBot: "#311e15",
      dado: "#20130e",
      floor: "#110a07",
      windowSky: "#141422",
      windowFrame: "#4b2e20",
      lampColor: "#fbbf24",
      lampGlow: "rgba(251, 191, 36, 0.27)",
      tableTop: "#633a27",
      tableEdge: "#3f2216",
      bokeh: ["#f59e0b", "#fb923c", "#fde68a", "#e86a42"],
      steam: "rgba(254, 243, 199, 0.45)",
      plant: "#19261b",
    },
  };

  function svgCafeSceneV(prefix, mood, opts = {}) {
    const c = PALETTES[mood] || PALETTES.warm;
    const isWarm = mood === "warm";
    const compact = opts.compact === true; // Used inside stacked top/bottom 720x640 panes
    const floorY = opts.floorY ?? 1006;
    const chairY = floorY - 102;
    const winTop = compact ? 345 : 210;
    const winH = compact ? 380 : 540;
    const lampY = compact ? 345 : 230;
    const dadoY = floorY - 170;

    const bokehDots = [
      [130, winTop + 120, 26, 0.22],
      [215, winTop + 210, 16, 0.16],
      [295, winTop + 95, 32, 0.18],
      [445, winTop + 180, 22, 0.2],
      [530, winTop + 110, 28, 0.18],
      [600, winTop + 230, 17, 0.15],
      [165, winTop + 310, 19, 0.17],
      [495, winTop + 330, 24, 0.16],
    ]
      .map(
        ([x, y, r, o], i) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.bokeh[i % c.bokeh.length]}" opacity="${o}" />`,
      )
      .join("");

    const rain = !isWarm
      ? [110, 185, 255, 325, 410, 485, 560, 625]
          .map(
            (x, i) =>
              `<line id="${prefix}-rain-${i}" x1="${x}" y1="${winTop + 40 + (i % 3) * 80}" x2="${x - 14}" y2="${winTop + 130 + (i % 3) * 80}" stroke="rgba(148,163,184,0.34)" stroke-width="2" stroke-linecap="round"/>`,
          )
          .join("")
      : "";

    const motes = isWarm
      ? [
          [260, lampY + 130, 3.2],
          [320, lampY + 210, 2.5],
          [410, lampY + 170, 3.6],
          [360, lampY + 290, 2.8],
          [460, lampY + 260, 2.4],
          [290, lampY + 340, 3.0],
        ]
          .map(
            ([mx, my, mr], i) =>
              `<circle id="${prefix}-mote-${i}" cx="${mx}" cy="${my}" r="${mr}" fill="#fde68a" opacity="0.45"/>`,
          )
          .join("")
      : "";

    const cityGlow = isWarm
      ? `<circle cx="360" cy="${winTop + winH - 20}" r="220" fill="rgba(251,146,60,0.1)"/>`
      : "";

    return `
      <defs>
        <linearGradient id="${prefix}-wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c.wallTop}"/>
          <stop offset="100%" stop-color="${c.wallBot}"/>
        </linearGradient>
        <linearGradient id="${prefix}-coneGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c.lampGlow}"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
        </linearGradient>
        <linearGradient id="${prefix}-skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c.windowSky}"/>
          <stop offset="100%" stop-color="${isWarm ? "#2e1f27" : "#122136"}"/>
        </linearGradient>
      </defs>

      <rect width="720" height="1280" fill="url(#${prefix}-wallGrad)"/>

      <!-- Tall arched café window -->
      <g id="${prefix}-bg-window">
        <path d="M72,${winTop + 180} C72,${winTop} 648,${winTop} 648,${winTop + 180} L648,${winTop + winH} L72,${winTop + winH} Z"
              fill="url(#${prefix}-skyGrad)" stroke="${c.windowFrame}" stroke-width="14"/>
        ${cityGlow}
        ${bokehDots}
        ${rain}
        ${motes}
        <line x1="360" y1="${winTop + 46}" x2="360" y2="${winTop + winH}" stroke="${c.windowFrame}" stroke-width="10"/>
        <line x1="72" y1="${winTop + winH * 0.56}" x2="648" y2="${winTop + winH * 0.56}" stroke="${c.windowFrame}" stroke-width="8"/>
        <rect x="52" y="${winTop + winH - 6}" width="616" height="22" rx="7" fill="${c.windowFrame}"/>
      </g>

      <!-- Wall wainscot & grounded floor -->
      <rect x="0" y="${dadoY}" width="720" height="${floorY - dadoY}" fill="${c.dado}"/>
      <rect x="0" y="${dadoY - 4}" width="720" height="5" fill="rgba(255,255,255,0.06)"/>
      <rect x="0" y="${floorY}" width="720" height="${1280 - floorY}" fill="${c.floor}"/>
      <line x1="0" y1="${floorY}" x2="720" y2="${floorY}" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>

      <!-- Pendant lamp + volumetric cone -->
      <g id="${prefix}-lamp">
        <polygon points="325,${lampY + 36} 395,${lampY + 36} 660,${floorY + 30} 60,${floorY + 30}" fill="url(#${prefix}-coneGrad)"/>
        <line x1="360" y1="0" x2="360" y2="${lampY}" stroke="#0f172a" stroke-width="5"/>
        <path d="M294,${lampY + 38} C302,${lampY - 12} 418,${lampY - 12} 426,${lampY + 38} Z"
              fill="${isWarm ? "#2c1910" : "#152334"}" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
        <ellipse cx="360" cy="${lampY + 38}" rx="28" ry="8" fill="${c.lampColor}"/>
      </g>

      <!-- Grounded café chairs -->
      <g id="${prefix}-chairs">
        <rect x="88" y="${chairY - 118}" width="16" height="${floorY - (chairY - 118) + 2}" rx="8" fill="${isWarm ? "#3a2216" : "#192638"}"/>
        <rect x="192" y="${chairY}" width="14" height="${floorY - chairY + 2}" rx="6" fill="${isWarm ? "#311c12" : "#142030"}"/>
        <rect x="88" y="${chairY - 4}" width="122" height="18" rx="8" fill="${isWarm ? "#482a1b" : "#213145"}"/>

        <rect x="616" y="${chairY - 118}" width="16" height="${floorY - (chairY - 118) + 2}" rx="8" fill="${isWarm ? "#3a2216" : "#192638"}"/>
        <rect x="514" y="${chairY}" width="14" height="${floorY - chairY + 2}" rx="6" fill="${isWarm ? "#311c12" : "#142030"}"/>
        <rect x="510" y="${chairY - 4}" width="122" height="18" rx="8" fill="${isWarm ? "#482a1b" : "#213145"}"/>
      </g>
    `;
  }

  function svgTableAndPropsV(prefix, mood, opts = {}) {
    const c = PALETTES[mood] || PALETTES.warm;
    const isWarm = mood === "warm";
    const floorY = opts.floorY ?? 1006;
    const tableY = floorY - 166;
    const showBook = opts.book !== false;
    const showPhone = opts.phone === true;
    return `
      <g id="${prefix}-table">
        <ellipse cx="360" cy="${floorY + 8}" rx="170" ry="14" fill="rgba(0,0,0,0.48)"/>
        <rect x="346" y="${tableY + 26}" width="28" height="${floorY - tableY - 24}" rx="8" fill="${c.tableEdge}"/>
        <rect x="200" y="${tableY}" width="320" height="30" rx="14" fill="${c.tableTop}"/>
        <rect x="200" y="${tableY + 20}" width="320" height="14" rx="7" fill="${c.tableEdge}"/>
        <line x1="220" y1="${tableY + 6}" x2="500" y2="${tableY + 6}" stroke="rgba(255,255,255,0.16)" stroke-width="2" stroke-linecap="round"/>

        <!-- Left coffee cup -->
        <g id="${prefix}-cup-l" transform="translate(248,${tableY - 36})">
          <rect x="0" y="10" width="36" height="28" rx="6" fill="#f3ece4"/>
          <path d="M36,16 C48,16 48,32 36,32" fill="none" stroke="#f3ece4" stroke-width="5"/>
          <ellipse cx="18" cy="38" rx="23" ry="5" fill="#dcd3c8"/>
          <path id="${prefix}-steam-l1" d="M12,4 C8,-12 20,-18 14,-34" fill="none" stroke="${c.steam}" stroke-width="3" stroke-linecap="round"/>
          <path id="${prefix}-steam-l2" d="M24,6 C28,-10 16,-16 22,-32" fill="none" stroke="${c.steam}" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <!-- Right coffee cup -->
        <g id="${prefix}-cup-r" transform="translate(432,${tableY - 36})">
          <rect x="0" y="10" width="36" height="28" rx="6" fill="${isWarm ? "#e86a42" : "#cbd5e1"}"/>
          <path d="M36,16 C48,16 48,32 36,32" fill="none" stroke="${isWarm ? "#e86a42" : "#cbd5e1"}" stroke-width="5"/>
          <ellipse cx="18" cy="38" rx="23" ry="5" fill="${isWarm ? "#d3cbc2" : "#94a3b8"}"/>
          <path id="${prefix}-steam-r1" d="M12,4 C16,-12 4,-18 10,-34" fill="none" stroke="${c.steam}" stroke-width="3" stroke-linecap="round"/>
          <path id="${prefix}-steam-r2" d="M24,6 C20,-10 32,-16 26,-32" fill="none" stroke="${c.steam}" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        ${
          showBook
            ? `<g id="${prefix}-book" transform="translate(372,${tableY - 12}) rotate(-4)">
                 <rect x="0" y="0" width="56" height="14" rx="3" fill="#2c4a46"/>
                 <rect x="3" y="3" width="50" height="8" rx="1" fill="#f7efe6"/>
               </g>`
            : ""
        }
        ${
          showPhone
            ? `<g id="${prefix}-phone-desk" transform="translate(292,${tableY - 6}) rotate(4)">
                 <rect x="0" y="0" width="32" height="8" rx="3" fill="#0f172a"/>
                 <rect x="4" y="-2" width="24" height="4" rx="2" fill="#60a5fa" opacity="0.85"/>
               </g>`
            : ""
        }

        <!-- Center candle -->
        <g transform="translate(345,${tableY - 32})">
          <rect x="0" y="14" width="30" height="20" rx="6" fill="${isWarm ? "#fef3c7" : "#475569"}" opacity="${isWarm ? 0.94 : 0.7}"/>
          ${
            isWarm
              ? `<path d="M15,2 C22,12 18,16 15,16 C12,16 8,12 15,2 Z" fill="#f59e0b"/>
                 <circle cx="15" cy="11" r="18" fill="rgba(251,191,36,0.22)"/>`
              : `<rect x="11" y="4" width="8" height="12" rx="2" fill="#94a3b8"/>`
          }
        </g>
      </g>

      <!-- Foreground depth leaves -->
      <g opacity="0.78">
        <path d="M-20,1290 C25,1140 85,1135 125,1045 C75,1140 90,1210 55,1290 Z" fill="${c.plant}"/>
        <path d="M740,1290 C695,1150 635,1140 595,1055 C645,1150 630,1215 665,1290 Z" fill="${c.plant}"/>
      </g>
    `;
  }

  function svgCharacter(id, who, opts = {}) {
    const x = opts.x ?? 182;
    const y = opts.y ?? 910;
    const facing = opts.facing ?? 1;
    const scale = opts.scale ?? 1;

    const specs = {
      diego: {
        skin: "#e8b496",
        skinShadow: "#cf9576",
        hair: "#1b1d24",
        coat: "#2c415c",
        coatShade: "#1f3045",
        browColor: "#14161c",
        hairBack: `<path d="M-38,-228 C-48,-282 10,-302 36,-276 C44,-266 48,-244 40,-220 Z" fill="#1b1d24"/>`,
        hairFront: `<path d="M-40,-234 C-46,-274 -12,-294 26,-282 C44,-276 58,-290 62,-268 C52,-262 46,-248 34,-244 C12,-252 -24,-256 -34,-232 Z" fill="#1b1d24"/>
                    <path d="M-20,-272 C4,-282 28,-278 44,-264" fill="none" stroke="rgba(148,163,184,0.3)" stroke-width="3" stroke-linecap="round"/>`,
        collar: `<polygon points="-14,-158 14,-158 8,-102 -8,-102" fill="#dce6f2"/>
                 <polygon points="-4,-146 6,-146 8,-100 1,-92 -6,-100" fill="#dc2626"/>
                 <path d="M-44,-148 L-12,-158 L-8,-106 L-32,-86 Z" fill="#1f3045"/>
                 <path d="M44,-148 L12,-158 L8,-106 L32,-86 Z" fill="#1f3045"/>`,
        earring: "",
      },
      mateo: {
        skin: "#dfa483",
        skinShadow: "#c48867",
        hair: "#362219",
        coat: "#c9623f",
        coatShade: "#a44b2d",
        browColor: "#2e1c14",
        hairBack: `<path d="M-44,-218 C-56,-276 -8,-302 36,-278 C52,-268 48,-238 40,-216 Z" fill="#362219"/>`,
        hairFront: `<path d="M-42,-228 C-46,-266 -18,-290 18,-282 C38,-278 48,-260 44,-240 C28,-254 4,-256 -16,-244 C-28,-242 -34,-236 -38,-226 Z" fill="#362219"/>
                    <path d="M-24,-268 C0,-276 22,-272 34,-256" fill="none" stroke="rgba(253,186,116,0.3)" stroke-width="3" stroke-linecap="round"/>`,
        collar: `<path d="M-22,-158 C-14,-136 14,-136 22,-158 L14,-144 L0,-134 L-14,-144 Z" fill="#f4ece2"/>`,
        earring: "",
      },
      sofia: {
        skin: "#eabba0",
        skinShadow: "#d49b7d",
        hair: "#2d1a1a",
        coat: "#35756d",
        coatShade: "#24554f",
        browColor: "#2a1717",
        hairBack: `<path d="M-46,-218 C-58,-258 -46,-290 0,-292 C48,-294 56,-248 48,-204 C44,-176 34,-162 20,-158 L-24,-158 C-40,-162 -52,-182 -46,-218 Z" fill="#2d1a1a"/>
                   <circle cx="-48" cy="-214" r="24" fill="#2d1a1a"/>
                   <path d="M-46,-178 C-54,-158 -46,-132 -32,-124 C-22,-132 -20,-150 -24,-168 Z" fill="#2d1a1a"/>`,
        hairFront: `<path d="M-42,-222 C-46,-268 -10,-288 26,-276 C44,-270 50,-252 44,-232 C22,-250 -10,-250 -30,-220 Z" fill="#2d1a1a"/>
                    <path d="M-30,-258 C-8,-274 22,-272 36,-256" fill="none" stroke="rgba(253,186,116,0.28)" stroke-width="3" stroke-linecap="round"/>`,
        collar: `<path d="M-26,-154 C-12,-128 12,-128 26,-154 L18,-138 L0,-122 L-18,-138 Z" fill="#eabba0"/>
                 <path d="M-28,-152 C-12,-124 12,-124 28,-152" fill="none" stroke="#f7efe6" stroke-width="3"/>`,
        earring: `<circle cx="-38" cy="-198" r="6" fill="none" stroke="#f59e0b" stroke-width="2.6"/>`,
      },
    };

    const s = specs[who] || specs.mateo;

    const propPhone =
      opts.prop === "phone"
        ? `<g id="${id}-prop-phone" transform="translate(76,-78) rotate(-18)">
             <rect x="-9" y="-22" width="22" height="36" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1.8"/>
             <rect x="-6" y="-18" width="16" height="25" rx="2" fill="#60a5fa"/>
             <circle id="${id}-phone-dot" cx="9" cy="-21" r="6" fill="#ef4444" opacity="0"/>
           </g>`
        : "";

    const propCard =
      opts.prop === "card"
        ? `<g id="${id}-prop-card" transform="translate(78,-84) rotate(12)">
             <rect x="-14" y="-20" width="28" height="38" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
             <line x1="-8" y1="-10" x2="8" y2="-10" stroke="#451a03" stroke-width="2.5"/>
             <line x1="-8" y1="-2" x2="8" y2="-2" stroke="#451a03" stroke-width="2.5"/>
             <line x1="-8" y1="6" x2="4" y2="6" stroke="#ef4444" stroke-width="2.5"/>
           </g>`
        : "";

    const propCup =
      opts.prop === "cup"
        ? `<g id="${id}-prop-cup" transform="translate(74,-76)">
             <rect x="-10" y="-14" width="24" height="20" rx="4" fill="#f3ece4" stroke="#cbd5e1" stroke-width="1.5"/>
           </g>`
        : "";

    const watchBand =
      who === "diego"
        ? `<rect x="46" y="-76" width="9" height="24" rx="2" fill="#cbd5e1"/>`
        : "";

    const cos = opts.costume || "";
    let cosTorso = "", cosHead = "";
    if (cos === "radio") {
      cosTorso = `<path d="M-12,-154 L0,-108 L12,-154" fill="none" stroke="#38bdf8" stroke-width="4"/>
                  <rect x="-13" y="-110" width="26" height="32" rx="4" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
                  <circle cx="0" cy="-94" r="5" fill="#ef4444"/>`;
      cosHead = `<path d="M-40,-226 C-48,-298 44,-302 44,-226" fill="none" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
                 <rect x="-50" y="-234" width="22" height="40" rx="10" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/>
                 <path d="M-40,-200 Q-20,-186 2,-191" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
                 <circle cx="4" cy="-191" r="4" fill="#ef4444"/>`;
    } else if (cos === "negotiator") {
      cosTorso = `<rect x="14" y="-128" width="22" height="14" rx="3" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
                  <circle cx="20" cy="-121" r="3" fill="#34d399"/>`;
      cosHead = `<path d="M-42,-208 Q-46,-196 -26,-194" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
                 <circle cx="-38" cy="-214" r="6" fill="#064e3b" stroke="#34d399" stroke-width="2"/>`;
    } else if (cos === "theater_d") {
      cosTorso = `<path d="M-12,-154 L0,-112 L12,-154" fill="none" stroke="#f87171" stroke-width="4"/>
                  <rect x="-12" y="-114" width="24" height="28" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>`;
      cosHead = `<path d="M-38,-254 L48,-254 L66,-240 L-36,-240 Z" fill="#15803d" opacity="0.88" stroke="#052e16" stroke-width="2.5"/>`;
    } else if (cos === "theater_m") {
      cosTorso = `<polygon points="-14,-154 0,-144 -14,-134" fill="#9f1239"/>
                  <polygon points="14,-154 0,-144 14,-134" fill="#9f1239"/>
                  <circle cx="0" cy="-144" r="4.5" fill="#fbbf24"/>
                  <circle cx="0" cy="-118" r="3.5" fill="#fbbf24"/><circle cx="0" cy="-96" r="3.5" fill="#fbbf24"/>`;
      cosHead = `<ellipse cx="2" cy="-274" rx="54" ry="9" fill="#18181b" stroke="#fbbf24" stroke-width="2"/>
                 <path d="M-32,-274 C-32,-314 36,-314 36,-274 Z" fill="#18181b"/>
                 <rect x="-32" y="-284" width="68" height="8" rx="2" fill="#9f1239"/>`;
    } else if (cos === "theater_s") {
      cosTorso = `<path d="M-32,-158 Q0,-130 34,-158 L30,-138 Q0,-112 -28,-138 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
                  <path d="M12,-130 L24,-84 L38,-90 L24,-136 Z" fill="#f59e0b"/>`;
      cosHead = `<path d="M-48,-266 C-56,-296 28,-308 46,-274 C22,-268 -20,-260 -48,-266 Z" fill="#be123c" stroke="#881337" stroke-width="2.5"/>
                 <circle cx="-12" cy="-296" r="5" fill="#881337"/>`;
    } else if (cos === "corp") {
      cosTorso = `<rect x="-20" y="-110" width="40" height="24" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
                  <line x1="-12" y1="-102" x2="12" y2="-102" stroke="#64748b" stroke-width="3"/>`;
      cosHead = `<circle cx="-2" cy="-222" r="12" fill="none" stroke="#94a3b8" stroke-width="3"/>
                 <circle cx="26" cy="-222" r="12" fill="none" stroke="#94a3b8" stroke-width="3"/>
                 <line x1="10" y1="-222" x2="14" y2="-222" stroke="#94a3b8" stroke-width="3"/>`;
    } else if (cos === "travel" || cos === "fair") {
      const sc1 = cos === "travel" ? "#d97706" : "#38bdf8";
      const sc2 = cos === "travel" ? "#92400e" : "#0369a1";
      cosTorso = `<path d="M-36,-156 Q0,-124 38,-156 L34,-134 Q0,-104 -32,-134 Z" fill="${sc1}" stroke="${sc2}" stroke-width="2.5"/>
                  <path d="M-18,-126 L-26,-78 L-10,-78 L-4,-120 Z" fill="${sc1}" stroke="${sc2}" stroke-width="2"/>`;
    } else if (cos === "colonial") {
      cosTorso = `<path d="M-16,-156 L16,-156 L10,-118 L0,-104 L-10,-118 Z" fill="#f5ece0" stroke="#cbd5e1" stroke-width="1.5"/>
                  <circle cx="-22" cy="-126" r="4" fill="#fbbf24"/><circle cx="22" cy="-126" r="4" fill="#fbbf24"/>`;
      cosHead = `<path d="M-46,-266 L48,-268 L4,-306 Z" fill="#1e293b" stroke="#fbbf24" stroke-width="2.5"/>`;
    }

    return `
      <g id="${id}-root">
        <g transform="translate(${x},${y}) scale(${facing * scale},${scale})">
        <!-- Grounded legs + shoes -->
        <rect x="-30" y="-16" width="26" height="106" rx="11" fill="#182230"/>
        <ellipse cx="-14" cy="92" rx="19" ry="7" fill="#0d131c"/>
        <rect x="6" y="-16" width="26" height="106" rx="11" fill="#121a26"/>
        <ellipse cx="22" cy="92" rx="19" ry="7" fill="#0d131c"/>

        <g id="${id}-torso">
          <g id="${id}-arm-back">
            <rect x="-12" y="-12" width="24" height="74" rx="12" fill="${s.coatShade}" transform="translate(24,-134) rotate(-20)"/>
          </g>

          <path d="M-48,-148 C-54,-118 -46,-54 -38,6 L38,6 C46,-54 54,-118 48,-148 C34,-166 -34,-166 -48,-148 Z" fill="${s.coat}"/>
          <path d="M-48,-148 C-54,-118 -46,-54 -38,6 L-12,6 C-20,-48 -24,-96 -26,-156 Z" fill="${s.coatShade}" opacity="0.5"/>
          ${s.collar}
          ${cosTorso}

          <rect x="-15" y="-182" width="30" height="34" rx="12" fill="${s.skinShadow}"/>

          <g id="${id}-head">
            ${s.hairBack}
            <ellipse cx="-38" cy="-214" rx="10" ry="13" fill="${s.skinShadow}"/>
            ${s.earring}

            <rect x="-38" y="-266" width="80" height="90" rx="38" fill="${s.skin}"/>
            <path d="M-38,-228 C-38,-192 -22,-176 4,-176 C-18,-182 -26,-198 -26,-228 Z" fill="${s.skinShadow}" opacity="0.45"/>
            <path d="M16,-222 C24,-214 24,-204 14,-202" fill="none" stroke="${s.skinShadow}" stroke-width="3.2" stroke-linecap="round"/>

            <ellipse id="${id}-blush" cx="-16" cy="-205" rx="10" ry="5" fill="#fb7185" opacity="0"/>

            <g id="${id}-eyes">
              <ellipse cx="-2" cy="-222" rx="7" ry="8" fill="#ffffff"/>
              <circle id="${id}-pupil-l" cx="0" cy="-222" r="4.2" fill="#18181b"/>
              <rect id="${id}-lid-l" x="-10" y="-231" width="16" height="0" rx="4" fill="${s.skin}"/>

              <ellipse cx="26" cy="-222" rx="7" ry="8" fill="#ffffff"/>
              <circle id="${id}-pupil-r" cx="28" cy="-222" r="4.2" fill="#18181b"/>
              <rect id="${id}-lid-r" x="18" y="-231" width="16" height="0" rx="4" fill="${s.skin}"/>
            </g>

            <path id="${id}-brow-l" d="M-12,-237 Q-2,-242 8,-237" fill="none" stroke="${s.browColor}" stroke-width="4" stroke-linecap="round"/>
            <path id="${id}-brow-r" d="M18,-237 Q28,-242 38,-237" fill="none" stroke="${s.browColor}" stroke-width="4" stroke-linecap="round"/>

            <g id="${id}-mouths">
              <path id="${id}-m-neutral" d="M4,-192 Q15,-190 25,-192" fill="none" stroke="#6d3a33" stroke-width="3.4" stroke-linecap="round" opacity="1"/>
              <path id="${id}-m-smile" d="M2,-194 Q15,-180 28,-194" fill="none" stroke="#6d3a33" stroke-width="3.6" stroke-linecap="round" opacity="0"/>
              <path id="${id}-m-bigsmile" d="M0,-195 Q15,-174 30,-195 Z" fill="#ffffff" stroke="#6d3a33" stroke-width="2.5" opacity="0"/>
              <ellipse id="${id}-m-talk" cx="15" cy="-191" rx="8" ry="6" fill="#592222" opacity="0"/>
              <path id="${id}-m-awkward" d="M2,-189 Q10,-195 17,-189 T28,-191" fill="none" stroke="#6d3a33" stroke-width="3.2" stroke-linecap="round" opacity="0"/>
            </g>

            <path id="${id}-sweat" d="M-26,-250 C-32,-238 -20,-234 -26,-250 Z" fill="#7dd3fc" opacity="0"/>
            ${s.hairFront}
            ${cosHead}
          </g>

          <g id="${id}-arm-front">
            <rect x="-28" y="-140" width="26" height="72" rx="13" fill="${s.coat}" stroke="${s.coatShade}" stroke-width="2"/>
            <g id="${id}-forearm">
              <rect x="-26" y="-76" width="84" height="24" rx="12" fill="${s.coat}" stroke="${s.coatShade}" stroke-width="2"/>
              ${watchBand}
              <circle cx="66" cy="-64" r="12" fill="${s.skin}"/>
              ${propPhone}${propCard}${propCup}
            </g>
          </g>
        </g>
        </g>
      </g>
    `;
  }

  /* Glossy Microsoft Fluent 3D PNG stickers (MIT) — crisp downloaded assets, zero system emojis! */
  function sticker(file, stroke, bg, size = 90, bare = false) {
    const imgPx = bare ? size : Math.round(size * 0.72);
    const img = `<img src="assets/stickers/${file}" width="${imgPx}" height="${imgPx}" alt="" style="display:block;width:${imgPx}px;height:${imgPx}px;object-fit:contain;filter:drop-shadow(0 8px 16px rgba(0,0,0,0.45));" />`;
    if (bare) return `<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;">${img}</div>`;
    return `<div style="width:${size}px;height:${size}px;border-radius:999px;background:${bg};border:2.5px solid ${stroke};display:flex;align-items:center;justify-content:center;box-shadow:0 12px 32px rgba(0,0,0,0.46);">${img}</div>`;
  }

  function addRain(tl, prefix, startT, endT) {
    for (let i = 0; i < 8; i++) {
      let t = startT + (i % 4) * 0.22;
      let c = 0;
      while (t + 0.9 < endT && c < 60) {
        tl.fromTo(`#${prefix}-rain-${i}`, { x: 0, y: -24, opacity: 0.1 }, { x: -16, y: 120, opacity: 0.48, duration: 0.85, ease: "none" }, t);
        t += 0.95;
        c++;
      }
    }
  }

  function addMotes(tl, prefix, startT, endT) {
    for (let i = 0; i < 6; i++) {
      let t = startT + i * 0.45;
      let c = 0;
      while (t + 3.2 < endT && c < 25) {
        const dx = i % 2 === 0 ? 18 : -16;
        tl.fromTo(`#${prefix}-mote-${i}`, { x: 0, y: 20, opacity: 0.1 }, { x: dx, y: -28, opacity: 0.62, duration: 1.6, ease: "sine.inOut" }, t);
        tl.to(`#${prefix}-mote-${i}`, { x: 0, y: -56, opacity: 0.08, duration: 1.6, ease: "sine.inOut" }, t + 1.6);
        t += 3.2;
        c++;
      }
    }
  }

  const ICONS = {
    get mask() { return sticker("mask.png", "#fca5a5", "rgba(69,10,10,0.88)", 102); },
    get spark() { return sticker("spark.png", "#fde68a", "rgba(69,26,3,0.86)", 86); },
    get cross() { return sticker("cross.png", "#f87171", "rgba(69,10,10,0.86)", 92, true); },
    get check() { return sticker("check.png", "#34d399", "rgba(6,78,59,0.88)", 92, true); },
    get wing() { return sticker("wing.png", "#93c5fd", "rgba(15,27,43,0.86)", 98); },
    get gear() { return sticker("gear.png", "#60a5fa", "rgba(15,27,43,0.86)", 94); },
    get trophy() { return sticker("trophy.png", "#fbbf24", "rgba(42,24,12,0.86)", 92); },
    get briefcase() { return sticker("briefcase.png", "#93c5fd", "rgba(15,27,43,0.86)", 92); },
    get bolt() { return sticker("bolt.png", "#fde047", "rgba(42,24,12,0.88)", 88); },
    get compass() { return sticker("compass.png", "#fbbf24", "rgba(42,24,12,0.86)", 98); },
    get megaphone() { return sticker("megaphone.png", "#f87171", "rgba(69,10,10,0.86)", 126, true); },
    get heart() { return sticker("heart.png", "#fb7185", "rgba(76,5,25,0.86)", 80, true); },
    get clock6() { return sticker("clock6.png", "#fbbf24", "rgba(42,24,12,0.86)", 98); },
    get eyeIcon() { return sticker("eyes.png", "#fbbf24", "rgba(42,24,12,0.86)", 98); },
    get cupIcon() { return sticker("coffee.png", "#fdba74", "rgba(67,20,7,0.86)", 94); },
    get calIcon() { return sticker("calendar.png", "#fbbf24", "rgba(42,24,12,0.86)", 98); },
    get phoneIcon() { return sticker("phone.png", "#60a5fa", "rgba(15,27,43,0.88)", 92, true); },
    get helpIcon() { return sticker("question.png", "#93c5fd", "rgba(15,27,43,0.88)", 82, true); },
    get bookIcon() { return sticker("book.png", "#6ee7b7", "rgba(6,78,59,0.86)", 90); },
    get brain() { return sticker("brain.png", "#f472b6", "rgba(80,7,36,0.86)", 86); },
    get books() { return sticker("books.png", "#34d399", "rgba(6,78,59,0.86)", 86); },
    get chart() { return sticker("chart.png", "#34d399", "rgba(6,78,59,0.86)", 86); },
    get fire() { return sticker("fire.png", "#fb923c", "rgba(67,20,7,0.88)", 86, true); },
    get sunglasses() { return sticker("sunglasses.png", "#fbbf24", "rgba(42,24,12,0.86)", 88, true); },
    get rollingEyes() { return sticker("rolling_eyes.png", "#94a3b8", "rgba(15,23,42,0.88)", 80, true); },
    get anxious() { return sticker("anxious.png", "#60a5fa", "rgba(15,23,42,0.88)", 82, true); },
    get sweat() { return sticker("sweat.png", "#7dd3fc", "rgba(15,23,42,0.88)", 58, true); },
    get bell() { return sticker("bell.png", "#fbbf24", "rgba(69,26,3,0.88)", 62, true); },
    get stopwatch() { return sticker("stopwatch.png", "#f87171", "rgba(69,10,10,0.88)", 78, true); },
    get memo() { return sticker("memo.png", "#94a3b8", "rgba(15,23,42,0.88)", 56, true); },
  };

  function addBreath(tl, id, startT, endT, period = 2.8, amp = 0.018) {
    let t = startT;
    let i = 0;
    while (t + period / 2 < endT) {
      const half = period / 2;
      tl.to(`#${id}-torso`, { scaleY: 1 + amp, duration: half, ease: "sine.inOut", svgOrigin: "0 0" }, t);
      tl.to(`#${id}-torso`, { scaleY: 1, duration: half, ease: "sine.inOut", svgOrigin: "0 0" }, t + half);
      t += period;
      if (++i > 60) break;
    }
  }

  function addBlinks(tl, id, times) {
    times.forEach((t) => {
      tl.to(`#${id}-lid-l, #${id}-lid-r`, { attr: { height: 18 }, duration: 0.08, ease: "power2.in" }, t);
      tl.to(`#${id}-lid-l, #${id}-lid-r`, { attr: { height: 0 }, duration: 0.1, ease: "power2.out" }, t + 0.09);
    });
  }

  function addSteam(tl, prefix, startT, endT, speed = 1.6) {
    const paths = [`#${prefix}-steam-l1`, `#${prefix}-steam-l2`, `#${prefix}-steam-r1`, `#${prefix}-steam-r2`];
    paths.forEach((sel, idx) => {
      let t = startT + idx * 0.35;
      let count = 0;
      while (t + speed < endT) {
        tl.fromTo(sel, { y: 6, opacity: 0.06 }, { y: -22, opacity: 0.56, duration: speed * 0.55, ease: "sine.out" }, t);
        tl.to(sel, { y: -38, opacity: 0, duration: speed * 0.45, ease: "sine.in" }, t + speed * 0.55);
        t += speed;
        if (++count > 55) break;
      }
    });
  }

  function showMouth(tl, id, state, t) {
    ["neutral", "smile", "bigsmile", "talk", "awkward"].forEach((st) => {
      tl.to(`#${id}-m-${st}`, { opacity: st === state ? 1 : 0, duration: 0.06 }, t);
    });
  }

  function addLipSync(tl, id, words, sceneStart, restMouth = "neutral") {
    words.forEach((w, idx) => {
      const s = Math.max(0, w.start - sceneStart);
      const dur = Math.max(0.08, w.end - w.start);
      const openRy = 4.5 + ((idx * 7) % 4);
      showMouth(tl, id, "talk", s);
      tl.fromTo(`#${id}-m-talk`, { attr: { ry: 3 } }, { attr: { ry: openRy }, duration: Math.min(0.11, dur * 0.45), ease: "power1.out" }, s);
      tl.to(`#${id}-m-talk`, { attr: { ry: 2.2 }, duration: Math.min(0.11, dur * 0.45), ease: "power1.in" }, s + dur * 0.48);
      if (idx % 3 === 0) {
        tl.to(`#${id}-head`, { y: 3, rotation: idx % 2 === 0 ? 1.8 : -1.2, duration: 0.14, svgOrigin: "0 -168" }, s);
        tl.to(`#${id}-head`, { y: 0, rotation: 0, duration: 0.2, svgOrigin: "0 -168" }, s + 0.16);
      }
    });
    if (words.length > 0) {
      const end = Math.max(0, words[words.length - 1].end - sceneStart + 0.05);
      showMouth(tl, id, restMouth, end);
    }
  }

  function setMood(tl, id, t, mood) {
    const presets = {
      neutral: { lean: 0, headRot: 0, browL: 0, browR: 0, px: 0, py: 0, blush: 0, mouth: "neutral", armRot: 0 },
      engaged: { lean: 6, headRot: 3, browL: -3, browR: -3, px: 1, py: 0, blush: 0.26, mouth: "smile", armRot: -6 },
      laughing: { lean: 8, headRot: -5, browL: -4, browR: -4, px: 1, py: -1, blush: 0.44, mouth: "bigsmile", armRot: -12 },
      skeptical: { lean: -5, headRot: -4, browL: -6, browR: 3, px: -2, py: -1, blush: 0, mouth: "awkward", armRot: 12 },
      closed: { lean: -8, headRot: -6, browL: 3, browR: 3, px: -4, py: 1, blush: 0, mouth: "neutral", armRot: 18 },
      cocky: { lean: 7, headRot: 4, browL: -5, browR: 2, px: 2, py: 0, blush: 0, mouth: "smile", armRot: -18 },
      nervous: { lean: -4, headRot: 6, browL: 4, browR: -5, px: 3, py: 3, blush: 0, mouth: "awkward", armRot: 10 },
      calm: { lean: 4, headRot: 1, browL: -1, browR: -1, px: 1, py: 0, blush: 0.14, mouth: "smile", armRot: -4 },
    };
    const m = presets[mood] || presets.neutral;
    tl.to(`#${id}-head`, { rotation: m.headRot, duration: 0.34, ease: "back.out(1.4)", svgOrigin: "0 -168" }, t);
    tl.to(`#${id}-torso`, { rotation: m.lean, duration: 0.42, ease: "power3.out", svgOrigin: "0 0" }, t + 0.05);
    tl.to(`#${id}-brow-l`, { y: m.browL, duration: 0.24, ease: "power2.out" }, t);
    tl.to(`#${id}-brow-r`, { y: m.browR, duration: 0.24, ease: "power2.out" }, t + 0.02);
    tl.to(`#${id}-pupil-l, #${id}-pupil-r`, { x: m.px, y: m.py, duration: 0.18, ease: "power2.out" }, t);
    tl.to(`#${id}-blush`, { opacity: m.blush, duration: 0.4, ease: "power2.out" }, t + 0.08);
    tl.to(`#${id}-arm-front`, { rotation: m.armRot, duration: 0.4, ease: "power3.out", svgOrigin: "-14 -130" }, t + 0.08);
    showMouth(tl, id, m.mouth, t + 0.06);
  }

  return {
    ICONS,
    svgCafeSceneV,
    svgTableAndPropsV,
    svgCharacter,
    addBreath,
    addBlinks,
    addSteam,
    addRain,
    addMotes,
    showMouth,
    addLipSync,
    setMood,
  };
})();
