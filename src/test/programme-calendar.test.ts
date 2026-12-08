import { describe, expect, it } from "vitest";
import { createProgrammeIcs } from "@/lib/programmeCalendar";

 describe("online programme calendar", () => {
  it("creates an all-day event for Sunday 13 December 2026 while the start time is pending", () => {
    const ics = createProgrammeIcs(new Date("2026-11-20T00:00:00.000Z"));
    expect(ics).toContain("DTSTART;VALUE=DATE:20261213");
    expect(ics).toContain("DTEND;VALUE=DATE:20261214");
    expect(ics).toContain("SUMMARY:NESA-Africa 2026 Online Recognition Programme");
    expect(ics).toContain("LOCATION:Online only");
    expect(ics).toContain("DESCRIPTION:Online Recognition Programme · Sunday 13 December 2026 · Online only");
  });
});
