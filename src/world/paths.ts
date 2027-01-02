export const places = ["Town Square", "Harbor", "Sunset Cove"] as const;
export const moods = ["Exploring", "Studying", "Gaming", "Just chilling"] as const;
export type Point = [number, number];
export type Look = {
  hair: number;
  skin: number;
  outfit: number;
  shoes: number;
  hat: number;
  pet: number;
  status: number;
  home: number;
  kind: number;
};
export const baseLook: Look = {
  hair: 0,
  skin: 0,
  outfit: 0,
  shoes: 0,
  hat: 0,
  pet: 0,
  status: 0,
  home: 0,
  kind: 0,
};
export type Avatar = {
  name: string;
  look: Look;
  zone: number;
  room: number;
  node: number;
  pose: string;
  said?: string;
  until: number;
  at: number;
};
export type Social = {
  self: Avatar;
  people: Avatar[];
  blocked: string[];
  friends: string[];
  requests: string[];
  sent: string[];
  mail: { from: string; to: string; text: string; at: number }[];
  now: number;
  treasures: number[];
};
type Terrain = { nodes: Point[]; links: number[][] };
export const paths: Terrain[] = [
  {
    nodes: [
      [48, 57],
      [41, 54],
      [38, 46],
      [40, 39],
      [47, 35],
      [54, 35],
      [59, 41],
      [59, 50],
      [54, 56],
      [33, 40],
      [28, 41],
      [36, 53],
      [31, 57],
      [46, 64],
      [46, 73],
      [52, 75],
      [60, 75],
      [66, 76],
      [66, 47],
      [74, 44],
      [80, 44],
      [57, 31],
      [64, 29],
      [71, 33],
      [51, 54],
      [44, 53],
      [51, 38],
      [42, 44],
      [55, 45],
      [35, 32],
      [50, 32],
      [62, 46],
    ],
    links: [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 0],
      [3, 9, 10],
      [1, 11, 12],
      [0, 13, 14, 15, 16, 17],
      [7, 31, 18, 19, 20],
      [5, 21, 22, 23, 19],
      [0, 24, 8],
      [1, 25, 0],
      [4, 26, 5],
      [2, 27, 3],
      [6, 28, 7],
      [3, 29],
      [4, 30],
    ],
  },
  {
    nodes: [
      [48, 46],
      [42, 43],
      [39, 36],
      [44, 31],
      [50, 30],
      [56, 31],
      [60, 37],
      [58, 43],
      [53, 46],
      [32, 33],
      [38, 27],
      [63, 32],
      [69, 34],
      [75, 40],
      [42, 51],
      [41, 57],
      [38, 64],
      [34, 72],
      [28, 77],
      [19, 80],
      [11, 78],
      [24, 49],
      [33, 45],
      [63, 47],
      [70, 48],
      [77, 48],
      [84, 46],
      [47, 43],
      [54, 42],
      [50, 33],
      [38, 49],
      [18, 47],
    ],
    links: [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 0],
      [3, 10, 9],
      [6, 11, 12, 13],
      [0, 14, 15, 16, 17, 18, 19, 20],
      [1, 22, 21, 31],
      [7, 23, 24, 25, 26],
      [0, 27, 8],
      [7, 28, 8],
      [4, 29],
      [14, 30, 22],
    ],
  },
  {
    nodes: [
      [49, 49],
      [40, 46],
      [31, 44],
      [22, 42],
      [18, 33],
      [28, 36],
      [36, 33],
      [45, 33],
      [52, 28],
      [56, 39],
      [64, 40],
      [72, 36],
      [74, 46],
      [63, 49],
      [56, 52],
      [48, 59],
      [38, 58],
      [29, 57],
      [21, 59],
      [53, 63],
      [47, 69],
      [48, 77],
      [39, 81],
      [29, 81],
      [20, 78],
      [12, 79],
      [54, 82],
      [62, 81],
      [71, 79],
      [72, 64],
      [62, 59],
      [34, 65],
      [58, 31],
      [52, 42],
      [44, 53],
      [55, 56],
      [66, 56],
      [28, 50],
      [22, 51],
      [15, 45],
      [76, 52],
      [47, 39],
    ],
    links: [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 32, 9, 10, 11, 12, 13, 14, 0],
      [0, 34, 15, 16, 17, 18],
      [15, 19, 20, 21, 22, 23, 24, 25],
      [21, 26, 27, 28],
      [19, 30, 29],
      [16, 31, 17],
      [7, 41, 33, 9],
      [33, 0],
      [14, 35, 19],
      [13, 36, 30, 35, 15],
      [2, 37, 38, 39, 3],
      [37, 17],
      [1, 16],
      [12, 40],
      [41, 1],
      [6, 2],
      [9, 14],
      [13, 10],
      [15, 20],
    ],
  },
];
export const distance = (a: Point, b: Point) => Math.hypot((a[0] - b[0]) * 1.6, a[1] - b[1]);
export function route(zone: number, start: number, end: number) {
  const { nodes, links } = paths[zone],
    prev = nodes.map(() => -1),
    cost = nodes.map(() => Infinity),
    left = new Set(nodes.keys());
  cost[start] = 0;
  while (left.size) {
    const n = [...left].reduce((a, b) => (cost[a] < cost[b] ? a : b));
    left.delete(n);
    if (n === end) break;
    for (const line of links) {
      const i = line.indexOf(n);
      if (i < 0) continue;
      for (const j of [line[i - 1], line[i + 1]])
        if (j !== undefined && left.has(j)) {
          const c = cost[n] + distance(nodes[n], nodes[j]);
          if (c < cost[j]) {
            prev[j] = n;
            cost[j] = c;
          }
        }
    }
  }
  const result: number[] = [];
  for (let i = end; i !== -1; i = prev[i]) result.unshift(i);
  return result;
}
export const closest = (zone: number, p: Point, occupied: number[] = []) =>
  paths[zone].nodes
    .map((q, i) => ({
      i,
      d: distance(p, q) + (occupied.some((k) => distance(paths[zone].nodes[k], q) < 11) ? 28 : 0),
    }))
    .filter((n) => !occupied.includes(n.i))
    .sort((a, b) => a.d - b.d)[0].i;
export const near = (a: Avatar, b: Avatar) =>
  a.zone === b.zone &&
  a.room === b.room &&
  distance(paths[a.zone].nodes[a.node], paths[b.zone].nodes[b.node]) <= 22;
