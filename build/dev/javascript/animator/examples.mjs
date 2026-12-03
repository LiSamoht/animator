//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "color_bloom",
    "fn draw(shape_slider: Int) -> List(Path) {\n  let petals = 6 + shape_slider / 10\n  list.flatten([\n    petal_ring(0, petals),\n    [Path(Circle(Point(0, 0), 60, 50), petals * 6, petals * 6 + 20, 4)],\n    [Path(Polygon(star(0, 5, 0), 200), petals * 6 + 20, petals * 6 + 50, 3)],\n  ])\n}\n\n// Curves bending out from the center, one per petal, each in its own hue.\nfn petal_ring(i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let angle = i * 360 / n\n      let tip = Point(cos(angle) * 380 / 1000, sin(angle) * 380 / 1000)\n      let bend = Point(cos(angle + 40) * 300 / 1000, sin(angle + 40) * 300 / 1000)\n      [\n        Path(Curve(Point(0, 0), bend, tip, angle), i * 6, i * 6 + 30, 5),\n        Path(Arc(tip, 40, angle - 90, angle + 90, angle + 60), i * 6 + 10, i * 6 + 40, 3),\n        ..petal_ring(i + 1, n)\n      ]\n    }\n  }\n}\n\n// The corners of a five-pointed star outline.\nfn star(i: Int, n: Int, _unused: Int) -> List(Point) {\n  case i == n {\n    True -> []\n    False -> {\n      let a = i * 144 - 90\n      [Point(cos(a) * 140 / 1000, sin(a) * 140 / 1000), ..star(i + 1, n, 0)]\n    }\n  }\n}\n",
  ],
  listPrepend(
    [
      "fan",
      "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
    ],
    listPrepend(
      [
        "square_spiral",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "string_art",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "tree",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
          ],
          $List$Empty$const,
        ),
      ),
    ),
  ),
);
