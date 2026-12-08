import { TEMPORARY_PROGRAMME_NOTICE } from "@/config/publicCopy2026";

export interface Announcement {
  id: string;
  text: string;
  href?: string;
  analyticsId?: string;
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "nominations-and-online-programme",
    text: TEMPORARY_PROGRAMME_NOTICE,
    href: "/programme/2026",
    analyticsId: "announcement_programme",
  },
];

export const ANNOUNCEMENT_ROTATE_MS = 6000;
