import { describe, expect, it } from "vitest";
import { createProgrammeIcs } from "@/lib/programmeCalendar";

 describe("online programme calendar", () => {
  it("creates a two-hour online event at 18:00 WAT on Thursday 25 March 2027", () => {
    const ics = createProgrammeIcs(new Date("2026-11-20T00:00:00.000Z"));
    expect(ics).toContain("DTSTART:20270325T170000Z");
    expect(ics).toContain("DTEND:20270325T190000Z");
    expect(ics).toContain("SUMMARY:NESA-Africa 2026 Online Recognition Programme");
    expect(ics).toContain("LOCATION:Online only");
    expect(ics).toContain("DESCRIPTION:Online Recognition Programme · Thursday 25 March 2027 · Online only");
  });
});
