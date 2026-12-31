import { isAdminAuthenticated } from "../../../../lib/adminAuth";
import {
  deleteBlogPost,
  getBlogPost,
  isValidSlug,
  saveBlogPost,
  validateBlogInput,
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
    const existing = await getBlogPost(slug, { includeDrafts: true });
    const post = validateBlogInput(
      { ...existing, ...body, createdAt: existing?.createdAt },
      slug
    );
    const saved = await saveBlogPost(post);
    await triggerPublicSiteRevalidate(["/", "/blog", `/blog/${slug}`]);
    return Response.json({ ok: true, post: saved });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not update blog post.";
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
    await deleteBlogPost(slug);
    await triggerPublicSiteRevalidate(["/", "/blog", `/blog/${slug}`]);
    return Response.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not delete blog post.";
    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}
