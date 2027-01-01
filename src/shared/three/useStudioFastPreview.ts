import { useSyncExternalStore } from "react";
import { useRemotionEnvironment } from "remotion";

// Tab-local only. Never serialize this into default props or a render job.
let fast = false;
const listeners = new Set<() => void>();
const snapshot = () => fast;
const full = () => false;
const inactive = () => () => {};

function toggle(event: KeyboardEvent) {
  if (
    event.code !== "KeyP" ||
    !event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.repeat ||
    event.defaultPrevented ||
    (event.target instanceof Element &&
      event.target.closest(
        "input, textarea, select, [contenteditable], dialog",
      ))
  )
    return;

  event.preventDefault();
  fast = !fast;
  for (const notify of listeners) notify();

  // Outside the composition so the notice never covers the shot in a capture.
  const notice = document.createElement("output");
  notice.textContent = fast ? "Fast Preview · Alt+P" : "Full Quality · Alt+P";
  notice.style.cssText =
    "position:fixed;top:3px;left:50%;transform:translateX(-50%);z-index:9999;background:#19242d;color:white;padding:3px 14px;border-radius:5px;font:600 13px sans-serif;pointer-events:none";
  document.body.append(notice);
  window.setTimeout(() => notice.remove(), 1600);
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (listeners.size === 1) window.addEventListener("keydown", toggle);
  return () => {
    listeners.delete(notify);
    if (!listeners.size) window.removeEventListener("keydown", toggle);
  };
}

export function useStudioFastPreview(enabled: boolean) {
  const env = useRemotionEnvironment();
  const interactive =
    enabled &&
    env.isStudio &&
    !env.isRendering &&
    !env.isClientSideRendering &&
    !env.isPlayer;
  const fast = useSyncExternalStore(
    interactive ? subscribe : inactive,
    interactive ? snapshot : full,
    full,
  );
  return { fast, interactive };
}
