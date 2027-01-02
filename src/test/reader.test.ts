import { expect, it } from "vitest";
import { destination, readPage } from "../world/reader";
it("keeps reading mode inert and drops hidden text", () => {
  expect(
    readPage("<nav>skip</nav><h2>Bay</h2><script>alert(1)</script><p hidden>no</p><p>Fish &amp; chips</p>"),
  ).toBe("## Bay\n\nFish & chips");
});
it("cleans tracking parameters and rejects dangerous addresses", () => {
  expect(destination("https://example.org/?utm_source=hi&ok=yes&gclid=x")).toBe(
    "https://example.org/?ok=yes",
  );
  expect(destination("javascript:alert(1)")).toBeNull();
  expect(destination("https://a:b@example.org")).toBeNull();
});
