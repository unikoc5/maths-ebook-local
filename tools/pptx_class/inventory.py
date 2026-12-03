"""List what every slide is built from, straight from the .pptx XML.

    python -X utf8 tools/pptx_class/inventory.py <unzipped_pptx_dir>
"""

import collections
import re
import sys
from pathlib import Path

from lxml import etree

NS = {
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
    "p14": "http://schemas.microsoft.com/office/powerpoint/2010/main",
    "a14": "http://schemas.microsoft.com/office/drawing/2010/main",
    "m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
}
EMU = 12700


def local(el):
    return etree.QName(el).localname


def kind(el):
    """Classify one spTree child (after unwrapping AlternateContent)."""
    tag = local(el)
    if tag == "AlternateContent":
        choice = el.find("mc:Choice", NS)
        inner = [c for c in choice if isinstance(c.tag, str)][0]
        return kind(inner)
    if tag == "contentPart":
        return "ink", el
    if tag == "pic":
        return "picture", el
    if tag == "cxnSp":
        return "line", el
    if tag == "grpSp":
        return "group", el
    if tag == "sp":
        if el.find(".//a14:m", NS) is not None:
            return "math-text", el
        if el.find(".//a:custGeom", NS) is not None:
            return "freeform", el
        if el.find("p:txBody", NS) is not None and "".join(el.itertext()).strip():
            return "text", el
        return "shape", el
    if tag == "graphicFrame":
        return "table/graphic", el
    return tag, el


def walk(container, counts, depth=0):
    for el in container:
        if not isinstance(el.tag, str) or local(el) in ("nvGrpSpPr", "grpSpPr", "extLst"):
            continue
        k, inner = kind(el)
        counts[k] += 1
        if k == "group":
            walk(inner, counts, depth + 1)


def main(root):
    root = Path(root)
    total = collections.Counter()
    for n in range(1, 28):
        x = etree.parse(str(root / "ppt" / "slides" / f"slide{n}.xml"))
        tree = x.find(".//p:cSld/p:spTree", NS)
        counts = collections.Counter()
        walk(tree, counts)
        total.update(counts)
        rels = etree.parse(str(root / "ppt" / "slides" / "_rels" / f"slide{n}.xml.rels"))
        rmap = {r.get("Id"): r.get("Target") for r in rels.getroot()}
        pics = []
        for el in tree.iter("{%s}pic" % NS["p"]):
            if any(local(a) == "Fallback" for a in el.iterancestors()):
                continue
            blip = el.find(".//a:blip", NS)
            off = el.find(".//a:xfrm/a:off", NS)
            ext = el.find(".//a:xfrm/a:ext", NS)
            name = el.find(".//p:cNvPr", NS).get("name")
            pics.append(f"{name}={rmap[blip.get('{%s}embed' % NS['r'])].split('/')[-1]}@{int(off.get('x'))//EMU},{int(off.get('y'))//EMU} {int(ext.get('cx'))//EMU}x{int(ext.get('cy'))//EMU}")
        print(f"slide {n}: {dict(counts)}")
        for p in pics:
            print("   pic", p)
    print("TOTAL", dict(total))


if __name__ == "__main__":
    main(sys.argv[1])
