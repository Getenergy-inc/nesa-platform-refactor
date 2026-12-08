import { PROGRAMME_END_DATE, PROGRAMME_END_LABEL } from "@/config/programme";

const icsDate = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
const escapeIcs = (value: string) => value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");

/** Downloadable calendar event for the canonical online-only programme. */
export function createProgrammeIcs(now = new Date()): string {
  const end = new Date(PROGRAMME_END_DATE);
  end.setUTCDate(end.getUTCDate() + 1);
  const allDayDate = (iso: string) => iso.slice(0, 10).replace(/-/g, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SCEF//NESA-Africa 2026//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:nesa-africa-online-programme-2026@scef",
    `DTSTAMP:${icsDate(now)}`,
    `DTSTART;VALUE=DATE:${allDayDate(PROGRAMME_END_DATE)}`,
    `DTEND;VALUE=DATE:${allDayDate(end.toISOString())}`,
    `SUMMARY:${escapeIcs("NESA-Africa 2026 Online Recognition Programme")}`,
    `LOCATION:${escapeIcs("Online only")}`,
    `DESCRIPTION:${escapeIcs(`Online Recognition Programme · ${PROGRAMME_END_LABEL} · Online only`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function downloadProgrammeCalendar() {
  const blob = new Blob([createProgrammeIcs()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "nesa-africa-online-programme-2026.ics";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
