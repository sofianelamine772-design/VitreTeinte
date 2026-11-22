import { memo } from "react";
import type { Paint } from "./CarGolfR";

export const bmwPaints: Paint[] = [
  { id: "portimao", name: "Bleu Portimão", light: "#4a86f5", mid: "#1450c8", dark: "#06184f" },
  { id: "alpine", name: "Blanc Alpine", light: "#ffffff", mid: "#eceef2", dark: "#a8afbb" },
  { id: "saphir", name: "Noir Saphir", light: "#555a66", mid: "#1b1d24", dark: "#050507" },
  { id: "skyscraper", name: "Gris Skyscraper", light: "#9aa0ab", mid: "#4b505b", dark: "#16181d" },
];

type Props = { rearOpacity: number; frontOpacity: number; paint?: Paint };

/*
  BMW Série 1 (F40) M135i — profil, avant à droite.
  Cotes réelles en mm : L 4319 · H 1434 · empattement 2670 · jantes 19".
  Dessin en mm puis échelle 0,2 px/mm et y inversé.
*/
const AX_R = 809;
const AX_F = 3479;
const WR = 318;

const BODY =
  "M95,200 C25,260 2,420 8,560 C14,690 30,800 62,880 C100,970 150,1060 215,1150 L420,1330 " +
  "C800,1392 1300,1424 1800,1434 C2150,1434 2310,1424 2430,1394 C2660,1305 2860,1110 3085,972 " +
  "C3450,935 3860,880 4160,815 C4262,795 4302,730 4314,640 C4322,540 4318,400 4300,300 L4272,150 " +
  "C4258,105 4212,95 4150,95 L190,110 C135,125 105,160 95,200 Z";

const FRONT_WIN = "M1935,964 L1935,1352 C2150,1364 2335,1356 2455,1318 L3005,984 Z";
// Rear side glass avec le « coude Hofmeister » à l'arrière
const REAR_WIN =
  "M1855,966 L1855,1354 C1600,1368 1300,1362 1010,1334 C890,1320 810,1296 752,1236 C706,1186 700,1140 770,1078 Z";

function Wheel({ cx }: { cx: number }) {
  const blades = Array.from({ length: 10 }).map((_, i) => i * 36);
  return (
    <g transform={`translate(${cx},${WR})`}>
      <circle r={WR} fill="#050506" />
      <circle r={WR} fill="none" stroke="#17171a" strokeWidth="7" />
      <circle r={286} fill="none" stroke="#101012" strokeWidth="5" />
      <circle r={262} fill="#0a0a0c" />
      <circle r={218} fill="url(#f4-disc)" />
      {Array.from({ length: 28 }).map((_, i) => (
        <circle key={i} cx={Math.cos((i * Math.PI) / 14) * 172} cy={Math.sin((i * Math.PI) / 14) * 172} r="6" fill="#26262a" />
      ))}
      <path d="M40,222 A224,224 0 0 1 214,98 L178,52 A166,166 0 0 0 38,148 Z" fill="url(#f4-caliper)" />
      {/* jante M : 10 branches fines, finition Orbit Grey */}
      {blades.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M-14,70 L-30,240 L8,240 L12,72 Z" fill="url(#f4-spoke)" stroke="#c4c8d0" strokeWidth="4" strokeLinejoin="round" />
        </g>
      ))}
      <circle r={262} fill="none" stroke="url(#f4-lip)" strokeWidth="14" />
      <circle r={66} fill="#0c0c0f" stroke="#a6abb4" strokeWidth="6" />
      <circle r={44} fill="#0b1d4f" />
      <circle r={44} fill="none" stroke="#e8eaee" strokeWidth="5" />
      <path d="M0,0 L0,-44 A44,44 0 0 1 44,0 Z M0,0 L0,44 A44,44 0 0 1 -44,0 Z" fill="#e8eaee" />
    </g>
  );
}

function CarBmw({ rearOpacity, frontOpacity, paint = bmwPaints[0] }: Props) {
  return (
    <svg viewBox="0 -6 940 408" className="w-full" role="img" aria-label={`BMW Série 1 M135i ${paint.name}, aperçu de la teinte`}>
      <defs>
        <linearGradient id="f4-paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={paint.dark} />
          <stop offset="0.38" stopColor={paint.mid} />
          <stop offset="0.82" stopColor={paint.light} />
          <stop offset="1" stopColor={paint.mid} />
        </linearGradient>
        <linearGradient id="f4-hood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="f4-crease" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.2" stopColor="#fff" stopOpacity="0.65" />
          <stop offset="0.85" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="f4-scene" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#d9983a" />
          <stop offset="0.5" stopColor="#f6d896" />
          <stop offset="1" stopColor="#7fb9f2" />
        </linearGradient>
        <linearGradient id="f4-liner" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="f4-glare" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id="f4-disc" cx="0.4" cy="0.6" r="0.8">
          <stop offset="0" stopColor="#c3c7ce" />
          <stop offset="0.6" stopColor="#737780" />
          <stop offset="1" stopColor="#3b3c42" />
        </radialGradient>
        <linearGradient id="f4-caliper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6aa0ff" />
          <stop offset="1" stopColor="#1a49b8" />
        </linearGradient>
        <linearGradient id="f4-spoke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7d818a" />
          <stop offset="0.5" stopColor="#3c3f46" />
          <stop offset="1" stopColor="#5d6169" />
        </linearGradient>
        <linearGradient id="f4-lip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f3f6" />
          <stop offset="0.5" stopColor="#6d7179" />
          <stop offset="1" stopColor="#d3d6dc" />
        </linearGradient>
        <linearGradient id="f4-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9dce1" />
          <stop offset="0.5" stopColor="#8d9199" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="f4-skirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050506" />
          <stop offset="1" stopColor="#30313a" />
        </linearGradient>
        <radialGradient id="f4-floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d4a64a" stopOpacity="0.3" />
          <stop offset="1" stopColor="#d4a64a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="f4-led" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#bfe0ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="f4-fadegrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.5" />
        </linearGradient>
        <mask id="f4-fade" maskUnits="userSpaceOnUse" x="0" y="190" width="940" height="112">
          <rect x="0" y="190" width="940" height="112" fill="url(#f4-fadegrad)" />
        </mask>
        <clipPath id="f4-bodyclip">
          <path d={BODY} />
        </clipPath>
        <clipPath id="f4-glassclip">
          <path d={FRONT_WIN} />
          <path d={REAR_WIN} />
        </clipPath>
      </defs>

      <ellipse cx="470" cy="302" rx="460" ry="46" fill="url(#f4-floor)" />
      <rect x="10" y="300" width="920" height="1" fill="#fff" opacity="0.07" />
      <g transform="translate(0,600) scale(1,-1)" mask="url(#f4-fade)" opacity="0.5">
        <use href="#f4-car" />
      </g>
      <ellipse cx="470" cy="298" rx="420" ry="8" fill="#000" opacity="0.85" />

      <g id="f4-car">
        <g transform="translate(40,300) scale(0.2,-0.2)">
          <path d={BODY} fill="url(#f4-paint)" />
          <g clipPath="url(#f4-bodyclip)">
            {/* reflets : capot, toit */}
            <path d="M3120,950 C3450,925 3860,872 4150,810 L4150,785 C3860,845 3450,900 3110,920 Z" fill="url(#f4-hood)" />
            <path d="M900,1388 C1300,1418 1900,1434 2300,1420 L2300,1394 C1900,1410 1300,1394 920,1362 Z" fill="url(#f4-hood)" opacity="0.8" />
            {/* ligne de caractère BMW : épaule tendue + creux de bas de caisse */}
            <path d="M3750,782 C3000,850 2000,885 1000,925 C550,942 280,925 90,890" stroke="url(#f4-crease)" strokeWidth="16" fill="none" />
            <path d="M3750,764 C3000,832 2000,867 1000,907 C550,924 280,907 90,872" stroke="#000" strokeOpacity="0.35" strokeWidth="9" fill="none" />
            <path d="M3800,540 C2800,468 1500,455 500,520" stroke="#fff" strokeOpacity="0.16" strokeWidth="10" fill="none" />
            <path d="M3800,522 C2800,450 1500,437 500,502" stroke="#000" strokeOpacity="0.35" strokeWidth="8" fill="none" />
            <path d="M60,740 C900,775 2000,770 3000,735 C3500,720 3900,700 4260,660 L4260,570 C3900,610 3500,630 3000,650 C2000,690 900,690 60,650 Z" fill="#fff" opacity="0.07" />
            {/* jupes M */}
            <path d="M980,125 L3030,125 C3090,125 3110,170 3080,230 L3020,258 L1030,258 L970,230 C950,185 960,125 980,125 Z" fill="url(#f4-skirt)" />
            <path d="M1010,244 L3030,244" stroke="#fff" strokeOpacity="0.3" strokeWidth="6" />
            {/* arrière : bouclier noir, diffuseur M, 4 sorties */}
            <path d="M-10,180 L540,200 L540,430 C300,420 80,410 -10,410 Z" fill="#060607" />
            <path d="M40,260 L500,262 M40,340 L500,340" stroke="#2c2d33" strokeWidth="8" />
            <ellipse cx="22" cy="300" rx="22" ry="38" fill="url(#f4-chrome)" />
            <ellipse cx="22" cy="300" rx="12" ry="25" fill="#0a0a0b" />
            <ellipse cx="22" cy="380" rx="20" ry="30" fill="url(#f4-chrome)" />
            <ellipse cx="22" cy="380" rx="10" ry="19" fill="#0a0a0b" />
            {/* avant : bouclier M, prise d'air + haricots */}
            <path d="M3900,100 L4330,100 L4330,610 C4200,560 4020,500 3900,450 Z" fill="#060607" />
            <path d="M3960,150 L4290,150 L4290,540 C4190,500 4050,450 3960,410 Z" fill="#0d0d10" />
            <path d="M3960,200 L4290,200 M3960,270 L4290,270 M3960,340 L4290,340" stroke="#24252b" strokeWidth="12" />
            <path d="M3900,470 C4000,515 4190,580 4320,630" stroke="#2f6bd8" strokeWidth="16" fill="none" />
            <path d="M3960,120 L4250,120" stroke="#b6bbc4" strokeWidth="14" strokeLinecap="round" opacity="0.85" />
            {/* haricot (calandre) visible de profil */}
            <path d="M4255,640 L4318,650 L4322,745 L4262,748 Z" fill="#050506" stroke="url(#f4-chrome)" strokeWidth="9" />
          </g>
          <path d={BODY} fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="7" />

          {/* découpes */}
          <g stroke="#000" strokeOpacity="0.8" strokeWidth="6" fill="none">
            <path d="M1870,965 L1850,205" />
            <path d="M880,1085 C860,820 855,520 860,205" />
            <path d="M2930,978 C2990,820 2995,540 2960,330" />
            <path d="M3085,965 L3095,840" />
          </g>
          {/* poignées affleurantes */}
          <g>
            <rect x="2090" y="868" width="190" height="30" rx="15" fill="url(#f4-paint)" stroke="#000" strokeOpacity="0.55" strokeWidth="5" />
            <rect x="2090" y="886" width="190" height="9" rx="4" fill="#fff" opacity="0.45" />
            <rect x="1190" y="884" width="170" height="30" rx="15" fill="url(#f4-paint)" stroke="#000" strokeOpacity="0.55" strokeWidth="5" />
            <rect x="1190" y="902" width="170" height="9" rx="4" fill="#fff" opacity="0.45" />
          </g>

          {/* vitrage */}
          <g clipPath="url(#f4-glassclip)">
            <rect x="500" y="960" width="2600" height="420" fill="url(#f4-scene)" />
            <path d="M500,1010 C1100,1040 2000,1030 3100,1050 L3100,960 L500,960 Z" fill="#2c6a40" opacity="0.55" />
            <rect x="500" y="1270" width="2600" height="150" fill="url(#f4-liner)" />
            <path d="M2010,960 L2020,1170 C2020,1210 2060,1240 2110,1235 C2160,1230 2180,1195 2180,1160 L2190,960 Z" fill="#101013" />
            <circle cx="2275" cy="1205" r="76" fill="#18181b" />
            <path d="M2180,960 L2190,1100 L2440,1085 L2440,960 Z" fill="#0d0d10" />
            <ellipse cx="2680" cy="1120" rx="26" ry="130" transform="rotate(-24 2680 1120)" fill="none" stroke="#0a0a0c" strokeWidth="30" />
            <path d="M2820,960 L2840,1085 L3050,1060 L3050,960 Z" fill="#08080a" />
            <path d="M1130,960 L1140,1140 C1140,1180 1170,1200 1210,1196 C1250,1192 1270,1165 1270,1140 L1280,960 Z" fill="#101013" />
            <circle cx="1350" cy="1195" r="70" fill="#18181b" />

            <path d={FRONT_WIN} fill="#020203" opacity={frontOpacity} style={{ transition: "opacity .35s ease" }} />
            <path d={REAR_WIN} fill="#020203" opacity={rearOpacity} style={{ transition: "opacity .35s ease" }} />
            <path d="M1500,960 L1900,1400 L2060,1400 L1660,960 Z" fill="url(#f4-glare)" opacity="0.4" />
            <path d="M2250,960 L2520,1320 L2620,1320 L2350,960 Z" fill="url(#f4-glare)" opacity="0.3" />
          </g>
          {/* cadres noir brillant + jonc chromé BMW (Shadowline) */}
          <g fill="none" stroke="#050506" strokeWidth="24" strokeLinejoin="round">
            <path d={FRONT_WIN} />
            <path d={REAR_WIN} />
          </g>
          <path d="M770,1078 L1855,966 L3005,984" stroke="#8d9199" strokeWidth="7" fill="none" />
          <path d="M1855,966 L1935,966 L1935,1385 L1855,1385 Z" fill="#050506" />
          <path d="M1010,1334 L915,1070" stroke="#050506" strokeWidth="28" />

          {/* becquet de toit */}
          <path d="M360,1306 C420,1304 520,1326 580,1354 L580,1368 C510,1350 430,1340 372,1340 Z" fill="#050506" />

          {/* rétroviseur gris Cerium */}
          <path d="M2740,1030 C2790,975 2930,965 3010,995 C3022,1050 2950,1092 2862,1092 C2800,1092 2750,1072 2740,1030 Z" fill="#6b707a" stroke="#000" strokeOpacity="0.5" strokeWidth="6" />
          <path d="M2775,1036 C2825,994 2915,988 2978,1010" stroke="#fff" strokeOpacity="0.6" strokeWidth="8" fill="none" />

          {/* badge M tricolore sur l'aile */}
          <g transform="translate(3270,700) rotate(-4)">
            <rect x="-62" y="-34" width="124" height="68" rx="12" fill="#08080a" stroke="#9aa0ab" strokeWidth="5" />
            <path d="M-44,22 L-24,-22 L-8,-22 L-28,22 Z" fill="#7fc4f0" />
            <path d="M-20,22 L0,-22 L16,-22 L-4,22 Z" fill="#1b3f9c" />
            <path d="M4,22 L24,-22 L40,-22 L20,22 Z" fill="#d1232a" />
          </g>

          {/* phares avant LED hexagonaux + halo */}
          <path d="M3900,822 L4160,812 C4235,796 4280,745 4290,706 L4270,676 C4150,690 4000,720 3900,770 Z" fill="#07070a" stroke="#fff" strokeOpacity="0.28" strokeWidth="6" />
          <path d="M3950,786 C4080,780 4190,752 4262,712" stroke="#eef7ff" strokeWidth="15" strokeLinecap="round" fill="none" />
          <path d="M3980,752 C4090,742 4180,722 4240,694" stroke="#9fd0ff" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.9" />
          <circle cx="4250" cy="712" r="85" fill="url(#f4-led)" />
          {/* feux arrière en L */}
          <path d="M-4,740 C0,860 40,925 140,950 L400,990 L408,926 L150,860 L120,800 C70,766 25,748 -4,740 Z" fill="#c1121f" />
          <path d="M30,770 C80,810 140,850 400,950" stroke="#ff9aa0" strokeWidth="9" opacity="0.85" fill="none" />
          <path d="M150,860 L408,926" stroke="#5e0008" strokeWidth="6" opacity="0.6" />

          {/* passages de roue + roues */}
          <g clipPath="url(#f4-bodyclip)">
            {[AX_R, AX_F].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy={WR} r={346} fill="#010101" />
                <circle cx={cx} cy={WR} r={346} fill="none" stroke="#08080a" strokeWidth="14" />
              </g>
            ))}
          </g>
          <Wheel cx={AX_R} />
          <Wheel cx={AX_F} />
        </g>
      </g>
    </svg>
  );
}

export default memo(CarBmw);
