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
