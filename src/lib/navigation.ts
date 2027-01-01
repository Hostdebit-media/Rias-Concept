/**
 * Shared decision for anchor clicks: only a plain left-click (no modifier
 * keys, which mean "open in new tab/window") is handled by the client
 * router. Used by both App.tsx links and the Layout header/footer links.
 */
export interface ClientNavigationEvent {
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  button: number;
}

export function shouldHandleClientNavigation(event: ClientNavigationEvent): boolean {
  return !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0);
}
