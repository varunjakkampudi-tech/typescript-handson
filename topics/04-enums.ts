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

// `const enum` is fully inlined at compile time — zero runtime object, fastest option
const enum HttpStatus {
  Ok = 200,
  NotFound = 404,
  ServerError = 500,
}
function isSuccess(status: HttpStatus) {
  return status < 400;
}
console.log("const enum inlined, no runtime object:", isSuccess(HttpStatus.Ok));

// Modern alternative many teams prefer: a union of string literals (see 03-type-aliases.ts)
// — no runtime footprint at all, and works better with plain JS interop.
type RoleLiteral = "user" | "editor" | "admin";
const literalRole: RoleLiteral = "admin";
console.log("literal union alternative:", literalRole);

export {}; // makes this file a module, so its declarations don't leak into other topic files
