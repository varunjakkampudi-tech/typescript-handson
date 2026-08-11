// 11 — Mapped & Conditional Types: building new types FROM other types, programmatically.
// Run: npm run run topics/11-mapped-conditional-types.ts

interface User {
  id: number;
  name: string;
  email: string;
}

// Mapped type: loop over every key K of T, transforming each one the same way.
// This is literally how the built-in Readonly<T> and Partial<T> are implemented.
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
type MyPartial<T> = { [K in keyof T]?: T[K] };

const readonlyUser: MyReadonly<User> = { id: 1, name: "Aria", email: "a@x.com" };
const partialUser: MyPartial<User> = { name: "Zed" }; // everything else optional

// Mapped type with `as` clause — rename keys while mapping (e.g. add a "get" prefix)
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };
type UserGetters = Getters<User>; // { getId: () => number; getName: () => string; ... }

// Conditional type: `A extends B ? X : Y` — picks a type based on a condition
type IsString<T> = T extends string ? "yes" : "no";
type A = IsString<string>; // "yes"
type B = IsString<number>; // "no"

// A practical conditional type: unwrap a Promise's resolved value type
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type Resolved = Unwrap<Promise<number>>; // number

console.log({ readonlyUser, partialUser });
console.log("These type-level examples (IsString, Unwrap, Getters) only exist at compile time —");
console.log("run `npm run typecheck` and hover over the type aliases in your editor to inspect them.");

export {}; // makes this file a module, so its declarations don't leak into other topic files
