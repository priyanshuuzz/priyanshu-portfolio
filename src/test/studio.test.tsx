import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryDemo, WeatherDemo } from "../components/ProjectExamples";
import ProjectsSection from "../components/ProjectsSection";
import ExpertiseSection from "../components/ExpertiseSection";
import CTASection from "../components/CTASection";
import { projects } from "../portfolio";

describe("Portfolio studio", () => {
  it("wraps project tabs and keeps one selected", () => {
    render(<ProjectsSection />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs.length).toBe(projects.length);
    fireEvent.keyDown(tabs[0], { key: "ArrowLeft" });
    expect(tabs[tabs.length - 1]).toHaveFocus();
    expect(screen.getByRole("tab", { selected: true })).toHaveTextContent("CivicConnect");
    fireEvent.click(screen.getByRole("button", { name: "Next project" }));
    expect(screen.getByRole("tab", { selected: true })).toBe(tabs[0]);
  });
  it("shows an example for each skill group", () => {
    render(<ExpertiseSection />);
    fireEvent.click(screen.getByRole("button", { name: /Web development/ }));
    expect(screen.getByRole("button", { pressed: true })).toHaveTextContent("Web development");
    expect(screen.getByText("Synapse").closest(".selected-example")).toBeTruthy();
  });
  it("recalculates the weighted risk and caps at 100", () => {
    render(<WeatherDemo />);
    expect(screen.getByRole("status")).toHaveTextContent("30 / 100");
    const sliders = screen.getAllByRole("slider");
    for (const input of sliders) fireEvent.change(input, { target: { value: input.getAttribute("max") } });
    expect(screen.getByRole("status")).toHaveTextContent("100 / 100");
    for (const input of sliders) fireEvent.change(input, { target: { value: input.getAttribute("min") } });
    expect(screen.getByRole("status")).toHaveTextContent("0 / 100");
  });
  it("filters the sample records locally", () => {
    render(<MemoryDemo />);
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "DESKTOP" } });
    expect(screen.getByText(/one React view/)).toBeVisible();
    expect(screen.queryByText("Storage")).toBeNull();
    fireEvent.change(search, { target: { value: "unknown search" } });
    expect(screen.getByText(/No sample notes match/)).toBeVisible();
  });
  it("encodes the postcard body without sending anything", () => {
    render(<CTASection />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Hello & नमस्ते" } });
    const link = screen.getByRole("link", { name: /Open email app/ }) as HTMLAnchorElement;
    expect(new URL(link.href).searchParams.get("body")).toBe("Hello & नमस्ते");
  });
});
