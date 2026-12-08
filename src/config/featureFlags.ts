import { PROGRAMME } from "@/config/programme";

// NESA-Africa 2026 Feature Flags
// Central switchboard for gating features during the 60→38 page refactor.
//
// Rules:
// - Read via the exported constants only (never process.env directly in UI).
// - Removing a flag = removing all guarded code paths in the same PR.

/**
 * Public award voting for the 2026 season.
 *
 * 2026 policy: no public award voting.
 */
export const PUBLIC_AWARD_VOTING = PROGRAMME.publicVoting;

/**
 * Redirect target for archived voting routes while PUBLIC_AWARD_VOTING is off.
 */
export const VOTING_SUNSET_REDIRECT = "/about/how-recognition-works";
