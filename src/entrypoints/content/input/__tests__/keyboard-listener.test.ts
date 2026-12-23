import { beforeEach, describe, expect, it, vi } from "bun:test";

import { DEFAULT_VIDEO_CONTROLS } from "@/common/video-controls";

import { KeyboardListener } from "../keyboard-listener";

describe("KeyboardListener", () => {
  let executeCommand: ReturnType<typeof vi.fn>;
  let listener: KeyboardListener;

  beforeEach(() => {
    document.body.innerHTML = "";
    executeCommand = vi.fn();

    listener = new KeyboardListener({
      dispatcher: { executeCommand },
      videoManager: {
        hasActiveVideo: () => true,
        getConfig: () => DEFAULT_VIDEO_CONTROLS,
      },
      platformManager: { getCommandForKey: () => null },
      platformShortcuts: new Set(["s"]),
    });
  });

  it("should start and stop listening to keydown events", () => {
    listener.start();
    const event = new KeyboardEvent("keydown", { key: "z", bubbles: true });
    document.dispatchEvent(event);
    expect(executeCommand).toHaveBeenCalledWith("seekBack");

    executeCommand.mockClear();
    listener.stop();
    document.dispatchEvent(event);
    expect(executeCommand).not.toHaveBeenCalled();
  });

  it("should ignore events with modifiers or repeat", () => {
    listener.start();
    const ctrlEvent = new KeyboardEvent("keydown", { key: "z", ctrlKey: true, bubbles: true });
    document.dispatchEvent(ctrlEvent);
    expect(executeCommand).not.toHaveBeenCalled();

    const repeatEvent = new KeyboardEvent("keydown", { key: "z", repeat: true, bubbles: true });
    document.dispatchEvent(repeatEvent);
    expect(executeCommand).not.toHaveBeenCalled();
    listener.stop();
  });

  it("should ignore keydown events inside input or editable elements", () => {
    listener.start();
    const input = document.createElement("input");
    document.body.appendChild(input);
    input.focus();

    const event = new KeyboardEvent("keydown", { key: "z", bubbles: true });
    input.dispatchEvent(event);
    expect(executeCommand).not.toHaveBeenCalled();
    listener.stop();
  });
});
