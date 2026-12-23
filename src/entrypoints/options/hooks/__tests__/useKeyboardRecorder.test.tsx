import { afterEach, describe, expect, it, vi } from "bun:test";

import { cleanup, renderHook } from "@solidjs/testing-library";
import { flush } from "solid-js";

import { useKeyboardRecorder } from "../useKeyboardRecorder";

describe("useKeyboardRecorder hook", () => {
  afterEach(() => {
    cleanup();
  });

  it("should record pressed key and clear active rebind state", () => {
    const handleChange = vi.fn();
    const { result } = renderHook(() => useKeyboardRecorder({ onchange: handleChange }));

    result.setActiveRebindKey("seekBack");
    flush();
    expect(result.activeRebindKey()).toBe("seekBack");

    const event = new KeyboardEvent("keydown", { key: "a", bubbles: true });
    window.dispatchEvent(event);
    flush();

    expect(handleChange).toHaveBeenCalled();
    expect(result.activeRebindKey()).toBeNull();
  });

  it("should cancel active rebind state on Escape key", () => {
    const handleChange = vi.fn();
    const { result } = renderHook(() => useKeyboardRecorder({ onchange: handleChange }));

    result.setActiveRebindKey("seekBack");
    flush();
    const event = new KeyboardEvent("keydown", { key: "Escape", bubbles: true });
    window.dispatchEvent(event);
    flush();

    expect(handleChange).not.toHaveBeenCalled();
    expect(result.activeRebindKey()).toBeNull();
  });
});
