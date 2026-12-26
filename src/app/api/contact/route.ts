import type { ObjectId } from "mongodb";
import { Resend } from "resend";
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
  emailSent: boolean;
  createdAt: Date;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function cleanField(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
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

  const hasMongo = Boolean(process.env.MONGODB_URI?.trim());
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!hasMongo && !apiKey) {
    return Response.json({ ok: true, mode: "mailto_fallback" });
  }

  const collectionName =
    process.env.MONGODB_COLLECTION?.trim() || "enquiries";

  let savedToDb = false;
  let insertedId: ObjectId | null = null;
  let emailSent = false;

  if (hasMongo) {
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
        emailSent: false,
        createdAt: new Date(),
      };
      const result = await db
        .collection<ContactEnquiryDocument>(collectionName)
        .insertOne(doc);
      insertedId = result.insertedId;
      savedToDb = true;
    } catch (error) {
      console.error("MongoDB insert failed:", error);
    }
  }

  if (apiKey) {
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || "sales@sahilmultimedia.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "SAHIL Multimedia <onboarding@resend.dev>";

    try {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `New enquiry from ${name}${service ? ` — ${service}` : ""}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          phone ? `Phone: ${phone}` : null,
          company ? `Company / Website: ${company}` : null,
          service ? `Service: ${service}` : null,
          "",
          "Message:",
          message,
        ]
          .filter((line) => line !== null)
          .join("\n"),
        html: `
          <div style="font-family: Arial, sans-serif; color: #211a2c; line-height: 1.6;">
            <h2 style="color: #4a168f; margin-bottom: 16px;">New website enquiry</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
            ${company ? `<p><strong>Company / Website:</strong> ${escapeHtml(company)}</p>` : ""}
            ${service ? `<p><strong>Service:</strong> ${escapeHtml(service)}</p>` : ""}
            <hr style="border: 0; border-top: 1px solid #e7e0ef; margin: 20px 0;" />
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        `,
      });

      if (error) {
        console.error("Contact email failed:", error);
      } else {
        emailSent = true;
      }
    } catch (error) {
      console.error("Contact email failed:", error);
    }
  }

  if (savedToDb && emailSent && insertedId) {
    try {
      const db = await getDatabase();
      await db
        .collection<ContactEnquiryDocument>(collectionName)
        .updateOne({ _id: insertedId }, { $set: { emailSent: true } });
    } catch (error) {
      console.error("Failed to update emailSent flag in MongoDB:", error);
    }
  }

  if (!savedToDb && !emailSent) {
    return Response.json(
      {
        ok: false,
        error:
          "We could not send your message right now. Please email us directly at sales@sahilmultimedia.com.",
      },
      { status: 500 }
    );
  }

  return Response.json({
    ok: true,
    mode: "sent",
    savedToDb,
    emailSent,
  });
}
