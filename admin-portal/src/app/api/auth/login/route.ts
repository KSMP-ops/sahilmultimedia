import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminCookieOptions,
  isAdminAuthenticated,
  isAdminConfigured,
  verifyAdminPassword,
} from "../../../../lib/adminAuth";

export async function GET() {
  return Response.json({
    configured: isAdminConfigured(),
    authenticated: await isAdminAuthenticated(),
  });
}

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return Response.json(
      {
        ok: false,
        error:
          "ADMIN_PASSWORD is not configured yet. Add ADMIN_PASSWORD to .env.local or Vercel environment variables.",
      },
      { status: 503 }
    );
  }

  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyAdminPassword(password)) {
    return Response.json(
      { ok: false, error: "Incorrect admin password." },
      { status: 401 }
    );
  }

  const token = createSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());

  return Response.json({ ok: true });
}
