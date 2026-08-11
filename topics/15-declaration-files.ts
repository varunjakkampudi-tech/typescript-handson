// 15 — Declaration Files (.d.ts): describing the shape of plain-JS code for the type checker.
// Run: npm run run topics/15-declaration-files.ts
//
// 15-declaration-files.d.ts (next to this file) declares types for a fictional untyped
// package called "untyped-math-lib". Because there's no real package installed, this file
// is mainly meant to be READ (open it alongside this one) and type-checked, not executed
// end-to-end — but the pattern below is exactly how you'd consume such a package.

// import { double, square } from "untyped-math-lib"; // would now be fully typed thanks to the .d.ts
// console.log(double(21), square(4));

console.log(`
.d.ts files contain ONLY type information — no runtime code. They let you:
  1. Add types to a plain-JS dependency that doesn't ship its own (like the example
     in 15-declaration-files.d.ts).
  2. Describe global variables injected by a script tag (declare global { ... }).
  3. Ship type definitions alongside a published JS library (via "types" in package.json).

Most popular untyped packages already have community types on DefinitelyTyped:
  npm install --save-dev @types/<package-name>
`);

export {}; // makes this file a module, so its declarations don't leak into other topic files
