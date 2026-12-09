// 15 — Declaration Files (.d.ts): describing the shape of plain-JS code for the type checker.
// Run: npm run run topics/15-declaration-files.ts
//
// 15-untyped-math-lib.d.ts describes a fictional package. A type query checks
// that contract at compile time without importing the package at runtime.
type UntypedMathLib = typeof import("untyped-math-lib");

function compileOnly(lib: UntypedMathLib): [number, number] {
  const doubled: number = lib.double(21);
  const squared: number = lib.square(4);
  // @ts-expect-error The declaration must reject string input.
  lib.double("21");
  return [doubled, squared];
}

// Keep the compiler example above uncalled: no runtime package is installed.

console.log(`
.d.ts files contain ONLY type information — no runtime code. They let you:
  1. Add types to a plain-JS dependency that doesn't ship its own (like the example
     in 15-untyped-math-lib.d.ts).
  2. Describe global variables injected by a script tag (declare global { ... }).
  3. Ship type definitions alongside a published JS library (via "types" in package.json).

Most popular untyped packages already have community types on DefinitelyTyped:
  npm install --save-dev @types/<package-name>
`);

export {}; // makes this file a module, so its declarations don't leak into other topic files
