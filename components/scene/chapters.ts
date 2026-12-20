export type ChapterId = "giris" | "kariyer" | "uzmanlik" | "oyun" | "saha" | "uretim" | "masa-disi" | "defter";

export type Shot = {
  target: [number, number, number];
  /** Yatay açı, derece. 0: önden, 45: izometrik köşe. */
  az: number;
  /** Yükseklik açısı, derece. */
  el: number;
  dist: number;
};

export const shots: Record<ChapterId, Shot> = {
  giris: { target: [0, 1.25, 0], az: 42, el: 27, dist: 32 },
  kariyer: { target: [-0.35, 2.35, -3.1], az: 18, el: 16, dist: 12 },
  uzmanlik: { target: [0, 1.85, -3.15], az: -6, el: 24, dist: 5.2 },
  oyun: { target: [-1.6, 2.2, -2.75], az: 37, el: 15, dist: 7.4 },
  saha: { target: [1.7, 0.85, 1.4], az: 16, el: 46, dist: 11.5 },
  uretim: { target: [3.3, 1.25, -2.4], az: 24, el: 22, dist: 11 },
  "masa-disi": { target: [-3.7, 1.6, 1.7], az: 62, el: 20, dist: 11 },
  defter: { target: [-3.1, 1.8, -2.95], az: 6, el: 40, dist: 5.6 },
};

export const order = Object.keys(shots) as ChapterId[];
