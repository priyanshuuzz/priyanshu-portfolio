import { it, expect } from "vitest";
import { paths, route } from "../world/paths";
it("connects every island stop by a traversable path", () => {
  for (const [zone, map] of paths.entries()) {
    for (const end of map.nodes.keys()) {
      const trail = route(zone, 0, end);
      expect(trail[0]).toBe(0);
      expect(trail.at(-1)).toBe(end);
      for (let i = 1; i < trail.length; i++) {
        expect(
          map.links.some((line) =>
            line.some(
              (a, j) =>
                j > 0 &&
                ((a === trail[i] && line[j - 1] === trail[i - 1]) ||
                  (a === trail[i - 1] && line[j - 1] === trail[i])),
            ),
          ),
        ).toBe(true);
      }
    }
  }
});
