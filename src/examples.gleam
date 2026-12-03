//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "color_bloom",
    "fn draw(shape_slider: Int) -> List(Path) {
  let petals = 6 + shape_slider / 10
  list.flatten([
    petal_ring(0, petals),
    [Path(Circle(Point(0, 0), 60, 50), petals * 6, petals * 6 + 20, 4)],
    [Path(Polygon(star(0, 5, 0), 200), petals * 6 + 20, petals * 6 + 50, 3)],
  ])
}

// Curves bending out from the center, one per petal, each in its own hue.
fn petal_ring(i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let angle = i * 360 / n
      let tip = Point(cos(angle) * 380 / 1000, sin(angle) * 380 / 1000)
      let bend = Point(cos(angle + 40) * 300 / 1000, sin(angle + 40) * 300 / 1000)
      [
        Path(Curve(Point(0, 0), bend, tip, angle), i * 6, i * 6 + 30, 5),
        Path(Arc(tip, 40, angle - 90, angle + 90, angle + 60), i * 6 + 10, i * 6 + 40, 3),
        ..petal_ring(i + 1, n)
      ]
    }
  }
}

// The corners of a five-pointed star outline.
fn star(i: Int, n: Int, _unused: Int) -> List(Point) {
  case i == n {
    True -> []
    False -> {
      let a = i * 144 - 90
      [Point(cos(a) * 140 / 1000, sin(a) * 140 / 1000), ..star(i + 1, n, 0)]
    }
  }
}
",
  ),
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
]
