import { MotionConfig } from "framer-motion";
import { PublicRouteMetadata } from "@/components/seo/PublicRouteMetadata";
// Public Layout Component
// Wraps all public-facing pages with NESAHeader and MobileBottomNav

import { ReactNode } from "react";
import { NESAHeader } from "@/components/nesa/NESAHeader";
import { NESAFooter } from "@/components/nesa/NESAFooter";
import { PageFAQSection, FloatingFAQButton } from "@/components/nesa/PageFAQ";
import { SiteClosingBand } from "@/components/nesa/SiteWideContent2026";
import { TrustSpine } from "@/components/trust/TrustSpine";
import { ExploreNomineesCTA } from "@/components/nominees/ExploreNomineesCTA";
import { MobileBottomActions } from "@/components/navigation/MobileBottomActions";
import { useLocation } from "react-router-dom";


interface PublicLayoutProps {
  children: ReactNode;
  showFooter?: boolean;
  /** Set false to suppress the auto-injected page FAQ section above the footer */
  showFAQ?: boolean;
  /** Set false to suppress the site-wide Trust Spine strip above the footer */
  showTrustSpine?: boolean;
  /** Trust Spine variant — defaults to "compact" */
  trustSpineVariant?: "full" | "compact" | "alignment" | "governance";
  /** Set false to suppress the global "Explore Existing Nominees" CTA above the footer */
  showExploreNomineesCTA?: boolean;
}


export function PublicLayout({
  children,
  showFooter = true,
  showFAQ = true,
  showTrustSpine = true,
  trustSpineVariant = "compact",
  showExploreNomineesCTA = true,
}: PublicLayoutProps) {
  const { pathname } = useLocation();
  // Hide the global CTA on directory/profile surfaces where it would be redundant
  const onNomineesSurface = pathname.startsWith("/nominees");
  const showCTA = showExploreNomineesCTA && !onNomineesSurface;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-charcoal flex flex-col">
      <PublicRouteMetadata layout />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-charcoal focus:px-4 focus:py-3 focus:text-ivory">
        Skip to main content
      </a>
      <NESAHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 pb-16" style={{ paddingTop: "var(--nesa-header-height, 120px)" }}>
        {children}
      </main>
      {showCTA && (
        <div className="container mx-auto max-w-6xl px-4 pb-8">
          <ExploreNomineesCTA />
        </div>
      )}
      {showTrustSpine && <TrustSpine variant={trustSpineVariant} />}
      {showFAQ && <PageFAQSection />}
      <SiteClosingBand />
      {showFooter && <NESAFooter />}
      <FloatingFAQButton />
      <MobileBottomActions />
      </div>
    </MotionConfig>
  );
}


export default PublicLayout;
