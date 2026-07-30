import Footer from "@/components/Footer";
import ProfileGate from "@/components/profile/ProfileGate";
import { getWebsiteHome } from "@/services/website.service";

export default async function ProfilePage() {
  const contact = await getWebsiteHome();

  return (
    <>
      <ProfileGate />
      <Footer data={contact} />
    </>
  );
}
