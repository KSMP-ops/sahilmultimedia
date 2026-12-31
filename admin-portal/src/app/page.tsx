import AdminDashboard from "../components/AdminDashboard";
import AdminLoginForm from "../components/AdminLoginForm";
import { isAdminAuthenticated, isAdminConfigured } from "../lib/adminAuth";
import {
  getStorageBackend,
  listBlogPosts,
  listCreatives,
  listRecentEnquiries,
} from "../lib/contentStore";
import { getPublicSiteUrl } from "../lib/publicSiteSync";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const configured = isAdminConfigured();
  const authenticated = configured ? await isAdminAuthenticated() : false;

  if (!configured || !authenticated) {
    return (
      <main className="admin-page">
        <AdminLoginForm configured={configured} />
      </main>
    );
  }

  const [blogs, creatives, enquiries] = await Promise.all([
    listBlogPosts({ includeDrafts: true }),
    listCreatives({ includeDrafts: true }),
    listRecentEnquiries(50),
  ]);

  return (
    <main className="admin-page">
      <AdminDashboard
        initialBlogs={blogs}
        initialCreatives={creatives}
        initialEnquiries={enquiries}
        storageBackend={getStorageBackend()}
        publicSiteUrl={getPublicSiteUrl()}
      />
    </main>
  );
}
