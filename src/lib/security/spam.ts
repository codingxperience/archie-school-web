export function isLikelySpam(honeypot?: string): boolean {
  return Boolean(honeypot && honeypot.trim().length > 0);
}
