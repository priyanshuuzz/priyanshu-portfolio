import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { projects, projectPath } from "../portfolio";
import PassportBook from "../components/PassportBook";
import WordBlitz from "../components/WordBlitz";

function press(name: string | RegExp) {
  fireEvent.click(screen.getByRole("button", { name }));
}

describe("Developer desk", () => {
  it("retains the stamp when navigating the passport and links to all case studies", () => {
    const play = vi.fn();
    render(<PassportBook onPlay={play} />);
    press("Stamp my passport");
    press("Next passport page");
    for (const project of projects) {
      expect(screen.getByText(project.title).closest("a")?.getAttribute("href")).toBe(projectPath(project));
    }
    press("Play WordBlitz");
    expect(play).toHaveBeenCalledOnce();
    press("Profile");
    expect(screen.getByRole("button", { pressed: true }).textContent).toContain("Visited");
  });

  it("turns through every illustrated project and opens the postcard demo", () => {
    const play = vi.fn();
    render(<PassportBook onPlay={play} />);
    press("Projects");
    for (const project of projects) {
      fireEvent.keyDown(window, { key: "ArrowRight" });
      expect(screen.getByRole("link", { name: "Read case study" }).getAttribute("href")).toBe(
        projectPath(project),
      );
    }
    press("Next passport page");
    press("Next passport page");
    press("Play WordBlitz");
    expect(play).toHaveBeenCalledOnce();
    press("Return to profile");
    expect(screen.getByRole("button", { name: "Profile" }).getAttribute("aria-current")).toBe("page");
  });

  it("rejects a wrong initial and lets a visitor undo a dead end", () => {
    render(<WordBlitz />);
    press(/ECHO/);
    expect(screen.getByRole("status").textContent).toContain("Try T");
    press(/TABLE/);
    press(/EARTH/);
    press(/HARBOR/);
    expect(screen.getByRole("status").textContent).toContain("Dead end");
    press("Undo");
    expect(screen.getByRole("status").textContent).toContain("starting with H");
    press("Reset");
    expect(screen.getByRole("status").textContent).toContain("0/6");
  });

  it("allows a complete chain in every round", () => {
    render(<WordBlitz />);
    for (const sequence of [
      "TABLE ECHO ORANGE EAGLE EARTH HARBOR",
      "SUN NEST TEA APPLE ECHO ORBIT",
      "EAST TIDE ELM MUD DEW WIND",
    ]) {
      for (const word of sequence.split(" ")) press(new RegExp(word));
      expect(screen.getByRole("status").textContent).toContain("Chain complete!");
      press("New chain");
    }
  });
});
