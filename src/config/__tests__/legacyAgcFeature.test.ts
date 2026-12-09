import { describe, expect, it } from "vitest";
import {
  CHAPTER_DASHBOARD_NAV,
  FOOTER_NAV,
  MAIN_NAV,
  MAIN_NAV_CTAS,
  MOBILE_NAV,
  OLC_DASHBOARD_NAV,
  PAGE_REGISTRY,
  SUPPORT_CTAS,
  USER_DASHBOARD_NAV,
} from "@/config/navigation";
import { DASHBOARD_SIDEBAR_NAV, DASHBOARD_TOP_NAV } from "@/config/dashboard-navigation";
import { ENABLER_ACTIONS } from "@/config/enablersTaxonomy";
import { IMPACT_NAV_ITEMS, IMPACT_PRIORITY_CARDS, FRIENDS_CTAS } from "@/config/educationSocialImpact";
import { LEGACY_AGC_FEATURES } from "@/config/programme";
import { isLegacyAgcPath, PUBLIC_CORRECTION_ROUTES } from "@/config/publicRoutePaths";

describe("retired legacy AGC routes", () => {
  it("keeps retired wallet, commerce, sponsor and rebuild paths unavailable by default", () => {
    expect(LEGACY_AGC_FEATURES).toBe(false);
    for (const path of [
      "/wallet/top-up",
      "/shop/checkout",
      "/olc/dashboard",
      "/sponsor",
      "/sponsors/example",
      "/eduaid-africa/rebuild-my-school/nigeria",
      "/admin/orders",
    ]) {
      expect(isLegacyAgcPath(path)).toBe(true);
    }

    expect(isLegacyAgcPath("/sponsors")).toBe(false);
    expect(isLegacyAgcPath("/impact/special-needs-schools")).toBe(false);
    expect(isLegacyAgcPath("/donate")).toBe(false);
  });

  it("omits retired paths from public metadata and navigation", () => {
    const navLinks = [
      ...MAIN_NAV.flatMap(({ href, children = [] }) => [href, ...children.map(({ href: childHref }) => childHref)]),
      ...MAIN_NAV_CTAS.map(({ href }) => href),
      ...SUPPORT_CTAS.map(({ href }) => href),
      ...FOOTER_NAV.flatMap(({ items }) => items.map(({ href }) => href)),
      ...USER_DASHBOARD_NAV.map(({ href }) => href),
      ...CHAPTER_DASHBOARD_NAV.map(({ href }) => href),
      ...OLC_DASHBOARD_NAV.map(({ href }) => href),
      ...MOBILE_NAV.map(({ href }) => href),
      ...DASHBOARD_SIDEBAR_NAV.flatMap(({ items }) => items.map(({ href }) => href)),
      ...DASHBOARD_TOP_NAV.map(({ href }) => href),
      ...ENABLER_ACTIONS.map(({ href }) => href),
      ...IMPACT_NAV_ITEMS.map(({ href }) => href),
      ...IMPACT_PRIORITY_CARDS.map(({ href }) => href),
      ...FRIENDS_CTAS.map(({ href }) => href),
    ];

    expect(PUBLIC_CORRECTION_ROUTES.filter(isLegacyAgcPath)).toEqual([]);
    expect(PAGE_REGISTRY.filter(({ path }) => isLegacyAgcPath(path))).toEqual([]);
    expect(navLinks.filter(isLegacyAgcPath)).toEqual([]);
  });
});
