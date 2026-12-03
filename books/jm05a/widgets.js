/**
 * Interactive graphics for JM05 (A). Geometry chapter: Manim guides are preferred
 * for diamond questions; no slider graphics in the first pass.
 */

const REGISTRY = {};

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root) {
  REGISTRY[id]?.(root);
}
