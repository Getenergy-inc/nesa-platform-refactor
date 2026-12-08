import { NOMINATION_WINDOW_LABEL } from "@/config/nominationWindows2026";
import { PROGRAMME_END_LABEL } from "@/config/programme";
// One static announcement; no carousel or countdown.

export interface Announcement {
  id: string;
  text: string;
  href?: string;
  analyticsId?: string;
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "nominations-and-online-programme",
    text: `Public Nominations Open ${NOMINATION_WINDOW_LABEL} · Online Recognition Programme: ${PROGRAMME_END_LABEL}. Learn More`,
    href: "/programme/2026",
    analyticsId: "announcement_programme",
  },
];

export const ANNOUNCEMENT_ROTATE_MS = 6000;
