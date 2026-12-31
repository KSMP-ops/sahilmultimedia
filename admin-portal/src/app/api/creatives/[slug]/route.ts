import { isAdminAuthenticated } from "../../../../lib/adminAuth";
import {
  deleteCreative,
  getCreativeBySlug,
  isValidSlug,
  saveCreative,
  validateCreativeInput,
} from "../../../../lib/contentStore";
import { triggerPublicSiteRevalidate } from "../../../../lib/publicSiteSync";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return Response.json({ ok: false, error: "Invalid slug." }, { status: 400 });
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
    const existing = await getCreativeBySlug(slug, { includeDrafts: true });
    const creative = validateCreativeInput(
      { ...existing, ...body, createdAt: existing?.createdAt },
      slug
    );
    const saved = await saveCreative(creative);
    await triggerPublicSiteRevalidate(["/", "/projects"]);
    return Response.json({ ok: true, creative: saved });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not update creative/project.";
    return Response.json({ ok: false, error: message }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return Response.json({ ok: false, error: "Invalid slug." }, { status: 400 });
  }

  try {
    await deleteCreative(slug);
    await triggerPublicSiteRevalidate(["/", "/projects"]);
    return Response.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not delete creative/project.";
    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}
