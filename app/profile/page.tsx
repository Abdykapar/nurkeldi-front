import Footer from "@/components/Footer";
import ProfileGate from "@/components/profile/ProfileGate";
import { getWebsiteHome } from "@/services/website.service";

// User-specific, behind-auth page - never statically prerender it (the build
// environment can't reach the backend anyway, and the content shouldn't be
// cached across users).
export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const contact = await getWebsiteHome();

  return (
    <>
      <ProfileGate />
      <Footer data={contact} />
    </>
  );
}
