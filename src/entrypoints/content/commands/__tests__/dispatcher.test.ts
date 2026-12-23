import { beforeEach, describe, expect, it, vi } from "bun:test";

import { CommandDispatcher } from "../dispatcher";

describe("CommandDispatcher", () => {
  let dispatcher: CommandDispatcher;
  let videoExecuteSpy: ReturnType<typeof vi.fn>;
  let platformExecuteSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    videoExecuteSpy = vi.fn();
    platformExecuteSpy = vi.fn();

    dispatcher = new CommandDispatcher({
      videoManager: { execute: videoExecuteSpy },
      platformManager: { execute: platformExecuteSpy },
    });
  });

  it("should forward video commands to VideoManager", () => {
    dispatcher.executeCommand("seekBack");
    expect(videoExecuteSpy).toHaveBeenCalledWith("seekBack");

    dispatcher.executeCommand("seekFwd");
    expect(videoExecuteSpy).toHaveBeenCalledWith("seekFwd");

    dispatcher.executeCommand("togglePlay");
    expect(videoExecuteSpy).toHaveBeenCalledWith("togglePlay");

    dispatcher.executeCommand("speedUp");
    expect(videoExecuteSpy).toHaveBeenCalledWith("speedUp");

    dispatcher.executeCommand("speedDown");
    expect(videoExecuteSpy).toHaveBeenCalledWith("speedDown");

    dispatcher.executeCommand("resetSpeed");
    expect(videoExecuteSpy).toHaveBeenCalledWith("resetSpeed");

    dispatcher.executeCommand("toggleOverlay");
    expect(videoExecuteSpy).toHaveBeenCalledWith("toggleOverlay");
  });

  it("should forward platform commands (skip, next) to PlatformManager", () => {
    dispatcher.executeCommand("skip");
    expect(platformExecuteSpy).toHaveBeenCalledWith("skip");

    dispatcher.executeCommand("next");
    expect(platformExecuteSpy).toHaveBeenCalledWith("next");
  });
});
