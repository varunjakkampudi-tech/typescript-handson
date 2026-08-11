// 01 — Basic Types: primitives, arrays, tuples, any/unknown/never, type inference.
// Run: npm run run topics/01-basic-types.ts

let username: string = "Aria";
let age: number = 25;
let isAdmin: boolean = true;
let tags: string[] = ["admin", "editor"];
let coords: [number, number] = [12.34, 56.78]; // tuple: fixed length & types per position

// Type inference — TS infers `count` is `number` without an annotation
let count = 10;
// count = "10"; // Error: Type 'string' is not assignable to type 'number'

// `any` disables type checking entirely — avoid it, it defeats the purpose of TS
let anything: any = "could be anything";
anything = 42; // no error, but no safety either

// `unknown` is the type-safe alternative to `any` — you must narrow it before use
let userInput: unknown = "42";
if (typeof userInput === "string") {
  console.log("narrowed to string, length:", userInput.length); // safe here
}

// `never` represents a value that should never occur (e.g. a function that always throws)
function fail(message: string): never {
  throw new Error(message);
}

console.log({ username, age, isAdmin, tags, coords, count, anything });

export {}; // makes this file a module, so its declarations don't leak into other topic files
