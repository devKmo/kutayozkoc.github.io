export type Position = "K" | "D" | "O" | "F";
export type Player = { name: string; pos: Position; rating: number };
export type Split = { a: number[]; b: number[]; diff: number; tried: number };

export const positionNames: Record<Position, string> = {
  K: "Kaleci",
  D: "Defans",
  O: "Orta saha",
  F: "Forvet",
};

const ORDER: Position[] = ["K", "D", "O", "F"];
const TEAM = 7;

export const samplePlayers: Player[] = [
  { name: "Emre", pos: "K", rating: 8 },
  { name: "Volkan", pos: "K", rating: 5 },
  { name: "Serkan", pos: "D", rating: 9 },
  { name: "Burak", pos: "D", rating: 8 },
  { name: "Tolga", pos: "D", rating: 5 },
  { name: "Murat", pos: "D", rating: 4 },
  { name: "Kaan", pos: "O", rating: 9 },
  { name: "Onur", pos: "O", rating: 7 },
  { name: "Deniz", pos: "O", rating: 6 },
  { name: "Barış", pos: "O", rating: 4 },
  { name: "Cem", pos: "F", rating: 8 },
  { name: "Arda", pos: "F", rating: 8 },
  { name: "Umut", pos: "F", rating: 5 },
  { name: "Mert", pos: "F", rating: 3 },
];

export const total = (players: Player[], team: number[]) =>
  team.reduce((sum, i) => sum + players[i].rating, 0);

const lineTotal = (players: Player[], team: number[], pos: Position) =>
  total(players, team.filter((i) => players[i].pos === pos));

const byPosition = (players: Player[], team: number[]) =>
  [...team].sort((x, y) => ORDER.indexOf(players[x].pos) - ORDER.indexOf(players[y].pos));

/** Güçlülerin aynı tarafa düştüğü, kimsenin oynamak istemediği o maç. */
export function unfairSplit(players: Player[]): Split {
  const a: number[] = [];
  const b: number[] = [];
  for (const pos of ORDER) {
    const line = players
      .map((p, i) => ({ ...p, i }))
      .filter((p) => p.pos === pos)
      .sort((x, y) => y.rating - x.rating)
      .map((p) => p.i);
    a.push(...line.slice(0, line.length / 2));
    b.push(...line.slice(line.length / 2));
  }
  return { a, b, diff: Math.abs(total(players, a) - total(players, b)), tried: 1 };
}

/**
 * 14 oyuncudan 7'şerli bütün kadroları dener (1716 ihtimal). Mevki dağılımı
 * eşit olmayanları eler; kalanlardan toplam güç farkı en küçük olanı, eşitlikte
 * ise hatları birbirine en yakın olanı seçer.
 */
export function balance(players: Player[]): Split {
  if (players.length !== TEAM * 2) throw new Error("Tam 14 oyuncu gerekli");
  const need = Object.fromEntries(
    ORDER.map((p) => [p, players.filter((x) => x.pos === p).length / 2]),
  ) as Record<Position, number>;

  let best: Split | null = null;
  let bestScore = Infinity;
  let tried = 0;

  const visit = (team: number[], from: number) => {
    if (team.length === TEAM) {
      tried++;
      if (ORDER.some((p) => team.filter((i) => players[i].pos === p).length !== need[p])) return;
      const rest = players.map((_, i) => i).filter((i) => !team.includes(i));
      const diff = Math.abs(total(players, team) - total(players, rest));
      const lines = ORDER.reduce(
        (s, p) => s + Math.abs(lineTotal(players, team, p) - lineTotal(players, rest, p)),
        0,
      );
      const score = diff * 1000 + lines;
      if (score < bestScore) {
        bestScore = score;
        best = { a: byPosition(players, team), b: byPosition(players, rest), diff, tried: 0 };
      }
      return;
    }
    for (let i = from; i <= players.length - (TEAM - team.length); i++) visit([...team, i], i + 1);
  };

  // 0 numaralı oyuncu hep ilk takımda: ayna görüntüsü kadrolar iki kez sayılmaz.
  visit([0], 1);
  if (!best) throw new Error("Her mevkide çift sayıda oyuncu gerekli");
  return { ...(best as Split), tried };
}

export const reroll = (players: Player[], random = Math.random): Player[] =>
  players.map((p) => ({ ...p, rating: 3 + Math.floor(random() * 7) }));
