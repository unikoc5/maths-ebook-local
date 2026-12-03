/**
 * Interactive graphics for JM05 (C). No question in this book carries a diamond,
 * so there are no graphics.
 */

const REGISTRY = {};

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root) {
  REGISTRY[id]?.(root);
}
