//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class ColorLine extends $CustomType {
  constructor(start, end, hue) {
    super();
    this.start = start;
    this.end = end;
    this.hue = hue;
  }
}
export const Shape$ColorLine = (start, end, hue) =>
  new ColorLine(start, end, hue);
export const Shape$isColorLine = (value) => value instanceof ColorLine;
export const Shape$ColorLine$start = (value) => value.start;
export const Shape$ColorLine$0 = (value) => value.start;
export const Shape$ColorLine$end = (value) => value.end;
export const Shape$ColorLine$1 = (value) => value.end;
export const Shape$ColorLine$hue = (value) => value.hue;
export const Shape$ColorLine$2 = (value) => value.hue;

export class Circle extends $CustomType {
  constructor(center, radius, hue) {
    super();
    this.center = center;
    this.radius = radius;
    this.hue = hue;
  }
}
export const Shape$Circle = (center, radius, hue) =>
  new Circle(center, radius, hue);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;
export const Shape$Circle$hue = (value) => value.hue;
export const Shape$Circle$2 = (value) => value.hue;

export class Arc extends $CustomType {
  constructor(center, radius, from, to, hue) {
    super();
    this.center = center;
    this.radius = radius;
    this.from = from;
    this.to = to;
    this.hue = hue;
  }
}
export const Shape$Arc = (center, radius, from, to, hue) =>
  new Arc(center, radius, from, to, hue);
export const Shape$isArc = (value) => value instanceof Arc;
export const Shape$Arc$center = (value) => value.center;
export const Shape$Arc$0 = (value) => value.center;
export const Shape$Arc$radius = (value) => value.radius;
export const Shape$Arc$1 = (value) => value.radius;
export const Shape$Arc$from = (value) => value.from;
export const Shape$Arc$2 = (value) => value.from;
export const Shape$Arc$to = (value) => value.to;
export const Shape$Arc$3 = (value) => value.to;
export const Shape$Arc$hue = (value) => value.hue;
export const Shape$Arc$4 = (value) => value.hue;

export class Polygon extends $CustomType {
  constructor(points, hue) {
    super();
    this.points = points;
    this.hue = hue;
  }
}
export const Shape$Polygon = (points, hue) => new Polygon(points, hue);
export const Shape$isPolygon = (value) => value instanceof Polygon;
export const Shape$Polygon$points = (value) => value.points;
export const Shape$Polygon$0 = (value) => value.points;
export const Shape$Polygon$hue = (value) => value.hue;
export const Shape$Polygon$1 = (value) => value.hue;

export class Curve extends $CustomType {
  constructor(start, control, end, hue) {
    super();
    this.start = start;
    this.control = control;
    this.end = end;
    this.hue = hue;
  }
}
export const Shape$Curve = (start, control, end, hue) =>
  new Curve(start, control, end, hue);
export const Shape$isCurve = (value) => value instanceof Curve;
export const Shape$Curve$start = (value) => value.start;
export const Shape$Curve$0 = (value) => value.start;
export const Shape$Curve$control = (value) => value.control;
export const Shape$Curve$1 = (value) => value.control;
export const Shape$Curve$end = (value) => value.end;
export const Shape$Curve$2 = (value) => value.end;
export const Shape$Curve$hue = (value) => value.hue;
export const Shape$Curve$3 = (value) => value.hue;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
