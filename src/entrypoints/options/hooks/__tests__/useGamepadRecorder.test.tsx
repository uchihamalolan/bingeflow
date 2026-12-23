import { afterEach, describe, expect, it, vi } from "bun:test";

import { cleanup, renderHook } from "@solidjs/testing-library";
import { flush } from "solid-js";

import { useGamepadRecorder } from "../useGamepadRecorder";

describe("useGamepadRecorder hook", () => {
  afterEach(() => {
    cleanup();
  });

  it("should initialize with null active key and clear on Escape", () => {
    const handleChange = vi.fn();
    const { result } = renderHook(() => useGamepadRecorder({ onchange: handleChange }));

    expect(result.activeRebindKey()).toBeNull();

    result.setActiveRebindKey("seekBack");
    flush();
    expect(result.activeRebindKey()).toBe("seekBack");

    const event = new KeyboardEvent("keydown", { key: "Escape", bubbles: true });
    window.dispatchEvent(event);
    flush();

    expect(result.activeRebindKey()).toBeNull();
  });
});
