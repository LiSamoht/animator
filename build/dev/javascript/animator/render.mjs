//# sourceMappingURL=render.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import * as $geometry from "./geometry.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Arc, Circle, ColorLine, Curve, Line, Polygon } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

/**
 * A bright CSS colour for a hue in degrees (wrapping around the wheel).
 */
export function hue_color(hue) {
  let h = ((hue % 360) + 360) % 360;
  return ("hsl(" + $int.to_string(h)) + ", 90%, 62%)";
}

export function render_path(path, color) {
  let make = (points, color) => {
    return new RenderPath(points, path.thickness, color, path.start, path.end);
  };
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    return make(listPrepend(a, listPrepend(b, $List$Empty$const)), color);
  } else if ($ instanceof ColorLine) {
    let a = $.start;
    let b = $.end;
    let hue = $.hue;
    return make(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      hue_color(hue),
    );
  } else if ($ instanceof Circle) {
    let c = $.center;
    let r = $.radius;
    let hue = $.hue;
    return make($geometry.arc_points(c, r, 0.0, 360.0), hue_color(hue));
  } else if ($ instanceof Arc) {
    let c = $.center;
    let r = $.radius;
    let from = $.from;
    let to = $.to;
    let hue = $.hue;
    return make($geometry.arc_points(c, r, from, to), hue_color(hue));
  } else if ($ instanceof Polygon) {
    let points = $.points;
    let hue = $.hue;
    return make($geometry.close(points), hue_color(hue));
  } else {
    let a = $.start;
    let control = $.control;
    let b = $.end;
    let hue = $.hue;
    return make($geometry.curve_points(a, control, b), hue_color(hue));
  }
}
