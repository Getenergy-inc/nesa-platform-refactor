import { afterEach, describe, expect, it, vi } from "vitest";
import { NOMINATIONS_CLOSE_ISO } from "@/config/nominationWindows2026";
import {
  AWARD_TIERS,
  GALA_COUNTDOWN_DATETIME,
  INTERNAL_NOMINATION_OUTCOMES,
  ONLINE_GALA,
  PROGRAMME,
  PROGRAMME_END_LABEL,
  PUBLIC_NOMINATION_STATUSES,
  SUBCATEGORIES,
} from "@/config/programme";

afterEach(() => vi.unstubAllEnvs());

describe("2026 programme presentation", () => {
  it("keeps the approved 22 awards under four tiers without remapping nomination keys", () => {
    const awards = AWARD_TIERS.flatMap<{ slug: string; name: string }>(tier => tier.awards);
    expect(AWARD_TIERS.map(tier => tier.awards.length)).toEqual([3, 3, 7, 9]);
    expect(awards).toHaveLength(PROGRAMME.awardCount);
    expect(new Set(awards.map(award => award.slug)).size).toBe(PROGRAMME.awardCount);
    expect(PROGRAMME.subcategoryCount).toBe(90);
    expect(SUBCATEGORIES).toHaveLength(0);
  });

  it("makes the approved date and online-only policy available to existing consumers", () => {
    expect(PROGRAMME.onlineProgrammeDate).toBe("2026-12-13");
    expect(PROGRAMME_END_LABEL).toBe("Sunday 13 December 2026");
    expect(GALA_COUNTDOWN_DATETIME).toBe("2026-12-13T00:00:00+01:00");
    expect(ONLINE_GALA.copy.summary).toContain(PROGRAMME_END_LABEL);
    expect(ONLINE_GALA.continuingRecognitionEndsOn).toBe(NOMINATIONS_CLOSE_ISO);
    expect(PROGRAMME).toMatchObject({
      publicVoting: false, agcVoting: false, ticketing: false, physicalVenue: false,
      independentJudges: 9, nomineeResearchCorps: 27, nominationFee: 0,
      judgingWeight: { sponsorship: 0, donations: 0, endorsements: 0, media: 0 },
    });
  });

  it("keeps public review labels separate from internal outcomes", () => {
    expect(PUBLIC_NOMINATION_STATUSES).toHaveLength(7);
    expect(PUBLIC_NOMINATION_STATUSES).toContain("Eligible for judging");
    expect(INTERNAL_NOMINATION_OUTCOMES).toContain("unable to verify");
    expect(PUBLIC_NOMINATION_STATUSES).not.toContain("unable to verify");
  });

  it("accepts a configured form destination and rejects a non-Google one", async () => {
    const configured = "https://docs.google.com/forms/d/e/fixture/viewform";
    vi.stubEnv("VITE_NOMINATION_FORM_URL", configured);
    vi.resetModules();
    const adapter = await import("@/config/nomination/officialGoogleForm");
    expect(adapter.OFFICIAL_NOMINATION_FORM_URL).toBe(configured);
    vi.stubEnv("VITE_NOMINATION_FORM_URL", "https://example.invalid/forms/viewform");
    vi.resetModules();
    const programme = await import("@/config/programme");
    expect(programme.NOMINATION_FORM_URL).toBeUndefined();
  });
});
