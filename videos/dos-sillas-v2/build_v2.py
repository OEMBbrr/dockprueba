# /// script
# requires-python = ">=3.11"
# ///
"""Compila 'dos-sillas-v2' (720x1280, 9:16) siguiendo MANUAL_ESTILO.md al pie de la letra:
- Audio bit-exact lossless Gemini TTS (voz_puro.wav, 117.535s).
- Subtítulos EXACTAMENTE en bottom: 35% (448px desde abajo en 720x1280), estilo ref_02/ref_07.
- Múltiples mundos y polaridades (café nocturno, multitud de clones grises, dial analógico ref_08,
  Polaroids + zoom ref_07, puerta dorada ref_05, chat móvil ref_07, respiro claro crema ref_04/11).
- Cero emojis de sistema, cero imágenes IA: solo HyperFrames + GSAP + Lucide SVG."""

from __future__ import annotations

import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TIMINGS_PATH = ROOT / "assets" / "timings.json"
COMP_DIR = ROOT / "compositions"

SPEAKER_DOT = {
    "narrador": "#e2e8f0",
    "diego": "#94a3b8",
    "mateo": "#fbbf24",
    "sofia": "#34d399",
}


def load_timings() -> tuple[dict, dict[str, dict]]:
    data = json.loads(TIMINGS_PATH.read_text(encoding="utf-8"))
    return data, {s["id"]: s for s in data["escenas"]}


def act_bounds(by_id: dict[str, dict], ids: list[str]) -> tuple[float, float]:
    s0 = by_id[ids[0]]["start"]
    last = by_id[ids[-1]]
    s1 = last["end"] + float(last.get("pausa_despues", 0.0))
    return round(s0, 3), round(s1 - s0, 3)


def word_time(scene: dict, act_start: float, needle: str, fallback: float) -> float:
    low = needle.lower()
    for w in scene["words"]:
        if low in w["text"].lower():
            return round(max(0.0, w["start"] - act_start), 3)
    return fallback


def js_json(obj) -> str:
    return json.dumps(obj, ensure_ascii=False)


def rel_words(scene: dict) -> list[dict]:
    return [{"text": w["text"], "start": round(w["start"], 3), "end": round(w["end"], 3)} for w in scene["words"]]


def stage_wrapper_css() -> str:
    # Full-bleed 720x1280 vertical canvas: subtitles at bottom:35% float OVER the animation (never a cropped panel).
    return """
    .stage-box { position: absolute; inset: 0; width: 720px; height: 1280px; overflow: hidden; }
    .stage-svg { position: absolute; left: 0; top: 0; width: 720px; height: 1280px; }
    .gray-world { filter: saturate(0.06) brightness(0.92); }
    """


def write_s01_hook(by_id: dict[str, dict], start: float, dur: float) -> None:
    e2 = by_id["e02"]
    t_e2 = round(e2["start"] - start, 3)
    t_pres = word_time(e2, start, "presencia", t_e2 + 4.0)

    # World 1: Café split (gray Diego vs warm Mateo) -> World 2: ref_05 row of 5 real Open Peeps SVG clones + 3D memo stickers!
    clones_html = "".join(
        f'<div id="s1-cl-{i}" class="s1-cl-card" style="left:{26 + i * 136}px;top:{470 if i % 2 == 0 else 418}px;">'
        f'<img class="s1-cl-img" src="assets/stickers/clone_{i}.svg" width="112" height="112" alt="" />'
        f'<img class="s1-cl-memo" src="assets/stickers/memo.png" width="54" height="54" alt="" />'
        f'<div class="s1-cl-shadow"></div>'
        f'</div>'
        for i in range(5)
    )

    doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: #0c0d12; }}
    {stage_wrapper_css()}
    #s1-cafe-left {{ position: absolute; inset: 0; width: 720px; height: 1280px; overflow: hidden; clip-path: inset(0 50% 0 0); }}
    #s1-cafe-right {{ position: absolute; inset: 0; width: 720px; height: 1280px; overflow: hidden; clip-path: inset(0 0 0 50%); }}
    #s1-div {{ position: absolute; left: 0; top: 0; width: 4px; height: 1280px; margin-left: -2px; background: linear-gradient(180deg, #94a3b8, #fbbf24); z-index: 6; }}
    #s1-clones-scene {{ position: absolute; inset: 0; width: 720px; height: 1280px; background: radial-gradient(circle at 50% 38%, #222938 0%, #0d1017 68%, #07090d 100%); opacity: 0; z-index: 7; overflow: hidden; }}
    #s1-cl-floor {{ position: absolute; left: 0; right: 0; top: 618px; bottom: 0; background: rgba(255,255,255,0.025); border-top: 2px solid rgba(148,163,184,0.16); }}
    .s1-cl-card {{ position: absolute; width: 124px; height: 170px; display: flex; flex-direction: column; align-items: center; }}
    .s1-cl-img {{ width: 112px; height: 112px; border-radius: 999px; border: 3px solid rgba(148,163,184,0.5); background: #334155; box-shadow: 0 14px 28px rgba(0,0,0,0.48); filter: grayscale(0.75); }}
    .s1-cl-memo {{ width: 54px; height: 54px; margin-top: -18px; object-fit: contain; filter: drop-shadow(0 8px 14px rgba(0,0,0,0.5)); }}
    .s1-cl-shadow {{ width: 78px; height: 12px; border-radius: 999px; background: rgba(0,0,0,0.45); margin-top: 8px; }}
    #s1-hero-solo {{ position: absolute; inset: 0; width: 720px; height: 1280px; background: radial-gradient(circle at 50% 42%, #4a2a18 0%, #160e0a 72%); opacity: 0; z-index: 8; overflow: hidden; }}
    #s1-badge-x {{ position: absolute; left: 314px; top: 675px; z-index: 9; opacity: 0; }}
    #s1-beam-spot {{ position: absolute; left: 140px; top: 0; width: 440px; height: 1280px; background: linear-gradient(180deg, rgba(251,191,36,0.28) 0%, rgba(251,191,36,0) 85%); clip-path: polygon(38% 0, 62% 0, 100% 100%, 0 100%); pointer-events: none; }}
  </style>
  <div id="root" data-composition-id="s01" data-width="720" data-height="1280">
    <div id="s1-cafe-left" class="gray-world"><svg id="s1-svg-c" class="stage-svg" viewBox="0 0 720 1280"></svg></div>
    <div id="s1-cafe-right"><svg id="s1-svg-w" class="stage-svg" viewBox="0 0 720 1280"></svg></div>
    <div id="s1-div" data-layout-ignore></div>

    <div id="s1-clones-scene">
      <div id="s1-cl-floor" data-layout-ignore></div>
      {clones_html}
      <div id="s1-badge-x" data-layout-ignore></div>
    </div>

    <div id="s1-hero-solo">
      <div id="s1-beam-spot" data-layout-ignore></div>
      <svg id="s1-svg-solo" class="stage-svg" viewBox="0 0 720 1280"></svg>
    </div>
  </div>
  <script>
    (function () {{
      const R = window.Rig;
      document.getElementById("s1-svg-c").innerHTML =
        R.svgCafeSceneV("s1c", "cold", {{ floorY: 1006 }}) +
        R.svgCharacter("s1-diego", "diego", {{ x: 185, y: 910, facing: 1, scale: 0.92, prop: "card" }}) +
        R.svgCharacter("s1-sofia-c", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.92 }}) +
        R.svgTableAndPropsV("s1c", "cold", {{ floorY: 1006, book: true, phone: true }});

      document.getElementById("s1-svg-w").innerHTML =
        R.svgCafeSceneV("s1w", "warm", {{ floorY: 1006 }}) +
        R.svgCharacter("s1-mateo", "mateo", {{ x: 185, y: 910, facing: 1, scale: 0.92 }}) +
        R.svgCharacter("s1-sofia-w", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.92 }}) +
        R.svgTableAndPropsV("s1w", "warm", {{ floorY: 1006, book: true }});

      document.getElementById("s1-svg-solo").innerHTML =
        R.svgCafeSceneV("s1s", "warm", {{ floorY: 1006 }}) +
        R.svgCharacter("s1-mateo-s", "mateo", {{ x: 240, y: 910, facing: 1, scale: 0.97 }}) +
        R.svgCharacter("s1-sofia-s", "sofia", {{ x: 480, y: 910, facing: -1, scale: 0.97 }}) +
        R.svgTableAndPropsV("s1s", "warm", {{ floorY: 1006, book: true }});

      document.getElementById("s1-badge-x").innerHTML = R.ICONS.cross;

      const tl = gsap.timeline({{ paused: true }});
      R.addBreath(tl, "s1-diego", 0, {t_e2}, 1.8, 0.02);
      R.addBreath(tl, "s1-mateo", 0, {t_e2}, 3.1, 0.015);
      R.addBreath(tl, "s1-mateo-s", {t_pres}, {dur}, 3.0, 0.016);
      R.addBreath(tl, "s1-sofia-s", {t_pres}, {dur}, 2.8, 0.016);
      R.addBlinks(tl, "s1-diego", [1.2, 4.0, 7.2]);
      R.addBlinks(tl, "s1-mateo", [2.0, 5.6, 8.8]);
      R.addBlinks(tl, "s1-mateo-s", [{round(t_pres + 1.0, 3)}, {round(t_pres + 3.2, 3)}]);
      R.addSteam(tl, "s1c", 0, {t_e2}, 1.2);
      R.addSteam(tl, "s1w", 0, {t_e2}, 2.1);
      R.addSteam(tl, "s1s", {t_pres}, {dur}, 2.1);
      R.addRain(tl, "s1c", 0, {t_e2});
      R.addMotes(tl, "s1w", 0, {t_e2});
      R.addMotes(tl, "s1s", {t_pres}, {dur});
      R.setMood(tl, "s1-diego", 0.1, "cocky");
      R.setMood(tl, "s1-sofia-c", 0.3, "skeptical");
      R.setMood(tl, "s1-mateo", 0.1, "calm");
      R.setMood(tl, "s1-sofia-w", 0.3, "engaged");
      R.setMood(tl, "s1-mateo-s", {t_pres}, "calm");
      R.setMood(tl, "s1-sofia-s", {t_pres}, "laughing");

      // Split reveal: gray Diego vs warm Mateo
      tl.fromTo("#s1-div", {{ x: 720 }}, {{ x: 360, duration: 0.75, ease: "expo.out" }}, 0.0);
      tl.fromTo("#s1-cafe-right", {{ clipPath: "inset(0 0 0 100%)" }}, {{ clipPath: "inset(0 0 0 50%)", duration: 0.75, ease: "expo.out" }}, 0.0);
      tl.to("#s1-cafe-left", {{ clipPath: "inset(0 50% 0 0)", duration: 0.1 }}, 0.0);
      tl.to("#s1-div", {{ x: 468, duration: 1.4, ease: "power2.inOut" }}, 3.8);
      tl.to("#s1-cafe-left", {{ clipPath: "inset(0 35% 0 0)", duration: 1.4, ease: "power2.inOut" }}, 3.8);
      tl.to("#s1-cafe-right", {{ clipPath: "inset(0 0 0 65%)", duration: 1.4, ease: "power2.inOut" }}, 3.8);

      // Hard cut on e02 to ref_05 row of 5 Open Peeps clones + bobbing motion!
      tl.to("#s1-clones-scene", {{ opacity: 1, duration: 0.16 }}, {t_e2});
      for (let i = 0; i < 5; i++) {{
        tl.fromTo(`#s1-cl-${{i}}`, {{ y: 40, opacity: 0, scale: 0.85 }}, {{ y: 0, opacity: 1, scale: 1, duration: 0.38, ease: "back.out(1.4)" }}, {round(t_e2 + 0.15, 3)} + i * 0.09);
        tl.to(`#s1-cl-${{i}}`, {{ y: i % 2 === 0 ? -8 : 8, duration: 1.1, ease: "sine.inOut" }}, {round(t_e2 + 0.9, 3)} + i * 0.12);
        tl.to(`#s1-cl-${{i}}`, {{ y: 0, duration: 1.1, ease: "sine.inOut" }}, {round(t_e2 + 2.0, 3)} + i * 0.12);
      }}
      tl.to("#s1-cl-2", {{ y: 38, duration: 0.65, ease: "power2.inOut" }}, {round(t_e2 + 1.2, 3)});
      tl.fromTo("#s1-badge-x", {{ opacity: 0, scale: 1.5 }}, {{ opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)", immediateRender: false }}, {round(t_e2 + 1.7, 3)});

      // Clean cut to warm golden spotlight solo pair (hide clones so zero ghosting!)
      tl.to("#s1-clones-scene", {{ opacity: 0, duration: 0.16 }}, {round(t_pres - 0.15, 3)});
      tl.fromTo("#s1-hero-solo", {{ opacity: 0, scale: 1.06 }}, {{ opacity: 1, scale: 1, duration: 0.28, ease: "expo.out", immediateRender: false }}, {round(t_pres - 0.15, 3)});
      tl.to("#s1-hero-solo", {{ opacity: 0, duration: 0.25, ease: "power2.in" }}, {round(dur - 0.25, 3)});
      window.__timelines["s01"] = tl;
      tl.seek(0);
    }})();
  </script>
</template>
"""
    (COMP_DIR / "s01.html").write_text(doc, encoding="utf-8")


def write_s02_bumper(by_id: dict[str, dict], start: float, dur: float) -> None:
    # ref_02 style golden orb + expanding pill bumper (pure icons, short crisp title)
    doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: radial-gradient(circle at 50% 42%, #2b1d14 0%, #0b0c10 76%); font-family: "Outfit", sans-serif; color: #f7efe6; }}
    #s2-stage {{ position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 42px; padding-bottom: 180px; }}
    #s2-orbs {{ display: flex; align-items: center; gap: 34px; }}
    #s2-pill {{ padding: 14px 36px; border-radius: 999px; border: 2px solid #fbbf24; background: rgba(251,191,36,0.1); font-size: 40px; font-weight: 800; letter-spacing: -0.02em; white-space: nowrap; }}
    #s2-pill em {{ font-family: "Playfair Display", serif; font-style: italic; color: #fbbf24; font-weight: 700; }}
    #s2-vs {{ width: 3px; height: 74px; background: rgba(255,255,255,0.28); border-radius: 99px; }}
  </style>
  <div id="root" data-composition-id="s02" data-width="720" data-height="1280">
    <div id="s2-stage">
      <div id="s2-orbs">
        <div id="s2-ic-l"></div>
        <div id="s2-vs"></div>
        <div id="s2-ic-r"></div>
      </div>
      <div id="s2-pill">Truco <em>vs</em> Conexión</div>
    </div>
  </div>
  <script>
    (function () {{
      const R = window.Rig;
      document.getElementById("s2-ic-l").innerHTML = R.ICONS.mask;
      document.getElementById("s2-ic-r").innerHTML = R.ICONS.heart;
      const tl = gsap.timeline({{ paused: true }});
      tl.fromTo("#s2-ic-l", {{ opacity: 0, x: -30, scale: 0.7 }}, {{ opacity: 1, x: 0, scale: 1, duration: 0.42, ease: "back.out(1.5)" }}, 0.1);
      tl.fromTo("#s2-ic-r", {{ opacity: 0, x: 30, scale: 0.7 }}, {{ opacity: 1, x: 0, scale: 1, duration: 0.42, ease: "back.out(1.5)" }}, 0.35);
      tl.fromTo("#s2-pill", {{ opacity: 0, scaleX: 0.2 }}, {{ opacity: 1, scaleX: 1, duration: 0.55, ease: "expo.out" }}, 0.65);
      tl.to("#s2-stage", {{ opacity: 0, scale: 1.06, duration: 0.26, ease: "power3.in" }}, {round(dur - 0.28, 3)});
      window.__timelines["s02"] = tl;
      tl.seek(0);
    }})();
  </script>
</template>
"""
    (COMP_DIR / "s02.html").write_text(doc, encoding="utf-8")


def write_s03_ronda1(by_id: dict[str, dict], start: float, dur: float) -> None:
    e4, e5, e6, e7 = by_id["e04"], by_id["e05"], by_id["e06"], by_id["e07"]
    t_e4 = round(e4["start"] - start, 3)
    t_e5 = round(e5["start"] - start, 3)
    t_e6 = round(e6["start"] - start, 3)
    t_e7 = round(e7["start"] - start, 3)

    doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: #090b10; }}
    {stage_wrapper_css()}
    .r1-fx {{ position: absolute; z-index: 8; opacity: 0; pointer-events: none; }}
    #r1-step {{ position: absolute; left: 36px; top: 56px; width: 52px; height: 52px; border-radius: 999px; background: linear-gradient(135deg, #fde68a, #d97706); color: #1c120d; font-family: "Outfit", sans-serif; font-size: 28px; font-weight: 800; display: flex; align-items: center; justify-content: center; z-index: 9; }}
    #r1-feather {{ left: 312px; top: 240px; }}
    #r1-gear {{ left: 140px; top: 500px; }}
    #r1-mask {{ left: 136px; top: 470px; }}
    #r1-cross {{ left: 317px; top: 120px; }}
    #r1-check {{ left: 317px; top: 120px; }}
    #r1-spark {{ left: 350px; top: 615px; }}
    #r1-hearts {{ left: 465px; top: 440px; }}
    #r1-warm {{ opacity: 0; }}
  </style>
  <div id="root" data-composition-id="s03" data-width="720" data-height="1280">
    <div id="r1-cold" class="stage-box gray-world"><svg id="r1-svg-c" class="stage-svg" viewBox="0 0 720 1280"></svg></div>
    <div id="r1-warm" class="stage-box"><svg id="r1-svg-w" class="stage-svg" viewBox="0 0 720 1280"></svg></div>
    <div id="r1-step">1</div>
    <div id="r1-feather" class="r1-fx" data-layout-ignore></div>
    <div id="r1-gear" class="r1-fx" data-layout-ignore></div>
    <div id="r1-mask" class="r1-fx" data-layout-ignore></div>
    <div id="r1-cross" class="r1-fx" data-layout-ignore></div>
    <div id="r1-spark" class="r1-fx" data-layout-ignore></div>
    <div id="r1-hearts" class="r1-fx" data-layout-ignore></div>
    <div id="r1-check" class="r1-fx" data-layout-ignore></div>
  </div>
  <script>
    (function () {{
      const R = window.Rig;
      document.getElementById("r1-svg-c").innerHTML =
        R.svgCafeSceneV("s3c", "cold", {{ floorY: 1006 }}) +
        R.svgCharacter("s3-diego", "diego", {{ x: 185, y: 910, facing: 1, scale: 0.94, prop: "card" }}) +
        R.svgCharacter("s3-sofia-c", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.94, prop: "cup" }}) +
        R.svgTableAndPropsV("s3c", "cold", {{ floorY: 1006, book: true, phone: true }});

      document.getElementById("r1-svg-w").innerHTML =
        R.svgCafeSceneV("s3w", "warm", {{ floorY: 1006 }}) +
        R.svgCharacter("s3-mateo", "mateo", {{ x: 185, y: 910, facing: 1, scale: 0.94 }}) +
        R.svgCharacter("s3-sofia-w", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.94 }}) +
        R.svgTableAndPropsV("s3w", "warm", {{ floorY: 1006, book: true }});

      document.getElementById("r1-feather").innerHTML = R.ICONS.wing;
      document.getElementById("r1-gear").innerHTML = R.ICONS.gear;
      document.getElementById("r1-mask").innerHTML = R.ICONS.mask;
      document.getElementById("r1-cross").innerHTML = R.ICONS.cross;
      document.getElementById("r1-check").innerHTML = R.ICONS.check;
      document.getElementById("r1-spark").innerHTML = R.ICONS.spark;
      document.getElementById("r1-hearts").innerHTML = R.ICONS.heart;

      const tl = gsap.timeline({{ paused: true }});
      R.addBreath(tl, "s3-diego", 0, {t_e6}, 1.8, 0.02);
      R.addBreath(tl, "s3-sofia-c", 0, {t_e6}, 2.6, 0.015);
      R.addBreath(tl, "s3-mateo", {t_e6}, {dur}, 3.1, 0.015);
      R.addBreath(tl, "s3-sofia-w", {t_e6}, {dur}, 2.8, 0.016);
      R.addBlinks(tl, "s3-diego", [0.9, 3.3, 6.1, 8.8]);
      R.addBlinks(tl, "s3-sofia-c", [1.5, 4.4, 7.6]);
      R.addBlinks(tl, "s3-mateo", [{round(t_e6 + 1.0, 3)}, {round(t_e6 + 4.0, 3)}, {round(t_e6 + 7.2, 3)}]);
      R.addBlinks(tl, "s3-sofia-w", [{round(t_e6 + 1.8, 3)}, {round(t_e6 + 5.0, 3)}]);
      R.addSteam(tl, "s3c", 0, {t_e6}, 1.2);
      R.addSteam(tl, "s3w", {t_e6}, {dur}, 2.1);
      R.addRain(tl, "s3c", 0, {t_e6});
      R.addMotes(tl, "s3w", {t_e6}, {dur});

      R.setMood(tl, "s3-diego", 0.05, "cocky");
      R.setMood(tl, "s3-sofia-c", 0.05, "neutral");
      R.addLipSync(tl, "s3-diego", {js_json(rel_words(e4))}, {start}, "smile");
      tl.fromTo("#r1-feather", {{ opacity: 0, y: -60, rotation: -20 }}, {{ opacity: 1, y: 185, rotation: 8, duration: 0.9, ease: "bounce.out", immediateRender: false }}, {round(t_e4 + 1.2, 3)});
      R.setMood(tl, "s3-sofia-c", {round(t_e4 + 2.0, 3)}, "skeptical");
      tl.fromTo("#r1-cross", {{ opacity: 0, scale: 0.4 }}, {{ opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)", immediateRender: false }}, {t_e5});
      tl.to("#r1-feather", {{ opacity: 0, y: 240, duration: 0.3 }}, {round(t_e5 + 0.5, 3)});
      tl.fromTo("#r1-gear", {{ opacity: 0, scale: 0.5 }}, {{ opacity: 0.95, scale: 1, rotation: 360, duration: 3.4, ease: "none", immediateRender: false }}, {round(t_e5 + 0.8, 3)});
      tl.fromTo("#r1-mask", {{ opacity: 0, y: 20 }}, {{ opacity: 0.96, y: -120, rotation: -12, duration: 1.5, ease: "power2.out", immediateRender: false }}, {round(t_e5 + 1.0, 3)});
      R.setMood(tl, "s3-sofia-c", {round(t_e5 + 2.4, 3)}, "closed");

      // Match-cut whip into full warm color! (ref_02 horizontal sweep)
      tl.to("#r1-mask, #r1-gear, #r1-cross", {{ opacity: 0, duration: 0.2 }}, {round(t_e6 - 0.1, 3)});
      tl.to("#r1-cold", {{ x: -80, opacity: 0, duration: 0.32, ease: "power3.in" }}, {round(t_e6 - 0.2, 3)});
      tl.fromTo("#r1-warm", {{ opacity: 0, x: 70 }}, {{ opacity: 1, x: 0, duration: 0.42, ease: "expo.out", immediateRender: false }}, {t_e6});
      R.setMood(tl, "s3-mateo", {t_e6}, "calm");
      R.setMood(tl, "s3-sofia-w", {t_e6}, "neutral");
      R.addLipSync(tl, "s3-mateo", {js_json(rel_words(e6))}, {start}, "smile");
      tl.fromTo("#r1-spark", {{ opacity: 0, scale: 0.3 }}, {{ opacity: 1, scale: 1.05, rotation: 25, duration: 0.6, ease: "back.out(1.7)", immediateRender: false }}, {round(t_e6 + 0.9, 3)});
      tl.to("#r1-spark", {{ opacity: 0, scale: 0.3, duration: 0.35 }}, {round(t_e6 + 2.5, 3)});
      // Push-in toward laughing Sofía (ref_07 close-up energy!)
      R.setMood(tl, "s3-sofia-w", {t_e7}, "laughing");
      R.addLipSync(tl, "s3-sofia-w", {js_json(rel_words(e7))}, {start}, "smile");
      tl.to("#r1-warm", {{ scale: 1.24, x: -92, y: 20, duration: 2.0, ease: "power2.inOut" }}, {t_e7});
      tl.fromTo("#r1-check", {{ opacity: 0, scale: 0.4 }}, {{ opacity: 1, scale: 1, duration: 0.36, ease: "back.out(1.6)", immediateRender: false }}, {round(t_e7 + 0.45, 3)});
      tl.fromTo("#r1-hearts", {{ opacity: 0, y: 30, scale: 0.4 }}, {{ opacity: 0.95, y: -45, scale: 1.15, duration: 1.2, ease: "back.out(1.4)", immediateRender: false }}, {round(t_e7 + 0.65, 3)});
      tl.to("#r1-warm, #r1-check, #r1-hearts", {{ opacity: 0, duration: 0.25, ease: "power2.in" }}, {round(dur - 0.25, 3)});
      window.__timelines["s03"] = tl;
      tl.seek(0);
    }})();
  </script>
</template>
"""
    (COMP_DIR / "s03.html").write_text(doc, encoding="utf-8")


def write_s04_ronda2(by_id: dict[str, dict], start: float, dur: float) -> None:
    e8, e9, e10 = by_id["e08"], by_id["e09"], by_id["e10"]
    t_e8 = round(e8["start"] - start, 3)
    t_e9 = round(e9["start"] - start, 3)
    t_e10 = round(e10["start"] - start, 3)
    t_sil = word_time(e8, start, "silencio", 2.8)
    t_cel = word_time(e8, start, "celular", 4.1)
    t_imp = word_time(e8, start, "importante", 5.9)
    t_psi = word_time(e9, start, "psicología", 8.8)
    t_neg = word_time(e9, start, "negocios", 10.2)
    t_int = word_time(e9, start, "intenso", 12.1)

    # Full-bleed live animated cold café with Diego frantically gesturing/checking phone/bragging (3D Fluent stickers!) -> Cream break (e10)!
    doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: #090b10; font-family: "Outfit", sans-serif; }}
    {stage_wrapper_css()}
    #r2-dark {{ background: #090d14; }}
    #r2-cafe-wrap {{ position: absolute; inset: 0; width: 720px; height: 1280px; transform-origin: 28% 58%; }}
    #r2-step {{ position: absolute; left: 32px; top: 52px; width: 52px; height: 52px; border-radius: 999px; background: linear-gradient(135deg, #fde68a, #d97706); color: #1c120d; font-size: 28px; font-weight: 800; display: flex; align-items: center; justify-content: center; z-index: 12; }}

    /* Compact live HUD strip at top (never replaces the animated characters!) */
    #r2-hud {{ position: absolute; left: 102px; right: 32px; top: 44px; height: 132px; background: rgba(9, 13, 20, 0.72); border: 1.5px solid rgba(248, 113, 113, 0.35); border-radius: 22px; display: flex; align-items: center; justify-content: space-between; padding: 10px 22px; z-index: 9; }}
    #r2-sw-wrap {{ display: flex; flex-direction: column; align-items: center; gap: 2px; }}
    #r2-dial-box {{ display: flex; flex-direction: column; align-items: center; }}
    #r2-dial-wrap {{ position: relative; width: 138px; height: 84px; }}
    #r2-needle {{ position: absolute; left: 66px; top: 24px; width: 5px; height: 48px; background: #f8fafc; border-radius: 99px; transform-origin: 50% 100%; z-index: 2; }}
    #r2-dial-cap {{ position: absolute; left: 61px; top: 64px; width: 15px; height: 15px; border-radius: 999px; background: #ef4444; z-index: 3; }}
    #r2-dial-val {{ font-family: "JetBrains Mono", monospace; font-size: 22px; font-weight: 800; color: #f87171; line-height: 1; margin-top: 2px; }}
    #r2-ecg-box {{ width: 220px; height: 74px; overflow: hidden; }}
    #r2-ecg-svg {{ width: 440px; height: 74px; }}

    /* Floating 3D Fluent sticker reactions & bragging cards */
    .r2-fx {{ position: absolute; z-index: 9; opacity: 0; pointer-events: none; }}
    #r2-sweat {{ left: 102px; top: 585px; }}
    #r2-anxious {{ left: 82px; top: 445px; }}
    #r2-phone-pop {{ left: 266px; top: 455px; display: flex; align-items: center; gap: 6px; }}
    #r2-bell-wrap {{ position: relative; }}
    #r2-ping-badge {{ position: absolute; right: -6px; top: -8px; background: #ef4444; color: #ffffff; font-size: 18px; font-weight: 800; border-radius: 999px; padding: 2px 8px; border: 2px solid #0f172a; }}
    #r2-roll {{ left: 538px; top: 472px; }}

    /* e09 bragging 3D sticker cards bursting around cocky Diego */
    .r2-brag {{ position: absolute; z-index: 9; opacity: 0; pointer-events: none; display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 999px; background: rgba(15, 23, 42, 0.88); border: 2px solid rgba(251, 191, 36, 0.65); box-shadow: 0 14px 32px rgba(0,0,0,0.5); }}
    #r2-b-psi {{ left: 28px; top: 235px; }}
    #r2-b-neg {{ left: 190px; top: 375px; }}
    #r2-b-neg-x2 {{ font-size: 32px; font-weight: 900; color: #fde68a; margin-left: 2px; }}
    #r2-b-int {{ right: 28px; top: 225px; border-color: rgba(248, 113, 113, 0.8); }}
    #r2-ego-ring {{ position: absolute; left: 48px; top: 490px; width: 320px; height: 320px; border-radius: 999px; border: 5px solid rgba(239, 68, 68, 0.55); opacity: 0; z-index: 7; pointer-events: none; }}

    /* Polarity break: full-bleed warm ivory/cream canvas (ref_04 / ref_11!) */
    #r2-cream {{ position: absolute; inset: 0; width: 720px; height: 1280px; background: #f6efe4; opacity: 0; z-index: 10; overflow: hidden; }}
    #r2-cream-svg {{ position: absolute; inset: 0; width: 720px; height: 1280px; }}
    #r2-cream-beam {{ position: absolute; left: 222px; top: 635px; width: 276px; height: 24px; z-index: 11; opacity: 0; }}
    #r2-3s-badge {{ position: absolute; left: 0; right: 0; top: 175px; display: flex; flex-direction: column; align-items: center; z-index: 11; opacity: 0; }}
    #r2-3s-num {{ font-size: 56px; font-weight: 800; color: #1c120d; margin-top: 8px; letter-spacing: -0.03em; }}
  </style>
  <div id="root" data-composition-id="s04" data-width="720" data-height="1280">
    <div id="r2-dark" class="stage-box">
      <div id="r2-cafe-wrap" class="gray-world">
        <svg id="r2-svg-cafe" class="stage-svg" viewBox="0 0 720 1280"></svg>
      </div>

      <div id="r2-ego-ring" data-layout-ignore></div>

      <div id="r2-hud" data-layout-ignore>
        <div id="r2-sw-wrap"><div id="r2-sw"></div></div>
        <div id="r2-dial-box">
          <div id="r2-dial-wrap">
            <svg viewBox="0 0 138 84" width="138" height="84">
              <path d="M16,72 A53,53 0 0,1 122,72" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="12" stroke-linecap="round"/>
              <path id="r2-dial-arc" d="M16,72 A53,53 0 0,1 122,72" fill="none" stroke="#ef4444" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100 120" stroke-dashoffset="100"/>
            </svg>
            <div id="r2-needle"></div>
            <div id="r2-dial-cap"></div>
          </div>
          <div id="r2-dial-val">22%</div>
        </div>
        <div id="r2-ecg-box">
          <svg id="r2-ecg-svg" viewBox="0 0 440 74">
            <path fill="none" stroke="#ef4444" stroke-width="4.5" stroke-linejoin="round"
                  d="M0,38 L22,38 L34,8 L46,66 L58,18 L70,56 L82,38 L110,38 L122,8 L134,66 L146,18 L158,56 L170,38 L198,38 L210,8 L222,66 L234,18 L246,56 L258,38 L286,38 L298,8 L310,66 L322,18 L334,56 L346,38 L374,38 L386,8 L398,66 L410,18 L422,56 L440,38"/>
          </svg>
        </div>
      </div>

      <!-- e08 live 3D reaction stickers -->
      <div id="r2-sweat" class="r2-fx" data-layout-ignore></div>
      <div id="r2-anxious" class="r2-fx" data-layout-ignore></div>
      <div id="r2-phone-pop" class="r2-fx" data-layout-ignore>
        <div id="r2-ph-img"></div>
        <div id="r2-bell-wrap"><div id="r2-bell-img"></div><div id="r2-ping-badge">+3</div></div>
      </div>
      <div id="r2-roll" class="r2-fx" data-layout-ignore></div>

      <!-- e09 bragging 3D sticker cards -->
      <div id="r2-b-psi" class="r2-brag" data-layout-ignore><div id="r2-ic-brain"></div><div id="r2-ic-books"></div></div>
      <div id="r2-b-neg" class="r2-brag" data-layout-ignore><div id="r2-ic-brief"></div><div id="r2-ic-chart"></div><span id="r2-b-neg-x2">×2</span></div>
      <div id="r2-b-int" class="r2-brag" data-layout-ignore><div id="r2-ic-bolt"></div><div id="r2-ic-fire"></div><div id="r2-ic-sun"></div></div>
    </div>

    <div id="r2-cream">
      <svg id="r2-cream-svg" viewBox="0 0 720 1280"></svg>
      <div id="r2-3s-badge" data-layout-ignore>
        <svg viewBox="0 0 110 110" width="104" height="104">
          <circle cx="55" cy="55" r="46" fill="none" stroke="rgba(28,18,13,0.14)" stroke-width="8"/>
          <circle id="r2-3s-arc" cx="55" cy="55" r="46" fill="none" stroke="#d97706" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="100 120" stroke-dashoffset="102" transform="rotate(-90 55 55)"/>
          <circle cx="55" cy="55" r="10" fill="#d97706"/>
        </svg>
        <div id="r2-3s-num">3 s</div>
      </div>
      <svg id="r2-cream-beam" viewBox="0 0 276 24" data-layout-ignore>
        <line id="r2-beam-l" x1="0" y1="12" x2="276" y2="12" stroke="#d97706" stroke-width="4" stroke-dasharray="10 8"/>
        <circle cx="0" cy="12" r="6" fill="#d97706"/><circle cx="276" cy="12" r="6" fill="#d97706"/>
      </svg>
    </div>

    <div id="r2-step">2</div>
  </div>
  <script>
    (function () {{
      const R = window.Rig;
      document.getElementById("r2-svg-cafe").innerHTML =
        R.svgCafeSceneV("s4c", "cold", {{ floorY: 1006 }}) +
        R.svgCharacter("s4-diego", "diego", {{ x: 185, y: 910, facing: 1, scale: 0.94, prop: "phone" }}) +
        R.svgCharacter("s4-sofia-c", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.94, prop: "cup" }}) +
        R.svgTableAndPropsV("s4c", "cold", {{ floorY: 1006, book: true }});

      document.getElementById("r2-sw").innerHTML = R.ICONS.stopwatch;
      document.getElementById("r2-sweat").innerHTML = R.ICONS.sweat;
      document.getElementById("r2-anxious").innerHTML = R.ICONS.anxious;
      document.getElementById("r2-ph-img").innerHTML = R.ICONS.phoneIcon;
      document.getElementById("r2-bell-img").innerHTML = R.ICONS.bell;
      document.getElementById("r2-roll").innerHTML = R.ICONS.rollingEyes;
      document.getElementById("r2-ic-brain").innerHTML = R.ICONS.brain;
      document.getElementById("r2-ic-books").innerHTML = R.ICONS.books;
      document.getElementById("r2-ic-brief").innerHTML = R.ICONS.briefcase;
      document.getElementById("r2-ic-chart").innerHTML = R.ICONS.chart;
      document.getElementById("r2-ic-bolt").innerHTML = R.ICONS.bolt;
      document.getElementById("r2-ic-fire").innerHTML = R.ICONS.fire;
      document.getElementById("r2-ic-sun").innerHTML = R.ICONS.sunglasses;

      // Full-bleed cream break stage: Mateo & Sofia warm minimalist silhouettes in calm presence!
      document.getElementById("r2-cream-svg").innerHTML =
        `<rect width="720" height="1280" fill="#f6efe4"/>
         <circle cx="360" cy="640" r="320" fill="rgba(251,191,36,0.16)"/>
         <rect x="0" y="948" width="720" height="332" fill="#e8ddd0"/>` +
        R.svgCharacter("s4-mateo", "mateo", {{ x: 185, y: 865, facing: 1, scale: 0.98 }}) +
        R.svgCharacter("s4-sofia", "sofia", {{ x: 535, y: 865, facing: -1, scale: 0.98 }});

      const tl = gsap.timeline({{ paused: true }});
      const valObj = {{ v: 22 }};
      const valEl = document.getElementById("r2-dial-val");

      // Continuous café life + fast anxious dial/stopwatch/scrolling ECG across ALL 14.7s!
      R.addBreath(tl, "s4-diego", 0, {t_e10}, 1.35, 0.025);
      R.addBreath(tl, "s4-sofia-c", 0, {t_e10}, 2.8, 0.015);
      R.addBlinks(tl, "s4-diego", [0.7, 2.0, 3.3, 4.9, 6.2, 8.1, 9.6, 11.4, 13.0]);
      R.addBlinks(tl, "s4-sofia-c", [1.5, 4.6, 7.8, 11.0]);
      R.addSteam(tl, "s4c", 0, {t_e10}, 1.05);
      R.addRain(tl, "s4c", 0, {t_e10});

      tl.fromTo("#r2-needle", {{ rotation: -78 }}, {{ rotation: 78, duration: 3.4, ease: "power2.inOut" }}, {t_e8});
      tl.to("#r2-dial-arc", {{ strokeDashoffset: 4, autoRound: false, duration: 3.4, ease: "power2.inOut" }}, {t_e8});
      tl.to(valObj, {{ v: 98, duration: 3.4, ease: "power2.inOut", onUpdate: () => {{ valEl.textContent = Math.round(valObj.v) + "%"; }} }}, {t_e8});
      // Dial jitter stays live instead of freezing!
      for (let j = 0; j < 18; j++) {{
        const jt = 3.5 + j * 0.6;
        if (jt + 0.55 < {t_e10}) {{
          tl.to("#r2-needle", {{ rotation: j % 2 === 0 ? 64 : 80, duration: 0.3, ease: "sine.inOut" }}, jt);
        }}
      }}
      // Stopwatch wobbles continuously across e08-e09
      for (let k = 0; k < 24; k++) {{
        const kt = k * 0.6;
        if (kt + 0.55 < {t_e10}) {{
          tl.to("#r2-sw", {{ rotation: k % 2 === 0 ? 12 : -12, scale: k % 2 === 0 ? 1.08 : 0.96, duration: 0.3, ease: "sine.inOut" }}, kt);
        }}
      }}
      // ECG scrolls endlessly left-to-right across the entire dark segment!
      for (let e = 0; e < 7; e++) {{
        const et = e * 2.1;
        if (et < {t_e10}) {{
          tl.fromTo("#r2-ecg-svg", {{ x: 0 }}, {{ x: -220, duration: 2.1, ease: "none", immediateRender: false }}, et);
        }}
      }}

      // e08: Diego speeds up, talks nonstop, gestures wildly, sweats, panics at silence, checks buzzing phone!
      R.setMood(tl, "s4-diego", 0.05, "nervous");
      R.setMood(tl, "s4-sofia-c", 0.05, "neutral");
      R.addLipSync(tl, "s4-diego", {js_json(rel_words(e8))}, {start}, "talk");
      for (let g = 0; g < 9; g++) {{
        const gt = 0.2 + g * 0.42;
        if (gt + 0.38 < {t_cel}) {{
          tl.to("#s4-diego-arm-front", {{ rotation: g % 2 === 0 ? -34 : 14, duration: 0.21, ease: "power2.inOut", svgOrigin: "-14 -130" }}, gt);
          tl.to("#s4-diego-torso", {{ rotation: g % 2 === 0 ? 10 : -3, duration: 0.21, ease: "sine.inOut", svgOrigin: "0 0" }}, gt);
        }}
      }}
      // Looping sweat droplets off Diego's temple
      for (let s = 0; s < 5; s++) {{
        const st = 0.5 + s * 1.4;
        if (st + 1.1 < {t_e9}) {{
          tl.fromTo("#r2-sweat", {{ opacity: 0, y: 0, scale: 0.6 }}, {{ opacity: 0.95, y: 36, scale: 1.05, duration: 0.85, ease: "power1.in", immediateRender: false }}, st);
          tl.to("#r2-sweat", {{ opacity: 0, duration: 0.2 }}, st + 0.88);
        }}
      }}
      // Anxious face sticker pops on "silencio" and bobs!
      tl.fromTo("#r2-anxious", {{ opacity: 0, scale: 0.3, y: 20 }}, {{ opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "back.out(1.7)", immediateRender: false }}, {t_sil});
      tl.to("#r2-anxious", {{ y: -12, duration: 0.7, ease: "sine.inOut" }}, {round(t_sil + 0.35, 3)});
      tl.to("#r2-anxious", {{ y: 4, duration: 0.7, ease: "sine.inOut" }}, {round(t_sil + 1.05, 3)});
      R.setMood(tl, "s4-sofia-c", 1.8, "skeptical");

      // Phone check beat: Diego raises phone right to his face, phone + bell +3 vibrate frantically!
      tl.to("#s4-diego-arm-front", {{ rotation: -56, duration: 0.32, ease: "back.out(1.6)", svgOrigin: "-14 -130" }}, {t_cel});
      tl.to("#s4-diego-head", {{ rotation: 16, y: 8, duration: 0.28, svgOrigin: "0 -168" }}, {t_cel});
      tl.fromTo("#r2-phone-pop", {{ opacity: 0, scale: 0.3, y: 35 }}, {{ opacity: 1, scale: 1.05, y: 0, duration: 0.3, ease: "back.out(1.7)", immediateRender: false }}, {t_cel});
      for (let v = 0; v < 8; v++) {{
        const vt = {round(t_cel + 0.32, 3)} + v * 0.22;
        if (vt + 0.18 < {t_e9}) {{
          tl.to("#r2-phone-pop", {{ rotation: v % 2 === 0 ? 11 : -11, x: v % 2 === 0 ? 6 : -6, duration: 0.11 }}, vt);
        }}
      }}
      R.setMood(tl, "s4-sofia-c", {t_imp}, "closed");
      tl.fromTo("#r2-roll", {{ opacity: 0, scale: 0.3, y: 20 }}, {{ opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.7)", immediateRender: false }}, {t_imp});
      tl.to("#r2-roll", {{ y: -10, duration: 0.8, ease: "sine.inOut" }}, {round(t_imp + 0.36, 3)});

      // e09: Push-in camera cut to cocky Diego + word-synced 3D bragging sticker cards bursting & floating!
      tl.to("#r2-phone-pop, #r2-anxious, #r2-sweat, #r2-roll", {{ opacity: 0, scale: 0.6, duration: 0.22 }}, {round(t_e9 - 0.12, 3)});
      tl.to("#r2-cafe-wrap", {{ scale: 1.24, x: 54, y: 12, duration: 0.58, ease: "expo.out" }}, {t_e9});
      R.setMood(tl, "s4-diego", {t_e9}, "cocky");
      R.addLipSync(tl, "s4-diego", {js_json(rel_words(e9))}, {start}, "smile");
      for (let g = 0; g < 8; g++) {{
        const gt = {round(t_e9 + 0.2, 3)} + g * 0.72;
        if (gt + 0.6 < {t_e10}) {{
          tl.to("#s4-diego-arm-front", {{ rotation: g % 2 === 0 ? -42 : -6, duration: 0.36, ease: "power2.inOut", svgOrigin: "-14 -130" }}, gt);
        }}
      }}
      tl.fromTo("#r2-b-psi", {{ opacity: 0, scale: 0.3, rotation: -14, y: 30 }}, {{ opacity: 1, scale: 1, rotation: -4, y: 0, duration: 0.36, ease: "back.out(1.7)", immediateRender: false }}, {t_psi});
      tl.to("#r2-b-psi", {{ y: -12, rotation: -1, duration: 1.6, ease: "sine.inOut" }}, {round(t_psi + 0.4, 3)});
      tl.to("#r2-b-psi", {{ y: 2, rotation: -6, duration: 1.6, ease: "sine.inOut" }}, {round(t_psi + 2.0, 3)});

      tl.fromTo("#r2-b-neg", {{ opacity: 0, scale: 0.3, rotation: 10, y: 30 }}, {{ opacity: 1, scale: 1, rotation: 3, y: 0, duration: 0.36, ease: "back.out(1.7)", immediateRender: false }}, {t_neg});
      tl.to("#r2-b-neg", {{ y: -14, rotation: 0, duration: 1.5, ease: "sine.inOut" }}, {round(t_neg + 0.4, 3)});
      tl.to("#r2-b-neg", {{ y: 4, rotation: 5, duration: 1.5, ease: "sine.inOut" }}, {round(t_neg + 1.9, 3)});

      tl.fromTo("#r2-b-int", {{ opacity: 0, scale: 0.3, rotation: 14, y: 30 }}, {{ opacity: 1, scale: 1.04, rotation: 4, y: 0, duration: 0.36, ease: "back.out(1.8)", immediateRender: false }}, {t_int});
      tl.to("#r2-b-int", {{ scale: 1.12, y: -10, duration: 0.9, ease: "sine.inOut" }}, {round(t_int + 0.4, 3)});
      tl.fromTo("#r2-ego-ring", {{ opacity: 0.9, scale: 0.4 }}, {{ opacity: 0, scale: 1.85, duration: 1.1, ease: "power2.out", immediateRender: false }}, {t_int});
      tl.to("#r2-ego-ring", {{ opacity: 0.75, scale: 0.5, duration: 0.01 }}, {round(t_int + 1.15, 3)});
      tl.to("#r2-ego-ring", {{ opacity: 0, scale: 1.95, duration: 1.0, ease: "power2.out" }}, {round(t_int + 1.16, 3)});

      // Dramatic cream/ivory polarity break (ref_04 / ref_11!) + 3s gaze beam (ref_02!)
      tl.to("#r2-b-psi, #r2-b-neg, #r2-b-int, #r2-hud", {{ opacity: 0, duration: 0.25 }}, {round(t_e10 - 0.15, 3)});
      tl.fromTo("#r2-cream", {{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}, {{ opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "expo.out", immediateRender: false }}, {t_e10});
      R.addBreath(tl, "s4-mateo", {t_e10}, {dur}, 3.4, 0.015);
      R.addBreath(tl, "s4-sofia", {t_e10}, {dur}, 3.2, 0.015);
      R.addBlinks(tl, "s4-mateo", [{round(t_e10 + 1.8, 3)}, {round(t_e10 + 4.8, 3)}]);
      R.addBlinks(tl, "s4-sofia", [{round(t_e10 + 2.4, 3)}, {round(t_e10 + 5.4, 3)}]);
      R.setMood(tl, "s4-mateo", {t_e10}, "calm");
      R.setMood(tl, "s4-sofia", {t_e10}, "engaged");
      tl.fromTo("#r2-3s-badge", {{ opacity: 0, y: -16 }}, {{ opacity: 1, y: 0, duration: 0.4, ease: "expo.out", immediateRender: false }}, {round(t_e10 + 0.5, 3)});
      tl.to("#r2-3s-arc", {{ strokeDashoffset: 0, autoRound: false, duration: 3.0, ease: "none" }}, {round(t_e10 + 0.7, 3)});
      tl.fromTo("#r2-cream-beam", {{ opacity: 0, scaleX: 0, transformOrigin: "left center" }}, {{ opacity: 0.95, scaleX: 1, duration: 0.65, ease: "power3.out", immediateRender: false }}, {round(t_e10 + 0.9, 3)});
      tl.to("#r2-beam-l", {{ strokeDashoffset: -110, duration: 4.5, ease: "none" }}, {round(t_e10 + 1.2, 3)});
      tl.to("#r2-cream", {{ opacity: 0, duration: 0.28, ease: "power2.in" }}, {round(dur - 0.28, 3)});
      window.__timelines["s04"] = tl;
      tl.seek(0);
    }})();
  </script>
</template>
"""
    (COMP_DIR / "s04.html").write_text(doc, encoding="utf-8")


def write_s05_ronda3(by_id: dict[str, dict], start: float, dur: float) -> None:
    e11, e12, e13, e14 = by_id["e11"], by_id["e12"], by_id["e13"], by_id["e14"]
    t_e12 = round(e12["start"] - start, 3)
    t_e13 = round(e13["start"] - start, 3)
    t_e14 = round(e14["start"] - start, 3)

    # ref_07 Polaroid memory cards + crimson megaphone blast + ref_05 Golden Doorway opening behind Sofía!
    doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: #090b10; }}
    {stage_wrapper_css()}
    #r3-step {{ position: absolute; left: 36px; top: 56px; width: 52px; height: 52px; border-radius: 999px; background: linear-gradient(135deg, #fde68a, #d97706); color: #1c120d; font-family: "Outfit", sans-serif; font-size: 28px; font-weight: 800; display: flex; align-items: center; justify-content: center; z-index: 12; }}
    .r3-pol {{ position: absolute; width: 128px; height: 148px; background: #f7efe6; padding: 10px 10px 28px; border-radius: 6px; box-shadow: 0 18px 34px rgba(0,0,0,0.45); opacity: 0; z-index: 8; display: flex; align-items: center; justify-content: center; }}
    #r3-p1 {{ left: 68px; top: 295px; }}
    #r3-p2 {{ right: 72px; top: 270px; }}
    #r3-compass {{ position: absolute; left: 313px; top: 195px; z-index: 9; opacity: 0; }}
    #r3-cold {{ opacity: 0; background: radial-gradient(circle at 30% 48%, #47111a 0%, #0d1016 74%); }}
    #r3-mega {{ position: absolute; left: 266px; top: 525px; z-index: 9; opacity: 0; }}
    #r3-blast {{ position: absolute; left: 300px; top: 545px; width: 290px; height: 290px; z-index: 8; opacity: 0; pointer-events: none; }}
    /* Full-bleed Golden Doorway opening behind Sofia (ref_05 signature visual metaphor!) */
    #r3-door-scene {{ position: absolute; inset: 0; width: 720px; height: 1280px; background: #140d0a; opacity: 0; z-index: 10; overflow: hidden; }}
    #r3-door-glow {{ position: absolute; left: 190px; top: 220px; width: 340px; height: 790px; border-radius: 175px 175px 10px 10px; background: radial-gradient(circle at 50% 48%, #fde68a 0%, #f59e0b 46%, rgba(217,119,6,0) 82%); opacity: 0; z-index: 1; }}
    #r3-door-pool {{ position: absolute; left: 100px; top: 985px; width: 520px; height: 140px; background: radial-gradient(ellipse at 50% 10%, rgba(251,191,36,0.34) 0%, rgba(217,119,6,0) 75%); z-index: 1; pointer-events: none; }}
    #r3-svg-door {{ position: relative; z-index: 2; }}
  </style>
  <div id="root" data-composition-id="s05" data-width="720" data-height="1280">
    <div id="r3-warm" class="stage-box"><svg id="r3-svg-w" class="stage-svg" viewBox="0 0 720 1280"></svg></div>
    <div id="r3-p1" class="r3-pol" data-layout-ignore></div>
    <div id="r3-p2" class="r3-pol" data-layout-ignore></div>
    <div id="r3-compass" data-layout-ignore></div>

    <div id="r3-cold" class="stage-box gray-world"><svg id="r3-svg-c" class="stage-svg" viewBox="0 0 720 1280"></svg></div>
    <div id="r3-mega" data-layout-ignore></div>
    <svg id="r3-blast" viewBox="0 0 200 200" data-layout-ignore>
      <polygon points="100,10 116,60 170,40 138,88 190,106 136,120 162,172 108,142 96,192 78,140 24,162 60,114 8,96 62,82 32,32 84,64" fill="none" stroke="#ef4444" stroke-width="5"/>
    </svg>

    <div id="r3-door-scene">
      <div id="r3-door-glow" data-layout-ignore></div>
      <div id="r3-door-pool" data-layout-ignore></div>
      <svg id="r3-svg-door" viewBox="0 0 720 1280" width="720" height="1280"></svg>
    </div>

    <div id="r3-step">3</div>
  </div>
  <script>
    (function () {{
      const R = window.Rig;
      document.getElementById("r3-svg-w").innerHTML =
        R.svgCafeSceneV("s5w", "warm", {{ floorY: 1006 }}) +
        R.svgCharacter("s5-mateo", "mateo", {{ x: 185, y: 910, facing: 1, scale: 0.94 }}) +
        R.svgCharacter("s5-sofia-w", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.94 }}) +
        R.svgTableAndPropsV("s5w", "warm", {{ floorY: 1006, book: true }});

      document.getElementById("r3-svg-c").innerHTML =
        `<rect x="0" y="1000" width="720" height="280" fill="#080b10"/>
         <line x1="0" y1="1000" x2="720" y2="1000" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>` +
        R.svgCharacter("s5-diego", "diego", {{ x: 185, y: 910, facing: 1, scale: 0.98 }}) +
        R.svgCharacter("s5-sofia-c", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.98 }});

      document.getElementById("r3-svg-door").innerHTML =
        `<rect x="0" y="998" width="720" height="282" fill="#0d0907"/>
         <line x1="0" y1="998" x2="720" y2="998" stroke="rgba(251,191,36,0.22)" stroke-width="2"/>` +
        R.svgCharacter("s5-sofia-d", "sofia", {{ x: 360, y: 896, facing: -1, scale: 1.08 }});

      document.getElementById("r3-p1").innerHTML = R.ICONS.bookIcon;
      document.getElementById("r3-p2").innerHTML = R.ICONS.spark;
      document.getElementById("r3-compass").innerHTML = R.ICONS.compass;
      document.getElementById("r3-mega").innerHTML = R.ICONS.megaphone;

      const tl = gsap.timeline({{ paused: true }});
      R.addBreath(tl, "s5-sofia-w", 0, {t_e12}, 2.8, 0.016);
      R.addBreath(tl, "s5-mateo", 0, {t_e12}, 3.1, 0.015);
      R.addBreath(tl, "s5-sofia-d", {t_e13}, {dur}, 3.0, 0.016);
      R.addBlinks(tl, "s5-sofia-w", [1.0, 3.4]);
      R.addBlinks(tl, "s5-sofia-d", [{round(t_e13 + 1.4, 3)}, {round(t_e14 + 1.2, 3)}]);
      R.addSteam(tl, "s5w", 0, {t_e12}, 2.1);
      R.addMotes(tl, "s5w", 0, {t_e12});

      // e11: Sofía shares vulnerability + Polaroids pop around her (ref_07!)
      R.setMood(tl, "s5-sofia-w", 0.0, "neutral");
      R.addLipSync(tl, "s5-sofia-w", {js_json(rel_words(e11))}, {start}, "neutral");
      tl.fromTo("#r3-compass", {{ opacity: 0, scale: 0.4, rotation: -30 }}, {{ opacity: 1, scale: 1, rotation: 16, duration: 0.55, ease: "back.out(1.5)", immediateRender: false }}, 0.7);
      tl.fromTo("#r3-p1", {{ opacity: 0, scale: 0.5, rotation: -18 }}, {{ opacity: 0.96, scale: 1, rotation: -7, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }}, 1.1);
      tl.fromTo("#r3-p2", {{ opacity: 0, scale: 0.5, rotation: 18 }}, {{ opacity: 0.96, scale: 1, rotation: 6, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }}, 1.8);

      // e12: Crimson cut — gray Diego + red megaphone blasts Sofía into shadow!
      tl.to("#r3-p1, #r3-p2", {{ opacity: 0, duration: 0.15 }}, {round(t_e12 - 0.1, 3)});
      tl.to("#r3-cold", {{ opacity: 1, duration: 0.14 }}, {t_e12});
      R.setMood(tl, "s5-diego", {t_e12}, "cocky");
      R.setMood(tl, "s5-sofia-c", {t_e12}, "closed");
      R.addLipSync(tl, "s5-diego", {js_json(rel_words(e12))}, {start}, "smile");
      tl.fromTo("#r3-mega", {{ opacity: 0, scale: 0.4, x: -60 }}, {{ opacity: 1, scale: 1, x: 0, duration: 0.35, ease: "back.out(1.6)", immediateRender: false }}, {round(t_e12 + 0.35, 3)});
      [0.5, 1.7, 2.9].forEach((dt) => {{
        tl.fromTo("#r3-blast", {{ opacity: 0.9, scale: 0.45 }}, {{ opacity: 0, scale: 1.45, duration: 0.95, ease: "power2.out", immediateRender: false }}, {round(t_e12, 3)} + dt);
      }});
      tl.to("#r3-compass", {{ x: 110, y: 120, rotation: 125, opacity: 0.4, duration: 0.55 }}, {round(t_e12 + 0.65, 3)});
      tl.to("#s5-sofia-c-root", {{ x: 38, opacity: 0.45, duration: 0.45 }}, {round(t_e12 + 0.7, 3)});

      // e13-e14: Golden doorway opens behind Sofía + push-in close-up (ref_05 + ref_07!)
      tl.to("#r3-cold, #r3-mega, #r3-warm", {{ opacity: 0, duration: 0.3 }}, {t_e13});
      tl.fromTo("#r3-door-scene", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.45, ease: "power2.out", immediateRender: false }}, {t_e13});
      tl.to("#r3-compass", {{ x: 0, y: -22, rotation: 0, opacity: 1, duration: 0.75, ease: "back.out(1.5)" }}, {round(t_e13 + 0.3, 3)});
      tl.fromTo("#r3-door-glow", {{ opacity: 0, scaleY: 0.2, transformOrigin: "center bottom" }}, {{ opacity: 1, scaleY: 1, duration: 1.1, ease: "expo.out", immediateRender: false }}, {round(t_e13 + 0.4, 3)});
      R.setMood(tl, "s5-sofia-d", {t_e13}, "engaged");
      tl.to("#r3-door-scene", {{ scale: 1.18, y: -12, duration: 3.8, ease: "power2.inOut" }}, {t_e14});
      R.setMood(tl, "s5-sofia-d", {round(t_e14 + 0.8, 3)}, "laughing");
      tl.to("#r3-door-scene, #r3-compass", {{ opacity: 0, duration: 0.28, ease: "power2.in" }}, {round(dur - 0.28, 3)});
      window.__timelines["s05"] = tl;
      tl.seek(0);
    }})();
  </script>
</template>
"""
    (COMP_DIR / "s05.html").write_text(doc, encoding="utf-8")


def write_s06_ronda4(by_id: dict[str, dict], start: float, dur: float) -> None:
    e15, e16, e17, e18 = by_id["e15"], by_id["e16"], by_id["e17"], by_id["e18"]
    t_e15 = round(e15["start"] - start, 3)
    t_e16 = round(e16["start"] - start, 3)
    t_e17 = round(e17["start"] - start, 3)
    t_e18 = round(e18["start"] - start, 3)

    # Cold gray exit -> ref_07 Smartphone chat UI (pure Lucide icons inside chat bubbles!) -> Warm café toast finale!
    doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: #090b10; }}
    {stage_wrapper_css()}
    #r4-step {{ position: absolute; left: 36px; top: 56px; width: 52px; height: 52px; border-radius: 999px; background: linear-gradient(135deg, #fde68a, #d97706); color: #1c120d; font-family: "Outfit", sans-serif; font-size: 28px; font-weight: 800; display: flex; align-items: center; justify-content: center; z-index: 12; }}
    .r4-q {{ position: absolute; z-index: 8; opacity: 0; }}
    #r4-q1 {{ left: 100px; top: 340px; }}
    #r4-q2 {{ left: 205px; top: 270px; }}
    #r4-q3 {{ left: 68px; top: 430px; }}
    /* Full-bleed Smartphone UI (ref_07 signature visual!) */
    #r4-phone-ui {{ position: absolute; inset: 0; width: 720px; height: 1280px; background: radial-gradient(circle at 50% 45%, #2f2015 0%, #0d0a08 78%); opacity: 0; z-index: 9; display: flex; align-items: center; justify-content: center; }}
    #r4-device {{ width: 410px; height: 760px; border-radius: 48px; background: #16181f; border: 6px solid #3f3f46; padding: 38px 24px; display: flex; flex-direction: column; gap: 26px; box-shadow: 0 32px 72px rgba(0,0,0,0.65); }}
    #r4-notch {{ width: 104px; height: 12px; border-radius: 99px; background: #09090b; margin: -14px auto 12px; }}
    .r4-msg {{ border-radius: 24px; padding: 16px 20px; display: flex; align-items: center; gap: 14px; opacity: 0; }}
    #r4-msg-m {{ background: rgba(251,191,36,0.16); border: 2px solid #fbbf24; align-self: flex-start; }}
    #r4-msg-s {{ background: rgba(52,211,153,0.16); border: 2px solid #34d399; align-self: flex-end; }}
    #r4-warm {{ opacity: 0; z-index: 10; }}
    #r4-toast {{ position: absolute; left: 326px; top: 375px; z-index: 11; opacity: 0; }}
  </style>
  <div id="root" data-composition-id="s06" data-width="720" data-height="1280">
    <div id="r4-cold" class="stage-box gray-world"><svg id="r4-svg-c" class="stage-svg" viewBox="0 0 720 1280"></svg></div>
    <div id="r4-q1" class="r4-q" data-layout-ignore></div>
    <div id="r4-q2" class="r4-q" data-layout-ignore></div>
    <div id="r4-q3" class="r4-q" data-layout-ignore></div>

    <div id="r4-phone-ui">
      <div id="r4-device">
        <div id="r4-notch"></div>
        <div style="display:flex;align-items:center;gap:12px;padding:6px 4px 14px;border-bottom:1px solid rgba(255,255,255,0.1);">
          <div style="width:38px;height:38px;border-radius:999px;background:#35756d;border:2px solid #6ee7b7;"></div>
          <div style="height:10px;width:110px;border-radius:99px;background:rgba(255,255,255,0.22);"></div>
          <div style="width:10px;height:10px;border-radius:999px;background:#34d399;margin-left:auto;"></div>
        </div>
        <div id="r4-msg-m" class="r4-msg">
          <div id="r4-m-cal"></div>
          <div id="r4-m-clk"></div>
        </div>
        <div id="r4-msg-s" class="r4-msg">
          <div id="r4-s-cup"></div>
          <div id="r4-s-hrt"></div>
        </div>
      </div>
    </div>

    <div id="r4-warm" class="stage-box"><svg id="r4-svg-w" class="stage-svg" viewBox="0 0 720 1280"></svg></div>
    <div id="r4-toast" data-layout-ignore></div>
    <div id="r4-step">4</div>
  </div>
  <script>
    (function () {{
      const R = window.Rig;
      document.getElementById("r4-svg-c").innerHTML =
        R.svgCafeSceneV("s6c", "cold", {{ floorY: 1006 }}) +
        R.svgCharacter("s6-diego", "diego", {{ x: 185, y: 910, facing: 1, scale: 0.94, prop: "phone" }}) +
        R.svgCharacter("s6-sofia-c", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.94 }}) +
        R.svgTableAndPropsV("s6c", "cold", {{ floorY: 1006, book: true }});

      document.getElementById("r4-svg-w").innerHTML =
        R.svgCafeSceneV("s6w", "warm", {{ floorY: 1006 }}) +
        R.svgCharacter("s6-mateo", "mateo", {{ x: 185, y: 910, facing: 1, scale: 0.94, prop: "cup" }}) +
        R.svgCharacter("s6-sofia-w", "sofia", {{ x: 535, y: 910, facing: -1, scale: 0.94, prop: "cup" }}) +
        R.svgTableAndPropsV("s6w", "warm", {{ floorY: 1006, book: true }});

      ["r4-q1", "r4-q2", "r4-q3"].forEach((id) => (document.getElementById(id).innerHTML = R.ICONS.helpIcon));
      document.getElementById("r4-m-cal").innerHTML = R.ICONS.calIcon;
      document.getElementById("r4-m-clk").innerHTML = R.ICONS.clock6;
      document.getElementById("r4-s-cup").innerHTML = R.ICONS.cupIcon;
      document.getElementById("r4-s-hrt").innerHTML = R.ICONS.heart;
      document.getElementById("r4-toast").innerHTML = R.ICONS.heart;

      const tl = gsap.timeline({{ paused: true }});
      R.addBreath(tl, "s6-diego", 0, {t_e17}, 1.5, 0.022);
      R.addBreath(tl, "s6-mateo", {t_e18}, {dur}, 3.1, 0.015);
      R.addBreath(tl, "s6-sofia-w", {t_e18}, {dur}, 2.8, 0.016);
      R.addBlinks(tl, "s6-diego", [0.8, 2.8, 5.2]);
      R.addBlinks(tl, "s6-sofia-w", [{round(t_e18 + 1.4, 3)}]);
      R.addSteam(tl, "s6c", 0, {t_e17}, 1.3);
      R.addSteam(tl, "s6w", {t_e18}, {dur}, 2.2);
      R.addRain(tl, "s6c", 0, {t_e17});
      R.addMotes(tl, "s6w", {t_e18}, {dur});

      R.setMood(tl, "s6-diego", 0.0, "nervous");
      R.setMood(tl, "s6-sofia-c", 0.0, "closed");
      R.addLipSync(tl, "s6-diego", {js_json(rel_words(e15))}, {start}, "awkward");
      ["#r4-q1", "#r4-q2", "#r4-q3"].forEach((sel, i) => {{
        tl.fromTo(sel, {{ opacity: 0, y: 18 }}, {{ opacity: 0.94, y: -14, duration: 0.4, ease: "back.out(1.5)", immediateRender: false }}, {round(t_e15 + 0.65, 3)} + i * 1.0);
      }});
      R.addLipSync(tl, "s6-sofia-c", {js_json(rel_words(e16))}, {start}, "neutral");
      tl.to("#s6-sofia-c-root", {{ x: 180, opacity: 0, duration: 1.35, ease: "power2.in" }}, {round(t_e16 + 1.2, 3)});

      // e17: Clean Smartphone Chat Invite (ref_07!)
      tl.to("#r4-cold, #r4-q1, #r4-q2, #r4-q3", {{ opacity: 0, duration: 0.28 }}, {round(t_e17 - 0.15, 3)});
      tl.fromTo("#r4-phone-ui", {{ opacity: 0, scale: 0.92 }}, {{ opacity: 1, scale: 1, duration: 0.45, ease: "expo.out", immediateRender: false }}, {t_e17});
      tl.fromTo("#r4-msg-m", {{ opacity: 0, x: -30, scale: 0.85 }}, {{ opacity: 1, x: 0, scale: 1, duration: 0.42, ease: "back.out(1.5)", immediateRender: false }}, {round(t_e17 + 0.45, 3)});

      // e18: Sofia's joyful reply bubble -> crossfade into warm café toast!
      tl.fromTo("#r4-msg-s", {{ opacity: 0, x: 30, scale: 0.85 }}, {{ opacity: 1, x: 0, scale: 1, duration: 0.4, ease: "back.out(1.5)", immediateRender: false }}, {t_e18});
      tl.fromTo("#r4-warm", {{ opacity: 0, scale: 1.06 }}, {{ opacity: 1, scale: 1.0, duration: 0.5, ease: "expo.out", immediateRender: false }}, {round(t_e18 + 1.05, 3)});
      R.setMood(tl, "s6-mateo", {round(t_e18 + 1.05, 3)}, "calm");
      R.setMood(tl, "s6-sofia-w", {round(t_e18 + 1.05, 3)}, "laughing");
      tl.to("#s6-mateo-arm-front", {{ rotation: -24, duration: 0.5, ease: "back.out(1.4)", svgOrigin: "-14 -130" }}, {round(t_e18 + 1.25, 3)});
      tl.to("#s6-sofia-w-arm-front", {{ rotation: -24, duration: 0.5, ease: "back.out(1.4)", svgOrigin: "-14 -130" }}, {round(t_e18 + 1.35, 3)});
      tl.fromTo("#r4-toast", {{ opacity: 0, scale: 0.4 }}, {{ opacity: 0.96, scale: 1.25, y: -32, duration: 0.7, ease: "back.out(1.6)", immediateRender: false }}, {round(t_e18 + 1.4, 3)});
      tl.to("#r4-warm, #r4-phone-ui, #r4-toast", {{ opacity: 0, duration: 0.3, ease: "power2.in" }}, {round(dur - 0.3, 3)});
      window.__timelines["s06"] = tl;
      tl.seek(0);
    }})();
  </script>
</template>
"""
    (COMP_DIR / "s06.html").write_text(doc, encoding="utf-8")


def write_s07_epilogo(by_id: dict[str, dict], start: float, dur: float) -> None:
    e19 = by_id["e19"]
    t_pres = word_time(e19, start, "presencia", 2.0)
    t_cur = word_time(e19, start, "curiosidad", 3.0)
    t_cla = word_time(e19, start, "claridad", 4.0)
    t_final = word_time(e19, start, "verdadera", 5.0)

    doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: radial-gradient(circle at 50% 38%, #472b1d 0%, #150d09 68%, #0a0705 100%); }}
    #ep-stage {{ position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 40px; padding-bottom: 180px; }}
    #ep-row {{ display: flex; align-items: center; gap: 40px; }}
    .ep-ic {{ opacity: 0; }}
    #ep-cups-box {{ display: flex; flex-direction: column; align-items: center; }}
    #ep-arc {{ width: 340px; height: 110px; margin-bottom: -24px; opacity: 0; }}
    #ep-cups {{ display: flex; align-items: center; gap: 82px; opacity: 0; }}
  </style>
  <div id="root" data-composition-id="s07" data-width="720" data-height="1280">
    <div id="ep-stage">
      <div id="ep-row" data-layout-ignore>
        <div id="ep-e1" class="ep-ic"></div>
        <div id="ep-e2" class="ep-ic"></div>
        <div id="ep-e3" class="ep-ic"></div>
      </div>
      <div id="ep-cups-box" data-layout-ignore>
        <svg id="ep-arc" viewBox="0 0 340 110">
          <path id="ep-arc-p" d="M40,98 Q170,10 300,98" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100 120" stroke-dashoffset="104"/>
          <circle cx="170" cy="54" r="6" fill="#fde68a"/>
        </svg>
        <div id="ep-cups">
          <div id="ep-c1"></div>
          <div id="ep-c2"></div>
        </div>
      </div>
    </div>
  </div>
  <script>
    (function () {{
      const R = window.Rig;
      document.getElementById("ep-e1").innerHTML = R.ICONS.eyeIcon;
      document.getElementById("ep-e2").innerHTML = R.ICONS.compass;
      document.getElementById("ep-e3").innerHTML = R.ICONS.check;
      document.getElementById("ep-c1").innerHTML = R.ICONS.cupIcon;
      document.getElementById("ep-c2").innerHTML = R.ICONS.cupIcon;
      const tl = gsap.timeline({{ paused: true }});
      tl.fromTo("#ep-e1", {{ opacity: 0, y: 22, scale: 0.7 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }}, {t_pres});
      tl.fromTo("#ep-e2", {{ opacity: 0, y: 22, scale: 0.7 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }}, {t_cur});
      tl.fromTo("#ep-e3", {{ opacity: 0, y: 22, scale: 0.7 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }}, {t_cla});
      tl.fromTo("#ep-cups", {{ opacity: 0, y: 24 }}, {{ opacity: 1, y: 0, duration: 0.6, ease: "expo.out", immediateRender: false }}, {max(0.4, round(t_final - 0.5, 3))});
      tl.to("#ep-arc", {{ opacity: 1, duration: 0.2 }}, {t_final});
      tl.to("#ep-arc-p", {{ strokeDashoffset: 0, autoRound: false, duration: 1.3, ease: "power2.inOut" }}, {t_final});
      window.__timelines["s07"] = tl;
      tl.seek(0);
    }})();
  </script>
</template>
"""
    (COMP_DIR / "s07.html").write_text(doc, encoding="utf-8")


def write_captions(data: dict) -> None:
    # EXACT user requirement: half height (50%) minus 15% downward = bottom: 35% (448px from bottom in 720x1280!).
    # Styled straight from ref_02 / ref_05 / ref_07: dim slate words + crisp white active word + gold selection box on punch keyword!
    groups = []
    for sc in data["escenas"]:
        kw = {k.lower() for k in sc.get("palabras_clave", [])}
        speaker = sc.get("personaje", "narrador")
        chunk = []
        for w in sc["words"]:
            if chunk and (len(chunk) >= 5 or (w["start"] - chunk[-1]["end"]) >= 0.35):
                groups.append((speaker, chunk, kw))
                chunk = []
            chunk.append(w)
        if chunk:
            groups.append((speaker, chunk, kw))

    divs, tweens = [], []
    for gi, (speaker, words, kw) in enumerate(groups, start=1):
        dot_color = SPEAKER_DOT.get(speaker, "#e2e8f0")
        g_start = max(0.0, words[0]["start"] - 0.04)
        g_end = words[-1]["end"] + 0.16
        if gi < len(groups):
            g_end = min(g_end, max(0.0, groups[gi][1][0]["start"] - 0.05))
        g_dur = max(0.2, round(g_end - g_start, 3))
        spans = []
        for wi, w in enumerate(words, start=1):
            wid = f"cg{gi}w{wi}"
            txt = html.escape(w["text"])
            is_kw = w["text"].lower().strip(".,;:¿?¡!") in kw
            cls = "cw ckw" if is_kw else "cw"
            spans.append(f'<span id="{wid}" class="{cls}">{txt}</span>')
            w_t = min(w["start"], max(g_start, g_start + g_dur - 0.08))
            if is_kw:
                tweens.append(
                    f'tl.fromTo("#{wid}", {{ color: "#64748b", borderColor: "transparent" }}, '
                    f'{{ color: "#fde68a", borderColor: "#fbbf24", duration: 0.08, immediateRender: false }}, {w_t:.3f});'
                )
            else:
                tweens.append(
                    f'tl.fromTo("#{wid}", {{ color: "#64748b" }}, {{ color: "#f8fafc", duration: 0.06, immediateRender: false }}, {w_t:.3f});'
                )
        divs.append(
            f'    <div id="cg{gi}" class="clip cg" data-start="{g_start:.3f}" data-duration="{g_dur:.3f}" data-track-index="0">'
            f'<div class="cp"><span class="cd" style="background:{dot_color}"></span><span class="ct">{" ".join(spans)}</span></div></div>'
        )
        tweens.append(
            f'tl.fromTo("#cg{gi} .cp", {{ opacity: 0, y: 6 }}, {{ opacity: 1, y: 0, duration: 0.12, ease: "power4.out", immediateRender: false }}, {g_start:.3f});'
        )
        if g_dur > 0.28:
            tweens.append(
                f'tl.to("#cg{gi} .cp", {{ opacity: 0, duration: 0.1, ease: "power2.in" }}, {(g_start + g_dur - 0.11):.3f});'
            )

    doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; pointer-events: none; font-family: "Inter", sans-serif; }}
    .cg {{ position: absolute; left: 0; right: 0; bottom: 35%; display: flex; justify-content: center; padding: 0 32px; transform: translateY(50%); }}
    .cp {{ background: rgba(9, 11, 16, 0.80); border: 1px solid rgba(255,255,255,0.14); border-radius: 14px; padding: 10px 20px; display: inline-flex; align-items: center; gap: 12px; max-width: 660px; box-shadow: 0 10px 28px rgba(0,0,0,0.45); }}
    .cd {{ width: 9px; height: 9px; border-radius: 999px; flex-shrink: 0; }}
    .ct {{ font-size: 27px; font-weight: 700; line-height: 1.25; display: inline-flex; gap: 9px; align-items: center; flex-wrap: nowrap; white-space: nowrap; color: #64748b; }}
    .cw {{ padding: 1px 4px; border: 1.5px solid transparent; border-radius: 4px; }}
    .ckw {{ font-weight: 800; }}
  </style>
  <div id="root" data-composition-id="captions" data-width="720" data-height="1280">
{chr(10).join(divs)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    {chr(10).join("    " + t for t in tweens)}
    window.__timelines["captions"] = tl;
    tl.seek(0);
  </script>
</template>
"""
    (COMP_DIR / "captions.html").write_text(doc, encoding="utf-8")


def write_index(total_dur: float, acts: list[tuple[str, float, float]]) -> None:
    hosts = "\n".join(
        f"""      <div
        id="{aid}"
        class="clip scene-host"
        data-composition-id="{aid}"
        data-composition-src="compositions/{aid}.html"
        data-start="{st:.3f}"
        data-duration="{du:.3f}"
        data-track-index="0"
        data-track-kind="graphics"
        data-width="720"
        data-height="1280"
      ></div>"""
        for aid, st, du in acts
    )
    doc = f"""<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=720, height=1280" />
    <title>Dos sillas, misma noche (v2 · MANUAL_ESTILO)</title>
    <script src="assets/gsap.min.js"></script>
    <script src="assets/icons.js"></script>
    <script src="assets/characters.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 720px; height: 1280px; overflow: hidden; background: #090b10; }}
      #root {{ position: relative; width: 720px; height: 1280px; overflow: hidden; }}
      #bg-base {{ position: absolute; inset: 0; z-index: 0; background: #090b10; }}
      .scene-host {{ position: absolute; inset: 0; z-index: 2; }}
      #captions {{ position: absolute; inset: 0; z-index: 15; pointer-events: none; }}
      #rail {{ position: absolute; left: 48px; right: 48px; bottom: 56px; height: 4px; background: rgba(255,255,255,0.12); border-radius: 99px; overflow: hidden; z-index: 18; }}
      #rail-fill {{ position: absolute; inset: 0; background: linear-gradient(90deg, #94a3b8, #fbbf24, #34d399); transform-origin: left center; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total_dur:.3f}" data-width="720" data-height="1280" data-fps="24">
      <div id="bg-base" data-layout-ignore></div>
{hosts}
      <div
        id="captions"
        class="clip"
        data-composition-id="captions"
        data-composition-src="compositions/captions.html"
        data-start="0"
        data-duration="{total_dur:.3f}"
        data-track-index="1"
        data-track-kind="captions"
        data-width="720"
        data-height="1280"
      ></div>
      <div id="rail" data-layout-ignore><div id="rail-fill"></div></div>
      <audio
        id="narration"
        class="clip"
        src="assets/voz_puro.wav"
        data-start="0"
        data-duration="{total_dur:.3f}"
        data-volume="1"
        data-track-index="2"
      ></audio>
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      tl.fromTo("#rail-fill", {{ scaleX: 0 }}, {{ scaleX: 1, duration: {max(1.0, total_dur - 0.1):.3f}, ease: "none" }}, 0);
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
"""
    (ROOT / "index.html").write_text(doc, encoding="utf-8")


def main() -> None:
    COMP_DIR.mkdir(parents=True, exist_ok=True)
    data, by_id = load_timings()
    total_dur = float(data["total_duration"])

    s1_s, s1_d = act_bounds(by_id, ["e01", "e02"])
    s2_s, s2_d = act_bounds(by_id, ["e03"])
    s3_s, s3_d = act_bounds(by_id, ["e04", "e05", "e06", "e07"])
    s4_s, s4_d = act_bounds(by_id, ["e08", "e09", "e10"])
    s5_s, s5_d = act_bounds(by_id, ["e11", "e12", "e13", "e14"])
    s6_s, s6_d = act_bounds(by_id, ["e15", "e16", "e17", "e18"])
    s7_s = by_id["e19"]["start"]
    s7_d = round(total_dur - s7_s, 3)

    write_s01_hook(by_id, s1_s, s1_d)
    write_s02_bumper(by_id, s2_s, s2_d)
    write_s03_ronda1(by_id, s3_s, s3_d)
    write_s04_ronda2(by_id, s4_s, s4_d)
    write_s05_ronda3(by_id, s5_s, s5_d)
    write_s06_ronda4(by_id, s6_s, s6_d)
    write_s07_epilogo(by_id, s7_s, s7_d)
    write_captions(data)
    write_index(
        total_dur,
        [
            ("s01", s1_s, s1_d),
            ("s02", s2_s, s2_d),
            ("s03", s3_s, s3_d),
            ("s04", s4_s, s4_d),
            ("s05", s5_s, s5_d),
            ("s06", s6_s, s6_d),
            ("s07", s7_s, s7_d),
        ],
    )
    print(f"OK: built dos-sillas-v2 (7 acts, subs@bottom:35%, total={total_dur:.3f}s)")


if __name__ == "__main__":
    main()
