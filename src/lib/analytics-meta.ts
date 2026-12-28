/** Bucket lengths for analytics — never send raw payload sizes as identifiers. */
export function lengthBucket(length: number): string {
  if (length <= 0) return "0";
  if (length <= 50) return "1-50";
  if (length <= 500) return "51-500";
  if (length <= 5_000) return "501-5000";
  return "5000+";
}

/** Standard Base64 uses + and /; URL-safe variants use - and _. */
export function isUrlSafeBase64(encoded: string): boolean {
  const trimmed = encoded.replace(/\s/g, "");
  if (trimmed.length === 0) return false;
  return !/[+/]/.test(trimmed) && /[-_]/.test(trimmed);
}
