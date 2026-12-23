import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { departures } from "../../trek";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return new Response(null, { status: 415 });
  }
  const body = await request.json().catch(() => null);
  const { date, name, email, people } = body ?? {};
  const trimmedEmail = typeof email === "string" ? email.trim() : "";
  if (
    !departures.some((d) => d.id === date) ||
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 100 ||
    !trimmedEmail ||
    trimmedEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
    !Number.isInteger(people) ||
    people < 1 ||
    people > 8
  ) {
    return Response.json(
      { error: "Check your name, email, departure and group size." },
      { status: 400 },
    );
  }
  const id = crypto.randomUUID();
  const payload = JSON.stringify({
    id,
    date,
    name: name.trim(),
    email: trimmedEmail,
    people,
    createdAt: new Date().toISOString(),
  });
  const folder = process.env.VERCEL
    ? join(tmpdir(), "fieldline-enquiries")
    : join(process.cwd(), ".data", "enquiries");
  await mkdir(folder, { recursive: true, mode: 0o700 });
  await writeFile(join(folder, id + ".json"), payload, { flag: "wx", mode: 0o600 });
  return Response.json({ id }, { status: 201 });
}
