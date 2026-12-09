import { VOLUNTEER_APPLICATION_NOTICE, VOLUNTEER_TERMS } from "@/config/publicSiteNotices";

export function VolunteerApplicationNotice() {
  return (
    <aside className="my-5 space-y-2 rounded-lg border border-gold/30 bg-gold/5 p-4 text-sm text-ivory">
      <p>{VOLUNTEER_APPLICATION_NOTICE}</p>
      <p>{VOLUNTEER_TERMS}</p>
    </aside>
  );
}
