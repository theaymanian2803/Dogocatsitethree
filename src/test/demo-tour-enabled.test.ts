// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoTourEnabled } from "@/server/settings";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("demoTourEnabled", () => {
  it("honors the deployment-level opt-out", async () => {
    vi.stubEnv("DEMO_TOUR", "0");
    await expect(demoTourEnabled({} as never)).resolves.toBe(false);
  });

  it("uses the grouped setting unless it is explicitly disabled", async () => {
    vi.stubEnv("DEMO_TOUR", "1");
    const makeClient = (enabled: boolean) =>
      ({
        execute: async () => ({
          rows: [{ key: "store_demo", value: JSON.stringify({ enabled }) }],
        }),
      }) as never;
    await expect(demoTourEnabled(makeClient(true))).resolves.toBe(true);
    await expect(demoTourEnabled(makeClient(false))).resolves.toBe(false);
  });
});
