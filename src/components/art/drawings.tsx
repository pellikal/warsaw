/**
 * Concept drawings in the language of architectural elevations and sections.
 *
 * They stand in for photography that has not yet been supplied and are always
 * captioned as drawings (see ConceptPlate). All strokes use currentColor so a plate
 * can be ivory-on-olive or charcoal-on-limestone. Nothing here depicts a real
 * building, product or project.
 */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base: P = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  vectorEffect: "non-scaling-stroke",
  "aria-hidden": true,
  focusable: false,
};

/** Six-over-six double-hung sash in a masonry opening, elevation. */
export function SashElevation(props: P) {
  // Opening 0..440 wide, 0..780 tall. Frame inset 24. Sash split at the meeting rail (y 390).
  const muntinsX = [146.7, 293.3];
  const muntinsY = [153, 282, 500, 629];
  return (
    <svg viewBox="-80 -90 600 960" {...base} {...props}>
      {/* lintel and sill */}
      <rect x="-60" y="-70" width="560" height="52" strokeWidth={1.2} />
      <line x1="-20" y1="-70" x2="-10" y2="-18" strokeWidth={1} />
      <line x1="460" y1="-70" x2="450" y2="-18" strokeWidth={1} />
      <rect x="-40" y="782" width="520" height="34" strokeWidth={1.2} />
      {/* masonry jambs, hinted */}
      <line x1="-60" y1="-18" x2="-60" y2="782" strokeWidth={1} />
      <line x1="500" y1="-18" x2="500" y2="782" strokeWidth={1} />
      {/* frame */}
      <rect x="0" y="0" width="440" height="780" />
      <rect x="24" y="24" width="392" height="732" strokeWidth={1.2} />
      {/* upper sash */}
      <rect x="36" y="36" width="368" height="366" />
      <rect x="60" y="60" width="320" height="318" strokeWidth={1.2} />
      {muntinsX.map((x) => (
        <line key={`ux${x}`} x1={60 + (x - 36) * (320 / 368)} y1="60" x2={60 + (x - 36) * (320 / 368)} y2="378" strokeWidth={1.2} />
      ))}
      {muntinsY.slice(0, 2).map((y) => (
        <line key={`uy${y}`} x1="60" y1={60 + (y - 36) * (318 / 366)} x2="380" y2={60 + (y - 36) * (318 / 366)} strokeWidth={1.2} />
      ))}
      {/* meeting rail */}
      <rect x="36" y="378" width="368" height="24" />
      {/* lower sash */}
      <rect x="36" y="402" width="368" height="342" />
      <rect x="60" y="426" width="320" height="294" strokeWidth={1.2} />
      {muntinsX.map((x) => (
        <line key={`lx${x}`} x1={60 + (x - 36) * (320 / 368)} y1="426" x2={60 + (x - 36) * (320 / 368)} y2="720" strokeWidth={1.2} />
      ))}
      {[522, 621].map((y) => (
        <line key={`ly${y}`} x1="60" y1={y} x2="380" y2={y} strokeWidth={1.2} />
      ))}
      {/* sash lift and lock, hinted */}
      <line x1="208" y1="384" x2="232" y2="384" strokeWidth={2.2} />
      <line x1="200" y1="702" x2="240" y2="702" strokeWidth={2.2} />
      {/* dimension line */}
      <line x1="0" y1="840" x2="440" y2="840" strokeWidth={0.9} />
      <line x1="0" y1="830" x2="0" y2="850" strokeWidth={0.9} />
      <line x1="440" y1="830" x2="440" y2="850" strokeWidth={0.9} />
    </svg>
  );
}

/** Three-light European window: fixed centre, tilt-turn sashes either side (opening symbols). */
export function TiltTurnElevation(props: P) {
  return (
    <svg viewBox="-40 -40 1280 880" {...base} {...props}>
      <rect x="0" y="0" width="1200" height="800" />
      <rect x="18" y="18" width="1164" height="764" strokeWidth={1.2} />
      {/* mullions */}
      <rect x="380" y="18" width="24" height="764" />
      <rect x="796" y="18" width="24" height="764" />
      {/* left sash with tilt-turn symbol */}
      <rect x="40" y="40" width="318" height="720" />
      <rect x="62" y="62" width="274" height="676" strokeWidth={1.2} />
      <polyline points="62,738 199,62 336,738" strokeWidth={0.9} strokeDasharray="8 8" />
      <polyline points="62,738 336,400 62,62" strokeWidth={0.9} strokeDasharray="8 8" />
      {/* fixed light */}
      <rect x="426" y="40" width="348" height="720" />
      {/* right sash */}
      <rect x="842" y="40" width="318" height="720" />
      <rect x="864" y="62" width="274" height="676" strokeWidth={1.2} />
      <polyline points="864,738 1001,62 1138,738" strokeWidth={0.9} strokeDasharray="8 8" />
      <polyline points="1138,738 864,400 1138,62" strokeWidth={0.9} strokeDasharray="8 8" />
      {/* handles */}
      <line x1="318" y1="380" x2="318" y2="420" strokeWidth={2.4} />
      <line x1="882" y1="380" x2="882" y2="420" strokeWidth={2.4} />
      {/* sill */}
      <line x1="-30" y1="814" x2="1230" y2="814" strokeWidth={1.2} />
    </svg>
  );
}

/** Section through the meeting rails of a double-hung sash: glass, putty bevel, parting bead. */
export function MeetingRailSection(props: P) {
  return (
    <svg viewBox="0 0 600 600" {...base} {...props}>
      {/* frame pulley stile at left */}
      <rect x="40" y="40" width="70" height="520" />
      <line x1="75" y1="40" x2="75" y2="560" strokeWidth={0.9} strokeDasharray="6 6" />
      {/* parting bead */}
      <rect x="110" y="40" width="14" height="520" strokeWidth={1.2} />
      {/* upper sash meeting rail (outside), with glazing rebate and putty */}
      <path d="M124 150 h170 v52 h-30 v60 h-140 z" />
      <line x1="264" y1="150" x2="264" y2="40" strokeWidth={1.2} />
      <line x1="270" y1="150" x2="270" y2="40" strokeWidth={1.2} />
      <path d="M264 150 l-26 36 l0 16" strokeWidth={1.2} />
      {/* lower sash meeting rail (inside) */}
      <path d="M124 262 h210 v60 h-20 v52 h-190 z" />
      <line x1="314" y1="374" x2="314" y2="560" strokeWidth={1.2} />
      <line x1="320" y1="374" x2="320" y2="560" strokeWidth={1.2} />
      <path d="M320 374 l26 34 l0 16" strokeWidth={1.2} />
      {/* weatherstrip channel */}
      <rect x="124" y="254" width="200" height="8" strokeWidth={0.9} />
      {/* interior stop */}
      <rect x="334" y="400" width="40" height="160" />
      {/* hatching on the solid timber */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={130 + i * 18} y1="156" x2={124} y2={162 + i * 18} strokeWidth={0.6} />
      ))}
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={`b${i}`} x1={130 + i * 18} y1="268" x2={124} y2={274 + i * 18} strokeWidth={0.6} />
      ))}
      {/* annotations */}
      <line x1="420" y1="120" x2="470" y2="120" strokeWidth={0.9} />
      <line x1="420" y1="300" x2="470" y2="300" strokeWidth={0.9} />
      <line x1="420" y1="460" x2="470" y2="460" strokeWidth={0.9} />
    </svg>
  );
}

/** Brownstone bay: three round-arched openings over a rusticated base, elevation. */
export function FacadeBay(props: P) {
  const arches = [120, 470, 820];
  return (
    <svg viewBox="-40 -40 1280 880" {...base} {...props}>
      {/* string course */}
      <line x1="0" y1="80" x2="1200" y2="80" strokeWidth={1.2} />
      <line x1="0" y1="96" x2="1200" y2="96" strokeWidth={0.9} />
      {arches.map((x) => (
        <g key={x}>
          {/* arch opening */}
          <path d={`M${x} 560 V 300 A 130 130 0 0 1 ${x + 260} 300 V 560 Z`} />
          <path d={`M${x + 22} 560 V 300 A 108 108 0 0 1 ${x + 238} 300 V 560`} strokeWidth={1.2} />
          {/* keystone */}
          <path d={`M${x + 112} 172 l 36 0 l 8 34 l -52 0 z`} strokeWidth={1.2} />
          {/* sash: two lights with a transom following the arch */}
          <line x1={x + 22} y1="330" x2={x + 238} y2="330" />
          <line x1={x + 130} y1="330" x2={x + 130} y2="560" />
          <line x1={x + 130} y1="200" x2={x + 130} y2="330" strokeWidth={1.2} />
          {/* sill */}
          <rect x={x - 14} y="560" width="288" height="22" strokeWidth={1.2} />
        </g>
      ))}
      {/* rusticated base courses */}
      {[640, 700, 760].map((y) => (
        <line key={y} x1="0" y1={y} x2="1200" y2={y} strokeWidth={1.2} />
      ))}
      {[640, 700].map((y, row) =>
        Array.from({ length: 7 }).map((_, i) => (
          <line key={`${y}${i}`} x1={(row % 2 ? 90 : 0) + i * 180} y1={y} x2={(row % 2 ? 90 : 0) + i * 180} y2={y + 60} strokeWidth={0.9} />
        )),
      )}
      <line x1="0" y1="800" x2="1200" y2="800" />
    </svg>
  );
}

/** Section through a triple-glazed insulating unit in a thermally broken frame. */
export function GlazingSection(props: P) {
  return (
    <svg viewBox="0 0 600 600" {...base} {...props}>
      {/* frame, outside left / inside right */}
      <path d="M60 80 h120 v60 h-40 v400 h-80 z" />
      <path d="M420 80 h120 v460 h-80 v-400 h-40 z" />
      {/* thermal break */}
      <rect x="112" y="140" width="28" height="400" strokeWidth={0.9} strokeDasharray="4 4" />
      <rect x="460" y="140" width="28" height="400" strokeWidth={0.9} strokeDasharray="4 4" />
      {/* three panes */}
      {[210, 285, 360].map((x) => (
        <rect key={x} x={x} y="60" width="10" height="500" strokeWidth={1.2} />
      ))}
      {/* spacers */}
      <rect x="220" y="500" width="65" height="30" />
      <rect x="295" y="500" width="65" height="30" />
      <rect x="220" y="60" width="65" height="30" />
      <rect x="295" y="60" width="65" height="30" />
      {/* glazing beads */}
      <path d="M180 140 v400" strokeWidth={1.2} />
      <path d="M420 140 v400" strokeWidth={1.2} />
      {/* air/gas cavity labels as tick marks */}
      <line x1="252" y1="300" x2="252" y2="330" strokeWidth={0.9} />
      <line x1="327" y1="300" x2="327" y2="330" strokeWidth={0.9} />
    </svg>
  );
}

/** Corner of a sash: stile and rail joint with a Dutchman repair let into the rotted corner. */
export function DutchmanDetail(props: P) {
  return (
    <svg viewBox="0 0 600 600" {...base} {...props}>
      {/* bottom rail */}
      <rect x="60" y="400" width="480" height="120" />
      {/* stile */}
      <rect x="60" y="60" width="110" height="460" />
      {/* tenon shown dashed through the stile */}
      <path d="M170 430 h-80 v60 h80" strokeWidth={0.9} strokeDasharray="6 6" />
      {/* glazing rebate line */}
      <line x1="170" y1="60" x2="170" y2="400" strokeWidth={1.2} />
      <line x1="170" y1="400" x2="540" y2="400" strokeWidth={1.2} />
      {/* Dutchman patch at the outer corner, scarfed */}
      <path d="M60 520 v-70 l40 -14 h110 l20 20 v64 z" strokeWidth={1.8} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={66 + i * 14} y1="518" x2={60} y2={512 - i * 14 + 6} strokeWidth={0.6} />
      ))}
      {/* grain direction */}
      {[110, 125, 140].map((y) => (
        <line key={y} x1="200" y1={y} x2="520" y2={y + 2} strokeWidth={0.5} />
      ))}
      {/* annotation leader */}
      <line x1="150" y1="470" x2="300" y2="300" strokeWidth={0.9} />
      <line x1="300" y1="300" x2="360" y2="300" strokeWidth={0.9} />
    </svg>
  );
}

/**
 * Hero composition: a historic double-hung at left, a modern three-light at right,
 * sharing one ground line — the two practices on one sheet.
 */
export function HeroComposition(props: P) {
  return (
    <svg viewBox="0 0 1600 900" {...base} {...props}>
      {/* ground / sill line */}
      <line x1="80" y1="760" x2="1520" y2="760" strokeWidth={1.2} />
      {/* historic opening, left */}
      <g transform="translate(220 120) scale(0.78)">
        <rect x="-60" y="-70" width="560" height="52" strokeWidth={1.2} />
        <rect x="0" y="0" width="440" height="780" />
        <rect x="24" y="24" width="392" height="732" strokeWidth={1.2} />
        <rect x="36" y="36" width="368" height="366" />
        <rect x="60" y="60" width="320" height="318" strokeWidth={1.2} />
        <line x1="156" y1="60" x2="156" y2="378" strokeWidth={1.2} />
        <line x1="284" y1="60" x2="284" y2="378" strokeWidth={1.2} />
        <line x1="60" y1="162" x2="380" y2="162" strokeWidth={1.2} />
        <line x1="60" y1="274" x2="380" y2="274" strokeWidth={1.2} />
        <rect x="36" y="378" width="368" height="24" />
        <rect x="36" y="402" width="368" height="342" />
        <rect x="60" y="426" width="320" height="294" strokeWidth={1.2} />
        <line x1="156" y1="426" x2="156" y2="720" strokeWidth={1.2} />
        <line x1="284" y1="426" x2="284" y2="720" strokeWidth={1.2} />
        <line x1="60" y1="522" x2="380" y2="522" strokeWidth={1.2} />
        <line x1="60" y1="621" x2="380" y2="621" strokeWidth={1.2} />
        <rect x="-40" y="782" width="520" height="34" strokeWidth={1.2} />
      </g>
      {/* modern opening, right */}
      <g transform="translate(760 150) scale(0.62)">
        <rect x="0" y="0" width="1200" height="800" />
        <rect x="18" y="18" width="1164" height="764" strokeWidth={1.2} />
        <rect x="380" y="18" width="24" height="764" />
        <rect x="796" y="18" width="24" height="764" />
        <rect x="40" y="40" width="318" height="720" />
        <rect x="62" y="62" width="274" height="676" strokeWidth={1.2} />
        <polyline points="62,738 199,62 336,738" strokeWidth={0.9} strokeDasharray="8 8" />
        <rect x="426" y="40" width="348" height="720" />
        <rect x="842" y="40" width="318" height="720" />
        <rect x="864" y="62" width="274" height="676" strokeWidth={1.2} />
        <polyline points="1138,738 864,400 1138,62" strokeWidth={0.9} strokeDasharray="8 8" />
        <line x1="318" y1="380" x2="318" y2="420" strokeWidth={2.4} />
        <line x1="882" y1="380" x2="882" y2="420" strokeWidth={2.4} />
      </g>
      {/* sheet frame and title-block ticks */}
      <rect x="40" y="40" width="1520" height="820" strokeWidth={0.8} />
      <line x1="40" y1="820" x2="1560" y2="820" strokeWidth={0.8} />
      <line x1="1200" y1="820" x2="1200" y2="860" strokeWidth={0.8} />
    </svg>
  );
}
