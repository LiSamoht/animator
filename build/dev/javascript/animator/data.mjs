//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

const storage_key = "animator-library";

/**
 * The library to start with: the examples, with the first open.
 */
export function example_library() {
  let drawings = $examples.all;
  let _block;
  if (drawings instanceof $Empty) {
    _block = "";
  } else {
    let name = drawings.head[0];
    _block = name;
  }
  let current = _block;
  return new Library(drawings, current);
}

/**
 * The source of the named drawing.
 */
export function source_of(library, name) {
  return $list.key_find(library.drawings, name);
}

function fix_current(library) {
  let $ = source_of(library, library.current);
  let $1 = library.drawings;
  if ($ instanceof Ok) {
    return library;
  } else if ($1 instanceof $Empty) {
    return library;
  } else {
    let name = $1.head[0];
    return new Library(library.drawings, name);
  }
}

function library_decoder() {
  let drawing = $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
}

/**
 * The library restored from localStorage, or the examples if there is no
 * usable saved library.
 */
export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let text = $[0];
    let $1 = $json.parse(text, library_decoder());
    if ($1 instanceof Ok) {
      if ($1[0].drawings instanceof $Empty) {
        return example_library();
      } else {
        let library = $1[0];
        return fix_current(library);
      }
    } else {
      return example_library();
    }
  } else {
    return example_library();
  }
}

/**
 * Save the library to localStorage as JSON text containing each drawing's code.
 */
export function save(library) {
  let drawings = $json.array(
    library.drawings,
    (d) => {
      return $json.object(
        listPrepend(
          ["name", $json.string(d[0])],
          listPrepend(["source", $json.string(d[1])], $List$Empty$const),
        ),
      );
    },
  );
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(["drawings", drawings], $List$Empty$const),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(storage_key, _capture); })(_pipe$1);
}

/**
 * The library with the named drawing's source replaced.
 */
export function set_source(library, name, source) {
  return new Library(
    $list.map(
      library.drawings,
      (d) => {
        let $ = d[0] === name;
        if ($) {
          return [name, source];
        } else {
          return d;
        }
      },
    ),
    library.current,
  );
}

/**
 * The library with a new drawing (a copy of the default code) added and opened.
 * If the name is already taken, that drawing is opened instead.
 */
export function add(library, name, source) {
  let $ = source_of(library, name);
  if ($ instanceof Ok) {
    return new Library(library.drawings, name);
  } else {
    return new Library(
      $list.append(
        library.drawings,
        listPrepend([name, source], $List$Empty$const),
      ),
      name,
    );
  }
}
