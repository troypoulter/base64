import { Buffer } from "buffer";

/** Matches the original Next.js app: UTF-8 encode, ASCII decode. */
export function encodeBase64(data: string): string {
  return Buffer.from(data).toString("base64");
}

export function decodeBase64(data: string): string {
  if (data.length === 0) return "";
  return Buffer.from(data, "base64").toString("ascii");
}

export function isLikelyInvalidBase64Input(data: string): boolean {
  if (data.length === 0) return false;
  const trimmed = data.replace(/\s/g, "");
  if (trimmed.length === 0) return false;
  if (trimmed.length % 4 === 1) return true;
  return !/^[A-Za-z0-9+/]*={0,2}$/.test(trimmed);
}
