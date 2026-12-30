import { verifyPassword } from "./auth.ts";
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
    if (typeof text !== "string" || !text.trim())
      return Response.json({ error: "A note needs some text" }, { status: 400 });
    return Response.json(addNote(owner, text), { status: 201 });
  }
  const page = Number(url.searchParams.get("page") ?? 1);
  return Response.json(paginate(listNotes(owner), page));
}

async function login(req: Request): Promise<Response> {
  const { user, password } = await req.json();
  if (!verifyPassword(user, password)) {
    return Response.json({ error: "Wrong name or password" }, { status: 401 });
  }
  return Response.json({ user });
}
