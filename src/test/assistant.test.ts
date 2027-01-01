import { describe, expect, it } from "vitest";
import { respond, tour } from "../assistant";
import { projects, projectPath } from "../portfolio";

describe("portfolio assistant", () => {
  it.each([
    ["Give me a tour", "tour"],
    ["टूर दिखाओ", "tour"],
    ["Open passport", "passport"],
    ["पासपोर्ट खोलो", "passport"],
    ["Play WordBlitz", "game"],
    ["गेम खेलो", "game"],
  ])("Pip performs %s", (request, action) => {
    expect(respond(request, "en").action).toBe(action);
    expect(respond(request, "hi").action).toBe(action);
  });

  it("introduces Priyanshu, explains WordBlitz and performs gestures", () => {
    expect(respond("Introduce Priyanshu", "en").text).toContain("Priyanshu Ojha");
    expect(respond("परिचय", "hi").text).toContain("प्रियांशु");
    expect(respond("What is WordBlitz?", "en").action).toBeUndefined();
    expect(respond("Dance", "en").gesture).toBe("dance");
    expect(respond("हाथ हिलाओ", "hi").gesture).toBe("wave");
    expect(tour.map((s) => s.id)).toEqual(["home", "projects", "about", "expertise", "contact"]);
  });

  it.each(projects)("answers about $title and only navigates on request", (project) => {
    const href = projectPath(project);
    expect(respond("What is " + project.title + "?", "en")).toMatchObject({
      href,
      go: false,
      text: project.summary,
    });
    expect(respond("Open " + project.title, "en")).toMatchObject({ href, go: true });
    expect(respond("What tech stack does " + project.title + " use?", "en").text).toContain(
      project.stack.join(", "),
    );
  });

  it.each([
    ["Show me your work", "/#projects"],
    ["Open résumé", "/resume/"],
    ["Go to contact", "/#contact"],
    ["Show skills", "/#expertise"],
    ["Take me home", "/#home"],
    ["Open word blitz", "/projects/wordblitz/"],
    ["Show about", "/#about"],
  ])("navigates on %s", (text, href) => {
    expect(respond(text, "en")).toMatchObject({ href, go: true });
  });

  it.each([
    ["प्रोजेक्ट दिखाओ", "/#projects"],
    ["रिज़्यूमे खोलो", "/resume/"],
    ["रिज्यूमे खोलो", "/resume/"],
    ["नेत्र खोलो", "/projects/netra-platform/"],
    ["वर्ड ब्लिट्ज़ दिखाओ", "/projects/wordblitz/"],
    ["सिविक कनेक्ट दिखाओ", "/projects/civicconnect/"],
  ])("navigates on %s in Hindi", (text, href) => {
    expect(respond(text, "hi")).toMatchObject({ href, go: true });
  });

  it("answers in Hindi and handles unknown requests without navigating", () => {
    expect(respond("एग्रीशील्ड क्या है?", "hi").text).toContain("फसलों");
    expect(respond("What is the weather?", "en").href).toBeUndefined();
    expect(respond("क्या समय हुआ?", "hi").href).toBeUndefined();
  });
});
