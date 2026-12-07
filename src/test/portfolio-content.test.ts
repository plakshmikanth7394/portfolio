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

  it("links only the coding profiles that were actually supplied", () => {
    expect(codingProfiles.map((p) => p.platform)).toEqual(["GitHub", "LeetCode", "HackerRank", "CodeChef"]);
    const urls = Object.fromEntries(codingProfiles.map((p) => [p.platform, p.url]));
    expect(urls).toEqual({
      GitHub: "https://github.com/plakshmikanth7394",
      LeetCode: null,
      HackerRank: null,
      CodeChef: null,
    });
  });

  it("uses the supplied email, phone and LinkedIn", () => {
    expect(contact.email).toBe("plakshmikanth7394@gmail.com");
    expect(contact.phone?.tel).toBe("+919121979992");
    expect(contact.linkedin).toBe("https://www.linkedin.com/in/lakshmikanth-pullagura-a14057427");
  });

  it("shows the 2025–2029 B.Tech timeline", () => {
    expect(education.startYear).toBe(2025);
    expect(education.endYear).toBe(2029);
  });
});
