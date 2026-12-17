import { createServer } from "node:http";
import { handle } from "./routes.ts";

createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const headers = new Headers(req.headers as Record<string, string>);
  const out = await handle(new Request(`http://localhost${req.url}`, { method: req.method, headers, body }));
  res.writeHead(out.status, Object.fromEntries(out.headers));
  res.end(await out.text());
}).listen(3000, () => console.log("http://localhost:3000"));
