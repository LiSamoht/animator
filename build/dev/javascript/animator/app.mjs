//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src\\app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, error, library, shape_slider, speed, menu_version) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.library = library;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.menu_version = menu_version;
  }
}
export const Model$Model = (source, code_open, error, library, shape_slider, speed, menu_version) =>
  new Model(source, code_open, error, library, shape_slider, speed, menu_version);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$library = (value) => value.library;
export const Model$Model$3 = (value) => value.library;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$menu_version = (value) => value.menu_version;
export const Model$Model$6 = (value) => value.menu_version;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const path_color = "#cfe3ff";

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const new_drawing_value = "__new_drawing__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://lisamoht.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "https://drive.google.com/file/d/1p9chYbDctmct0KrCDPWbkGNR6Xc-v7Q0/view";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function redraw(model, reset) {
  let _block;
  let $1 = run_source(model.shape_slider, model.source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [
      "",
      $list.map(
        paths,
        (_capture) => { return $render.render_path(_capture, path_color); },
      ),
    ];
  } else {
    let msg = $1[0];
    _block = [msg, $List$Empty$const];
  }
  let $ = _block;
  let error = $[0];
  let paths = $[1];
  return [
    new Model(
      model.source,
      model.code_open,
      error,
      model.library,
      model.shape_slider,
      model.speed,
      model.menu_version,
    ),
    $effect.from(
      (_) => {
        $render.set_drawing(paths);
        if (reset) {
          return $render.reset_clock();
        } else {
          return undefined;
        }
      },
    ),
  ];
}

export function init(_) {
  let library = $data.load();
  let source = $result.unwrap(
    $data.source_of(library, library.current),
    default_code,
  );
  let model = new Model(source, true, "", library, 10, 1.0, 0);
  let $ = redraw(model, true);
  let model$1 = $[0];
  let draw_effect = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(draw_effect, $List$Empty$const),
      ),
    ),
  ];
}

function open_drawing(library, model) {
  let source = $result.unwrap(
    $data.source_of(library, library.current),
    default_code,
  );
  let $ = redraw(
    new Model(
      source,
      model.code_open,
      model.error,
      library,
      model.shape_slider,
      model.speed,
      model.menu_version + 1,
    ),
    true,
  );
  let model$1 = $[0];
  let draw_effect = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $effect.from((_) => { return $data.save(library); }),
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(draw_effect, $List$Empty$const),
        ),
      ),
    ),
  ];
}

function parse_number(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(text);
    return $result.map(_pipe, $int.to_float);
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.set_source(model.library, model.library.current, text);
    let saved = $effect.from((_) => { return $data.save(library); });
    let $ = redraw(
      new Model(
        text,
        model.code_open,
        model.error,
        library,
        model.shape_slider,
        model.speed,
        model.menu_version,
      ),
      true,
    );
    let model$1 = $[0];
    let draw_effect = $[1];
    return [
      model$1,
      $effect.batch(
        listPrepend(saved, listPrepend(draw_effect, $List$Empty$const)),
      ),
    ];
  } else if (msg instanceof SetShape) {
    let text = msg[0];
    let $ = $int.parse(text);
    if ($ instanceof Ok) {
      let n = $[0];
      return redraw(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.library,
          n,
          model.speed,
          model.menu_version,
        ),
        false,
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let text = msg[0];
    let $ = parse_number(text);
    if ($ instanceof Ok) {
      let rate = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.library,
          model.shape_slider,
          rate,
          model.menu_version,
        ),
        $effect.from((_) => { return $render.set_speed(rate); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ResetClock) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    let $ = name === new_drawing_value;
    if ($) {
      let $1 = $data.prompt_drawing_name();
      if ($1 === "") {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.library,
            model.shape_slider,
            model.speed,
            model.menu_version + 1,
          ),
          $effect.none(),
        ];
      } else {
        let new_name = $1;
        return open_drawing(
          $data.add(model.library, new_name, default_code),
          model,
        );
      }
    } else {
      return open_drawing(
        (() => {
          let _record = model.library;
          return new $data.Library(_record.drawings, name);
        })(),
        model,
      );
    }
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.error,
        model.library,
        model.shape_slider,
        model.speed,
        model.menu_version,
      ),
      $effect.none(),
    ];
  }
}

function view_drawing_menu(model) {
  let options = $list.map(
    model.library.drawings,
    (d) => {
      return $html.option(
        listPrepend(
          $attr.value(d[0]),
          listPrepend(
            $attr.selected(d[0] === model.library.current),
            $List$Empty$const,
          ),
        ),
        d[0],
      );
    },
  );
  let new_option = $html.option(
    listPrepend($attr.value(new_drawing_value), $List$Empty$const),
    "+ New drawing…",
  );
  return $keyed.div(
    $List$Empty$const,
    listPrepend(
      [
        $int.to_string(model.menu_version),
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
          $list.append(options, listPrepend(new_option, $List$Empty$const)),
        ),
      ],
      $List$Empty$const,
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend(
      $attr.attribute(
        "style",
        "position:absolute;bottom:0;left:0;right:0;display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:8px 12px;background:rgba(10,10,20,0.85);color:#cfe3ff;font-size:13px;",
      ),
      $List$Empty$const,
    ),
    listPrepend(
      view_drawing_menu(model),
      listPrepend(
        $html.label(
          $List$Empty$const,
          listPrepend(
            $html.text("shape "),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("data-test-id", "shape-slider"),
                    listPrepend(
                      $attr.min("0"),
                      listPrepend(
                        $attr.max("100"),
                        listPrepend(
                          $attr.step("1"),
                          listPrepend(
                            $attr.value($int.to_string(model.shape_slider)),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetShape(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              listPrepend(
                $html.text(" " + $int.to_string(model.shape_slider)),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        listPrepend(
          $html.label(
            $List$Empty$const,
            listPrepend(
              $html.text("speed "),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("data-test-id", "speed-slider"),
                      listPrepend(
                        $attr.min("-3"),
                        listPrepend(
                          $attr.max("3"),
                          listPrepend(
                            $attr.step("0.1"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.text((" " + $float.to_string(model.speed)) + "x"),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $event.on_click(Msg$ResetClock$const),
                $List$Empty$const,
              ),
              listPrepend($html.text("⟲ restart"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      listPrepend(
        $attr.attribute(
          "style",
          "position:absolute;top:12px;left:56px;right:12px;margin:0;padding:8px 12px;z-index:10;background:#3a1020;color:#ffb3c1;border-radius:6px;font-size:13px;white-space:pre-wrap;",
        ),
        $List$Empty$const,
      ),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          view_error(model),
          listPrepend(view_controls(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      337,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 10797,
        end: 10846,
        pattern_start: 10808,
        pattern_end: 10813
      }
    )
  }
  return undefined;
}
