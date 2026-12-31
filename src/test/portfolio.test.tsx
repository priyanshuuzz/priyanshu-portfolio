import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { getPage, profile, projectPath, projects, questions, repo } from "../portfolio";
import App from "../App";

function staticPage(path: string) {
  const doc = document.createElement("div");
  doc.innerHTML = renderToString(<App pathname={path} />);
  return doc;
}

describe("Portfolio before hydration", () => {
  it("links every navigation item to an existing section", () => {
    const doc = staticPage("/");
    expect(doc.querySelectorAll("h1")).toHaveLength(1);
    expect(doc.querySelector("h1").textContent).toContain(profile.name);
    for (const link of doc.querySelectorAll('a[href^="#"]')) {
      const target = link.getAttribute("href");
      expect(target).not.toBe("#");
      expect(doc.querySelector(target)).toBeTruthy();
    }
    expect(doc.querySelectorAll("details")).toHaveLength(questions.length);
    for (const [, answer] of questions) expect(doc.textContent).toContain(answer);
  });

  it.each(projects)("has a discoverable page and a source link for $title", project => {
    const path = projectPath(project);
    expect(staticPage("/").querySelector('a[href="' + path + '"]')).toBeTruthy();
    const doc = staticPage(path);
    expect(doc.querySelector("h1").textContent).toBe(project.title);
    expect(doc.textContent).toContain(project.solution);
    expect(doc.querySelector('a[href="' + repo(project) + '"]')).toBeTruthy();
    expect(getPage(path.slice(0,-1)).url).toBe(getPage(path).url);
  });

  it("includes contact information and project names on the résumé", () => {
    const doc = staticPage("/resume/");
    expect(doc.textContent).toContain(profile.email);
    projects.forEach(project => expect(doc.textContent).toContain(project.title));
  });

  it("gives every page a distinct title and handles unknown projects", () => {
    const routes = ["/", "/resume/", ...projects.map(projectPath)];
    expect(new Set(routes.map(path => getPage(path).title)).size).toBe(routes.length);
    expect(getPage("/projects/unknown/").missing).toBe(true);
    expect(staticPage("/nothing-here/").querySelector("h1").textContent).toBe("Page not found");
  });
});
