import { Hero } from "@/components/site/sections/hero";
import { About } from "@/components/site/sections/about";
import { Services } from "@/components/site/sections/services";
import { Industries } from "@/components/site/sections/industries";
import { Process } from "@/components/site/sections/process";
import { Projects } from "@/components/site/sections/projects";
import { Pricing } from "@/components/site/sections/pricing";
import { Faq } from "@/components/site/sections/faq";
import { Contact } from "@/components/site/sections/contact";
import { CtaBand } from "@/components/site/sections/cta-band";
import { siteConfig } from "@/lib/site";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.whatsappDisplay,
  areaServed: "Worldwide",
  availableLanguage: ["English"],
  serviceType: [
    "AI Agents",
    "Business Process Automation",
    "Custom Software Development",
    "AI Implementation",
    "SaaS Development",
    "AI Dashboards and Analytics",
    "Website and Application Development",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Workflow Automation",
    "Software Engineering",
    "Generative AI",
    "Data Dashboards",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Hero />
      <About />
      <Services />
      <Industries />
      <Process />
      <Projects />
      <Pricing />
      <Faq />
      <Contact />
      <CtaBand />
    </>
  );
}
