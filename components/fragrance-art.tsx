import type { ReactNode } from "react";
import type { Scene } from "@/data/fragrances";

const INK = "#38322d";
const PAPER = "#f1ebdc";

type BottleShape = "tall" | "round" | "square" | "drop" | "shoulder";

// Each outline is centred on x = 0 and stands on y = 0.
const outlines: Record<BottleShape, { glass: string; liquid: string; neck: number }> = {
  tall: {
    glass: "M-22 0V-76H22V0Z",
    liquid: "M-22 0V-56H22V0Z",
    neck: -76,
  },
  round: {
    glass: "M-20 0A36 36 0 1 1 20 0Z",
    liquid: "M-20 0A36 36 0 0 1 -36 -30H36A36 36 0 0 1 20 0Z",
    neck: -65,
  },
  square: {
    glass: "M-32 0V-54H32V0Z",
    liquid: "M-32 0V-38H32V0Z",
    neck: -54,
  },
  drop: {
    glass: "M-24 0C-46 -20 -30 -46 -8 -72H8C30 -46 46 -20 24 0Z",
    liquid: "M-24 0C-37 -12 -37 -26 -30 -40H30C37 -26 37 -12 24 0Z",
    neck: -72,
  },
  shoulder: {
    glass: "M-28 0V-46Q-28 -64 -8 -66H8Q28 -64 28 -46V0Z",
    liquid: "M-28 0V-42H28V0Z",
    neck: -66,
  },
};

type BottleProps = {
  shape: BottleShape;
  x: number;
  y: number;
  liquid: string;
  scale?: number;
};

export function Bottle({ shape, x, y, liquid, scale = 1 }: BottleProps) {
  const outline = outlines[shape];
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d={outline.glass} fill={PAPER} />
      <path d={outline.liquid} fill={liquid} />
      <rect x="-7" y={outline.neck - 7} width="14" height="7" fill={PAPER} />
      <rect x="-12" y={outline.neck - 25} width="24" height="18" fill={INK} />
      <rect x="-13" y="-27" width="26" height="16" fill={PAPER} strokeWidth="1.5" />
      <path d="M-7 -19H7" strokeWidth="1.5" />
    </g>
  );
}

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <path d="M-4 0V-14H4V0Z" fill="#8a6a50" />
      <path d="M0 -96L16 -64H8L23 -38H12L28 -12H-28L-12 -38H-23L-8 -64H-16Z" fill="#64785f" />
    </g>
  );
}

const scenes: Record<Scene, ReactNode> = {
  cedar: (
    <>
      <rect width="240" height="180" fill="#d3d6bf" />
      <rect y="138" width="240" height="42" fill="#97a17d" />
      <Tree x={26} y={142} scale={1.05} />
      <Tree x={70} y={148} scale={0.7} />
      <Tree x={174} y={148} scale={0.75} />
      <Tree x={214} y={142} scale={1.15} />
      <Bottle shape="tall" x={120} y={162} liquid="#b98a5a" />
    </>
  ),
  shore: (
    <>
      <rect width="240" height="180" fill="#d5dcd6" />
      <circle cx="184" cy="54" r="24" fill="#dfbf78" />
      <path d="M0 96Q15 88 30 96T60 96T90 96T120 96T150 96T180 96T210 96T240 96V146H0Z" fill="#7f9da0" />
      <path d="M0 114Q15 106 30 114T60 114T90 114T120 114T150 114T180 114T210 114T240 114" fill="none" stroke={PAPER} strokeWidth="2" />
      <path d="M0 140Q120 124 240 140V180H0Z" fill="#dccaa3" />
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 122C52 122 51 134 57 142C65 153 57 164 44 164C31 164 23 153 31 142C37 134 36 122 44 122Z" fill="#a9ad6b" />
        <path d="M44 122Q44 114 49 110" fill="none" />
        <path d="M46 116Q58 106 65 115Q55 122 46 116Z" fill="#64785f" />
      </g>
      <Bottle shape="round" x={122} y={164} liquid="#a9c0b4" />
    </>
  ),
  tea: (
    <>
      <rect width="240" height="180" fill="#e4d2a4" />
      <rect y="132" width="240" height="48" fill="#a88463" />
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 150H78V162H14Z" fill="#8f5f55" />
        <path d="M20 138H72V150H20Z" fill="#7f9da0" />
        <path d="M24 154H78M26 142H72" stroke={PAPER} strokeWidth="1.5" />
        <path d="M214 132Q232 130 230 142Q228 152 208 150" fill="none" />
        <path d="M168 126H216Q216 158 200 160H184Q168 158 168 126Z" fill={PAPER} />
        <ellipse cx="192" cy="126" rx="24" ry="5" fill="#9a5c40" />
        <path d="M162 164H222" />
        <path d="M184 112Q178 104 184 96T184 80M200 112Q194 104 200 96T200 80" fill="none" strokeWidth="1.5" />
      </g>
      <Bottle shape="square" x={120} y={164} liquid="#c08a52" />
    </>
  ),
  fig: (
    <>
      <rect width="240" height="180" fill="#646b82" />
      <path d="M196 26A26 26 0 1 0 208 72A21 21 0 1 1 196 26Z" fill="#e6d9b6" />
      <rect y="142" width="240" height="38" fill="#4a4f65" />
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 116Q18 92 38 88Q46 76 62 80Q66 96 56 104Q58 120 42 124Q28 130 14 116Z" fill="#758a6c" />
        <path d="M18 116L58 84M34 104L32 94M42 97L52 102" fill="none" strokeWidth="1.5" />
        <path d="M46 116C52 126 72 132 70 148C68 164 24 164 22 148C20 132 40 126 46 116Z" fill="#7d5a72" />
        <path d="M198 116C204 126 224 132 222 148C220 164 176 164 174 148C172 132 192 126 198 116Z" fill="#dcd0ac" />
        <ellipse cx="198" cy="146" rx="15" ry="11" fill="#b9675f" />
        <path d="M190 144h.1M198 141h.1M206 144h.1M194 150h.1M202 150h.1" stroke={PAPER} strokeWidth="3" />
      </g>
      <Bottle shape="drop" x={122} y={162} liquid="#a5859a" />
    </>
  ),
  rain: (
    <>
      <rect width="240" height="180" fill="#c5cac3" />
      <path d="M0 118Q50 74 112 112T240 92V180H0Z" fill="#93a28f" />
      <path d="M0 140Q70 112 140 134T240 126V180H0Z" fill="#74887a" />
      <path
        d="M22 22l-8 20M58 12l-8 20M46 58l-8 20M92 34l-8 20M150 18l-8 20M186 38l-8 20M222 16l-8 20M212 66l-8 20M170 76l-8 20M78 82l-8 20"
        stroke={PAPER}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect y="150" width="240" height="30" fill="#b08a72" />
      <ellipse cx="120" cy="165" rx="78" ry="8" fill="#c5cac3" stroke={INK} strokeWidth="2" />
      <Bottle shape="shoulder" x={120} y={164} liquid="#d0a45f" />
    </>
  ),
};

export function FragranceArt({ scene }: { scene: Scene }) {
  return (
    <svg
      viewBox="0 0 240 180"
      aria-hidden="true"
      className="block w-full border border-ink"
    >
      {scenes[scene]}
    </svg>
  );
}
