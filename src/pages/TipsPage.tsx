import { useCallback, useEffect, useState } from "react";
import { TipsSection } from "../components/TipsSection";
import { OPEN_TIP_EVENT, readQueryParam } from "../utils/nav";

export function TipsPage() {
  const [focus, setFocus] = useState<string | null>(null);

  /* Deep link: tips.html?tip=<id> highlights and scrolls to that tip. */
  useEffect(() => {
    const id = readQueryParam("tip");
    if (id) setFocus(id);
  }, []);

  /* The command palette asks for a tip while this page is already open. */
  useEffect(() => {
    const onOpen = (e: Event) => setFocus((e as CustomEvent<string>).detail);
    window.addEventListener(OPEN_TIP_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_TIP_EVENT, onOpen);
  }, []);

  const clearFocus = useCallback(() => setFocus(null), []);

  return <TipsSection focus={focus} onFocusDone={clearFocus} />;
}
