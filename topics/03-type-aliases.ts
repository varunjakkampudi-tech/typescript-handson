// 03 — Type Aliases: naming any type, object/union/function aliases, interface vs type.
// Run: npm run run topics/03-type-aliases.ts

type ID = string | number; // a union type alias — usable anywhere a type is expected

type Point = { x: number; y: number }; // object shape, same idea as an interface

type Handler = (event: string) => void; // function type alias

const idA: ID = 42;
const idB: ID = "abc-123";
const origin: Point = { x: 0, y: 0 };
const onClick: Handler = (event) => console.log("handled:", event);

// Type aliases can also do unions of literal strings (a lightweight enum alternative)
type Status = "pending" | "active" | "done";
function printStatus(status: Status) {
  console.log("status is:", status);
}
printStatus("active");
// printStatus("unknown"); // Error: not assignable to type 'Status'

console.log({ idA, idB, origin, onClick, printStatus });

/* interface vs type — the practical difference:
   - interface: can be "declaration merged" (re-opened and extended later), best for object shapes
     that might grow, and for public library APIs.
   - type: can alias ANYTHING (unions, tuples, primitives, mapped types) — interfaces cannot.
   Rule of thumb: prefer `interface` for object shapes, `type` for everything else. */

export {}; // makes this file a module, so its declarations don't leak into other topic files
