import { readFileSync } from "node:fs";
import { PHASES } from "@/config/nesaSeasonConfig";
import { describe, expect, it } from "vitest";
import { PROGRAMME_END_DATE, PROGRAMME_END_LABEL, PROGRAMME_END_LONG_LABEL } from "@/config/programme";
import { ANNOUNCEMENTS } from "@/config/announcements";
import { MASTER_TIMELINE_2026 } from "@/data/masterTimeline2026";
import { NOMINATION_WINDOW_LABEL } from "@/config/nominationWindows2026";

describe("rescheduled Online Recognition Programme", () => {
  it("is the last Thursday in March 2027", () => {
    const awardDate = new Date(`${PROGRAMME_END_DATE}T12:00:00Z`);
    expect(awardDate.getUTCFullYear()).toBe(2027);
    expect(awardDate.getUTCMonth()).toBe(2);
    expect(awardDate.getUTCDay()).toBe(4);
    const nextThursday = new Date(awardDate.getTime() + 7 * 24 * 60 * 60 * 1000);
    expect(nextThursday.getUTCMonth()).toBe(3);
  });
  it("retains independent legacy review and results deadlines", () => {
    for (const id of ["jury-scoring", "results"]) {
      expect(PHASES.find((phase) => phase.id === id)?.endDate.toISOString().slice(0, 10)).toBe("2026-12-28");
    }
    const dashboard = readFileSync("src/components/dashboard/CampaignTimelineCard.tsx", "utf8");
    const review = dashboard.match(/name: "Blue Garnet Review",[\s\S]*?endDate: new Date\("([^"]+)"\)/);
    expect(review?.[1]).toBe("2026-12-28");
    expect(PHASES.find((phase) => phase.id === "ceremony")?.startDate.toISOString().slice(0, 10)).toBe("2027-03-25");
  });
  it("takes place on Thursday 25 March 2027", () => {
    expect(PROGRAMME_END_DATE).toBe("2027-03-25");
    expect(PROGRAMME_END_LABEL).toBe("Thursday 25 March 2027");
    expect(PROGRAMME_END_LONG_LABEL).toBe("Thursday 25 March 2027 · Online");
  });
  it("links the announcement to the online programme with the new date", () => {
    const announcement = ANNOUNCEMENTS.find((item) => item.id === "nominations-and-online-programme");
    expect(announcement?.text).toContain("Online Recognition Programme: Thursday 25 March 2027. Learn More");
    expect(announcement?.href).toBe("/programme/2026");
  });
  it("moves the gala and its live coverage together", () => {
    for (const id of ["recognition-gala", "tv-show-3"]) {
      const milestone = MASTER_TIMELINE_2026.find((item) => item.id === id);
      expect(milestone?.startsAt).toBe("2027-03-25T00:00:00Z");
      expect(milestone?.dateLabel).toBe("Thursday 25 March 2027");
    }
  });
  it("keeps the approved nomination window unchanged", () => {
    expect(NOMINATION_WINDOW_LABEL).toBe("9 November 2026 – 31 March 2027");
  });
  it("keeps the independent verification deadline unchanged", () => {
    expect(MASTER_TIMELINE_2026.find((item) => item.id === "gold-blue-garnet-verification")?.endsAt).toBe("2026-12-13T23:59:59Z");
  });
});