import { describe, expect, it, vi } from "vitest";

vi.mock("next/font/google", () => ({ Geist: () => ({ variable: "", className: "" }) }));

import { metadata } from "@/app/layout";

describe("default metadata", () => {
  it("fits search limits, so Google shows the whole home title and description", () => {
    expect(String(metadata.title).length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeLessThanOrEqual(155);
  });
});
