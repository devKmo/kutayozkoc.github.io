import * as THREE from "three";

export function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  const ctx = el.getContext("2d")!;
  draw(ctx);
  const texture = new THREE.CanvasTexture(el);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { texture, ctx };
}

// Sabit tohumlu rastgelelik: sahne her açılışta aynı görünür.
export function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

export const floorTexture = () =>
  canvasTexture(1024, 1024, (c) => {
    const r = seeded(7);
    const rows = 12;
    const h = 1024 / rows;
    for (let y = 0; y < rows; y++) {
      let x = -r() * 300;
      while (x < 1024) {
        const w = 240 + r() * 260;
        c.fillStyle = `hsl(${27 + r() * 5} ${26 + r() * 7}% ${28 + r() * 8}%)`;
        c.fillRect(x, y * h, w, h);
        c.strokeStyle = "rgba(40,18,8,.16)";
        for (let g = 0; g < 5; g++) {
          const gy = y * h + r() * h;
          c.beginPath();
          c.moveTo(x, gy);
          c.bezierCurveTo(x + w / 3, gy + r() * 8 - 4, x + w / 1.5, gy + r() * 8 - 4, x + w, gy);
          c.stroke();
        }
        c.fillStyle = "rgba(25,10,5,.6)";
        c.fillRect(x, y * h, 2, h);
        x += w;
      }
      c.fillStyle = "rgba(25,10,5,.6)";
      c.fillRect(0, y * h, 1024, 2);
    }
  }).texture;

let grain: THREE.Texture | null = null;

/** Gri tonlu ahşap damarı; rengi malzemeden alır, bütün mobilyalar paylaşır. */
export function grainTexture() {
  if (grain) return grain;
  grain = canvasTexture(1024, 512, (c) => {
    c.fillStyle = "#e9e9e9";
    c.fillRect(0, 0, 1024, 512);
    const r = seeded(31);
    for (let i = 0; i < 210; i++) {
      const y = r() * 512;
      const bend = (r() - 0.5) * 26;
      c.strokeStyle = r() > 0.35 ? `rgba(40,40,40,${0.05 + r() * 0.2})` : `rgba(255,255,255,${0.1 + r() * 0.25})`;
      c.lineWidth = 0.6 + r() * 2.6;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(300, y + bend, 700, y - bend, 1024, y);
      c.stroke();
    }
  }).texture;
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  return grain;
}

export const rugTexture = () =>
  canvasTexture(768, 512, (c) => {
    c.fillStyle = "#6d2b33";
    c.fillRect(0, 0, 768, 512);
    const frame = (i: number, col: string, w: number) => {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.strokeRect(i, i, 768 - i * 2, 512 - i * 2);
    };
    frame(18, "#e3c99a", 8);
    frame(48, "#20363a", 34);
    frame(76, "#e3c99a", 4);
    const diamond = (x: number, y: number, s: number, col: string) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(x, y - s);
      c.lineTo(x + s, y);
      c.lineTo(x, y + s);
      c.lineTo(x - s, y);
      c.fill();
    };
    for (let i = 0; i < 17; i++) {
      diamond(48 + i * 42, 48, 10, "#e3c99a");
      diamond(48 + i * 42, 464, 10, "#e3c99a");
    }
    for (const x of [204, 384, 564]) {
      diamond(x, 256, 120, "#20363a");
      diamond(x, 256, 94, "#c9873f");
      diamond(x, 256, 66, "#6d2b33");
      diamond(x, 256, 34, "#e3c99a");
    }
  }).texture;

/** Pencereden Ankara akşamı: bozkır tepeleri, apartmanlar ve Atakule. */
export const windowTexture = () =>
  canvasTexture(512, 512, (c) => {
    const sky = c.createLinearGradient(0, 0, 0, 400);
    sky.addColorStop(0, "#4b4a86");
    sky.addColorStop(0.55, "#b18cc4");
    sky.addColorStop(1, "#f3b99b");
    c.fillStyle = sky;
    c.fillRect(0, 0, 512, 512);
    c.fillStyle = "#7a628f";
    c.beginPath();
    c.moveTo(0, 350);
    c.bezierCurveTo(120, 280, 220, 340, 320, 300);
    c.bezierCurveTo(400, 270, 460, 310, 512, 290);
    c.lineTo(512, 512);
    c.lineTo(0, 512);
    c.fill();
    const r = seeded(21);
    for (let x = 0; x < 512; ) {
      const w = 28 + r() * 34;
      const h = 70 + r() * 90;
      c.fillStyle = "#33304f";
      c.fillRect(x, 512 - h, w - 2, h);
      for (let wy = 512 - h + 10; wy < 505; wy += 15)
        for (let wx = x + 6; wx < x + w - 10; wx += 12)
          if (r() > 0.5) {
            c.fillStyle = "#f6cf83";
            c.fillRect(wx, wy, 5, 7);
          }
      x += w;
    }
    c.fillStyle = "#262340";
    c.fillRect(352, 190, 16, 322);
    c.beginPath();
    c.ellipse(360, 182, 44, 13, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.arc(360, 172, 25, Math.PI, 0);
    c.fill();
    c.fillRect(358, 100, 4, 50);
    c.fillStyle = "#f6cf83";
    for (let i = -3; i < 4; i++) c.fillRect(357 + i * 11, 180, 6, 4);
  }).texture;

export const pitchTexture = () =>
  canvasTexture(1200, 760, (c) => {
    for (let i = 0; i < 12; i++) {
      c.fillStyle = i % 2 ? "#2f9155" : "#37a05f";
      c.fillRect(i * 100, 0, 100, 760);
    }
    c.strokeStyle = "#f2f7ec";
    c.lineWidth = 7;
    c.strokeRect(36, 36, 1128, 688);
    c.beginPath();
    c.moveTo(600, 36);
    c.lineTo(600, 724);
    c.stroke();
    c.beginPath();
    c.arc(600, 380, 104, 0, 7);
    c.stroke();
    c.strokeRect(36, 210, 170, 340);
    c.strokeRect(994, 210, 170, 340);
    c.fillStyle = "#f2f7ec";
    for (const x of [600, 150, 1050]) {
      c.beginPath();
      c.arc(x, 380, 9, 0, 7);
      c.fill();
    }
  }).texture;

export const codeTexture = () =>
  canvasTexture(640, 400, (c) => {
    c.fillStyle = "#17152a";
    c.fillRect(0, 0, 640, 400);
    c.font = "600 19px Consolas, Menlo, monospace";
    const lines: [string, string][] = [
      ["from itertools import combinations", "#c9b6f2"],
      ["", ""],
      ["def dengele(oyuncular):", "#f2b84b"],
      ["    kadrolar = combinations(oyuncular, 7)", "#e8edf7"],
      ["    return min(kadrolar, key=guc_farki)", "#e8edf7"],
      ["", ""],
      ["+---------------+---------------+", "#62c98a"],
      ["|     o     o   |   x     x     |", "#62c98a"],
      ["| o      o    o | x    x      x |", "#62c98a"],
      ["|     o     o   |   x     x     |", "#62c98a"],
      ["+---------------+---------------+", "#62c98a"],
      ["fark: 0", "#f2b84b"],
    ];
    lines.forEach(([t, col], i) => {
      c.fillStyle = col;
      c.fillText(t, 26, 44 + i * 29);
    });
  }).texture;

export const notebookTexture = () =>
  canvasTexture(1024, 720, (c) => {
    c.fillStyle = "#f4f3ea";
    c.fillRect(0, 0, 1024, 720);
    c.strokeStyle = "rgba(70,90,140,.22)";
    c.lineWidth = 2;
    for (let y = 90; y < 700; y += 42) {
      c.beginPath();
      c.moveTo(40, y);
      c.lineTo(984, y);
      c.stroke();
    }
    const g = c.createLinearGradient(450, 0, 574, 0);
    g.addColorStop(0, "rgba(40,30,20,0)");
    g.addColorStop(0.5, "rgba(40,30,20,.3)");
    g.addColorStop(1, "rgba(40,30,20,0)");
    c.fillStyle = g;
    c.fillRect(450, 0, 124, 720);
    c.fillStyle = "#101c48";
    c.font = "italic 700 46px 'Segoe Print', 'Bradley Hand', cursive";
    ["Bunun için", "neden bir", "uygulama", "geliştirmi-", "yorum?"].forEach((t, i) => c.fillText(t, 70, 160 + i * 84));
    c.strokeStyle = "#23315e";
    c.lineWidth = 5;
    c.strokeRect(610, 130, 320, 190);
    c.beginPath();
    c.moveTo(770, 130);
    c.lineTo(770, 320);
    c.stroke();
    c.beginPath();
    c.arc(770, 225, 34, 0, 7);
    c.stroke();
    for (const [x, y] of [[660, 175], [655, 270], [715, 225], [830, 180], [880, 225], [835, 275]]) {
      c.beginPath();
      c.arc(x, y, 9, 0, 7);
      c.fill();
    }
    c.font = "italic 700 34px 'Segoe Print', 'Bradley Hand', cursive";
    ["prototip", "dene", "yayınla"].forEach((t, i) => {
      c.strokeRect(620, 396 + i * 78, 30, 30);
      c.fillText(t, 674, 424 + i * 78);
    });
    c.beginPath();
    c.moveTo(624, 410);
    c.lineTo(636, 424);
    c.lineTo(664, 384);
    c.stroke();
  }).texture;

export const diplomaTexture = () =>
  canvasTexture(640, 450, (c) => {
    c.fillStyle = "#f6f1e2";
    c.fillRect(0, 0, 640, 450);
    c.strokeStyle = "#b08a3e";
    c.lineWidth = 6;
    c.strokeRect(26, 26, 588, 398);
    c.lineWidth = 2;
    c.strokeRect(38, 38, 564, 374);
    c.textAlign = "center";
    c.fillStyle = "#1d2b4a";
    c.font = "700 36px Georgia, serif";
    c.fillText("Başkent Üniversitesi", 320, 120);
    c.font = "italic 34px Georgia, serif";
    c.fillText("Kutay Mehmet Özkoç", 320, 206);
    c.font = "26px Georgia, serif";
    c.fillText("Bilgisayar Mühendisliği", 320, 262);
    c.fillText("2017–2021", 320, 304);
    c.fillStyle = "#b3343c";
    c.beginPath();
    c.arc(320, 362, 27, 0, 7);
    c.fill();
  }).texture;

export const mapTexture = () =>
  canvasTexture(512, 512, (c) => {
    c.fillStyle = "#d9c294";
    c.fillRect(0, 0, 512, 512);
    c.strokeStyle = "rgba(90,55,25,.25)";
    for (let i = 0; i <= 512; i += 32) {
      c.beginPath();
      c.moveTo(i, 0);
      c.lineTo(i, 512);
      c.moveTo(0, i);
      c.lineTo(512, i);
      c.stroke();
    }
    c.fillStyle = "#8a6a3f";
    for (const [x, y, w, h] of [[96, 96, 128, 96], [224, 128, 128, 32], [320, 128, 96, 128], [352, 256, 32, 96], [256, 320, 160, 96], [128, 192, 32, 160], [96, 352, 96, 64]])
      c.fillRect(x, y, w, h);
  }).texture;

/** Monitördeki oyun: kodla çizilen küçük bir uzay savaşı. */
export function createGame() {
  const W = 640;
  const H = 360;
  const r = seeded(99);
  const stars = Array.from({ length: 90 }, () => ({ x: r() * W, y: r() * H, z: 0.3 + r() }));
  const rocks = Array.from({ length: 9 }, () => ({ x: r() * W, y: r() * H, s: 9 + r() * 17, v: 40 + r() * 50, a: r() * 6 }));
  const { texture, ctx: c } = canvasTexture(W, H, () => {});
  const draw = (t: number, dt: number) => {
    const bg = c.createRadialGradient(440, 110, 10, 320, 180, 430);
    bg.addColorStop(0, "#6f52b8");
    bg.addColorStop(0.45, "#2c2260");
    bg.addColorStop(1, "#0e0b26");
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    c.fillStyle = "#e9c6a6";
    c.beginPath();
    c.arc(520, 88, 46, 0, 7);
    c.fill();
    for (const s of stars) {
      s.x -= s.z * 46 * dt;
      if (s.x < 0) s.x = W;
      c.fillStyle = `rgba(255,255,255,${0.3 + s.z * 0.5})`;
      c.fillRect(s.x, s.y, s.z * 2.6, s.z * 1.6);
    }
    const sy = 185 + Math.sin(t * 0.9) * 72;
    c.fillStyle = "#ffd98a";
    for (let i = 0; i < 6; i++) c.fillRect(170 + ((t * 420 + i * 85) % 500), sy - 2, 22, 4);
    for (const k of rocks) {
      k.x -= k.v * dt;
      if (k.x < -30) {
        k.x = W + 30;
        k.y = 30 + r() * (H - 60);
      }
      c.save();
      c.translate(k.x, k.y);
      c.rotate(k.a + t * 0.5);
      c.fillStyle = "#8f86b8";
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const q = k.s * (i % 2 ? 0.78 : 1);
        c.lineTo(Math.cos((i / 8) * 6.283) * q, Math.sin((i / 8) * 6.283) * q);
      }
      c.fill();
      c.restore();
    }
    c.save();
    c.translate(132, sy);
    c.rotate(Math.cos(t * 0.9) * 0.16);
    c.fillStyle = "#ff9d5c";
    c.beginPath();
    c.moveTo(-26, -7);
    c.lineTo(-48 - Math.sin(t * 40) * 9, 0);
    c.lineTo(-26, 7);
    c.fill();
    c.fillStyle = "#f4f3ff";
    c.beginPath();
    c.moveTo(38, 0);
    c.lineTo(-26, -24);
    c.lineTo(-14, 0);
    c.lineTo(-26, 24);
    c.fill();
    c.fillStyle = "#62d5c5";
    c.beginPath();
    c.ellipse(5, 0, 11, 5, 0, 0, 7);
    c.fill();
    c.restore();
    c.fillStyle = "rgba(255,255,255,.2)";
    c.fillRect(24, 24, 170, 10);
    c.fillStyle = "#62d5c5";
    c.fillRect(24, 24, 128, 10);
    texture.needsUpdate = true;
  };
  draw(1, 0);
  return { texture, draw };
}

/** Siyah beyaz çubuklu forma. */
export const jerseyTexture = () =>
  canvasTexture(512, 64, (c) => {
    c.fillStyle = "#f1efe6";
    c.fillRect(0, 0, 512, 64);
    c.fillStyle = "#1b1c21";
    for (let i = 0; i < 8; i++) c.fillRect(i * 64, 0, 32, 64);
  }).texture;

export const chairBadgeTexture = () =>
  canvasTexture(512, 256, (c) => {
    c.fillStyle = "#fdf1ec";
    c.font = "italic 900 170px Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("KMO", 250, 136);
  }).texture;

export const numberTexture = (n: number, color: string) =>
  canvasTexture(96, 96, (c) => {
    c.fillStyle = color;
    c.font = "900 76px Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(String(n), 48, 52);
  }).texture;

/** Gözleri kare kalsın diye ağ, panelin ölçüsüne göre çizilir. */
export const netTexture = (w: number, h: number) => {
  const cols = Math.round(w / 0.03);
  const rows = Math.round(h / 0.03);
  return canvasTexture(cols * 20, rows * 20, (c) => {
    c.strokeStyle = "#ffffff";
    c.lineWidth = 3;
    for (let x = 0; x <= cols; x++) c.strokeRect(x * 20, -5, 0, rows * 20 + 10);
    for (let y = 0; y <= rows; y++) c.strokeRect(-5, y * 20, cols * 20 + 10, 0);
  }).texture;
};
