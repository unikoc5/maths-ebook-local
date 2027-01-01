/**
 * The book being read, chosen by reader.html?book=<id>. Everything that is
 * specific to one chapter lives in books/<id>/: book.json, layout.json,
 * solutions.js, widgets.js and pages/.
 */

export const BOOK_ID = new URLSearchParams(location.search).get("book") || "";

if (!/^[a-z0-9][a-z0-9-]*$/.test(BOOK_ID)) {
  location.replace("./");
  throw new Error("No book chosen");
}

/** Book folder relative to reader.html (for fetch, img and CSS urls). */
export const BOOK_DIR = `books/${BOOK_ID}/`;
const _cb = new URLSearchParams(location.search).get("cb");
export const ASSET_Q = `?v=${/^jm(?:0[0-9]|10)[a-z]$/.test(BOOK_ID) ? "s1class5" : /^jm(?:1[2-79]|20|22|23)/.test(BOOK_ID) ? "teach23a" : "s2v22"}${_cb ? `&cb=${encodeURIComponent(_cb)}` : ""}`;
const moduleDir = new URL(`../books/${BOOK_ID}/`, import.meta.url);

const res = await fetch(`${BOOK_DIR}book.json${ASSET_Q}`, { cache: "no-cache" });
if (!res.ok) {
  location.replace("./");
  throw new Error(`Unknown book ${BOOK_ID}`);
}
export const BOOK = await res.json();

/** Prefix for saved ink and UI state; never change it once a book is in use. */
export const STORAGE = BOOK.storage || BOOK_ID;

/** Full display name, e.g. "S3 JM26 (B) Inequalities I". */
export const BOOK_NAME = [BOOK.form, BOOK.code, BOOK.title].filter(Boolean).join(" ");

const { SOLUTIONS } = await import(new URL(`solutions.js${ASSET_Q}`, moduleDir).href);
export const SOLUTION_BY_ID = Object.fromEntries(SOLUTIONS.map((s) => [s.id, s]));

if (BOOK.links) {
  try {
    const lr = await fetch(`${BOOK_DIR}links.json${ASSET_Q}`, { cache: "no-cache" });
    if (lr.ok) {
      const lmap = await lr.json();
      for (const [qid, spec] of Object.entries(lmap)) {
        const sol = SOLUTION_BY_ID[qid];
        if (!sol || sol.links?.length || !spec?.links?.length) continue;
        sol.links = spec.links;
        const flat = [];
        for (const box of sol.boxes || []) {
          for (const st of box.steps || []) if (!st.h) flat.push(st);
        }
        for (const lk of spec.links) {
          for (const idx of lk.steps || []) {
            const st = flat[idx < 0 ? flat.length + idx : idx];
            if (!st) continue;
            if (!st.lk) st.lk = lk.key;
            else if (Array.isArray(st.lk)) { if (!st.lk.includes(lk.key)) st.lk.push(lk.key); }
            else if (st.lk !== lk.key) st.lk = [st.lk, lk.key];
          }
        }
      }
    }
  } catch {}
}

const indices = /^jm24[abc]$/.test(BOOK_ID);
const upper = indices || /^jm(?:1[2-79][a-e]|20[a-e]|2[23][abc]|1517)$/.test(BOOK_ID);
const classroom = upper ? await import("./widgets/s2-classroom.js") : /^jm(?:0[0-9]|10)[a-z]$/.test(BOOK_ID) && BOOK.widgets !== false
  ? await import("./widgets/s1-classroom.js") : null;
const widgets = indices ? (await import("./widgets/jm24/index.js")).workshop(BOOK_ID) : BOOK.widgets === false ? {} : await import(new URL(`widgets.js${ASSET_Q}`, moduleDir).href);

export function hasGraphic(id) {
  return Boolean(widgets.hasGraphic?.(id));
}

export function mountGraphic(id, root, part) {
  root.replaceChildren();
  if (classroom?.mountClassroom(BOOK_ID, id, root, part, widgets, pageImage)) return;
  widgets.mountGraphic?.(id, root, part);
}

export function getS2Lesson(id) {
  return widgets.getS2Lesson?.(id) || null;
}

/** Solution-guide videos (book.json "guides"), keyed by question id. */
export const GUIDE_BY_ID = Object.fromEntries((BOOK.guides || []).map((g) => [g.q, indices ? {...g, s2:true} : g]));

export function hasGuide(id) {
  return Boolean(GUIDE_BY_ID[id]);
}

export function pageImage(n) {
  return `${BOOK_DIR}pages/p${String(n).padStart(2, "0")}.jpg`;
}
