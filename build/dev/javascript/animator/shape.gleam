//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

pub type Shape {
  Line(start: Point, end: Point)
  // Extension shapes. hue is a colour on the colour wheel, in degrees (0 red,
  // 120 green, 240 blue; values wrap around at 360).
  ColorLine(start: Point, end: Point, hue: Int)
  // A full circle, drawn clockwise from its rightmost point.
  Circle(center: Point, radius: Float, hue: Int)
  // An arc from one angle to another in degrees (0 = right, clockwise on screen).
  Arc(center: Point, radius: Float, from: Float, to: Float, hue: Int)
  // A closed outline through the points.
  Polygon(points: List(Point), hue: Int)
  // A smooth curve from start to end, bent toward control.
  Curve(start: Point, control: Point, end: Point, hue: Int)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
