import { createHash, timingSafeEqual } from "node:crypto";

const users = new Map([["sam", hash("correct horse")]]);

function hash(password: string): Buffer {
  return createHash("sha256").update(password).digest();
}

export function verifyPassword(user: string, password: string): boolean {
  const known = users.get(user);
  return known !== undefined && timingSafeEqual(known, hash(password));
}
