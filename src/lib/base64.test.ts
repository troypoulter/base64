import { describe, expect, it } from "vitest";

import { decodeBase64, encodeBase64, isLikelyInvalidBase64Input } from "./base64";

describe("base64 encode/decode", () => {
  it("round-trips text and flags obvious invalid input", () => {
    const plain = "Hello, World!";
    expect(encodeBase64(plain)).toBe("SGVsbG8sIFdvcmxkIQ==");
    expect(decodeBase64("SGVsbG8sIFdvcmxkIQ==")).toBe(plain);

    expect(isLikelyInvalidBase64Input("!!!notbase64!!!")).toBe(true);
    expect(isLikelyInvalidBase64Input("SGVsbG8sIFdvcmxkIQ==")).toBe(false);
  });
});
