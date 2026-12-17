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

test("login is blocked after 5 wrong passwords", async () => {
  const login = (password: string) => {
    const body = JSON.stringify({ user: "kim", password });
    return handle(new Request("http://x/login", { method: "POST", body }));
  };
  for (let i = 0; i < 5; i++) assert.equal((await login("nope")).status, 401);
  const blocked = await login("nope");
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get("Retry-After")) > 0);
});
