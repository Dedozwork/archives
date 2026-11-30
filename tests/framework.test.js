import test from "node:test";
import assert from "node:assert";
import { reactive } from "../src/index.js";

test("reactive calls onChange when a value is set", () => {
  let calls = 0;
  const state = reactive({ count: 0 }, () => calls++);
  state.count = 5;
  assert.strictEqual(state.count, 5);
  assert.strictEqual(calls, 1);
});