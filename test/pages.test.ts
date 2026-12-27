import assert from "node:assert/strict";
import { test } from "node:test";
import { paginate } from "../src/pages.ts";

const list = (n: number) => Array.from({ length: n }, (_, i) => i);

test("a full last page is not followed by an empty one", () => {
  assert.equal(paginate(list(40), 1).pages, 2);
  assert.equal(paginate(list(41), 1).pages, 3);
  assert.equal(paginate(list(0), 1).pages, 1);
});

test("a page out of range shows the nearest real page", () => {
  assert.equal(paginate(list(40), 9).page, 2);
  assert.equal(paginate(list(40), 0).page, 1);
  assert.equal(paginate(list(40), Number.NaN).page, 1);
});
