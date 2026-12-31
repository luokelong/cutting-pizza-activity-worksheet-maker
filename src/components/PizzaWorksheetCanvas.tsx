import React from 'react';
import type {
  ActivityMode,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
  ToppingStyle,
  TotalSlices,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Color-and-cut black & white outlines for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1F2937]', 'bg-[#E5E7EB]'],
  },
  {
    id: 'sunny-pizzeria',
    name: 'Sunny Pizzeria',
    description: 'Bright yellow frame, comic red headline & classic pizza colors',
    isPro: true,
    swatchClasses: ['bg-[#FACC15]', 'bg-[#DC2626]', 'bg-[#D98E54]'],
  },
  {
    id: 'pastel-playroom',
    name: 'Pastel Playroom',
    description: 'Soft coral-peach frame, warm cream paper & gentle classroom hues',
    isPro: true,
    swatchClasses: ['bg-[#F5B09B]', 'bg-[#7BC4A8]', 'bg-[#FFFDF7]'],
  },
  {
    id: 'kraft-bakery',
    name: 'Kraft Bakery',
    description: 'Warm kraft paper backdrop with rustic terracotta & espresso tones',
    isPro: true,
    swatchClasses: ['bg-[#F6EDE0]', 'bg-[#C2523B]', 'bg-[#3D281D]'],
  },
];

interface PizzaThemePalette {
  outerBg: string;
  innerSheetFill: string | null;
  innerSheetInset: number;
  innerBorderStroke: string | null;
  innerBorderWidth: number;
  titleFill: string;
  titleStroke: string;
  titleStrokeWidthFactor: number;
  subtitleFill: string;
  headerLineStroke: string;
  headerLabelFill: string;
  panFill: string;
  panStroke: string;
  guideStroke: string;
  slotLabelFill: string;
  fractionNoteFill: string;
  cutLineStroke: string;
  scissorsStroke: string;
  scissorsBladeFill: string;
  sliceInk: string;
  crustFill: string;
  crustShade: string;
  cheeseFill: string;
  cheeseHighlight: string;
  pepperoniFill: string;
  pepperoniDot: string;
  tomatoFill: string;
  hamFill: string;
  greenFill: string;
  oliveStroke: string;
  mushroomFill: string;
  badgeFill: string;
  badgeStroke: string;
  badgeText: string;
  titleFont: string;
  bodyFont: string;
  monoFont: string;
  isColoringLineArt: boolean;
}

const THEME_PALETTES: Record<ThemeId, PizzaThemePalette> = {
  'ink-saver': {
    outerBg: '#FFFFFF',
    innerSheetFill: null,
    innerSheetInset: 0,
    innerBorderStroke: null,
    innerBorderWidth: 0,
    titleFill: '#FFFFFF',
    titleStroke: '#18181B',
    titleStrokeWidthFactor: 0.14,
    subtitleFill: '#334155',
    headerLineStroke: '#64748B',
    headerLabelFill: '#334155',
    panFill: '#F4F4F5',
    panStroke: '#27272A',
    guideStroke: '#71717A',
    slotLabelFill: '#27272A',
    fractionNoteFill: '#475569',
    cutLineStroke: '#52525B',
    scissorsStroke: '#18181B',
    scissorsBladeFill: '#E4E4E7',
    sliceInk: '#18181B',
    crustFill: '#FFFFFF',
    crustShade: '#52525B',
    cheeseFill: '#FFFFFF',
    cheeseHighlight: '#A1A1AA',
    pepperoniFill: '#FFFFFF',
    pepperoniDot: '#27272A',
    tomatoFill: '#E4E4E7',
    hamFill: '#F4F4F5',
    greenFill: '#E4E4E7',
    oliveStroke: '#18181B',
    mushroomFill: '#FFFFFF',
    badgeFill: '#FFFFFF',
    badgeStroke: '#18181B',
    badgeText: '#18181B',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
    isColoringLineArt: true,
  },
  'sunny-pizzeria': {
    outerBg: '#FACC15',
    innerSheetFill: '#FFFFFF',
    innerSheetInset: 22,
    innerBorderStroke: null,
    innerBorderWidth: 0,
    titleFill: '#FDE047',
    titleStroke: '#C81E1E',
    titleStrokeWidthFactor: 0.18,
    subtitleFill: '#8B2318',
    headerLineStroke: '#C98A2E',
    headerLabelFill: '#8B2318',
    panFill: '#DCDEE2',
    panStroke: '#4B5563',
    guideStroke: '#7E8694',
    slotLabelFill: '#8B2318',
    fractionNoteFill: '#8B2318',
    cutLineStroke: '#D99B26',
    scissorsStroke: '#C81E1E',
    scissorsBladeFill: '#E5E7EB',
    sliceInk: '#1C1917',
    crustFill: '#DC9055',
    crustShade: '#8C4E22',
    cheeseFill: '#FDE028',
    cheeseHighlight: '#F59E0B',
    pepperoniFill: '#E12D2D',
    pepperoniDot: '#881313',
    tomatoFill: '#B91C1C',
    hamFill: '#F7A46B',
    greenFill: '#65A30D',
    oliveStroke: '#292524',
    mushroomFill: '#F5EFE6',
    badgeFill: '#FFFBEB',
    badgeStroke: '#B91C1C',
    badgeText: '#991B1B',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
    isColoringLineArt: false,
  },
  'pastel-playroom': {
    outerBg: '#F4B19E',
    innerSheetFill: '#FFFDF8',
    innerSheetInset: 22,
    innerBorderStroke: '#E8CFC4',
    innerBorderWidth: 1,
    titleFill: '#FFE699',
    titleStroke: '#B85446',
    titleStrokeWidthFactor: 0.16,
    subtitleFill: '#5E4B45',
    headerLineStroke: '#C4ACA2',
    headerLabelFill: '#5E4B45',
    panFill: '#ECE9E4',
    panStroke: '#756A65',
    guideStroke: '#9A8F89',
    slotLabelFill: '#B85446',
    fractionNoteFill: '#4E7D6B',
    cutLineStroke: '#7BC4A8',
    scissorsStroke: '#B85446',
    scissorsBladeFill: '#E2E8F0',
    sliceInk: '#3D312E',
    crustFill: '#E7A97C',
    crustShade: '#A96D45',
    cheeseFill: '#FFE27A',
    cheeseHighlight: '#F0B64D',
    pepperoniFill: '#E57368',
    pepperoniDot: '#A8423A',
    tomatoFill: '#D45E54',
    hamFill: '#F6BFA1',
    greenFill: '#7BC4A8',
    oliveStroke: '#4A4340',
    mushroomFill: '#F6F1EA',
    badgeFill: '#FFFFFF',
    badgeStroke: '#4E7D6B',
    badgeText: '#3A6353',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
    isColoringLineArt: false,
  },
  'kraft-bakery': {
    outerBg: '#F6EDE0',
    innerSheetFill: null,
    innerSheetInset: 0,
    innerBorderStroke: '#C2523B',
    innerBorderWidth: 1.5,
    titleFill: '#C2523B',
    titleStroke: '#3D281D',
    titleStrokeWidthFactor: 0.14,
    subtitleFill: '#593E31',
    headerLineStroke: '#B89F88',
    headerLabelFill: '#593E31',
    panFill: '#E9DCCB',
    panStroke: '#593E31',
    guideStroke: '#8F735D',
    slotLabelFill: '#9A3826',
    fractionNoteFill: '#593E31',
    cutLineStroke: '#A6633C',
    scissorsStroke: '#9A3826',
    scissorsBladeFill: '#D6CFC7',
    sliceInk: '#322017',
    crustFill: '#CE854B',
    crustShade: '#7A451F',
    cheeseFill: '#F4C95D',
    cheeseHighlight: '#D49A2A',
    pepperoniFill: '#C8402C',
    pepperoniDot: '#7A2013',
    tomatoFill: '#9E2E1E',
    hamFill: '#E39D68',
    greenFill: '#5E8A48',
    oliveStroke: '#322017',
    mushroomFill: '#EFE4D4',
    badgeFill: '#FAF4EA',
    badgeStroke: '#3D281D',
    badgeText: '#3D281D',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
    isColoringLineArt: false,
  },
};

export interface PizzaWorksheetCanvasProps {
  title: string;
  instructions: string;
  showStudentHeader: boolean;
  activityMode: ActivityMode;
  totalSlices: TotalSlices;
  prePlacedCount: number;
  toppingStyle: ToppingStyle;
  showGuideOutlines: boolean;
  includeDecoySlice: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function getCharAdvance(ch: string): number {
  if (ch === ' ') return 0.4;
  if ('Iil1|!.,:;\'"'.includes(ch)) return 0.36;
  if ('Jftjr'.includes(ch)) return 0.46;
  if ('MWmw'.includes(ch)) return 0.94;
  if (ch >= 'A' && ch <= 'Z') return 0.72;
  return 0.58;
}

function wrapTextLines(text: string, maxCharsPerLine: number, maxLines = 2): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return [];
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      if (lines.length === maxLines - 1) {
        const remainder = words.slice(i).join(' ');
        lines.push(
          remainder.length > maxCharsPerLine + 8
            ? `${remainder.slice(0, maxCharsPerLine + 7).trimEnd()}…`
            : remainder
        );
        return lines;
      }
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

/**
 * Deterministically picks which slice indices (0..totalSlices-1) are pre-placed on the pan
 * so they are evenly distributed around the circle (e.g., [0, 2, 4, 6] for 8 slices / 4 placed).
 */
function getPrePlacedSlotSet(totalSlices: TotalSlices, prePlacedCount: number): Set<number> {
  const clamped = Math.max(0, Math.min(totalSlices - 1, Math.floor(prePlacedCount)));
  const set = new Set<number>();
  if (clamped === 0) return set;

  for (let k = 0; k < clamped; k += 1) {
    let idx = Math.floor((k * totalSlices) / clamped);
    while (set.has(idx)) {
      idx = (idx + 1) % totalSlices;
    }
    set.add(idx);
  }
  return set;
}

/**
 * Deterministically shuffles cut-out items in Counting / Fraction mode so learners match
 * actively instead of gluing strictly left-to-right.
 */
function shuffleDeterministic<T>(items: T[]): T[] {
  if (items.length <= 2) return [...items];
  const copy = [...items];
  // Fixed lightweight permutation based on array length
  const step = items.length % 2 === 0 ? 3 : 2;
  const result: T[] = [];
  const used = new Array<boolean>(copy.length).fill(false);
  let cursor = 1 % copy.length;
  for (let i = 0; i < copy.length; i += 1) {
    while (used[cursor]) {
      cursor = (cursor + 1) % copy.length;
    }
    used[cursor] = true;
    result.push(copy[cursor]);
    cursor = (cursor + step) % copy.length;
  }
  return result;
}

/**
 * Curated non-overlapping polar coordinate placements (rFrac along radius, angleFrac within half-angle)
 * for exact countable toppings (1 to 9 items per slice).
 */
const COUNTING_SLOTS: Record<number, Array<[number, number]>> = {
  1: [[0.56, 0]],
  2: [
    [0.44, 0],
    [0.68, 0],
  ],
  3: [
    [0.39, 0],
    [0.66, -0.34],
    [0.66, 0.34],
  ],
  4: [
    [0.34, 0],
    [0.54, -0.32],
    [0.54, 0.32],
    [0.72, 0],
  ],
  5: [
    [0.32, 0],
    [0.52, -0.34],
    [0.52, 0.34],
    [0.72, -0.38],
    [0.72, 0.38],
  ],
  6: [
    [0.31, 0],
    [0.5, -0.34],
    [0.5, 0.34],
    [0.71, -0.44],
    [0.71, 0],
    [0.71, 0.44],
  ],
  7: [
    [0.29, 0],
    [0.46, -0.34],
    [0.46, 0.34],
    [0.63, 0],
    [0.74, -0.48],
    [0.74, 0.48],
    [0.65, -0.44],
  ],
  8: [
    [0.28, 0],
    [0.44, -0.33],
    [0.44, 0.33],
    [0.6, -0.44],
    [0.6, 0],
    [0.6, 0.44],
    [0.75, -0.32],
    [0.75, 0.32],
  ],
  9: [
    [0.27, 0],
    [0.42, -0.34],
    [0.42, 0.34],
    [0.57, -0.46],
    [0.57, 0],
    [0.57, 0.46],
    [0.74, -0.5],
    [0.74, 0],
    [0.74, 0.5],
  ],
};

function getDecoyFraction(totalSlices: TotalSlices): string {
  if (totalSlices === 8) return '1/4';
  if (totalSlices === 6) return '1/4';
  return '1/8';
}

interface SliceRenderProps {
  radius: number;
  halfAngleRad: number;
  palette: PizzaThemePalette;
  toppingStyle: ToppingStyle;
  countingValue?: number | null;
  fractionBadge?: string | null;
  variantSeed?: number;
}

/**
 * Pure vector pizza slice drawn in local coordinates:
 * tip at (0, 0) pointing UP, wedge extending DOWNWARD toward +Y,
 * symmetric around the +Y axis from -halfAngleRad to +halfAngleRad.
 */
function PizzaSliceGraphic({
  radius,
  halfAngleRad,
  palette,
  toppingStyle,
  countingValue = null,
  fractionBadge = null,
  variantSeed = 0,
}: SliceRenderProps) {
  const sinH = Math.sin(halfAngleRad);
  const cosH = Math.cos(halfAngleRad);

  const tipY = 3.5;
  const cheeseR = radius * 0.855;
  const crustOuterR = radius * 1.0;

  const cheeseLX = -cheeseR * sinH;
  const cheeseLY = cheeseR * cosH;
  const cheeseRX = cheeseR * sinH;
  const cheeseRY = cheeseR * cosH;

  // Slightly wider rounded crust rim at bottom
  const crustEdgeExt = 0.045;
  const crustHalf = halfAngleRad + crustEdgeExt;
  const crustSin = Math.sin(crustHalf);
  const crustCos = Math.cos(crustHalf);

  const cInLX = -cheeseR * crustSin;
  const cInLY = cheeseR * crustCos;
  const cInRX = cheeseR * crustSin;
  const cInRY = cheeseR * crustCos;

  const cOutLX = -crustOuterR * crustSin;
  const cOutLY = crustOuterR * crustCos;
  const cOutRX = crustOuterR * crustSin;
  const cOutRY = crustOuterR * crustCos;

  // Slight organic bow on the side edges for playful hand-drawn character
  const midR = cheeseR * 0.52;
  const ctrlLX = -midR * sinH * 1.02;
  const ctrlLY = midR * cosH;
  const ctrlRX = midR * sinH * 1.02;
  const ctrlRY = midR * cosH;

  const cheesePath = [
    `M 0 ${tipY.toFixed(2)}`,
    `Q ${ctrlLX.toFixed(2)} ${ctrlLY.toFixed(2)} ${cheeseLX.toFixed(2)} ${cheeseLY.toFixed(2)}`,
    `A ${cheeseR.toFixed(2)} ${cheeseR.toFixed(2)} 0 0 0 ${cheeseRX.toFixed(2)} ${cheeseRY.toFixed(2)}`,
    `Q ${ctrlRX.toFixed(2)} ${ctrlRY.toFixed(2)} 0 ${tipY.toFixed(2)}`,
    'Z',
  ].join(' ');

  const capRadius = ((crustOuterR - cheeseR) * 0.55).toFixed(2);
  const crustPath = [
    `M ${cInLX.toFixed(2)} ${cInLY.toFixed(2)}`,
    `A ${capRadius} ${capRadius} 0 0 0 ${cOutLX.toFixed(2)} ${cOutLY.toFixed(2)}`,
    `A ${crustOuterR.toFixed(2)} ${crustOuterR.toFixed(2)} 0 0 0 ${cOutRX.toFixed(2)} ${cOutRY.toFixed(2)}`,
    `A ${capRadius} ${capRadius} 0 0 0 ${cInRX.toFixed(2)} ${cInRY.toFixed(2)}`,
    `A ${cheeseR.toFixed(2)} ${cheeseR.toFixed(2)} 0 0 1 ${cInLX.toFixed(2)} ${cInLY.toFixed(2)}`,
    'Z',
  ].join(' ');

  // Convert normalized polar position (rFrac, angleFrac) into local (x, y) strictly inside cheese
  const pt = (rFrac: number, angleFrac: number): [number, number] => {
    const r = radius * rFrac;
    const a = halfAngleRad * angleFrac;
    return [r * Math.sin(a), r * Math.cos(a)];
  };

  // Subtle hand-drawn crust hatch marks along inner crust border (echoing reference sketch lines)
  const hatchCount = 7;
  const crustHatches = Array.from({ length: hatchCount }, (_, i) => {
    const frac = -0.82 + (1.64 * i) / (hatchCount - 1);
    const a = halfAngleRad * frac;
    const r1 = cheeseR + 0.5;
    const r2 = cheeseR + (crustOuterR - cheeseR) * 0.34;
    return {
      x1: r1 * Math.sin(a),
      y1: r1 * Math.cos(a),
      x2: r2 * Math.sin(a),
      y2: r2 * Math.cos(a),
    };
  });

  // Flip horizontal mirror slightly on alternate variants for natural organic variety
  const flip = variantSeed % 2 === 1 ? -1 : 1;

  // Render countable toppings if in Counting Match mode
  const renderCountableToppings = (count: number) => {
    const clampedCount = Math.max(1, Math.min(9, count));
    const coords = COUNTING_SLOTS[clampedCount];
    const baseSize =
      clampedCount <= 3
        ? radius * 0.088
        : clampedCount <= 5
          ? radius * 0.078
          : clampedCount <= 7
            ? radius * 0.068
            : radius * 0.06;

    return (
      <g>
        {coords.map(([rf, af], idx) => {
          const [cx, cy] = pt(rf, af);
          if (toppingStyle === 'veggie') {
            return (
              <g key={idx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={baseSize}
                  fill={palette.isColoringLineArt ? '#FFFFFF' : palette.greenFill}
                  stroke={palette.sliceInk}
                  strokeWidth={1.3}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={baseSize * 0.42}
                  fill={palette.cheeseFill}
                  stroke={palette.sliceInk}
                  strokeWidth={1.0}
                />
              </g>
            );
          }

          if (toppingStyle === 'cheese') {
            return (
              <g key={idx} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) rotate(${(idx * 37) % 180})`}>
                <ellipse
                  cx={0}
                  cy={0}
                  rx={baseSize * 1.1}
                  ry={baseSize * 0.68}
                  fill={palette.isColoringLineArt ? '#FFFFFF' : palette.greenFill}
                  stroke={palette.sliceInk}
                  strokeWidth={1.25}
                />
                <line
                  x1={-baseSize * 0.7}
                  y1={0}
                  x2={baseSize * 0.7}
                  y2={0}
                  stroke={palette.sliceInk}
                  strokeWidth={0.85}
                />
              </g>
            );
          }

          // Classic bold countable pepperoni medallion (Supreme & Pepperoni)
          return (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r={baseSize}
                fill={palette.pepperoniFill}
                stroke={palette.sliceInk}
                strokeWidth={1.3}
              />
              <circle
                cx={cx - baseSize * 0.3}
                cy={cy - baseSize * 0.22}
                r={baseSize * 0.14}
                fill={palette.pepperoniDot}
              />
              <circle
                cx={cx + baseSize * 0.28}
                cy={cy + baseSize * 0.22}
                r={baseSize * 0.12}
                fill={palette.pepperoniDot}
              />
            </g>
          );
        })}
      </g>
    );
  };

  // Render rich illustrative toppings (Cut & Glue and Fraction modes)
  const renderArtToppings = () => {
    const pepR = radius * 0.088;
    const smallDotR = radius * 0.032;

    if (toppingStyle === 'supreme') {
      const [p1x, p1y] = pt(0.51, 0.32 * flip);
      const [p2x, p2y] = pt(0.71, -0.34 * flip);
      const [p3x, p3y] = pt(0.37, -0.26 * flip);
      const [d1x, d1y] = pt(0.57, -0.18 * flip);
      const [d2x, d2y] = pt(0.74, 0.32 * flip);
      const [h1x, h1y] = pt(0.7, 0.14 * flip);
      const [h2x, h2y] = pt(0.28, 0.18 * flip);
      const [g1x, g1y] = pt(0.67, 0.56 * flip);
      const [g2x, g2y] = pt(0.45, -0.45 * flip);
      const [s1x, s1y] = pt(0.6, 0.05 * flip);

      return (
        <g>
          {/* Warm ham / pineapple chunks */}
          <polygon
            points={`${(h1x - pepR * 0.72).toFixed(1)},${(h1y - pepR * 0.35).toFixed(1)} ${(h1x + pepR * 0.55).toFixed(1)},${(h1y - pepR * 0.65).toFixed(1)} ${(h1x + pepR * 0.78).toFixed(1)},${(h1y + pepR * 0.48).toFixed(1)} ${(h1x - pepR * 0.42).toFixed(1)},${(h1y + pepR * 0.62).toFixed(1)}`}
            fill={palette.hamFill}
            stroke={palette.isColoringLineArt ? palette.sliceInk : 'none'}
            strokeWidth={palette.isColoringLineArt ? 1.0 : 0}
          />
          <polygon
            points={`${(h2x - pepR * 0.45).toFixed(1)},${(h2y - pepR * 0.2).toFixed(1)} ${(h2x + pepR * 0.4).toFixed(1)},${(h2y - pepR * 0.38).toFixed(1)} ${(h2x + pepR * 0.45).toFixed(1)},${(h2y + pepR * 0.35).toFixed(1)} ${(h2x - pepR * 0.32).toFixed(1)},${(h2y + pepR * 0.35).toFixed(1)}`}
            fill={palette.hamFill}
            stroke={palette.isColoringLineArt ? palette.sliceInk : 'none'}
            strokeWidth={palette.isColoringLineArt ? 0.9 : 0}
          />

          {/* Pepperoni slices with playful speckles */}
          {[
            { x: p1x, y: p1y, r: pepR },
            { x: p2x, y: p2y, r: pepR * 0.96 },
            { x: p3x, y: p3y, r: pepR * 0.74 },
          ].map((pep, idx) => (
            <g key={idx}>
              <circle
                cx={pep.x}
                cy={pep.y}
                r={pep.r}
                fill={palette.pepperoniFill}
                stroke={palette.sliceInk}
                strokeWidth={1.15}
              />
              <circle
                cx={pep.x - pep.r * 0.3}
                cy={pep.y - pep.r * 0.25}
                r={pep.r * 0.14}
                fill={palette.pepperoniDot}
              />
              <circle
                cx={pep.x + pep.r * 0.25}
                cy={pep.y + pep.r * 0.24}
                r={pep.r * 0.12}
                fill={palette.pepperoniDot}
              />
              <circle
                cx={pep.x + pep.r * 0.18}
                cy={pep.y - pep.r * 0.32}
                r={pep.r * 0.1}
                fill={palette.pepperoniDot}
              />
            </g>
          ))}

          {/* Small crimson tomato / sauce dots */}
          <circle
            cx={d1x}
            cy={d1y}
            r={smallDotR}
            fill={palette.tomatoFill}
            stroke={palette.sliceInk}
            strokeWidth={0.9}
          />
          <circle
            cx={d2x}
            cy={d2y}
            r={smallDotR * 0.88}
            fill={palette.tomatoFill}
            stroke={palette.sliceInk}
            strokeWidth={0.85}
          />

          {/* Green bell pepper / basil slivers */}
          <path
            d={`M ${(g1x - 5).toFixed(1)} ${(g1y - 4).toFixed(1)} Q ${(g1x + 3).toFixed(1)} ${(g1y - 6).toFixed(1)} ${(g1x + 5).toFixed(1)} ${(g1y + 4).toFixed(1)} Q ${(g1x - 1).toFixed(1)} ${(g1y + 5).toFixed(1)} ${(g1x - 5).toFixed(1)} ${(g1y - 4).toFixed(1)} Z`}
            fill={palette.greenFill}
            stroke={palette.sliceInk}
            strokeWidth={1.0}
          />
          <path
            d={`M ${(g2x - 4).toFixed(1)} ${(g2y - 3).toFixed(1)} Q ${(g2x + 4).toFixed(1)} ${(g2y - 1).toFixed(1)} ${(g2x + 3).toFixed(1)} ${(g2y + 5).toFixed(1)} Q ${(g2x - 3).toFixed(1)} ${(g2y + 3).toFixed(1)} ${(g2x - 4).toFixed(1)} ${(g2y - 3).toFixed(1)} Z`}
            fill={palette.greenFill}
            stroke={palette.sliceInk}
            strokeWidth={0.95}
          />

          {/* Subtle melted cheese squiggle */}
          <path
            d={`M ${(s1x - 4).toFixed(1)} ${(s1y - 3).toFixed(1)} Q ${s1x.toFixed(1)} ${(s1y + 3).toFixed(1)} ${(s1x + 5).toFixed(1)} ${(s1y - 1).toFixed(1)}`}
            fill="none"
            stroke={palette.cheeseHighlight}
            strokeWidth={1.1}
            strokeLinecap="round"
          />
        </g>
      );
    }

    if (toppingStyle === 'pepperoni') {
      const peps = [
        { pos: pt(0.32, 0.04 * flip), r: pepR * 0.78 },
        { pos: pt(0.51, -0.32 * flip), r: pepR * 0.94 },
        { pos: pt(0.53, 0.34 * flip), r: pepR * 0.96 },
        { pos: pt(0.71, -0.36 * flip), r: pepR * 0.92 },
        { pos: pt(0.72, 0.24 * flip), r: pepR * 0.96 },
      ];
      return (
        <g>
          {peps.map((pep, idx) => (
            <g key={idx}>
              <circle
                cx={pep.pos[0]}
                cy={pep.pos[1]}
                r={pep.r}
                fill={palette.pepperoniFill}
                stroke={palette.sliceInk}
                strokeWidth={1.2}
              />
              <circle
                cx={pep.pos[0] - pep.r * 0.28}
                cy={pep.pos[1] - pep.r * 0.22}
                r={pep.r * 0.14}
                fill={palette.pepperoniDot}
              />
              <circle
                cx={pep.pos[0] + pep.r * 0.28}
                cy={pep.pos[1] + pep.r * 0.2}
                r={pep.r * 0.12}
                fill={palette.pepperoniDot}
              />
            </g>
          ))}
        </g>
      );
    }

    if (toppingStyle === 'veggie') {
      const [m1x, m1y] = pt(0.49, 0.26 * flip);
      const [m2x, m2y] = pt(0.7, -0.32 * flip);
      const [o1x, o1y] = pt(0.35, -0.18 * flip);
      const [o2x, o2y] = pt(0.68, 0.28 * flip);
      const [t1x, t1y] = pt(0.56, -0.32 * flip);
      const [p1x, p1y] = pt(0.73, 0.02 * flip);
      const [p2x, p2y] = pt(0.44, 0.42 * flip);
      const mScale = radius * 0.085;

      return (
        <g>
          {/* Sliced Mushrooms */}
          {[
            [m1x, m1y, 16 * flip],
            [m2x, m2y, -22 * flip],
          ].map(([mx, my, rot], idx) => (
            <g
              key={idx}
              transform={`translate(${mx.toFixed(1)}, ${my.toFixed(1)}) rotate(${rot})`}
            >
              <path
                d={`M ${(-mScale).toFixed(1)} 0 A ${mScale.toFixed(1)} ${(mScale * 0.85).toFixed(1)} 0 0 1 ${mScale.toFixed(1)} 0 L ${(mScale * 0.35).toFixed(1)} ${(mScale * 0.15).toFixed(1)} L ${(mScale * 0.35).toFixed(1)} ${(mScale * 0.85).toFixed(1)} L ${(-mScale * 0.35).toFixed(1)} ${(mScale * 0.85).toFixed(1)} L ${(-mScale * 0.35).toFixed(1)} ${(mScale * 0.15).toFixed(1)} Z`}
                fill={palette.mushroomFill}
                stroke={palette.sliceInk}
                strokeWidth={1.1}
                strokeLinejoin="round"
              />
            </g>
          ))}

          {/* Black Olive Rings */}
          {[
            [o1x, o1y],
            [o2x, o2y],
          ].map(([ox, oy], idx) => (
            <circle
              key={idx}
              cx={ox}
              cy={oy}
              r={radius * 0.056}
              fill="none"
              stroke={palette.oliveStroke}
              strokeWidth={2.5}
            />
          ))}

          {/* Cherry Tomato Round */}
          <circle
            cx={t1x}
            cy={t1y}
            r={radius * 0.068}
            fill={palette.pepperoniFill}
            stroke={palette.sliceInk}
            strokeWidth={1.1}
          />

          {/* Green Bell Pepper Arcs */}
          <path
            d={`M ${(p1x - 7).toFixed(1)} ${(p1y + 2).toFixed(1)} Q ${p1x.toFixed(1)} ${(p1y - 7).toFixed(1)} ${(p1x + 7).toFixed(1)} ${(p1y + 2).toFixed(1)}`}
            fill="none"
            stroke={palette.isColoringLineArt ? palette.sliceInk : palette.greenFill}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          <path
            d={`M ${(p2x - 5).toFixed(1)} ${(p2y - 3).toFixed(1)} Q ${(p2x + 3).toFixed(1)} ${(p2y - 5).toFixed(1)} ${(p2x + 5).toFixed(1)} ${(p2y + 4).toFixed(1)}`}
            fill="none"
            stroke={palette.isColoringLineArt ? palette.sliceInk : palette.greenFill}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
        </g>
      );
    }

    // Cheese & Fresh Basil style
    const [b1x, b1y] = pt(0.5, -0.22 * flip);
    const [b2x, b2y] = pt(0.7, 0.25 * flip);
    const [c1x, c1y] = pt(0.36, 0.12 * flip);
    const [c2x, c2y] = pt(0.66, -0.24 * flip);
    const [c3x, c3y] = pt(0.56, 0.34 * flip);
    const leafR = radius * 0.08;

    return (
      <g>
        {/* Bubbly toasted mozzarella ovals */}
        {[
          [c1x, c1y, 0.064, 0.042, 20],
          [c2x, c2y, 0.075, 0.048, -15],
          [c3x, c3y, 0.056, 0.038, 35],
        ].map(([cx, cy, rxF, ryF, rot], idx) => (
          <ellipse
            key={idx}
            cx={cx}
            cy={cy}
            rx={radius * rxF}
            ry={radius * ryF}
            transform={`rotate(${rot} ${cx.toFixed(1)} ${cy.toFixed(1)})`}
            fill={palette.isColoringLineArt ? '#FFFFFF' : palette.hamFill}
            stroke={palette.isColoringLineArt ? palette.sliceInk : palette.cheeseHighlight}
            strokeWidth={1.1}
          />
        ))}

        {/* Fresh Basil Leaves */}
        {[
          [b1x, b1y, -28 * flip],
          [b2x, b2y, 24 * flip],
        ].map(([bx, by, rot], idx) => (
          <g
            key={idx}
            transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${rot})`}
          >
            <ellipse
              cx={0}
              cy={0}
              rx={leafR}
              ry={leafR * 0.56}
              fill={palette.greenFill}
              stroke={palette.sliceInk}
              strokeWidth={1.1}
            />
            <line
              x1={-leafR * 0.7}
              y1={0}
              x2={leafR * 0.7}
              y2={0}
              stroke={palette.sliceInk}
              strokeWidth={0.8}
            />
          </g>
        ))}
      </g>
    );
  };

  return (
    <g>
      {/* Cheese Triangle */}
      <path
        d={cheesePath}
        fill={palette.cheeseFill}
        stroke={palette.sliceInk}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />

      {/* Toppings Layer */}
      {countingValue !== null ? renderCountableToppings(countingValue) : renderArtToppings()}

      {/* Fraction Label Medallion (when in Fractions Mode) */}
      {fractionBadge ? (
        <g transform={`translate(0, ${(radius * 0.58).toFixed(2)})`}>
          <circle
            cx={0}
            cy={0}
            r={Math.max(12.5, radius * 0.125)}
            fill={palette.badgeFill}
            stroke={palette.badgeStroke}
            strokeWidth={1.4}
          />
          <text
            x={0}
            y={0.8}
            fill={palette.badgeText}
            fontFamily={palette.bodyFont}
            fontSize={Math.max(10.5, radius * 0.1)}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {fractionBadge}
          </text>
        </g>
      ) : null}

      {/* Rounded Baked Crust */}
      <path
        d={crustPath}
        fill={palette.crustFill}
        stroke={palette.sliceInk}
        strokeWidth={1.55}
        strokeLinejoin="round"
      />

      {/* Crisp Sketch Hatch Marks Along Inner Crust */}
      {crustHatches.map((h, idx) => (
        <line
          key={idx}
          x1={h.x1}
          y1={h.y1}
          x2={h.x2}
          y2={h.y2}
          stroke={palette.crustShade}
          strokeWidth={0.95}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/**
 * Pure vector arched headline rendered via explicit per-character coordinates and rotation
 * (100% consistent across browsers and svg2pdf.js without fragile <textPath> or <filter>).
 */
function ArchedTitle({
  text,
  centerX,
  topY,
  maxWidth,
  palette,
}: {
  text: string;
  centerX: number;
  topY: number;
  maxWidth: number;
  palette: PizzaThemePalette;
}) {
  const cleanText = text.trim() || 'PIZZA TIME';
  const chars = Array.from(cleanText);
  const totalUnits = chars.reduce((sum, ch) => sum + getCharAdvance(ch) + 0.06, 0);

  // Choose bold playful font size scaled safely to fit maxWidth
  const idealSize =
    cleanText.length <= 12
      ? 44
      : cleanText.length <= 18
        ? 36
        : cleanText.length <= 26
          ? 29
          : 23;
  const maxFitSize = totalUnits > 0 ? (maxWidth * 0.92) / totalUnits : idealSize;
  const fontSize = Math.max(18, Math.min(idealSize, maxFitSize));

  // Gentle circular arch radius (flatter for very long titles so edges never dip too low)
  const arcR = cleanText.length <= 16 ? 430 : 620;
  const arcCenterY = topY + arcR;
  const totalArcPx = totalUnits * fontSize;
  const strokeWidth = fontSize * palette.titleStrokeWidthFactor;

  let cursorPx = -totalArcPx / 2;
  const positioned = chars.map((ch, index) => {
    const advancePx = (getCharAdvance(ch) + 0.06) * fontSize;
    const midPx = cursorPx + advancePx / 2;
    cursorPx += advancePx;

    const theta = midPx / arcR;
    const x = centerX + arcR * Math.sin(theta);
    const y = arcCenterY - arcR * Math.cos(theta);
    const deg = (theta * 180) / Math.PI;
    return { ch, x, y, deg, key: `${index}-${ch}` };
  });

  return (
    <g aria-label={cleanText}>
      {/* Back Comic Outline Layer */}
      {positioned.map((item) =>
        item.ch === ' ' ? null : (
          <text
            key={`stroke-${item.key}`}
            x={0}
            y={0}
            transform={`translate(${item.x.toFixed(2)}, ${item.y.toFixed(2)}) rotate(${item.deg.toFixed(2)})`}
            fill={palette.titleStroke}
            stroke={palette.titleStroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
            fontFamily={palette.titleFont}
            fontSize={fontSize}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {item.ch}
          </text>
        )
      )}

      {/* Front Fill Layer */}
      {positioned.map((item) =>
        item.ch === ' ' ? null : (
          <text
            key={`fill-${item.key}`}
            x={0}
            y={0}
            transform={`translate(${item.x.toFixed(2)}, ${item.y.toFixed(2)}) rotate(${item.deg.toFixed(2)})`}
            fill={palette.titleFill}
            fontFamily={palette.titleFont}
            fontSize={fontSize}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {item.ch}
          </text>
        )
      )}
    </g>
  );
}

/**
 * Pure vector open scissors icon perched cleanly along the dashed cut line.
 */
function VectorScissors({
  x,
  y,
  palette,
}: {
  x: number;
  y: number;
  palette: PizzaThemePalette;
}) {
  return (
    <g transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)})`}>
      {/* Upper & lower angled steel blades pointing right */}
      <path
        d="M -2 0 L 14 -6.5 L 15 -4.2 L 1 1.2 Z"
        fill={palette.scissorsBladeFill}
        stroke={palette.scissorsStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -2 0 L 14 6.5 L 15 4.2 L 1 -1.2 Z"
        fill={palette.scissorsBladeFill}
        stroke={palette.scissorsStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Handle stems */}
      <line
        x1={-1}
        y1={-0.5}
        x2={-7.5}
        y2={-4.5}
        stroke={palette.scissorsStroke}
        strokeWidth={2.0}
        strokeLinecap="round"
      />
      <line
        x1={-1}
        y1={0.5}
        x2={-7.5}
        y2={4.5}
        stroke={palette.scissorsStroke}
        strokeWidth={2.0}
        strokeLinecap="round"
      />
      {/* Finger loops */}
      <ellipse
        cx={-11.5}
        cy={-5.5}
        rx={4.5}
        ry={3.1}
        transform="rotate(-14 -11.5 -5.5)"
        fill={palette.innerSheetFill ?? palette.outerBg}
        stroke={palette.scissorsStroke}
        strokeWidth={1.8}
      />
      <ellipse
        cx={-11.5}
        cy={5.5}
        rx={4.5}
        ry={3.1}
        transform="rotate(14 -11.5 5.5)"
        fill={palette.innerSheetFill ?? palette.outerBg}
        stroke={palette.scissorsStroke}
        strokeWidth={1.8}
      />
      {/* Pivot screw */}
      <circle cx={0.2} cy={0} r={1.35} fill={palette.scissorsStroke} />
    </g>
  );
}

export function PizzaWorksheetCanvas({
  title,
  instructions,
  showStudentHeader,
  activityMode,
  totalSlices,
  prePlacedCount,
  toppingStyle,
  showGuideOutlines,
  includeDecoySlice,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: PizzaWorksheetCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const displayTitle = (title.trim() || 'PIZZA TIME').slice(0, 40);
  const displayInstructions =
    instructions.trim() ||
    'Cut out the pizza slices and glue them in the correct place to complete the whole pizza.';
  const instructionLines = wrapTextLines(displayInstructions, 56, 2);

  // Header vertical coordinates (account for curved title outer-letter drop so copy never collides)
  const studentHeaderOffset = showStudentHeader ? 24 : 0;
  const titleTopY = innerY + 46 + studentHeaderOffset;
  const approxTitleChars = Array.from(displayTitle);
  const approxUnits = approxTitleChars.reduce(
    (sum, ch) => sum + getCharAdvance(ch) + 0.06,
    0
  );
  const approxIdealSize =
    displayTitle.length <= 12
      ? 44
      : displayTitle.length <= 18
        ? 36
        : displayTitle.length <= 26
          ? 29
          : 23;
  const approxFontSize = Math.max(
    18,
    Math.min(
      approxIdealSize,
      approxUnits > 0 ? ((innerW - 12) * 0.92) / approxUnits : approxIdealSize
    )
  );
  const approxArcR = displayTitle.length <= 16 ? 430 : 620;
  const halfArcTheta = Math.min(1.1, (approxUnits * approxFontSize) / (2 * approxArcR));
  const titleArchDrop = approxArcR * (1 - Math.cos(halfArcTheta));
  const instructionTopY = titleTopY + Math.max(22, titleArchDrop * 0.72 + 18);
  const instructionBottomY =
    instructionTopY + Math.max(1, instructionLines.length) * 16;
  const modeNoteHeight = activityMode === 'fractions' ? 16 : 0;
  const contentTopY = instructionBottomY + modeNoteHeight + 8;

  // Footer reserved height (keeps cut-out slices cleanly clear of watermark & safe margin)
  const footerReserve = showFreeWatermark ? 22 : 8;
  const contentBottomY = innerY + innerH - footerReserve;
  const availableStageH = contentBottomY - contentTopY;

  // Determine pre-placed vs missing slots and cut-out slice items
  const prePlacedSet = getPrePlacedSlotSet(totalSlices, prePlacedCount);
  const missingSlotIndices: number[] = [];
  for (let i = 0; i < totalSlices; i += 1) {
    if (!prePlacedSet.has(i)) {
      missingSlotIndices.push(i);
    }
  }

  const unitFraction = `1/${totalSlices}`;
  const decoyFraction = getDecoyFraction(totalSlices);

  interface CutoutItem {
    id: string;
    countingValue: number | null;
    fractionBadge: string | null;
    variantSeed: number;
    isDecoy: boolean;
  }

  const rawCutoutItems: CutoutItem[] = missingSlotIndices.map((slotIdx, idx) => ({
    id: `slot-${slotIdx}`,
    countingValue: activityMode === 'counting' ? idx + 1 : null,
    fractionBadge: activityMode === 'fractions' ? unitFraction : null,
    variantSeed: idx,
    isDecoy: false,
  }));

  if (includeDecoySlice) {
    rawCutoutItems.push({
      id: 'decoy',
      countingValue:
        activityMode === 'counting' ? Math.min(9, missingSlotIndices.length + 1) : null,
      fractionBadge: activityMode === 'fractions' ? decoyFraction : null,
      variantSeed: rawCutoutItems.length,
      isDecoy: true,
    });
  }

  const cutoutItems =
    activityMode === 'cut-glue' ? rawCutoutItems : shuffleDeterministic(rawCutoutItems);

  // 1:1 Physical Scale Solver:
  // Every cut-out slice has the EXACT same radius & wedge angle as the pizza pan slices!
  const halfAngleRad = Math.PI / totalSlices;
  const sinH = Math.sin(halfAngleRad);
  const cosH = Math.cos(halfAngleRad);
  const stripMaxW = innerW - 6;
  const sliceGapX = 8;
  const cutoutCount = cutoutItems.length;

  // Compute maximum physical slice radius R for 1-row upright vs 2-row upright
  const calcMaxR = (rows: 1 | 2): number => {
    const cols = rows === 1 ? cutoutCount : Math.ceil(cutoutCount / 2);
    // Width bound for cut-out row: cols * (2 * R * sin(half + 0.045)) + (cols - 1) * gap <= stripMaxW
    const chordFactor = 2 * Math.sin(halfAngleRad + 0.045);
    const maxRWidth =
      cols > 0
        ? (stripMaxW - Math.max(0, cols - 1) * sliceGapX) / (cols * chordFactor)
        : 130;

    // Height bound: Pan diameter (2 * (R + 12)) + pan-to-cutline gap (28) + cutline-to-slices (18) + rows * (1.03 * R) + rowGap
    const fixedH = 24 + 28 + 18 + (rows === 2 ? 12 : 0);
    const rCoeff = 2 + rows * 1.03;
    const maxRHeight = (availableStageH - fixedH) / rCoeff;

    // Also keep pan comfortably inside innerW
    const maxRPanW = (innerW - 44) / 2;

    return Math.min(maxRWidth, maxRHeight, maxRPanW, 134);
  };

  const maxR1 = calcMaxR(1);
  const maxR2 = cutoutCount >= 4 ? calcMaxR(2) : 0;

  // Prefer single upright row (like the reference image) whenever comfortable (>= 95pt),
  // otherwise use 2 clean upright rows if it yields a meaningfully larger physical slice!
  const useTwoRows = cutoutCount >= 4 && maxR1 < 95 && maxR2 > maxR1 + 8;
  const cutoutRows: 1 | 2 = useTwoRows ? 2 : 1;
  const sliceR = Math.max(66, Math.min(132, useTwoRows ? maxR2 : maxR1));

  // Center pan vertically in the upper portion, and cut-out strip neatly below dashed cut line
  const panOuterR = sliceR + 12;
  const sliceVisualH = sliceR * 1.01;
  const cutoutBlockH = cutoutRows === 1 ? sliceVisualH : sliceVisualH * 2 + 12;
  const panToCutGap = 24;
  const cutToStripGap = 16;
  const totalGraphicH = panOuterR * 2 + panToCutGap + cutToStripGap + cutoutBlockH;
  const extraSpace = Math.max(0, availableStageH - totalGraphicH);

  const panCy = contentTopY + extraSpace * 0.35 + panOuterR;
  const cutLineY = panCy + panOuterR + panToCutGap + extraSpace * 0.3;
  const stripTopY = cutLineY + cutToStripGap + extraSpace * 0.15;

  // Build row arrays for cut-out strip
  const rowItems: CutoutItem[][] =
    cutoutRows === 1
      ? [cutoutItems]
      : [
          cutoutItems.slice(0, Math.ceil(cutoutCount / 2)),
          cutoutItems.slice(Math.ceil(cutoutCount / 2)),
        ];

  const slicePitchW = 2 * sliceR * Math.sin(halfAngleRad + 0.045);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Map missing slot index -> sequential 1-based target number for Counting Match mode
  const missingTargetNumberBySlot = new Map<number, number>();
  missingSlotIndices.forEach((slotIdx, idx) => {
    missingTargetNumberBySlot.set(slotIdx, idx + 1);
  });

  // Helper to render dashed wedge guide path for an empty slot on the pan
  const renderEmptySlotGuide = (slotIdx: number) => {
    const slotAngleDeg = 180 + slotIdx * (360 / totalSlices);
    const guideR = sliceR * 0.96;
    const tipGap = 7;
    const lx = -guideR * sinH;
    const ly = guideR * cosH;
    const rx = guideR * sinH;
    const ry = guideR * cosH;

    // Label position along center of wedge (in upright orientation so numbers/fractions stay readable!)
    const midAngleRad = ((slotAngleDeg + 90) * Math.PI) / 180;
    const labelDist = sliceR * 0.57;
    const labelX = centerX + labelDist * Math.cos(midAngleRad);
    const labelY = panCy + labelDist * Math.sin(midAngleRad);

    const targetNumber = missingTargetNumberBySlot.get(slotIdx);

    return (
      <g key={`empty-${slotIdx}`}>
        {showGuideOutlines ? (
          <g transform={`translate(${centerX.toFixed(2)}, ${panCy.toFixed(2)}) rotate(${slotAngleDeg.toFixed(2)})`}>
            <path
              d={`M 0 ${tipGap} L ${lx.toFixed(2)} ${ly.toFixed(2)} A ${guideR.toFixed(2)} ${guideR.toFixed(2)} 0 0 0 ${rx.toFixed(2)} ${ry.toFixed(2)} Z`}
              fill="none"
              stroke={palette.guideStroke}
              strokeWidth={1.15}
              strokeDasharray="4 4"
              strokeLinejoin="round"
            />
          </g>
        ) : null}

        {activityMode === 'counting' && targetNumber !== undefined ? (
          <g>
            <circle
              cx={labelX}
              cy={labelY}
              r={Math.max(14, sliceR * 0.135)}
              fill={palette.innerSheetFill ?? palette.outerBg}
              stroke={palette.guideStroke}
              strokeWidth={1.1}
              strokeDasharray="3 2.5"
            />
            <text
              x={labelX}
              y={labelY + 0.8}
              fill={palette.slotLabelFill}
              fontFamily={palette.bodyFont}
              fontSize={Math.max(15, sliceR * 0.15)}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {String(targetNumber)}
            </text>
          </g>
        ) : null}

        {activityMode === 'fractions' ? (
          <g>
            <text
              x={labelX}
              y={labelY + 0.6}
              fill={palette.slotLabelFill}
              fontFamily={palette.bodyFont}
              fontSize={Math.max(13, sliceR * 0.125)}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {unitFraction}
            </text>
          </g>
        ) : null}
      </g>
    );
  };

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayTitle} - Cutting Pizza Activity Worksheet`}
      >
        {/* Full-bleed flat sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.outerBg} />

        {/* Framed white/cream inner sheet for Sunny Pizzeria & Pastel Playroom */}
        {palette.innerSheetFill ? (
          <rect
            x={palette.innerSheetInset}
            y={palette.innerSheetInset}
            width={widthPt - palette.innerSheetInset * 2}
            height={heightPt - palette.innerSheetInset * 2}
            fill={palette.innerSheetFill}
          />
        ) : null}

        {/* Subtle minimalist hairline border for Kraft Bakery & Pastel Playroom */}
        {palette.innerBorderStroke ? (
          <rect
            x={palette.innerSheetFill ? palette.innerSheetInset + 6 : innerX - 6}
            y={palette.innerSheetFill ? palette.innerSheetInset + 6 : innerY - 6}
            width={
              palette.innerSheetFill
                ? widthPt - (palette.innerSheetInset + 6) * 2
                : innerW + 12
            }
            height={
              palette.innerSheetFill
                ? heightPt - (palette.innerSheetInset + 6) * 2
                : innerH + 12
            }
            fill="none"
            stroke={palette.innerBorderStroke}
            strokeWidth={palette.innerBorderWidth}
          />
        ) : null}

        {/* Optional Student Name & Date Header Row */}
        {showStudentHeader ? (
          <g>
            <text
              x={innerX + 4}
              y={innerY + 13}
              fill={palette.headerLabelFill}
              fontFamily={palette.bodyFont}
              fontSize={10.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              Name:
            </text>
            <line
              x1={innerX + 42}
              y1={innerY + 14}
              x2={innerX + innerW * 0.63}
              y2={innerY + 14}
              stroke={palette.headerLineStroke}
              strokeWidth={1}
            />
            <text
              x={innerX + innerW * 0.68}
              y={innerY + 13}
              fill={palette.headerLabelFill}
              fontFamily={palette.bodyFont}
              fontSize={10.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              Date:
            </text>
            <line
              x1={innerX + innerW * 0.68 + 32}
              y1={innerY + 14}
              x2={innerX + innerW - 4}
              y2={innerY + 14}
              stroke={palette.headerLineStroke}
              strokeWidth={1}
            />
          </g>
        ) : null}

        {/* Playful Arched Vector Title */}
        <ArchedTitle
          text={displayTitle}
          centerX={centerX}
          topY={titleTopY}
          maxWidth={innerW - 12}
          palette={palette}
        />

        {/* Centered Instruction Subtitle */}
        {instructionLines.map((line, idx) => (
          <text
            key={idx}
            x={centerX}
            y={instructionTopY + idx * 16.5}
            fill={palette.subtitleFill}
            fontFamily={palette.bodyFont}
            fontSize={12.5}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {line}
          </text>
        ))}

        {/* Clean Unboxed Fraction Reference Cue in Fractions Mode */}
        {activityMode === 'fractions' ? (
          <text
            x={centerX}
            y={instructionBottomY + 8}
            fill={palette.fractionNoteFill}
            fontFamily={palette.monoFont}
            fontSize={9.5}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {`1 Whole Pizza = ${totalSlices}/${totalSlices}   ·   Each Slice = ${unitFraction}`}
          </text>
        ) : null}

        {/* Center Circular Pizza Pan */}
        <g>
          <circle
            cx={centerX}
            cy={panCy}
            r={panOuterR}
            fill={palette.panFill}
            stroke={palette.panStroke}
            strokeWidth={3.2}
          />

          {/* Empty Guided Slots & Target Labels */}
          {missingSlotIndices.map((slotIdx) => renderEmptySlotGuide(slotIdx))}

          {/* Pre-Placed Pizza Slices Inside Pan */}
          {Array.from(prePlacedSet).map((slotIdx) => {
            const slotAngleDeg = 180 + slotIdx * (360 / totalSlices);
            // Tiny radial offset from pan center so slice tips have a playful gap like the reference
            const centerGap = 5.5;
            return (
              <g
                key={`placed-${slotIdx}`}
                transform={`translate(${centerX.toFixed(2)}, ${panCy.toFixed(2)}) rotate(${slotAngleDeg.toFixed(2)}) translate(0, ${centerGap})`}
              >
                <PizzaSliceGraphic
                  radius={sliceR - centerGap * 0.4}
                  halfAngleRad={halfAngleRad * 0.96}
                  palette={palette}
                  toppingStyle={toppingStyle}
                  countingValue={null}
                  fractionBadge={activityMode === 'fractions' ? unitFraction : null}
                  variantSeed={slotIdx}
                />
              </g>
            );
          })}
        </g>

        {/* Horizontal Dashed Cut Line + Vector Scissors Icon */}
        <g>
          <line
            x1={palette.innerSheetFill ? palette.innerSheetInset : innerX}
            y1={cutLineY}
            x2={
              palette.innerSheetFill
                ? widthPt - palette.innerSheetInset
                : innerX + innerW
            }
            y2={cutLineY}
            stroke={palette.cutLineStroke}
            strokeWidth={1.6}
            strokeDasharray="6 4"
          />
          <VectorScissors
            x={(palette.innerSheetFill ? palette.innerSheetInset : innerX) + 26}
            y={cutLineY}
            palette={palette}
          />
        </g>

        {/* Bottom 1:1 Scale Cut-Out Slices Strip */}
        <g>
          {rowItems.map((row, rowIndex) => {
            const rowCount = row.length;
            const totalRowW =
              rowCount * slicePitchW + Math.max(0, rowCount - 1) * sliceGapX;
            const startX = centerX - totalRowW / 2 + slicePitchW / 2;
            const rowTipY = stripTopY + rowIndex * (sliceVisualH + 12);

            return (
              <g key={`cutout-row-${rowIndex}`}>
                {row.map((item, colIndex) => {
                  const cx = startX + colIndex * (slicePitchW + sliceGapX);
                  return (
                    <g
                      key={item.id}
                      transform={`translate(${cx.toFixed(2)}, ${rowTipY.toFixed(2)})`}
                    >
                      <PizzaSliceGraphic
                        radius={sliceR - 2.2}
                        halfAngleRad={halfAngleRad * 0.96}
                        palette={palette}
                        toppingStyle={toppingStyle}
                        countingValue={item.countingValue}
                        fractionBadge={item.fractionBadge}
                        variantSeed={item.variantSeed}
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* Conditional Free-Tier Footer Watermark (Free themes only, never on Pro) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={innerY + innerH - 2}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
