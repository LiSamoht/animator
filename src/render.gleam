//// Convert each shape into a list of points called a RenderPath.

import geometry
import gleam/int
import shape.{
  type Path, type Point, Arc, Circle, ColorLine, Curve, Line, Polygon,
}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

pub fn render_path(path: Path, color: String) -> RenderPath {
  let make = fn(points, color) {
    RenderPath(points, path.thickness, color, path.start, path.end)
  }
  case path.shape {
    Line(a, b) -> make([a, b], color)
    ColorLine(a, b, hue) -> make([a, b], hue_color(hue))
    Circle(c, r, hue) ->
      make(geometry.arc_points(c, r, 0.0, 360.0), hue_color(hue))
    Arc(c, r, from, to, hue) ->
      make(geometry.arc_points(c, r, from, to), hue_color(hue))
    Polygon(points, hue) -> make(geometry.close(points), hue_color(hue))
    Curve(a, control, b, hue) ->
      make(geometry.curve_points(a, control, b), hue_color(hue))
  }
}

/// A bright CSS colour for a hue in degrees (wrapping around the wheel).
pub fn hue_color(hue: Int) -> String {
  let h = { { hue % 360 } + 360 } % 360
  "hsl(" <> int.to_string(h) <> ", 90%, 62%)"
}
