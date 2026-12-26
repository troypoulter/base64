import { describe, expect, it } from "vitest"

import {
  decodeBase64,
  encodeBase64,
  isLikelyInvalidBase64Input,
} from "./base64"

describe("base64", () => {
  it("round-trips ASCII example", () => {
    const plain = "Hello, World!"
    expect(encodeBase64(plain)).toBe("SGVsbG8sIFdvcmxkIQ==")
    expect(decodeBase64("SGVsbG8sIFdvcmxkIQ==")).toBe(plain)
  })

  it("returns empty when decoding empty input", () => {
    expect(decodeBase64("")).toBe("")
  })

  it("flags obvious invalid base64", () => {
    expect(isLikelyInvalidBase64Input("!!!notbase64!!!")).toBe(true)
    expect(isLikelyInvalidBase64Input("SGVsbG8sIFdvcmxkIQ==")).toBe(false)
  })
})