import { describe, expect, it } from "vitest";
import { externalWebsite } from "@/content";

describe("Studio portfolio links", () => {
  it("keeps the requested portfolio placeholder inactive", () => {
    expect(externalWebsite("[PORTFOLIO URL]")).toBeUndefined();
  });
  it("opens a configured member website", () => {
    expect(externalWebsite("https://member.example/work")).toBe("https://member.example/work");
  });
  it("rejects executable links", () => {
    expect(externalWebsite("javascript:alert(1)")).toBeUndefined();
  });
});