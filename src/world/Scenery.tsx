import { useEffect, useRef } from "react";
export function Scenery({ zone, evening, quiet }: { zone: number; evening: boolean; quiet: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (quiet || !ref.current) return;
    const root = ref.current;
    let gone = false,
      dispose = () => {};
    async function animate() {
      const { Application, Graphics } = await import("pixi.js");
      if (gone) return;
      const app = new Application();
      await app.init({
        width: 1280,
        height: 800,
        backgroundAlpha: 0,
        antialias: true,
        preference: "webgl",
        autoStart: false,
      });
      dispose = () => app.destroy(true, { children: true });
      if (gone) {
        dispose();
        return;
      }
      root.appendChild(app.canvas);
      const g = new Graphics();
      app.stage.addChild(g);
      app.ticker.maxFPS = 24;
      const water =
        zone === 0
          ? [
              [64, 9],
              [61, 39],
              [56, 64],
              [54, 84],
            ]
          : zone === 1
            ? [
                [45, 7],
                [48, 28],
                [61, 54],
                [94, 83],
              ]
            : [
                [89, 44],
                [80, 94],
                [55, 95],
                [20, 94],
              ];
      const grasses =
        zone === 0
          ? [
              [34, 48],
              [40, 59],
              [65, 54],
              [78, 79],
            ]
          : zone === 1
            ? [
                [29, 54],
                [74, 55],
                [60, 62],
                [16, 67],
              ]
            : [
                [36, 56],
                [58, 44],
                [64, 60],
                [28, 62],
              ];
      app.ticker.add(() => {
        const t = performance.now() / 1000;
        g.clear();
        for (const [x, y] of water) {
          for (let i = 0; i < 6; i++) {
            const a = x * 12.8 + Math.sin(i * 17 + t) * 11,
              b = y * 8 + ((t * 16 + i * 7) % 38) - 19;
            g.moveTo(a - 6, b)
              .quadraticCurveTo(a, b + 3, a + 8, b)
              .stroke({ width: 1.5, color: 0xfff7de, alpha: 0.28 + 0.22 * Math.sin(i + t * 2) });
          }
        }
        for (const [x, y] of grasses)
          for (let i = 0; i < 12; i++) {
            const a = x * 12.8 + Math.sin(i * 45) * 21,
              b = y * 8 + Math.sin(i * 8) * 9;
            g.moveTo(a, b)
              .quadraticCurveTo(a - 1, b - 4, a + Math.cos(t * 2 + i * 0.3) * 4, b - 8)
              .stroke({ width: 1.6, color: i % 2 ? 0xd5e967 : 0x719538, alpha: 0.85 });
          }
        for (let i = 0; i < 16; i++) {
          const a = ((t * 18 + i * 177) % 1360) - 40,
            b = 60 + ((i * 97 + t * 23) % 690) + 18 * Math.sin(i + t);
          g.ellipse(a, b, 3, 1.7).fill({ color: i % 2 ? 0xffdc93 : 0xffbba6, alpha: 0.72 });
        }
        for (let i = 0; i < (evening ? 30 : 5); i++) {
          const a = 120 + ((i * 241) % 1080) + 45 * Math.sin(i + t * 0.57),
            b = 155 + ((i * 113) % 487) + 20 * Math.cos(t * 0.86 + i);
          if (evening) {
            g.circle(a, b, 8).fill({ color: 0xffe95c, alpha: 0.16 });
            g.circle(a, b, 2.4).fill({ color: 0xfff6a1, alpha: 0.7 + 0.3 * Math.sin(i + t * 3) });
          } else {
            const w = 3 + 2.6 * Math.sin(t * 14 + i);
            for (const dir of [-1, 1]) g.ellipse(a + w * dir, b, w, 4).fill(i % 2 ? 0xffb443 : 0xfff4d0);
            g.ellipse(a, b, 1, 3).fill(0x764532);
          }
        }
        const [a, b] = zone === 0 ? [52, 85] : zone === 1 ? [93, 90] : [61, 92];
        const x = a * 12.8 + Math.sin(t * 0.48) * 32,
          y = b * 8 + Math.sin(t * 2) * 2;
        g.ellipse(x, y + 5, 15, 3).stroke({ width: 1, color: 0xfffcdf, alpha: 0.65 });
        g.ellipse(x, y, 10, 6)
          .fill(0xffc334)
          .circle(x + 6, y - 7, 6)
          .fill(0xffdf52)
          .ellipse(x + 12, y - 6, 4, 2)
          .fill(0xf38721)
          .circle(x + 8, y - 8, 1)
          .fill(0x392511);
        if (zone === 2)
          for (let i = 0; i < 10; i++)
            g.circle(236 + Math.sin(i * 5 + t) * 40, 205 + Math.cos(t + i) * 48, 2).fill(0xfff5a2);
      });
      app.start();
    }
    void animate().catch(() => {
      root.replaceChildren();
    });
    return () => {
      gone = true;
      dispose();
    };
  }, [zone, evening, quiet]);
  return <div ref={ref} aria-hidden className="season" />;
}
