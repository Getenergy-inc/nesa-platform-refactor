// NESA-Africa SiteHeader — single canonical public header.
// Shared public navigation, programme notice, nomination and account controls.
// Shared data source: src/config/siteNavigation.ts (desktop + mobile drawer).

import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { LanguageSwitcher } from "@/components/i18n";
import { SITE_NAV, MOBILE_SITE_NAV, PRIMARY_NAV_VISIBLE_XL, SIGN_IN_WORKSPACES, UTILITY_NAV, type NavItem, type NavChild, type NavSection } from "@/config/siteNavigation";
import { PROGRAMME, PUBLICATION_PENDING } from "@/config/programme";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CURRENT_PHASE, NOMINATE_CTA } from "@/config/campaignPhase";
import { trackNav } from "@/lib/analytics";
import { AnnouncementBar } from "@/components/navigation/AnnouncementBar";
import { EducationEnablersMegaMenu } from "@/components/navigation/EducationEnablersMegaMenu";
import { NavSearch } from "@/components/navigation/NavSearch";
import { AccountMenu } from "@/components/navigation/AccountMenu";
import { MOBILE_MENU_OPEN_EVENT } from "@/components/navigation/MobileBottomActions";
import { NESALogo } from "@/components/nesa/NESALogo";
import { useTranslation } from "react-i18next";

function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-gold focus:text-charcoal focus:rounded-md focus:font-semibold"
    >
      Skip to main content
    </a>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  const bare = href.split("#")[0].split("?")[0];
  return pathname === bare || pathname.startsWith(bare + "/");
}

function BrandBlock() {
  return (
    <Link to="/" className="flex items-center shrink-0 group">
      <span className="sr-only">NESA-Africa</span>
      <NESALogo variant="header" size="md" showTagline />
    </Link>
  );
}

/* ------------------------- Desktop dropdown panels ------------------------ */

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal";

function DropdownSimple({ item }: { item: NavItem }) {
  const location = useLocation();
  const { t } = useTranslation("pages");
  const wide = !!(item.panelHeading || item.panelFooter);
  return (
    <div className={cn(wide ? "w-[340px]" : "w-[300px]", "bg-charcoal border border-gold/20")}>
      {item.panelHeading && (
        <div className="px-3 pt-3 pb-2 border-b border-gold/15">
          <p className="text-sm font-semibold text-gold leading-tight">{item.panelHeading}</p>
          {item.panelSubheading && (
            <p className="mt-1 text-[11px] text-white/60 leading-snug">{item.panelSubheading}</p>
          )}
        </div>
      )}
      {item.headingLink && (
        <div className="px-3 pt-3 pb-2 border-b border-gold/15">
          <MenubarItem asChild>
            <Link to={item.href} className={cn("block rounded-md text-sm font-semibold text-gold leading-tight hover:underline", FOCUS_RING)}>
              {item.label}
            </Link>
          </MenubarItem>
        </div>
      )}
      <ul className="grid gap-1 p-2">
        {!item.headingLink && !item.children?.some((c) => c.href === item.href) && (
          <li>
            <MenubarItem asChild>
              <Link to={item.href} className={cn("block px-3 py-2 rounded-md text-sm font-semibold text-gold/90 hover:bg-gold/10 focus:bg-gold/10", FOCUS_RING)}>
                {t(`navigation.labels.${item.label}`, item.label)} {t("navigation.overview", "overview")}
              </Link>
            </MenubarItem>
          </li>
        )}
        {item.children?.map((c) => {
          const active = isActive(location.pathname, c.href);
          return (
            <li key={c.href}>
              <MenubarItem asChild>
                <Link
                  to={c.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() =>
                    trackNav("dropdown_item_click", {
                      parent: item.label,
                      label: c.label,
                      href: c.href,
                      section: item.analyticsId,
                      device: "desktop",
                    })
                  }
                  className={cn(
                    "block px-3 py-2 rounded-md text-sm hover:text-gold hover:bg-gold/10 focus:bg-gold/10 focus:text-gold",
                    FOCUS_RING,
                    active ? "text-gold bg-gold/10" : "text-white/85",
                  )}
                >
                  {t(`navigation.labels.${c.label}`, c.label)}
                </Link>
              </MenubarItem>
            </li>
          );
        })}
      </ul>
      {item.panelFooter && (
        <div className="px-3 pb-3 pt-2 border-t border-gold/15">
          <p className="text-[11px] text-white/60">{item.panelFooter.note}</p>
          <MenubarItem asChild>
            <Link
              to={item.panelFooter.ctaHref}
              onClick={() =>
                trackNav("dropdown_cta_click", {
                      parent: item.label,
                      label: item.panelFooter?.ctaLabel,
                      href: item.panelFooter?.ctaHref,
                  section: item.analyticsId,
                  device: "desktop",
                })
              }
              className={cn(
                "mt-2 block rounded-md bg-gold/15 px-3 py-2 text-sm font-semibold text-gold hover:bg-gold/25",
                FOCUS_RING,
              )}
            >
              {item.panelFooter.ctaLabel}
            </Link>
          </MenubarItem>
        </div>
      )}
    </div>
  );
}

function DropdownSectioned({ item }: { item: NavItem }) {
  const location = useLocation();
  const { t } = useTranslation("pages");
  const sections = item.sections ?? [];
  const cols = sections.length;
  const widthCls =
    cols >= 4
      ? "w-[min(98vw,1120px)]"
      : cols === 3
        ? "w-[min(96vw,880px)]"
        : cols === 2
          ? "w-[min(96vw,640px)]"
          : "w-[380px]";
  return (
    <div className={cn(widthCls, "bg-charcoal border border-gold/20 p-4")}>
      <div
        className={cn(
          "grid gap-4",
          cols >= 4
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
            : cols === 3
              ? "grid-cols-1 md:grid-cols-3"
              : cols === 2
                ? "grid-cols-1 md:grid-cols-2"
                : "grid-cols-1",
        )}
      >
        {sections.map((sec: NavSection) => (
          <div key={sec.title}>
            <h3 className="text-[11px] uppercase tracking-wider text-gold/80 font-semibold mb-2 px-2">
              {sec.title}
            </h3>
            <ul className="space-y-0.5">
              {sec.items.map((c: NavChild) => {
                const active = isActive(location.pathname, c.href);
                return (
                  <li key={c.href}>
                    <MenubarItem asChild>
                      <Link
                        to={c.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() =>
                          trackNav("dropdown_item_click", {
                            parent: item.label,
                            section: sec.title,
                            label: c.label,
                            href: c.href,
                            device: "desktop",
                          })
                        }
                        className={cn(
                          "block px-2 py-1.5 rounded text-[13px] leading-snug hover:text-gold hover:bg-gold/10 focus:bg-gold/10 focus:text-gold",
                          FOCUS_RING,
                          active ? "text-gold bg-gold/10" : "text-white/85",
                        )}
                      >
                        {c.label}
                      </Link>
                    </MenubarItem>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function DesktopNav() {
  const location = useLocation();
  const { t } = useTranslation("pages");
  const [value, setValue] = useState("");

  useEffect(() => { setValue(""); }, [location.pathname, location.hash]);

  const triggerCls = (active: boolean) => cn(
    "px-2 2xl:px-2.5 py-2 text-[13px] 2xl:text-sm font-medium rounded-md transition-colors whitespace-nowrap",
    FOCUS_RING,
    active ? "text-gold bg-gold/10" : "text-white/85 hover:text-gold hover:bg-gold/5",
  );

  return (
    <nav className="hidden xl:flex flex-1 min-w-0 justify-center" aria-label={t("navigation.primary", "Primary")}>
      <Menubar value={value} onValueChange={setValue} loop className="h-auto border-0 bg-transparent p-0 space-x-0">
        {SITE_NAV.slice(0, PRIMARY_NAV_VISIBLE_XL).map((item) => {
          const hasPanel = !!(item.children || item.sections || item.megaMenu);
          if (!hasPanel) {
            const active = isActive(location.pathname, item.href);
            return (
              <MenubarMenu key={item.href} value={item.href}>
                <MenubarTrigger asChild className={triggerCls(active)}>
                  <Link to={item.href} data-preserve-nomination-route={item.href === "/nominate" ? "true" : undefined} aria-current={active ? "page" : undefined}>
                    {t(`navigation.labels.${item.label}`, item.label)}
                  </Link>
                </MenubarTrigger>
              </MenubarMenu>
            );
          }
          return (
            <MenubarMenu key={item.href} value={item.href}>
              <MenubarTrigger className={cn(triggerCls(isActive(location.pathname, item.href)),
                "bg-transparent focus:bg-gold/10 focus:text-gold data-[state=open]:bg-gold/10 data-[state=open]:text-gold")}
                onClick={() => trackNav("dropdown_open", { label: item.label, section: item.analyticsId, device: "desktop" })}>
                {t(`navigation.labels.${item.shortLabel ?? item.label}`, item.shortLabel ?? item.label)}
                <ChevronDown className="ml-1 h-3 w-3" aria-hidden />
              </MenubarTrigger>
              <MenubarContent alignOffset={0} sideOffset={6} className="min-w-0 p-0 border-gold/20 bg-charcoal text-foreground">
                {item.megaMenu === "education-enablers" ? <EducationEnablersMegaMenu />
                  : item.sections ? <DropdownSectioned item={item} /> : <DropdownSimple item={item} />}
              </MenubarContent>
            </MenubarMenu>
          );
        })}
        <MenubarMenu value="more-public-nav">
          <MenubarTrigger className={triggerCls(SITE_NAV.slice(PRIMARY_NAV_VISIBLE_XL).some((item) => isActive(location.pathname, item.href)))}>
            More <ChevronDown className="ml-1 h-3 w-3" aria-hidden />
          </MenubarTrigger>
          <MenubarContent className="border-gold/20 bg-charcoal text-foreground">
            {SITE_NAV.slice(PRIMARY_NAV_VISIBLE_XL).map((item) => (
              <MenubarItem key={item.href} asChild>
                <Link to={item.href} aria-current={isActive(location.pathname, item.href) ? "page" : undefined}>{item.label}</Link>
              </MenubarItem>
            ))}
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </nav>
  );
}


/* --------------------------------- CTAs --------------------------------- */

function NominateButton({ className }: { className?: string }) {
  return (
    <Button
      asChild
      className={cn("bg-gold text-charcoal hover:bg-gold/90 font-semibold shadow-sm", className)}
    >
      <a
        href={NOMINATE_CTA.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackNav("nominate_now_click", { href: NOMINATE_CTA.href, phase: CURRENT_PHASE.phase, device: window.matchMedia("(min-width: 1280px)").matches ? "desktop" : "mobile" })}
      >
        {NOMINATE_CTA.label}
      </a>
    </Button>
  );
}

function UtilityLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Utility navigation" className="space-y-1 text-sm">
      {UTILITY_NAV.map((item) => item.href ? (
        <Link key={item.label} to={item.href} onClick={onNavigate} className="block rounded-md px-3 py-2 text-white/85 hover:bg-gold/10 hover:text-gold">{item.label}</Link>
      ) : (
        <div key={item.label} className="px-3 py-2 text-white/80">{item.label}<span className="block text-xs text-white/65">{PUBLICATION_PENDING}</span></div>
      ))}
    </nav>
  );
}

function AccountActions() {
  return (
    <div className="hidden xl:flex items-center gap-1">
      <LanguageSwitcher className="text-sm" />
      <Popover>
        <PopoverTrigger asChild><Button variant="ghost" size="sm" className="text-white/85">Standards <ChevronDown className="ml-1 h-3 w-3" aria-hidden /></Button></PopoverTrigger>
        <PopoverContent align="end" className="border-gold/20 bg-charcoal p-2"><UtilityLinks /></PopoverContent>
      </Popover>
      <AccountMenu />
    </div>
  );
}

/* ------------------------------ Mobile drawer ----------------------------- */

function MobileMenu() {
  const { t } = useTranslation("pages");
  const [open, setOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState("");
  const signInTriggerRef = useRef<HTMLButtonElement>(null);
  const { user, signOut } = useAuth();
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (signInOpen !== "sign-in") return;
    const timer = window.setTimeout(() => {
      signInTriggerRef.current?.focus();
      signInTriggerRef.current?.scrollIntoView({ block: "start", behavior: "auto" });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [signInOpen]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener(MOBILE_MENU_OPEN_EVENT, handler);
    return () => window.removeEventListener(MOBILE_MENU_OPEN_EVENT, handler);
  }, []);

  const close = () => setOpen(false);
  const linkCls = cn("block px-3 py-2 rounded text-sm text-white/85 hover:text-gold hover:bg-gold/10", FOCUS_RING);

  const renderChildren = (item: NavItem) => {
    if (item.sections) {
      return item.sections.map((sec) => (
        <div key={sec.title} className="mt-2">
          <div className="px-3 text-[10px] uppercase tracking-wider text-gold/70 font-semibold">
            {sec.title}
          </div>
          {sec.items.map((c) => (
            <Link
              key={c.href}
              to={c.href}
              onClick={() => {
                close();
                trackNav("mobile_drawer_item_click", {
                  parent: item.label,
                  section: sec.title,
                  label: c.label,
                  href: c.href,
                  device: "mobile",
                });
              }}
              aria-current={isActive(location.pathname, c.href) ? "page" : undefined}
              className={cn(linkCls, isActive(location.pathname, c.href) && "text-gold bg-gold/10")}
            >
              {c.label}
            </Link>
          ))}
        </div>
      ));
    }
    if (item.children) {
      return item.children.map((c) => (
        <Link
          key={c.href}
          to={c.href}
          onClick={() => {
            close();
            trackNav("mobile_drawer_item_click", {
              parent: item.label,
              label: c.label,
              href: c.href,
              device: "mobile",
            });
          }}
          aria-current={isActive(location.pathname, c.href) ? "page" : undefined}
          className={cn(linkCls, isActive(location.pathname, c.href) && "text-gold bg-gold/10")}
        >
          {c.label}
        </Link>
      ));
    }
    if (item.megaMenu === "education-enablers") {
      return (
        <>
          <Link to="/education-enablers" onClick={close} className={cn(linkCls, "font-semibold text-gold/90")}>
            Education Enablers Overview
          </Link>
          <div className="px-3 text-[10px] uppercase tracking-wider text-gold/70 font-semibold mt-2">
            Browse by African REC
          </div>
          <Link to="/education-enablers/regions" onClick={close} className={linkCls}>All 8 RECs</Link>
          <div className="px-3 text-[10px] uppercase tracking-wider text-gold/70 font-semibold mt-2">
            Browse by Sector
          </div>
          <Link to="/education-enablers/sectors" onClick={close} className={linkCls}>All 20 Sectors</Link>
          <div className="px-3 text-[10px] uppercase tracking-wider text-gold/70 font-semibold mt-2">
            EdTech
          </div>
          <Link to="/education-enablers/edtech" onClick={close} className={linkCls}>EdTech Education Enablers</Link>
          <a href={NOMINATE_CTA.href} target="_blank" rel="noopener noreferrer" onClick={close} className={cn(linkCls, "text-gold font-semibold")}>
            Submit a Nomination
          </a>
        </>
      );
    }
    return null;
  };

  return (
    <Sheet
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        trackNav(v ? "mobile_drawer_open" : "mobile_drawer_close", { device: "mobile" });
      }}
    >
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          className="xl:hidden text-white hover:text-gold hover:bg-gold/10 min-h-11 min-w-11"
        >
          <Menu className="h-6 w-6" aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="flex flex-col w-[92vw] sm:w-[380px] bg-charcoal border-l border-gold/20 p-0 overflow-hidden"
      >
        <SheetHeader className="shrink-0 p-4 border-b border-gold/20">
          <SheetTitle className="text-gold text-left">{PROGRAMME.name}</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mb-3"><NavSearch className="!h-9 !w-full" /></div>

          <nav aria-label="Mobile primary">
            <Accordion type="single" collapsible className="w-full">
              {MOBILE_SITE_NAV.map((item) => {
                const hasPanel = !!(item.children || item.sections || item.megaMenu);
                if (!hasPanel) {
                  return (
                    <div key={item.href} className="border-b border-gold/15">
                      <Link
                        to={item.href}
                        data-preserve-nomination-route={item.href === "/nominate" ? "true" : undefined}
                        onClick={close}
                        aria-current={isActive(location.pathname, item.href) ? "page" : undefined}
                        className={cn("block px-3 py-3 text-sm text-white hover:text-gold rounded-md", FOCUS_RING)}
                      >
                        {t(`navigation.labels.${item.label}`, item.label)}
                      </Link>
                    </div>
                  );
                }
                return (
                  <AccordionItem key={item.href} value={item.href} className="border-gold/15">
                    <AccordionTrigger className={cn("text-white hover:text-gold px-3 text-sm rounded-md", FOCUS_RING)}>
                      {t(`navigation.labels.${item.label}`, item.label)}
                    </AccordionTrigger>
                    <AccordionContent className="pb-1">
                      {item.panelHeading && (
                        <p className="px-3 pb-1 text-[11px] uppercase tracking-wider text-gold/70 font-semibold">
                          {item.panelHeading}
                        </p>
                      )}
                      {!item.panelHeading && (
                        <Link
                          to={item.href}
                          onClick={close}
                          className={cn(linkCls, "font-semibold text-gold/90")}
                        >
                          {item.headingLink ? t(`navigation.labels.${item.label}`, item.label) : `${t(`navigation.labels.${item.label}`, item.label)} ${t("navigation.overview", "overview")}`}
                        </Link>
                      )}
                      {renderChildren(item)}
                      {item.panelFooter && (
                        <div className="mt-2 border-t border-gold/15 pt-2">
                          <p className="px-3 pb-1 text-[11px] text-white/55">{item.panelFooter.note}</p>
                          <Link
                            to={item.panelFooter.ctaHref}
                            onClick={close}
                            className={cn(linkCls, "text-gold font-semibold")}
                          >
                            {item.panelFooter.ctaLabel}
                          </Link>
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </nav>


          <div className="mt-4 border-t border-gold/20 pt-3"><UtilityLinks onNavigate={close} /></div>
          <div className="mt-4 border-t border-gold/20 pt-3 space-y-1">
            {user ? (
              <>
                <Link to="/dashboard" onClick={close} className={linkCls}>My Account</Link>
                <div className="px-3 py-2"><LanguageSwitcher /></div>
                <Button
                  variant="ghost"
                  type="button"
                  onClick={async () => { close(); await signOut(); }}
                  className={cn(linkCls, "w-full text-left")}
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <div className="px-3 py-2"><LanguageSwitcher /></div>
                <Accordion type="single" collapsible value={signInOpen} onValueChange={setSignInOpen} id="mobile-sign-in" className="w-full">
                  <AccordionItem value="sign-in" className="border-gold/15">
                    <AccordionTrigger ref={signInTriggerRef} className={cn("text-white hover:text-gold px-3 text-sm rounded-md", FOCUS_RING)}>{t("navigation.signIn", "Sign in")}</AccordionTrigger>
                    <AccordionContent>
                      <p className="px-3 py-2 text-xs text-gold">Select Your Workspace</p>
                      {SIGN_IN_WORKSPACES.map(({ label, href, description }) => (
                        <Link key={href} to={href} onClick={close} className={cn(linkCls, FOCUS_RING)}>
                          {label}{description && <span className="block text-xs text-muted-foreground">{description}</span>}
                        </Link>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </>
            )}
          </div>
        </div>

      </SheetContent>
    </Sheet>
  );
}

/* ---------------------------------- Root ---------------------------------- */

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--nesa-header-height", header.offsetHeight + "px");
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--nesa-header-height");
    };
  }, []);

  return (
    <>
      <SkipLink />
      <header
        ref={headerRef}
        role="banner"
        className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur border-b border-gold/20"
      >
        <AnnouncementBar />
        <div className="container mx-auto px-4 flex items-center justify-between gap-2 h-14 xl:h-16">
          <BrandBlock />
          <DesktopNav />
          <div className="flex items-center gap-1.5 shrink-0">
            <NavSearch className="hidden 2xl:inline-flex" />
            <NominateButton className="inline-flex h-9 whitespace-nowrap px-2 text-[11px] sm:h-10 sm:px-4 sm:text-sm" />
            <AccountActions />
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}

export default SiteHeader;
