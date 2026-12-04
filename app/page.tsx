import { EditorialPortfolioShell } from "@/components/editorial/editorial-portfolio-shell"
import { SITE } from "@/data/site"
import { SITE_URL } from "@/lib/site-url"

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE.name,
      alternateName: SITE.fullName,
      jobTitle: "Senior Frontend & Full-Stack Software Engineer",
      description: SITE.hero.lead,
      url: SITE_URL,
      email: `mailto:${SITE.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Cairo",
        addressCountry: "EG",
      },
      sameAs: [SITE.socials.github.href, SITE.socials.linkedin.href],
      alumniOf: SITE.about.education.map((edu) => ({
        "@type": "EducationalOrganization",
        name: edu.institution,
      })),
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "NestJS",
        "GraphQL",
        "PostgreSQL",
        "Prisma ORM",
        "Model Context Protocol (MCP)",
        "GSAP",
        "ESP32",
        "Embedded C/C++",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE.name} — ${SITE.role}`,
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
        }}
      />
      <EditorialPortfolioShell />
    </>
  )
}
