//# sourceMappingURL=scratch.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $io from "../gleam_stdlib/gleam/io.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $builtins from "./builtins.mjs";
import * as $drawing from "./drawing.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import { Ok } from "./gleam.mjs";
import * as $parser from "./parser.mjs";

export function main() {
  return $list.each(
    $examples.all,
    (e) => {
      let _block;
      let $ = $parser.parse_program(e[1], $builtins.global_frame());
      if ($ instanceof Ok) {
        let p = $[0];
        let $1 = $drawing.try_draw(40, p);
        if ($1 instanceof Ok) {
          let ps = $1[0];
          _block = "ok " + $int.to_string($list.length(ps));
        } else {
          let x = $1[0];
          _block = $errors.error_message(x);
        }
      } else {
        let m = $[0];
        _block = "PARSE " + m;
      }
      let r = _block;
      return $io.println((e[0] + ": ") + r);
    },
  );
}
