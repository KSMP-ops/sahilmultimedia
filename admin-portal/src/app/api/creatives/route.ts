import { isAdminAuthenticated } from "../../../lib/adminAuth";
import {
  getStorageBackend,
  listCreatives,
  saveCreative,
  validateCreativeInput,
} from "../../../lib/contentStore";
import { triggerPublicSiteRevalidate } from "../../../lib/publicSiteSync";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const creatives = await listCreatives({ includeDrafts: true });
  return Response.json({ ok: true, backend: getStorageBackend(), creatives });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  try {
    const creative = validateCreativeInput(body);
    const saved = await saveCreative(creative);
    await triggerPublicSiteRevalidate(["/", "/projects"]);
    return Response.json({ ok: true, creative: saved }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not save creative/project.";
    return Response.json({ ok: false, error: message }, { status: 400 });
  }
}
