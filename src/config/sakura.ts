// Centralized configuration for the Day/Night pixel-art cherry blossom environment.
// Approved visual direction: media_1797857455263_4fff368f.jpg

export interface SakuraTreeSlot {
  id: string;
  src: string;
  alt: string;
  side: 'left' | 'right';
  layer: 'rear' | 'front';
  /** Anchored inward relative to the outer edge of the 672px centered content column.
   * Positive overlap pulls delicate branch tips gently over the outer paper margin (10–25px). */
  sheetOverlapPx: number;
  /** Bottom anchor extending slightly below viewport so trunks never float or show roots. */
  offsetY: string;
  /** Rendered height relative to viewport height (tallest crown peeks ~40–46% from bottom). */
  heightVh: string;
  /** Subtle organic wind sway amplitude in degrees (keeps trunk grounded). */
  swayDeg: number;
  /** Unsynchronized sway cycle duration in seconds. */
  durationSec: number;
  /** Negative start delay offset so left & right trees never move in lockstep. */
  delaySec: number;
  overlap?: boolean;
}

export const SAKURA_CONFIG = {
  themeTransitionMs: 800,

  palettes: {
    day: {
      skyStops: ['#2859a4', '#397bc8', '#639fe3', '#a0c9f1'] as const,
      petals: ['#fff0f5', '#f9d5e5', '#f2adc8', '#dc82aa', '#b75d85'] as const,
    },
    night: {
      skyStops: ['#0c142b', '#17213f', '#252d52', '#38395f'] as const,
      petals: ['#e9a0c4', '#d46a9d', '#b84480', '#87315f', '#54213f'] as const,
      stars: ['#ffffff', '#dce8ff', '#ffe9f2', '#c8d6f5'] as const,
    },
  },

  wind: {
    baseIntensity: 0.34,
    gustAmplitude: 0.30,
    primaryCycleSec: 21,
    secondaryCycleSec: 13.7,
    gustCycleSec: 34,
  },

  petals: {
    desktopCount: 12,
    tabletCount: 7,
    mobileCount: 4,
    minSize: 2,
    maxSize: 5,
    gravityMin: 0.22,
    gravityMax: 0.50,
    driftScale: 0.62,
  },

  stars: {
    count: 155,
    twinkleFraction: 0.36,
  },

  shootingStars: {
    poolSize: 7,
  },

  creatures: {
    birds: { desktop: 10, tablet: 6, mobile: 3 },
    leaves: { desktop: 14, tablet: 8, mobile: 4 },
    flowers: { desktop: 8, tablet: 5, mobile: 3 },
    butterflies: { desktop: 7, tablet: 4, mobile: 2 },
    hoverflies: { desktop: 5, tablet: 3, mobile: 1 },
    fireflies: { desktop: 24, tablet: 12, mobile: 6 },
  },

  trees: {
    day: [
      {
        id: 'day-l-outer',
        src: '/assets/day/sakura-tree-l3.png',
        alt: '',
        side: 'left',
        layer: 'rear',
        sheetOverlapPx: -210,
        offsetY: '-8vh',
        heightVh: '40vh',
        swayDeg: 0.38,
        durationSec: 17.6,
        delaySec: -10.4,
      },
      {
        id: 'day-l-rear',
        src: '/assets/day/sakura-tree-l2.png',
        alt: '',
        side: 'left',
        layer: 'rear',
        sheetOverlapPx: -115,
        offsetY: '-10vh',
        heightVh: '47vh',
        swayDeg: 0.45,
        durationSec: 16.4,
        delaySec: -5.2,
      },
      {
        id: 'day-l-front',
        src: '/assets/day/sakura-tree-l1.png',
        alt: '',
        side: 'left',
        layer: 'front',
        sheetOverlapPx: 22,
        offsetY: '-11vh',
        heightVh: '56vh',
        swayDeg: 0.72,
        durationSec: 12.4,
        delaySec: -1.8,
        overlap: true,
      },
      {
        id: 'day-r-front',
        src: '/assets/day/sakura-tree-r1.png',
        alt: '',
        side: 'right',
        layer: 'front',
        sheetOverlapPx: 24,
        offsetY: '-10vh',
        heightVh: '54vh',
        swayDeg: 0.68,
        durationSec: 14.1,
        delaySec: -6.3,
        overlap: true,
      },
      {
        id: 'day-r-rear',
        src: '/assets/day/sakura-tree-r2.png',
        alt: '',
        side: 'right',
        layer: 'rear',
        sheetOverlapPx: -118,
        offsetY: '-9vh',
        heightVh: '44vh',
        swayDeg: 0.42,
        durationSec: 17.1,
        delaySec: -9.6,
      },
      {
        id: 'day-r-outer',
        src: '/assets/day/sakura-tree-r3.png',
        alt: '',
        side: 'right',
        layer: 'rear',
        sheetOverlapPx: -225,
        offsetY: '-10vh',
        heightVh: '52vh',
        swayDeg: 0.56,
        durationSec: 15.0,
        delaySec: -3.5,
      },
    ] satisfies SakuraTreeSlot[],
    night: [
      {
        id: 'night-l-outer',
        src: '/assets/night/sakura-tree-l3.png',
        alt: '',
        side: 'left',
        layer: 'rear',
        sheetOverlapPx: -210,
        offsetY: '-8vh',
        heightVh: '40vh',
        swayDeg: 0.36,
        durationSec: 18.0,
        delaySec: -11.2,
      },
      {
        id: 'night-l-rear',
        src: '/assets/night/sakura-tree-l2.png',
        alt: '',
        side: 'left',
        layer: 'rear',
        sheetOverlapPx: -115,
        offsetY: '-10vh',
        heightVh: '47vh',
        swayDeg: 0.44,
        durationSec: 16.8,
        delaySec: -3.7,
      },
      {
        id: 'night-l-front',
        src: '/assets/night/sakura-tree-l1.png',
        alt: '',
        side: 'left',
        layer: 'front',
        sheetOverlapPx: 22,
        offsetY: '-11vh',
        heightVh: '55vh',
        swayDeg: 0.68,
        durationSec: 13.2,
        delaySec: -4.4,
        overlap: true,
      },
      {
        id: 'night-r-front',
        src: '/assets/night/sakura-tree-r1.png',
        alt: '',
        side: 'right',
        layer: 'front',
        sheetOverlapPx: 24,
        offsetY: '-10vh',
        heightVh: '54vh',
        swayDeg: 0.74,
        durationSec: 14.8,
        delaySec: -8.9,
        overlap: true,
      },
      {
        id: 'night-r-rear',
        src: '/assets/night/sakura-tree-r2.png',
        alt: '',
        side: 'right',
        layer: 'rear',
        sheetOverlapPx: -118,
        offsetY: '-9vh',
        heightVh: '45vh',
        swayDeg: 0.46,
        durationSec: 17.4,
        delaySec: -7.5,
      },
      {
        id: 'night-r-outer',
        src: '/assets/night/sakura-tree-r3.png',
        alt: '',
        side: 'right',
        layer: 'rear',
        sheetOverlapPx: -225,
        offsetY: '-10vh',
        heightVh: '52vh',
        swayDeg: 0.54,
        durationSec: 15.6,
        delaySec: -2.1,
      },
    ] satisfies SakuraTreeSlot[],
  },
} as const;
