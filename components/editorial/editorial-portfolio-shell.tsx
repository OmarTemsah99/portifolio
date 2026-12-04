import { EditorialCareer } from "@/components/editorial/editorial-career"
import { EditorialContact } from "@/components/editorial/editorial-contact"
import { EditorialFilmstrip } from "@/components/editorial/editorial-filmstrip"
import { EditorialHeader } from "@/components/editorial/editorial-header"
import { EditorialHero } from "@/components/editorial/editorial-hero"
import { EditorialInversionSkills } from "@/components/editorial/editorial-inversion-skills"
import { EditorialManifesto } from "@/components/editorial/editorial-manifesto"
import { LenisProvider } from "@/components/editorial/lenis-provider"
import { MagneticCursor } from "@/components/editorial/magnetic-cursor"
import { OttPreloader } from "@/components/editorial/ott-preloader"

export function EditorialPortfolioShell() {
  return (
    <LenisProvider>
      <div className="relative flex min-h-svh flex-col bg-background text-foreground">
        <OttPreloader />
        <MagneticCursor />
        <EditorialHeader />
        <main id="main-content" className="flex-1">
          <EditorialHero />
          <EditorialManifesto />
          <EditorialCareer />
          <EditorialFilmstrip />
          <EditorialInversionSkills />
          <EditorialContact />
        </main>
      </div>
    </LenisProvider>
  )
}
