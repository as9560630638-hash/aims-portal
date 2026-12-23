import crypto from "crypto";

export function generateCertCode(
  trackSlug: string,
  userId: string
): string {
  const prefix = trackSlug.includes("ai") ? "AIML" : "WEB";
  const year = new Date().getFullYear();
  const hash = crypto
    .createHash("sha256")
    .update(`${userId}:${trackSlug}:${Date.now()}`)
    .digest("hex")
    .substring(0, 8)
    .toUpperCase();
  return `AIMS-${year}-${prefix}-${hash}`;
}
