import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { handle } from "../src/routes.ts";
import { addNote, clearNotes } from "../src/store.ts";

beforeEach(() => clearNotes());

const get = (path: string) => handle(new Request(`http://x${path}`, { headers: { "x-user": "sam" } }));

test("lists the newest notes first", async () => {
  addNote("sam", "old", 1);
  addNote("sam", "new", 2);
  const { items } = await (await get("/notes")).json();
  assert.deepEqual(items.map((n: { text: string }) => n.text), ["new", "old"]);
});

test("login refuses a wrong password", async () => {
  const body = JSON.stringify({ user: "sam", password: "nope" });
  const res = await handle(new Request("http://x/login", { method: "POST", body }));
  assert.equal(res.status, 401);
});

test("refuses a note without text", async () => {
  const post = (text: unknown) =>
    handle(
      new Request("http://x/notes", { method: "POST", headers: { "x-user": "sam" }, body: JSON.stringify({ text }) }),
    );
  assert.equal((await post("   ")).status, 400);
  assert.equal((await post(42)).status, 400);
  assert.equal((await post("milk")).status, 201);
});
