import { afterEach, beforeEach, describe, expect, it } from "bun:test";

import { cleanup, renderHook, waitFor } from "@solidjs/testing-library";
import { fakeBrowser } from "wxt/testing/fake-browser";

import { loadSettings } from "@/common/settings";

import { settings } from "../../store/settings";
import { useSettingsSave } from "../useSettingsSave";

describe("useSettingsSave hook", () => {
  beforeEach(() => {
    fakeBrowser.reset();
  });

  afterEach(() => {
    cleanup();
  });

  it("should update video controls and trigger save status", async () => {
    await settings.init();

    const { result } = renderHook(useSettingsSave);

    expect(result.saveStatus()).toBe("idle");

    result.handleVideoControlsChange((controls) => {
      controls.seekSeconds = 12;
    });

    await waitFor(() => expect(result.saveStatus()).toBe("success"));
    expect(settings.current?.videoControls.seekSeconds).toBe(12);
    expect((await loadSettings()).videoControls.seekSeconds).toBe(12);
  });
});
