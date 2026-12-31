import crypto from "crypto";
import { revalidatePath } from "next/cache";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET?.trim();
  if (!expected) {
    return Response.json(
      { ok: false, error: "REVALIDATE_SECRET is not configured." },
      { status: 503 }
    );
  }

  const provided = request.headers.get("x-revalidate-secret")?.trim() || "";
  if (!provided || !safeEqual(provided, expected)) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { paths?: string[] } = {};
  try {
    body = (await request.json()) as { paths?: string[] };
  } catch {
    body = {};
  }

  const requestedPaths = Array.isArray(body.paths) ? body.paths : [];
  const defaultPaths = ["/", "/blog", "/projects"];
  const pathsToRevalidate = Array.from(
    new Set(
      [...defaultPaths, ...requestedPaths].filter(
        (p) => typeof p === "string" && p.startsWith("/") && !p.startsWith("//")
      )
    )
  ).slice(0, 20);

  for (const path of pathsToRevalidate) {
    revalidatePath(path);
  }

  return Response.json({ ok: true, revalidated: pathsToRevalidate });
}
