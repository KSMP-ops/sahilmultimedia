import { getDatabase } from "../../../lib/mongodb";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
  website?: string;
}

interface ContactEnquiryDocument {
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  status: "new";
  createdAt: Date;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanField(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function describeMongoError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes("<db_password>") || message.includes("<password>")) {
    return "Database password placeholder is still set in MONGODB_URI.";
  }
  if (/bad auth|authentication failed/i.test(message)) {
    return "Database authentication failed. Check MONGODB_URI / MONGODB_PASSWORD.";
  }
  if (/server selection timed out|timed out|ENOTFOUND|ECONNREFUSED/i.test(message)) {
    return "Could not reach MongoDB Atlas. Check Network Access (allow 0.0.0.0/0).";
  }
  return "We could not save your message right now. Please email us directly at sales@sahilmultimedia.com.";
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Quietly ignore obvious bot submissions via hidden honeypot field
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return Response.json({ ok: true, mode: "sent" });
  }

  const name = cleanField(body.name, 120);
  const email = cleanField(body.email, 254);
  const phone = cleanField(body.phone, 40);
  const company = cleanField(body.company, 200);
  const service = cleanField(body.service, 120);
  const message = cleanField(body.message, 5000);

  if (name.length < 2) {
    return Response.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return Response.json(
      { ok: false, error: "Please tell us a little more about your project." },
      { status: 400 }
    );
  }

  if (!process.env.MONGODB_URI?.trim()) {
    return Response.json({ ok: true, mode: "mailto_fallback" });
  }

  const collectionName =
    process.env.MONGODB_COLLECTION?.trim() || "enquiries";

  try {
    const db = await getDatabase();
    const doc: ContactEnquiryDocument = {
      name,
      email,
      phone: phone || null,
      company: company || null,
      service: service || null,
      message,
      status: "new",
      createdAt: new Date(),
    };
    await db.collection<ContactEnquiryDocument>(collectionName).insertOne(doc);

    return Response.json({
      ok: true,
      mode: "sent",
      savedToDb: true,
    });
  } catch (error) {
    console.error("MongoDB insert failed:", error);
    return Response.json(
      {
        ok: false,
        error: describeMongoError(error),
      },
      { status: 500 }
    );
  }
}
