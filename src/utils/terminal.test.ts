import test from "node:test";
import assert from "node:assert/strict";
import { executeTerminalCommand } from "./terminal.ts";

test("executeTerminalCommand returns help info", () => {
  const result = executeTerminalCommand("help");
  assert.ok(result.output.length > 3);
  assert.ok(result.output.some((line) => line.includes("projects")));
});

test("executeTerminalCommand executes whoami correctly", () => {
  const result = executeTerminalCommand("whoami");
  assert.ok(result.output.some((line) => line.includes("Srivathsan V")));
});

test("executeTerminalCommand projects lists DOSTATOK live URL, PCBMS O Grade, and Classory as Work in Progress", () => {
  const result = executeTerminalCommand("projects");
  const joined = result.output.join("\n");
  assert.ok(joined.includes("PCBMS"));
  assert.ok(joined.includes("O Grade"));
  assert.ok(joined.includes("DOSTATOK"));
  assert.ok(joined.includes("https://dostatok.vercel.app/"));
  assert.ok(joined.includes("Sole Developer"));
  assert.ok(joined.includes("Classory"));
  assert.ok(joined.includes("Work in Progress"));
});

test("executeTerminalCommand skills includes TypeScript, SQLite, JDBC, REST APIs, Render and excludes Docker", () => {
  const result = executeTerminalCommand("skills");
  const joined = result.output.join("\n");
  assert.ok(joined.includes("TypeScript"));
  assert.ok(joined.includes("SQLite"));
  assert.ok(joined.includes("JDBC"));
  assert.ok(joined.includes("REST APIs"));
  assert.ok(joined.includes("Render"));
  assert.equal(joined.includes("Docker"), false);
});

test("executeTerminalCommand handles case insensitivity and whitespace", () => {
  const result = executeTerminalCommand("  cONtAcT  ");
  assert.ok(result.output.some((line) => line.includes("srivathsan026@gmail.com")));
});

test("executeTerminalCommand handles clear command", () => {
  const result = executeTerminalCommand("clear");
  assert.equal(result.clear, true);
  assert.equal(result.output.length, 0);
});

test("executeTerminalCommand returns informative message for unknown input", () => {
  const result = executeTerminalCommand("randomxyz");
  assert.ok(result.output.some((line) => line.includes("Command not recognized")));
});
