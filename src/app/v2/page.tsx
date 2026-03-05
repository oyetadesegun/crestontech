import NavbarV2 from "@/src/components/v2/NavbarV2";
import HeroV2 from "@/src/components/v2/HeroV2";
import ServicesV2 from "@/src/components/v2/ServicesV2";
import ProjectsV2 from "@/src/components/v2/ProjectsV2";
import AboutV2 from "@/src/components/v2/AboutV2";
import ContactV2 from "@/src/components/v2/ContactV2";
import FooterV2 from "@/src/components/v2/FooterV2";

export default function PremiumLandingPage() {
  return (
    <div className="min-h-screen bg-[#06080A] text-white selection:bg-primary/30 selection:text-white">
      <NavbarV2 />
      <HeroV2 />
      <ServicesV2 />
      <ProjectsV2 />
      <AboutV2 />
      <ContactV2 />
      <FooterV2 /> 
    </div>
  );
}
