import { isAdminAuthenticated } from "../../../lib/adminAuth";
import { listRecentEnquiries } from "../../../lib/contentStore";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = await listRecentEnquiries(50);
  return Response.json({ ok: true, enquiries });
}
