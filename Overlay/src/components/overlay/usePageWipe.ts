import { useEffect, useRef, useState } from 'react';
import { OverlayMode } from '../../types';

export const WIPE_DURATION = 1400;   // whole wipe, in ms
export const WIPE_SWAP_AT = 0.47;    // fraction of the way through when the screen is fully covered

/**
 * Delays page changes so they happen behind the wipe.
 *
 * Returns the mode to actually render (`shownMode`) and a counter that goes up each time a
 * wipe should play (`wipeId`). Modes in the same group (e.g. the intermission screens) switch
 * straight away with no wipe, so their own transitions can play.
 */
export function usePageWipe(
  mode: OverlayMode | undefined,
  groupOf: (mode: OverlayMode) => string,
): { shownMode: OverlayMode | undefined; wipeId: number } {
  const [shownMode, setShownMode] = useState<OverlayMode | undefined>(mode);
  const [wipeId, setWipeId] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    window.clearTimeout(timer.current);

    if (mode === undefined) return;

    if (shownMode === undefined || groupOf(mode) === groupOf(shownMode)) {
      setShownMode(mode);
      return;
    }

    setWipeId((id) => id + 1);
    timer.current = window.setTimeout(() => setShownMode(mode), WIPE_DURATION * WIPE_SWAP_AT);
  }, [mode]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { shownMode, wipeId };
}
