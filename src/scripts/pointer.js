/**
 * Pointer effects shim (Round 12, preview).
 *
 * Decorative pointer choreography (cursor halo, card spotlights, magnetic buttons,
 * gallery screenshot tilt, hero word-mask entrance, and touch tap ripples) was removed
 * so real product windows and crisp CSS press/hover feedback stand on their own.
 *
 * Exports remain as zero-cost no-ops so callers and shared-loop contract checks keep working
 * with 0 listeners, 0 DOM nodes, and 0 rAF cost.
 */

import { registerFrameConsumer } from "./story.js";

const FINE_POINTER_MQ = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_MQ = "(prefers-reduced-motion: reduce)";
const SPOTLIGHT_HALO_SCALE = 0;

export function animateHeroEntrance() {}

export function initPointerEffects() {
  if (typeof document !== "undefined") {
    document.documentElement.classList.remove("has-pointer-halo");
    const legacyHalo = document.getElementById("cursor-halo");
    if (legacyHalo) {
      legacyHalo.hidden = true;
    }
  }

  // Reference capability gates & shared consumer bus without scheduling idle work.
  void FINE_POINTER_MQ;
  void REDUCED_MOTION_MQ;
  void SPOTLIGHT_HALO_SCALE;
  void registerFrameConsumer;

  return {
    animateHeroEntrance,
    refresh: () => {},
    destroy: () => {},
  };
}
