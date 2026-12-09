export const CONTACT_ENQUIRY_TYPES = [
  "General enquiry",
  "Nomination help",
  "Nominee acceptance",
  "Evidence submission",
  "Correction or update",
  "Consent or privacy",
  "NRRC or judging",
  "Certificates",
  "Online programme",
  "Media or podcast",
  "Volunteering",
  "Local chapters",
  "Partnership",
  "Sponsorship",
  "Donation",
  "Merchandise",
  "School support",
  "Technical support",
] as const;

export type ContactEnquiryType = (typeof CONTACT_ENQUIRY_TYPES)[number];

/** Public labels map to existing values; historical enquiries stay unchanged. */
export const PUBLIC_CONTACT_TOPICS: ReadonlyArray<{ label: string; value: ContactEnquiryType }> = [
  { label: "Nomination assistance", value: "Nomination help" },
  { label: "Nominee consent/correction", value: "Correction or update" },
  { label: "Nominee acceptance", value: "Nominee acceptance" },
  { label: "Evidence submission", value: "Evidence submission" },
  { label: "Online Programme and Media", value: "Online programme" },
  { label: "Media", value: "Media or podcast" },
  { label: "Partnerships", value: "Partnership" },
  { label: "Volunteer/contributor enquiries", value: "Volunteering" },
  { label: "Privacy/data requests or safeguarding", value: "Consent or privacy" },
  { label: "Technical support", value: "Technical support" },
  { label: "School support", value: "School support" },
  { label: "General enquiries", value: "General enquiry" },
];

export const CONTACT_REQUEST_SUBJECTS = {
  "false-evidence": { type: "Evidence submission", subject: "Report false evidence or impersonation" },
  conflict: { type: "NRRC or judging", subject: "Report an actual, potential or perceived conflict" },
  safeguarding: { type: "Consent or privacy", subject: "Report a privacy or safeguarding concern" },
  appeal: { type: "Correction or update", subject: "Challenge a procedural error" },
  "certificate-misuse": { type: "Certificates", subject: "Report certificate misuse" },
  correction: { type: "Correction or update", subject: "Correct personal or profile information" },
  privacy: { type: "Consent or privacy", subject: "Withdraw consent" },
} as const satisfies Record<string, { type: ContactEnquiryType; subject: string }>;

export const CONTACT_SUBJECT_PREFILLS: Record<string, ContactEnquiryType> = {
  merchandise: "Merchandise",
  "afri-edutourism": "General enquiry",
  media: "Media or podcast",
  nomination: "Nomination help",
  acceptance: "Nominee acceptance",
  evidence: "Evidence submission",
  correction: "Correction or update",
  privacy: "Consent or privacy",
  judging: "NRRC or judging",
  certificates: "Certificates",
  programme: "Online programme",
  volunteer: "Volunteering",
  chapter: "Local chapters",
  partnership: "Partnership",
  sponsorship: "Sponsorship",
  donation: "Donation",
  "school-support": "School support",
  technical: "Technical support",
  other: "General enquiry",
  "school support": "School support",
};

export const CONTACT_ENQUIRY_STATUSES = ["new", "in_progress", "waiting_for_sender", "resolved", "closed"] as const;
