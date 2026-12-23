import { afterEach, beforeEach, describe, expect, it, vi } from "bun:test";

import { cleanup, renderHook, waitFor } from "@solidjs/testing-library";
import { fakeBrowser } from "wxt/testing/fake-browser";

import * as browserUtils from "@/common/browser";
import { saveSettings } from "@/common/settings";
import { DEFAULT_VIDEO_CONTROLS } from "@/common/video-controls";

import { usePopupSettings } from "../usePopupSettings";

describe("usePopupSettings hook", () => {
  beforeEach(() => {
    fakeBrowser.reset();
  });

  afterEach(() => {
    cleanup();
  });

  it("should initialize settings and calculate enabled status for active tab domain", async () => {
    await saveSettings({
      enabledDomains: ["netflix.com"],
      videoControls: DEFAULT_VIDEO_CONTROLS,
    });

    const tabSpy = vi.spyOn(browserUtils, "getCurrentTab").mockResolvedValue({
      id: 1,
      index: 0,
      windowId: 1,
      groupId: -1,
      lastAccessed: 0,
      url: "https://www.netflix.com/watch/123",
      active: true,
      selected: true,
      highlighted: true,
      pinned: false,
      incognito: false,
      discarded: false,
      autoDiscardable: true,
      frozen: false,
    });

    try {
      const { result } = renderHook(usePopupSettings);

      await waitFor(() => expect(result.currentDomain()).toBe("netflix.com"));
      expect(result.settings()).not.toBeNull();
      expect(result.isEnabled()).toBe(true);

      await result.toggleEnabled(false);
      expect(result.isEnabled()).toBe(false);
    } finally {
      tabSpy.mockRestore();
    }
  });
});
