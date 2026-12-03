import builtins
import drawing
import examples
import gleam/io
import gleam/list
import parser
import errors
import gleam/int

pub fn main() {
  list.each(examples.all, fn(e) {
    let r = case parser.parse_program(e.1, builtins.global_frame()) {
      Error(m) -> "PARSE " <> m
      Ok(p) -> case drawing.try_draw(40, p) {
        Ok(ps) -> "ok " <> int.to_string(list.length(ps))
        Error(x) -> errors.error_message(x)
      }
    }
    io.println(e.0 <> ": " <> r)
  })
}
