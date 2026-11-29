import assert from "node:assert/strict";
import { test } from "node:test";
import { parseCommand, stepHistory } from "./commands.ts";

test("parseCommand", () => {
  assert.equal(parseCommand("  WhoAmI "), "whoami");
  assert.equal(parseCommand("ls projects"), "projects");
  assert.equal(parseCommand("   "), null);
  assert.equal(parseCommand("rm -rf /"), "unknown");
  assert.equal(parseCommand("toString"), "unknown");
});

test("stepHistory stays within bounds", () => {
  assert.equal(stepHistory(2, 0, -1), 0);
  assert.equal(stepHistory(2, 2, -1), 1);
  assert.equal(stepHistory(2, 2, 1), 2);
  assert.equal(stepHistory(0, 0, -1), 0);
});
