import { getDatabase } from "../../../lib/mongodb";

export const dynamic = "force-dynamic";

function classifyMongoError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes("<db_password>") || message.includes("<password>")) {
    return "MONGODB_URI still contains <db_password> placeholder without MONGODB_PASSWORD set.";
  }
  if (/bad auth|authentication failed/i.test(message)) {
    return "Authentication failed. Check database username/password.";
  }
  if (/server selection timed out|timed out|ENOTFOUND|ECONNREFUSED/i.test(message)) {
    return "Connection timed out. Check MongoDB Atlas Network Access (0.0.0.0/0).";
  }
  return "Connection failed. Check Vercel runtime logs.";
}

export async function GET() {
  const rawUri = process.env.MONGODB_URI?.trim() || "";
  const mongoUriSet = Boolean(rawUri);
  const mongoPasswordSet = Boolean(process.env.MONGODB_PASSWORD?.trim());
  const dbNameSet = Boolean(process.env.MONGODB_DB?.trim());
  const hasPlaceholder =
    (rawUri.includes("<db_password>") || rawUri.includes("<password>")) &&
    !mongoPasswordSet;

  if (!mongoUriSet) {
    return Response.json({
      ok: false,
      mongoUriSet: false,
      mongoPasswordSet,
      dbNameSet,
      connected: false,
      reason: "MONGODB_URI is not set on this Vercel project.",
    });
  }

  if (hasPlaceholder) {
    return Response.json({
      ok: false,
      mongoUriSet: true,
      mongoPasswordSet: false,
      dbNameSet,
      connected: false,
      reason: "MONGODB_URI contains <db_password> placeholder and MONGODB_PASSWORD is missing.",
    });
  }

  try {
    const db = await getDatabase();
    const blogCol = process.env.MONGODB_BLOG_COLLECTION?.trim() || "blog_posts";
    const creativeCol = process.env.MONGODB_CREATIVES_COLLECTION?.trim() || "creatives";

    const [blogCount, publishedBlogCount, creativeCount, publishedCreativeCount] =
      await Promise.all([
        db.collection(blogCol).countDocuments(),
        db.collection(blogCol).countDocuments({ status: { $ne: "draft" } }),
        db.collection(creativeCol).countDocuments(),
        db.collection(creativeCol).countDocuments({ status: { $ne: "draft" } }),
      ]);

    return Response.json({
      ok: true,
      mongoUriSet: true,
      mongoPasswordSet,
      dbNameSet,
      connected: true,
      blogCount,
      publishedBlogCount,
      creativeCount,
      publishedCreativeCount,
    });
  } catch (error) {
    console.error("Health check MongoDB error:", error);
    return Response.json(
      {
        ok: false,
        mongoUriSet: true,
        mongoPasswordSet,
        dbNameSet,
        connected: false,
        reason: classifyMongoError(error),
      },
      { status: 500 }
    );
  }
}
