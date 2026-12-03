//# sourceMappingURL=geometry.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import { sin as sin_radians, cos as cos_radians } from "./geometry_ffi.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Point } from "./shape.mjs";

const pi = 3.141592653589793;

function radians(degrees) {
  return ((degrees * pi)) / 180.0;
}

/**
 * sin of an angle in degrees, times 1000, rounded (for the draw language).
 */
export function sin_milli(degrees) {
  return $float.round(sin_radians(radians($int.to_float(degrees))) * 1000.0);
}

/**
 * cos of an angle in degrees, times 1000, rounded (for the draw language).
 */
export function cos_milli(degrees) {
  return $float.round(cos_radians(radians($int.to_float(degrees))) * 1000.0);
}

function count_to(n) {
  let _pipe = $list.repeat(undefined, n + 1);
  return $list.index_map(_pipe, (_, i) => { return i; });
}

/**
 * Points along a circular arc from one angle to another, in degrees. Angle 0
 * points right (+x) and angles grow clockwise on screen, since y grows downward.
 */
export function arc_points(center, radius, from, to) {
  let steps = $int.clamp(
    $float.round($float.absolute_value(to - from) / 4.0),
    2,
    180,
  );
  let _pipe = count_to(steps);
  return $list.map(
    _pipe,
    (i) => {
      let a = radians(
        from + (divideFloat(
          ((to - from) * $int.to_float(i)),
          $int.to_float(steps)
        )),
      );
      return new Point(
        center.x + (radius * cos_radians(a)),
        center.y + (radius * sin_radians(a)),
      );
    },
  );
}

/**
 * Points along a quadratic Bezier curve from a to b, bent toward control.
 */
export function curve_points(a, control, b) {
  let _pipe = count_to(40);
  return $list.map(
    _pipe,
    (i) => {
      let t = $int.to_float(i) / 40.0;
      let u = 1.0 - t;
      return new Point(
        (((u * u) * a.x) + (((2.0 * u) * t) * control.x)) + ((t * t) * b.x),
        (((u * u) * a.y) + (((2.0 * u) * t) * control.y)) + ((t * t) * b.y),
      );
    },
  );
}

/**
 * A closed outline through the points: the first point is repeated at the end.
 */
export function close(points) {
  if (points instanceof $Empty) {
    return points;
  } else {
    let first = points.head;
    return $list.append(points, listPrepend(first, $List$Empty$const));
  }
}
