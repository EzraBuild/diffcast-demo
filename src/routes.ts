import { verifyPassword } from "./auth.ts";
import { clearFailures, recordFailure, waitTime } from "./limiter.ts";
import { paginate } from "./pages.ts";
import { addNote, listNotes } from "./store.ts";

export async function handle(req: Request): Promise<Response> {
  const url = new URL(req.url);
  if (req.method === "POST" && url.pathname === "/login") return login(req);
  const owner = req.headers.get("x-user") ?? "";
  if (!owner) return Response.json({ error: "Not signed in" }, { status: 401 });
  if (url.pathname !== "/notes") return Response.json({ error: "Not found" }, { status: 404 });
  if (req.method === "POST") {
    const { text } = await req.json();
    return Response.json(addNote(owner, text), { status: 201 });
  }
  const page = Number(url.searchParams.get("page") ?? 1);
  return Response.json(paginate(listNotes(owner), page));
}

async function login(req: Request): Promise<Response> {
  const { user, password } = await req.json();
  const wait = waitTime(user);
  if (wait > 0) {
    const headers = { "Retry-After": String(wait) };
    return Response.json({ error: "Too many attempts" }, { status: 429, headers });
  }
  if (!verifyPassword(user, password)) {
    recordFailure(user);
    return Response.json({ error: "Wrong name or password" }, { status: 401 });
  }
  clearFailures(user);
  return Response.json({ user });
}
