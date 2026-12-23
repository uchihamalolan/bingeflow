import { beforeEach, describe, expect, it, vi } from "bun:test";

import { DEFAULT_GAMEPAD_BINDINGS } from "@/common/video-controls";

import { GamepadListener } from "../gamepad-listener";

describe("GamepadListener", () => {
  let listener: GamepadListener;

  beforeEach(() => {
    listener = new GamepadListener({
      dispatcher: { executeCommand: vi.fn() },
      getBindings: () => DEFAULT_GAMEPAD_BINDINGS,
    });
  });

  it("should add and remove window gamepad event listeners on start/stop", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const removeSpy = vi.spyOn(window, "removeEventListener");

    listener.start();
    expect(addSpy).toHaveBeenCalledWith("gamepadconnected", expect.any(Function));
    expect(addSpy).toHaveBeenCalledWith("gamepaddisconnected", expect.any(Function));

    listener.stop();
    expect(removeSpy).toHaveBeenCalledWith("gamepadconnected", expect.any(Function));
    expect(removeSpy).toHaveBeenCalledWith("gamepaddisconnected", expect.any(Function));

    addSpy.mockRestore();
    removeSpy.mockRestore();
  });
});
