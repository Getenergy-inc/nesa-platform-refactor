import { NO_PUBLIC_VOTING } from "@/config/programme";

export function ReferralLinkCard({ compact = false }: { compact?: boolean }) {
  return <p className={compact ? "text-sm" : "text-base"}>{NO_PUBLIC_VOTING}</p>;
}
