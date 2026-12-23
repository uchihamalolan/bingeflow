import { defineUnlistedScript } from "wxt/utils/define-unlisted-script";

interface NetflixWindow extends Window {
  netflix?: {
    appContext?: {
      state?: {
        playerApp?: {
          getAPI():
            | {
                videoPlayer?: {
                  getAllPlayerSessionIds(): string[] | undefined;
                  getVideoPlayerBySessionId(id: string): { seek(timeMs: number): void } | null;
                };
              }
            | undefined;
        };
      };
    };
  };
}

export default defineUnlistedScript(() => {
  function getNetflixPlayer() {
    try {
      const videoPlayer = (window as NetflixWindow).netflix?.appContext?.state?.playerApp?.getAPI()
        ?.videoPlayer;
      if (!videoPlayer) return null;

      const sessionId = videoPlayer.getAllPlayerSessionIds()?.[0];
      if (!sessionId) return null;

      return videoPlayer.getVideoPlayerBySessionId(sessionId);
    } catch (err) {
      console.error("[BingeFlow Bridge] Failed to access Netflix player:", err);
      return null;
    }
  }

  window.addEventListener("bingeflow:netflix:seek", (e: Event) => {
    if (!(e instanceof CustomEvent)) return;
    const detail: unknown = e.detail;
    if (typeof detail !== "string") return;

    const player = getNetflixPlayer();
    if (!player) return;

    try {
      const payload: unknown = JSON.parse(detail);
      if (
        payload &&
        typeof payload === "object" &&
        "targetTimeMs" in payload &&
        typeof payload.targetTimeMs === "number" &&
        Number.isFinite(payload.targetTimeMs)
      ) {
        player.seek(payload.targetTimeMs);
      }
    } catch (err) {
      console.error("[BingeFlow Bridge] Failed to seek:", err);
    }
  });
});
