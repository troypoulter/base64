import { describe, expect, it } from "vitest"

import { isUrlSafeBase64, lengthBucket } from "@/lib/analytics-meta"

describe("lengthBucket", () => {
  it("buckets by size", () => {
    expect(lengthBucket(0)).toBe("0")
    expect(lengthBucket(10)).toBe("1-50")
    expect(lengthBucket(200)).toBe("51-500")
    expect(lengthBucket(4_000)).toBe("501-5000")
    expect(lengthBucket(10_000)).toBe("5000+")
  })
})

describe("isUrlSafeBase64", () => {
  it("detects standard vs url-safe alphabets", () => {
    expect(isUrlSafeBase64("SGVsbG8=")).toBe(false)
    expect(isUrlSafeBase64("PDw_Pz4-")).toBe(true)
    expect(isUrlSafeBase64("")).toBe(false)
  })
})