// 04 — Enums: numeric, string, and const enums.
// Run: npm run run topics/04-enums.ts

enum Role {
  User,      // 0
  Editor,    // 1
  Admin,     // 2
}
console.log("numeric enum:", Role.Admin, "->", Role[Role.Admin]); // 2 -> "Admin" (reverse mapping)

enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT",
}
console.log("string enum:", Direction.Up); // "UP" — no reverse mapping for string enums

// This project's tsc configuration inlines const-enum members in emitted JS.
// Other transpilers or preserveConstEnums can retain an enum object.
// See https://www.typescriptlang.org/docs/handbook/enums.html#const-enums
const enum HttpStatus {
  Continue = 100,
  Ok = 200,
  NoContent = 204,
  MovedPermanently = 301,
  NotFound = 404,
  ServerError = 500,
}
function isSuccess(status: HttpStatus) {
  // RFC 9110 §15: only 2xx statuses are in the Successful class.
  return status >= 200 && status < 300;
}
console.log("const enum: 100 is successful:", isSuccess(HttpStatus.Continue));
console.log("const enum: 200 is successful:", isSuccess(HttpStatus.Ok));
console.log("const enum: 204 is successful:", isSuccess(HttpStatus.NoContent));
console.log("const enum: 301 is successful:", isSuccess(HttpStatus.MovedPermanently));
console.log("const enum: 404 is successful:", isSuccess(HttpStatus.NotFound));
console.log("const enum: 500 is successful:", isSuccess(HttpStatus.ServerError));

// Modern alternative many teams prefer: a union of string literals (see 03-type-aliases.ts)
// — no runtime footprint at all, and works better with plain JS interop.
type RoleLiteral = "user" | "editor" | "admin";
const literalRole: RoleLiteral = "admin";
console.log("literal union alternative:", literalRole);

export {}; // makes this file a module, so its declarations don't leak into other topic files
