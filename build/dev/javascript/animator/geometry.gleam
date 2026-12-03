//// Trigonometry and the point lists that approximate curved shapes.

import gleam/float
import gleam/int
import gleam/list
import shape.{type Point, Point}

@external(javascript, "./geometry_ffi.mjs", "sin")
fn sin_radians(x: Float) -> Float

@external(javascript, "./geometry_ffi.mjs", "cos")
fn cos_radians(x: Float) -> Float

const pi = 3.141592653589793

fn radians(degrees: Float) -> Float {
  degrees *. pi /. 180.0
}

/// sin of an angle in degrees, times 1000, rounded (for the draw language).
pub fn sin_milli(degrees: Int) -> Int {
  float.round(sin_radians(radians(int.to_float(degrees))) *. 1000.0)
}

/// cos of an angle in degrees, times 1000, rounded (for the draw language).
pub fn cos_milli(degrees: Int) -> Int {
  float.round(cos_radians(radians(int.to_float(degrees))) *. 1000.0)
}

/// Points along a circular arc from one angle to another, in degrees. Angle 0
/// points right (+x) and angles grow clockwise on screen, since y grows downward.
pub fn arc_points(
  center: Point,
  radius: Float,
  from: Float,
  to: Float,
) -> List(Point) {
  let steps =
    int.clamp(float.round(float.absolute_value(to -. from) /. 4.0), 2, 180)
  count_to(steps)
  |> list.map(fn(i) {
    let a =
      radians(from +. { to -. from } *. int.to_float(i) /. int.to_float(steps))
    Point(
      center.x +. radius *. cos_radians(a),
      center.y +. radius *. sin_radians(a),
    )
  })
}

/// Points along a quadratic Bezier curve from a to b, bent toward control.
pub fn curve_points(a: Point, control: Point, b: Point) -> List(Point) {
  count_to(40)
  |> list.map(fn(i) {
    let t = int.to_float(i) /. 40.0
    let u = 1.0 -. t
    Point(
      u *. u *. a.x +. 2.0 *. u *. t *. control.x +. t *. t *. b.x,
      u *. u *. a.y +. 2.0 *. u *. t *. control.y +. t *. t *. b.y,
    )
  })
}

/// A closed outline through the points: the first point is repeated at the end.
pub fn close(points: List(Point)) -> List(Point) {
  case points {
    [first, ..] -> list.append(points, [first])
    [] -> []
  }
}

// The integers 0 to n, inclusive.
fn count_to(n: Int) -> List(Int) {
  list.repeat(Nil, n + 1) |> list.index_map(fn(_, i) { i })
}
