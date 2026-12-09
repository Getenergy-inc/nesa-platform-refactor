export function isOfflineVerification(development: boolean, flagValue: string | undefined) {
  return development && flagValue === "true";
}
