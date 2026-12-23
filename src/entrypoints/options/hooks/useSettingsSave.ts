import { createSignal, flush, snapshot } from "solid-js";

import { saveSettings } from "@/common/settings";
import type { VideoControlsConfig } from "@/common/video-controls";

import { settings } from "../store/settings";

export function useSettingsSave() {
  const [saveStatus, setSaveStatus] = createSignal<"idle" | "success" | "error">("idle");

  const triggerSave = async () => {
    const current = settings.current;
    if (!current) return;

    try {
      await saveSettings(snapshot(current));
      setSaveStatus("success");
    } catch (error) {
      console.error("Failed to save settings:", error);
      setSaveStatus("error");
    }

    setTimeout(() => {
      setSaveStatus("idle");
    }, 2000);
  };

  const handleVideoControlsChange = (updater: (controls: VideoControlsConfig) => void) => {
    settings.update((s) => {
      updater(s.videoControls);
    });
    // Commit the batched store write before taking the snapshot for storage.
    flush();
    void triggerSave();
  };

  return {
    saveStatus,
    handleVideoControlsChange,
  };
}
