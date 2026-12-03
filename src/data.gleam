//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── The library ───────────────────────────────────────────────────────────────

/// All saved drawings (name and source, in menu order) and the name of the
/// drawing that is open.
pub type Library {
  Library(drawings: List(#(String, String)), current: String)
}

const storage_key = "animator-library"

/// The library to start with: the examples, with the first open.
pub fn example_library() -> Library {
  let drawings = examples.all
  let current = case drawings {
    [#(name, _), ..] -> name
    [] -> ""
  }
  Library(drawings:, current:)
}

/// The library restored from localStorage, or the examples if there is no
/// usable saved library.
pub fn load() -> Library {
  case storage_get(storage_key) {
    Error(_) -> example_library()
    Ok(text) ->
      case json.parse(text, library_decoder()) {
        Ok(Library([_, ..], _) as library) -> fix_current(library)
        _ -> example_library()
      }
  }
}

/// Save the library to localStorage as JSON text containing each drawing's code.
pub fn save(library: Library) -> Nil {
  let drawings =
    json.array(library.drawings, fn(d) {
      json.object([#("name", json.string(d.0)), #("source", json.string(d.1))])
    })
  json.object([
    #("current", json.string(library.current)),
    #("drawings", drawings),
  ])
  |> json.to_string
  |> storage_set(storage_key, _)
}

fn library_decoder() -> decode.Decoder(Library) {
  let drawing = {
    use name <- decode.field("name", decode.string)
    use source <- decode.field("source", decode.string)
    decode.success(#(name, source))
  }
  use current <- decode.field("current", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing))
  decode.success(Library(drawings:, current:))
}

// If current names no drawing, open the first one.
fn fix_current(library: Library) -> Library {
  case source_of(library, library.current), library.drawings {
    Ok(_), _ -> library
    Error(_), [#(name, _), ..] -> Library(..library, current: name)
    Error(_), [] -> library
  }
}

/// The source of the named drawing.
pub fn source_of(library: Library, name: String) -> Result(String, Nil) {
  list.key_find(library.drawings, name)
}

/// The library with the named drawing's source replaced.
pub fn set_source(library: Library, name: String, source: String) -> Library {
  Library(
    ..library,
    drawings: list.map(library.drawings, fn(d) {
      case d.0 == name {
        True -> #(name, source)
        False -> d
      }
    }),
  )
}

/// The library with a new drawing (a copy of the default code) added and opened.
/// If the name is already taken, that drawing is opened instead.
pub fn add(library: Library, name: String, source: String) -> Library {
  case source_of(library, name) {
    Ok(_) -> Library(..library, current: name)
    Error(_) ->
      Library(
        drawings: list.append(library.drawings, [#(name, source)]),
        current: name,
      )
  }
}
