import { getSyncStorage, setSyncStorage } from "./browser";
import {
  DEFAULT_GAMEPAD_BINDINGS,
  DEFAULT_KEY_BINDINGS,
  DEFAULT_VIDEO_CONTROLS,
  type VideoControlsConfig,
} from "./video-controls";

export type Settings = {
  videoControls: VideoControlsConfig;
  enabledDomains: string[];
};

export const DEFAULT_ENABLED_DOMAINS = [
  "netflix.com",
  "hotstar.com",
  "primevideo.com",
  "youtube.com",
];

const STORAGE_KEY = "bingeflow.settings";

function mergeVideoControls(raw?: Partial<VideoControlsConfig>): VideoControlsConfig {
  return {
    ...DEFAULT_VIDEO_CONTROLS,
    ...raw,
    keyBindings: {
      ...DEFAULT_KEY_BINDINGS,
      ...raw?.keyBindings,
    },
    gamepadBindings: {
      ...DEFAULT_GAMEPAD_BINDINGS,
      ...raw?.gamepadBindings,
    },
  };
}

export async function loadSettings(): Promise<Settings> {
  const raw = await getSyncStorage<Partial<Settings>>(STORAGE_KEY);
  const enabledDomains = Array.isArray(raw?.enabledDomains)
    ? raw.enabledDomains
    : DEFAULT_ENABLED_DOMAINS;

  return {
    videoControls: mergeVideoControls(raw?.videoControls),
    enabledDomains: [...enabledDomains],
  };
}

export async function saveSettings(s: Settings): Promise<void> {
  await setSyncStorage(STORAGE_KEY, s);
}
