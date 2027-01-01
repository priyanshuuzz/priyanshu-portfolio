import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import * as Dialog from "@radix-ui/react-dialog";
import { daylight } from "../garden";
import { collect, stops, treasures } from "../collection";
import { Computer, DeskTools } from "../components/DeskTools";
import { projectPath, projects } from "../portfolio";
import PassportBook from "../components/PassportBook";

describe("Desk discoveries", () => {
  it("keeps the desk light while changing tone at local time boundaries", () => {
    expect([5, 6, 10, 11, 15, 16, 23].map(daylight)).toEqual([
      "golden",
      "morning",
      "morning",
      "noon",
      "noon",
      "golden",
      "golden",
    ]);
  });
  it("shows every project and a direct résumé link in recruiter mode", () => {
    render(<DeskTools />);
    fireEvent.click(screen.getByRole("button", { name: "Recruiter mode" }));
    const sheet = within(screen.getByRole("dialog"));
    expect(sheet.getByText("Résumé")).toHaveAttribute("href", "/resume/");
    for (const project of projects)
      expect(sheet.getByText(project.title).closest("a")).toHaveAttribute("href", projectPath(project));
  });
  it("opens all case studies, returns to the desktop and opens Pip World", () => {
    const play = vi.fn();
    render(<Computer play={play} />);
    fireEvent.click(screen.getByText("Projects"));
    expect(screen.getAllByRole("link")).toHaveLength(projects.length);
    fireEvent.click(screen.getByText("Back to desktop"));
    fireEvent.click(screen.getByRole("button", { name: /Pip World/ }));
    expect(play).toHaveBeenCalledOnce();
  });
  it("shares finds with the passport and counts each stop only once", () => {
    for (const id of [...stops, ...treasures, "home"]) collect(id);
    render(
      <Dialog.Root>
        <PassportBook onPlay={() => {}} />
      </Dialog.Root>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Collected stamps" }));
    expect(screen.getByText(/All nine collected/)).toBeVisible();
    expect(screen.getAllByRole("link", { name: /collected/ })).toHaveLength(stops.length);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    fireEvent.click(screen.getByText("Back to passport"));
    expect(screen.getByText("Profile")).toHaveAttribute("aria-current", "page");
  });
});
