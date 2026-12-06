import { describe, expect, it } from "vitest";

import { codingProfiles, contact, education, projects, skills } from "@/content/portfolio";

describe("portfolio content stays honest", () => {
  it("lists exactly the five skills at the stated levels", () => {
    const levels = Object.fromEntries(skills.map((s) => [s.name, s.level]));
    expect(levels).toEqual({
      HTML: "Basics",
      CSS: "Basics",
      Python: "Working knowledge",
      Java: "Basics",
      MySQL: "Working knowledge",
    });
  });

  it("has no fabricated projects", () => {
    expect(projects).toHaveLength(0);
  });

  it("has no invented coding profile links", () => {
    expect(codingProfiles.map((p) => p.platform)).toEqual(["GitHub", "LeetCode", "HackerRank", "CodeChef"]);
    expect(codingProfiles.every((p) => p.url === null)).toBe(true);
  });

  it("uses the supplied email and phone, and no invented LinkedIn", () => {
    expect(contact.email).toBe("userexists964@gmail.com");
    expect(contact.phone?.tel).toBe("+919121979992");
    expect(contact.linkedin).toBeNull();
  });

  it("shows the 2025–2029 B.Tech timeline", () => {
    expect(education.startYear).toBe(2025);
    expect(education.endYear).toBe(2029);
  });
});
