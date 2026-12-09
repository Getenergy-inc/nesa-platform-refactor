import { formatProgrammeEnd, PROGRAMME, PROGRAMME_END_DATE } from "@/config/programme";
import { smallNumber } from "@/config/publicCopy2026";
import { ICON_JUDGING_CLOSE_LABEL } from "@/config/nominationWindows2026";

export const TIMELINE_REVISED_ON = "2026-12-08";
export { ONLINE_PROGRAMME_PATH as PROGRAMME_MEDIA_PATH } from "@/config/publicRoutePaths";
export const PROGRAMME_TITLE = PROGRAMME.name + " Online Recognition Programme";
const weekday = formatProgrammeEnd("en-GB", { weekday: "long" });
const date = formatProgrammeEnd();
const participants = PROGRAMME.invitedParticipants.approximateMinimum + "–" + PROGRAMME.invitedParticipants.approximateMaximum;
const iconCountWords = smallNumber(PROGRAMME.maximumIcons);
export const PROGRAMME_MEDIA_COPY = `The ${PROGRAMME.name} flagship recognition programme will take place online on ${weekday}, ${date}. The focused digital programme will involve approximately ${participants} invited live participants and will principally recognise up to ${iconCountWords} Africa Education Icons, supported by approved Certificates of Recognition and education-impact media.`;
export const PROGRAMME_TICKETING_NOTICE = "No public physical gala, ticket sale, corporate table or public venue is currently authorised.";
export const PROGRAMME_ACCESS_NOTICE = "Official broadcast and programme-access information will be published after approval.";
export const JUDGING_PREPARATION_NOTICE = "Judging preparation is in progress. The Judges Arena will be activated only after appointments, conflict declarations, calibration and secure access testing are complete.";

export const CONTROLLED_TIMELINE = [
  { when: "October–November 2026", detail: "Nomination reconciliation, identity checks, consent, evidence review and NRC research." },
  { when: "By " + ICON_JUDGING_CLOSE_LABEL, detail: "Scheduled completion of Icon judging, subject to readiness." },
  { when: "1–8 December 2026", detail: "Final QA and programme preparation." },
  { when: "By 10 December 2026", detail: "Final approved profiles and media." },
  { when: "10–12 December 2026", detail: "Production rehearsals and contingency testing." },
  { when: date, detail: "Online NESA-Africa recognition programme.", isoDate: PROGRAMME_END_DATE },
  { when: "From December 2026", detail: "Publication, learning, legacy documentation and continuing nominations." },
] as const;
