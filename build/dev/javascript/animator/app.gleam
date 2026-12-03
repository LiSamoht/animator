//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/element/keyed
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://lisamoht.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = "https://drive.google.com/file/d/1p9chYbDctmct0KrCDPWbkGNR6Xc-v7Q0/view"

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

const path_color = "#cfe3ff"

// The value of the menu option that creates a new drawing.
const new_drawing_value = "__new_drawing__"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // The error from the current code, or "" if it ran fine.
    error: String,
    library: data.Library,
    shape_slider: Int,
    speed: Float,
    // Changes whenever the drawing menu must be rebuilt (e.g. after a cancelled
    // "new drawing" prompt) so the browser's selection matches the model.
    menu_version: Int,
  )
}

pub type Msg {
  SetCode(String)
  SetShape(String)
  SetSpeed(String)
  ResetClock
  SelectDrawing(String)

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let library = data.load()
  let source =
    result.unwrap(data.source_of(library, library.current), default_code)
  let model =
    Model(
      source:,
      code_open: True,
      error: "",
      library:,
      shape_slider: 10,
      speed: 1.0,
      menu_version: 0,
    )
  let #(model, draw_effect) = redraw(model, True)
  #(model, effect.batch([editor.mount(source, SetCode), draw_effect]))
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// Evaluate the model's code and animate it (or an empty drawing, if it fails),
// recording any error. Optionally restart the animation clock.
fn redraw(model: Model, reset: Bool) -> #(Model, Effect(Msg)) {
  let #(error, paths) = case run_source(model.shape_slider, model.source) {
    Ok(paths) -> #("", list.map(paths, render.render_path(_, path_color)))
    Error(msg) -> #(msg, [])
  }
  #(
    Model(..model, error:),
    effect.from(fn(_) {
      render.set_drawing(paths)
      case reset {
        True -> render.reset_clock()
        False -> Nil
      }
    }),
  )
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, save, evaluate and report errors.
    SetCode(text) -> {
      let library = data.set_source(model.library, model.library.current, text)
      let saved = effect.from(fn(_) { data.save(library) })
      let #(model, draw_effect) =
        redraw(Model(..model, source: text, library:), True)
      #(model, effect.batch([saved, draw_effect]))
    }

    SetShape(text) ->
      case int.parse(text) {
        Ok(n) -> redraw(Model(..model, shape_slider: n), False)
        Error(_) -> #(model, effect.none())
      }

    SetSpeed(text) ->
      case parse_number(text) {
        Ok(rate) -> #(
          Model(..model, speed: rate),
          effect.from(fn(_) { render.set_speed(rate) }),
        )
        Error(_) -> #(model, effect.none())
      }

    ResetClock -> #(model, effect.from(fn(_) { render.reset_clock() }))

    SelectDrawing(name) ->
      case name == new_drawing_value {
        True ->
          case data.prompt_drawing_name() {
            // Cancelled: rebuild the menu so it shows the open drawing again.
            "" -> #(
              Model(..model, menu_version: model.menu_version + 1),
              effect.none(),
            )
            new_name ->
              open_drawing(
                data.add(model.library, new_name, default_code),
                model,
              )
          }
        False ->
          open_drawing(data.Library(..model.library, current: name), model)
      }
  }
}

// Switch to the library's current drawing: show its code (even if broken),
// save which drawing is open, and animate it from the start.
fn open_drawing(library: data.Library, model: Model) -> #(Model, Effect(Msg)) {
  let source =
    result.unwrap(data.source_of(library, library.current), default_code)
  let #(model, draw_effect) =
    redraw(
      Model(..model, source:, library:, menu_version: model.menu_version + 1),
      True,
    )
  #(
    model,
    effect.batch([
      effect.from(fn(_) { data.save(library) }),
      editor.mount(source, SetCode),
      draw_effect,
    ]),
  )
}

fn parse_number(text: String) -> Result(Float, Nil) {
  case float.parse(text) {
    Ok(f) -> Ok(f)
    Error(_) -> int.parse(text) |> result.map(int.to_float)
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
    view_error(model),
    view_controls(model),
  ])
}

fn view_error(model: Model) -> Element(Msg) {
  case model.error {
    "" -> element.none()
    msg ->
      html.pre(
        [
          attr.attribute(
            "style",
            "position:absolute;top:12px;left:56px;right:12px;margin:0;padding:8px 12px;z-index:10;background:#3a1020;color:#ffb3c1;border-radius:6px;font-size:13px;white-space:pre-wrap;",
          ),
        ],
        [html.text(msg)],
      )
  }
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div(
    [
      attr.attribute(
        "style",
        "position:absolute;bottom:0;left:0;right:0;display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:8px 12px;background:rgba(10,10,20,0.85);color:#cfe3ff;font-size:13px;",
      ),
    ],
    [
      view_drawing_menu(model),
      html.label([], [
        html.text("shape "),
        html.input([
          attr.type_("range"),
          attr.attribute("data-test-id", "shape-slider"),
          attr.min("0"),
          attr.max("100"),
          attr.step("1"),
          attr.value(int.to_string(model.shape_slider)),
          event.on_input(SetShape),
        ]),
        html.text(" " <> int.to_string(model.shape_slider)),
      ]),
      html.label([], [
        html.text("speed "),
        html.input([
          attr.type_("range"),
          attr.attribute("data-test-id", "speed-slider"),
          attr.min("-3"),
          attr.max("3"),
          attr.step("0.1"),
          attr.value(float.to_string(model.speed)),
          event.on_input(SetSpeed),
        ]),
        html.text(" " <> float.to_string(model.speed) <> "x"),
      ]),
      html.button([event.on_click(ResetClock)], [html.text("⟲ restart")]),
    ],
  )
}

fn view_drawing_menu(model: Model) -> Element(Msg) {
  let options =
    list.map(model.library.drawings, fn(d) {
      html.option(
        [attr.value(d.0), attr.selected(d.0 == model.library.current)],
        d.0,
      )
    })
  let new_option =
    html.option([attr.value(new_drawing_value)], "+ New drawing…")
  keyed.div([], [
    #(
      int.to_string(model.menu_version),
      html.select(
        [
          attr.attribute("data-test-id", "drawing-select"),
          event.on_change(SelectDrawing),
        ],
        list.append(options, [new_option]),
      ),
    ),
  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
