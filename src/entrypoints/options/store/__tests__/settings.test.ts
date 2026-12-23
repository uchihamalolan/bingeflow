import { beforeEach, describe, expect, it } from "bun:test";

import { flush } from "solid-js";
import { fakeBrowser } from "wxt/testing/fake-browser";

import { DEFAULT_ENABLED_DOMAINS } from "@/common/settings";

import { settings } from "../settings";

describe("options settings store", () => {
  beforeEach(() => {
    fakeBrowser.reset();
  });

  it("should initialize store state from storage", async () => {
    await settings.init();
    flush();
    expect(settings.current).not.toBeNull();
    expect(settings.current?.enabledDomains).toEqual(DEFAULT_ENABLED_DOMAINS);
  });

  it("should update store state without changing the defaults on reload", async () => {
    await settings.init();
    flush();
    settings.update((s) => {
      s.enabledDomains.push("example.com");
    });
    flush();
    expect(settings.current?.enabledDomains).toContain("example.com");

    await settings.init();
    flush();
    expect(settings.current?.enabledDomains).toEqual(DEFAULT_ENABLED_DOMAINS);
  });
});
