/** Cross-page navigation helpers (deep links + command palette targets). */

/** Link to the scripts page with a script pre-opened. */
export function scriptUrl(id: string): string {
  return `scripts.html?script=${encodeURIComponent(id)}`;
}

/** Link to the tips page with a tip highlighted. */
export function tipUrl(id: string): string {
  return `tips.html?tip=${encodeURIComponent(id)}`;
}

export function readQueryParam(key: string): string | null {
  return new URLSearchParams(window.location.search).get(key);
}

/**
 * Fired when a tip should be focused while the tips page is already open.
 * The tips page listens for this so the palette never needs a reload.
 */
export const OPEN_TIP_EVENT = "pt:open-tip";

export function emitOpenTip(id: string) {
  window.dispatchEvent(new CustomEvent(OPEN_TIP_EVENT, { detail: id }));
}
