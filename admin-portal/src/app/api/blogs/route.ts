import { isAdminAuthenticated } from "../../../lib/adminAuth";
import {
  getStorageBackend,
  listBlogPosts,
  saveBlogPost,
  validateBlogInput,
} from "../../../lib/contentStore";
import { triggerPublicSiteRevalidate } from "../../../lib/publicSiteSync";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const posts = await listBlogPosts({ includeDrafts: true });
  return Response.json({ ok: true, backend: getStorageBackend(), posts });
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
    const post = validateBlogInput(body);
    const saved = await saveBlogPost(post);
    await triggerPublicSiteRevalidate(["/", "/blog", `/blog/${saved.slug}`]);
    return Response.json({ ok: true, post: saved }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not save blog post.";
    return Response.json({ ok: false, error: message }, { status: 400 });
  }
}
