"""JM30 JM31 Intensive probability class deck: the solution films as click-by-click manim-slides.

    python -X utf8 tools/build_jm3031_deck.py [scene ...]

Each question slide is the guide scene from jm3031_slides.py, played one component per click
the way a teacher steps through PowerPoint: the question alone, then each step's picture with
its caption, then each result, then the answer badge. `Deck` turns the scene's own beats into
clicks; a caption and the result that follows it straight away stay on one click.

The notes of every click read "Slide n/N: title", which books/jm3031/class/slides.html uses to
map deck steps to slides.
"""

from manim import BOLD, DOWN, FadeIn, FadeOut, LaggedStart, Line, ManimColor, VGroup
from manim_slides import Slide

import jm3031_slides as js
from jm3031_slides import BLUE, EDGE, GOLD, GREEN, MINUS, MUTED, PANEL, PINK, RED, TXT, Slides

QUESTIONS = ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q11", "Q12", "Q13", "Q14", "Q15", "Q16", "Q17", "Q18", "Q19",
             "S6", "S7", "S8", "S9", "S10"]
DECK = ["Title", "KeyIdeas", *QUESTIONS, "Summary"]
NAMES = {"Title": "Title", "KeyIdeas": "Key ideas", "Summary": "Summary",
         **{q: (f"MC question {q[1:]}" if q[0] == "Q" else f"Short question {q[1:]}") for q in QUESTIONS}}


class Deck:
    """Put first in the bases: clicks fall between a scene's components instead of timed stops."""

    def setup(self):
        super().setup()
        self.camera.background_color = ManimColor(js.BG)
        self.clicks, self.dirty, self.quiet = 0, False, False

    def note(self):
        n = DECK.index(type(self).__name__) + 1
        return f"Slide {n}/{len(DECK)}: {NAMES[type(self).__name__]}\nClick {self.clicks + 1} of the slide."

    def click(self):
        """End the shown part here; the next part waits for the teacher's click."""
        if self.dirty:
            self.next_slide(notes=self.note())
            self.clicks += 1
            self.dirty = False

    def play(self, *anims, **kwargs):
        if not self.quiet:
            self.dirty = True
        return super().play(*anims, **kwargs)

    def header(self):
        self.next_slide(notes=self.note())
        self.clicks = 1
        before = set(self.mobjects)
        super().header()
        new = [m for m in self.mobjects if m not in before]
        self.remove(*new)
        self.play(LaggedStart(*[FadeIn(m, shift=DOWN * 0.1) for m in new], lag_ratio=0.15), run_time=0.8)

    def step(self, s):
        self.click()
        self.quiet = True
        super().step(s)
        self.quiet = False

    def beat(self, hold=None):
        self.wait(0.3)
        self.dirty = True

    def show(self, *mobs, rt=0.6):
        self.click()
        super().show(*mobs, rt=rt)

    def answer(self, letter, p=(1150, 52)):
        self.click()
        super().answer(letter, p)


for _q in QUESTIONS:
    globals()[_q] = type(_q, (Deck, Slide, getattr(js, _q)), {})


class Opening(Deck, Slide, Slides):
    """A deck page with a gold title chip instead of a question."""

    def chip(self, s, w):
        self.next_slide(notes=self.note())
        self.clicks = 1
        g = self.tile(s, (40 + w / 2, 52), w, 52, 28, js.BG, GOLD, GOLD, BOLD, r=12)
        self.quiet = True
        self.play(FadeIn(g, shift=DOWN * 0.1), run_time=0.5)
        self.quiet = False


class Title(Opening):
    def construct(self):
        self.next_slide(notes=self.note())
        self.clicks = 1
        chip = self.tile("JM30 + JM31  Intensive", (640, 170), 380, 56, 28, js.BG, GOLD, GOLD, BOLD, r=14)
        big = self.text("Probability", (640, 300), 104, TXT, BOLD)
        sub = self.text("Questions worked slide by slide", (640, 402), 34, MUTED)
        kinds = [("Counting", GREEN), ("Tables", BLUE), ("Tree diagrams", PINK)]
        tiles = VGroup(*[self.tile(s, (390 + 250 * i, 540), 220, 70, 30, c, js.TINT[c], c, r=14)
                         for i, (s, c) in enumerate(kinds)])
        self.play(FadeIn(chip, shift=DOWN * 0.1), FadeIn(big, shift=DOWN * 0.15), run_time=0.9)
        self.play(FadeIn(sub), LaggedStart(*[FadeIn(t, shift=DOWN * 0.1) for t in tiles], lag_ratio=0.25), run_time=1.0)
        self.wait(0.5)


class KeyIdeas(Opening):
    def construct(self):
        self.chip("Key ideas", 180)

        self.step("Probability compares the favourable outcomes with all the outcomes.")
        lhs = self.text("P(E)  =", (300, 200), 48, TXT)
        f = self.frac("number of favourable outcomes", "total number of outcomes", (690, 200), 38, TXT, GOLD)
        self.play(FadeIn(lhs), FadeIn(f), run_time=0.8)
        note = self.text("Every outcome must be equally likely.", (640, 292), 28, MUTED)
        self.show(note)
        self.beat()

        self.step("A probability is never below 0 and never above 1.")
        y = 410
        x0, x1 = 300, 980
        axis = Line(self.P(x0, y), self.P(x1, y), color=TXT, stroke_width=self.w(4))
        ticks = VGroup(*[Line(self.P(x, y - 14), self.P(x, y + 14), color=TXT, stroke_width=self.w(3)) for x in (x0, x1)])
        words = VGroup(self.text("0", (x0, y + 44), 34), self.text("1", (x1, y + 44), 34),
                       self.text("impossible", (x0, y - 44), 26, RED), self.text("certain", (x1, y - 44), 26, GREEN),
                       self.text(f"0  ≤  P(E)  ≤  1", (640, y + 44), 34, GOLD))
        self.play(FadeIn(axis), FadeIn(ticks), FadeIn(words), run_time=0.9)
        self.beat()

        self.step(f"The complement: P(not E) = 1 {MINUS} P(E). Count whichever set is smaller.")
        comp = self.text(f"P(not E)  =  1  {MINUS}  P(E)", (640, 560), 40, BLUE)
        self.play(FadeIn(comp, shift=DOWN * 0.1), run_time=0.7)
        self.wait(1.0)


class Summary(Opening):
    def construct(self):
        self.chip("Summary", 170)
        rows = [("1", "List every equally likely outcome first: a table for two picks, a tree for three.", BLUE),
                ("2", "Colour the favourable outcomes, then count them.", GREEN),
                ("3", "Cross out outcomes that cannot happen, such as the same card twice.", RED),
                ("4", "For ‘at least’ or ‘less than’, the smaller set may be quicker: subtract.", GOLD)]
        self.step("How to find a probability by counting.")
        for i, (n, words, color) in enumerate(rows):
            y = 180 + 110 * i
            g = VGroup(self.box((640, y), 1120, 86, PANEL, EDGE, r=14),
                       self.tile(n, (128, y), 50, 50, 28, js.BG, color, color, BOLD, r=12),
                       self.text(words, (176, y), 28, TXT, left=True))
            self.show(g)
            self.beat()
        self.wait(1.0)


SCENES = DECK
