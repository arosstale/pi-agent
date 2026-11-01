import { describe, it, expect } from "vitest";
import { estimateTokens, formatTokens, stripMetadata, MODEL_COSTS } from "../extensions/pi-agent.js";

describe("pi-agent Production Utility Exports", () => {
  it("directly tests estimateTokens from source file", () => {
    expect(estimateTokens("Hello World")).toBe(3);
    expect(estimateTokens("1234567890")).toBe(3);
  });

  it("directly tests formatTokens from source file", () => {
    expect(formatTokens(500)).toBe("500");
    expect(formatTokens(2500)).toBe("2.5K");
    expect(formatTokens(1500000)).toBe("1.5M");
  });

  it("directly tests stripMetadata from source file", () => {
    const raw = "Here is the response. <thinking>internal thoughts</thinking> <confidence>high</confidence>";
    const { cleaned, stripped } = stripMetadata(raw);
    expect(cleaned).toBe("Here is the response.");
    expect(stripped).toContain("thinking (1×)");
    expect(stripped).toContain("confidence (1×)");
  });

  it("contains valid model costs for key providers", () => {
    expect(MODEL_COSTS["claude-sonnet"]).toBeDefined();
    expect(MODEL_COSTS["claude-sonnet"].input).toBeGreaterThan(0);
    expect(MODEL_COSTS["gpt-4o"]).toBeDefined();
  });
});
