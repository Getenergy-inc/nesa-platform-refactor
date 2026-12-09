import { describe, expect, it } from "vitest";
import { PROGRAMME_END_DATE, PROGRAMME_END_LABEL, PROGRAMME_END_LONG_LABEL } from "@/config/programme";
import { ANNOUNCEMENTS } from "@/config/announcements";
import { TEMPORARY_PROGRAMME_NOTICE } from "@/config/publicCopy2026";
import { MASTER_TIMELINE_2026 } from "@/data/masterTimeline2026";
import { NOMINATION_WINDOW_LABEL } from "@/config/nominationWindows2026";

describe("rescheduled Online Recognition Programme", () => {
  it("takes place on Sunday 13 December 2026", () => {
    expect(PROGRAMME_END_DATE).toBe("2026-12-13");
    expect(PROGRAMME_END_LABEL).toBe("Sunday 13 December 2026");
    expect(PROGRAMME_END_LONG_LABEL).toBe("Sunday 13 December 2026 · Online");
  });
  it("links the announcement to the online programme with the new date", () => {
    const announcement = ANNOUNCEMENTS.find((item) => item.id === "nominations-and-online-programme");
    expect(announcement?.text).toBe(TEMPORARY_PROGRAMME_NOTICE);
    expect(announcement?.text).toContain("13 December 2026");
    expect(announcement?.text).toContain("There is no public voting in 2026.");
    expect(announcement?.href).toBe("/programme/2026");
  });
  it("moves the gala and its live coverage together", () => {
    for (const id of ["recognition-gala", "tv-show-3"]) {
      const milestone = MASTER_TIMELINE_2026.find((item) => item.id === id);
      expect(milestone?.startsAt).toBe("2026-12-13T00:00:00Z");
      expect(milestone?.dateLabel).toBe("Sunday 13 December 2026");
    }
  });
  it("keeps the approved nomination window unchanged", () => {
    expect(NOMINATION_WINDOW_LABEL).toBe("9 November 2026 – 31 March 2027");
  });
  it("keeps the independent verification deadline unchanged", () => {
    expect(MASTER_TIMELINE_2026.find((item) => item.id === "gold-blue-garnet-verification")?.endsAt).toBe("2026-12-13T23:59:59Z");
  });
});