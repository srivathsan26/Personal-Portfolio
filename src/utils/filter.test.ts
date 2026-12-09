import test from "node:test";
import assert from "node:assert/strict";
import { filterSkills, formatClipboardFeedback } from "./filter.ts";
import type { SkillItem } from "../data/skills.ts";

const SAMPLE_SKILLS: SkillItem[] = [
  {
    name: "React",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Used in projects",
    note: "Modern component architecture",
  },
  {
    name: "Django",
    category: "backend",
    categoryLabel: "Backend & Systems",
    status: "Used in projects",
    note: "REST APIs in Python",
  },
  {
    name: "MySQL",
    category: "databases",
    categoryLabel: "Databases",
    status: "Used in projects",
    note: "Relational modeling",
  },
];

test("filterSkills returns all skills when category is 'all' and query is empty", () => {
  const result = filterSkills(SAMPLE_SKILLS, "all", "");
  assert.equal(result.length, 3);
});

test("filterSkills filters accurately by category", () => {
  const result = filterSkills(SAMPLE_SKILLS, "frontend", "");
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "React");
});

test("filterSkills filters accurately by search query across name, note and status", () => {
  const result = filterSkills(SAMPLE_SKILLS, "all", "python");
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "Django");
});

test("formatClipboardFeedback outputs polite user feedback", () => {
  const ok = formatClipboardFeedback(true, "test@email.com");
  assert.ok(ok.includes("Copied"));
  const err = formatClipboardFeedback(false, "test@email.com");
  assert.ok(err.includes("Unable to auto-copy"));
});
