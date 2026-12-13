# TypeScript Hands-On

Hands-on TypeScript exercises for learning how the type system describes everyday JavaScript. Start with [basic types](topics/01-basic-types.ts), then move on to interfaces, narrowing, and generics.

## Quick start

Use a current Node.js LTS release and npm. Install the exact packages from the committed lockfile:

```sh
npm ci
npm run run topics/06-classes.ts
npm run typecheck
npm test
```

The classes example prints a shape area and an account balance. It also contrasts TypeScript's compiler-checked `private` with a JavaScript `#private` field, which is not an ordinary property at runtime. This is an encapsulation example, not a security boundary or a banking implementation. See the [TypeScript classes handbook](https://www.typescriptlang.org/docs/handbook/2/classes.html#caveats). The runner executes a single example through `tsx`; it does not type-check the project. Run `npm run typecheck` separately to check all examples with [the project compiler settings](tsconfig.json). `npm test` runs every topic through the same runner and checks representative output so runtime regressions are caught too. CI verifies Node.js 22 and 24 on Windows and Linux. Follow [types at runtime](docs/types-at-runtime.md) to compare a tested runtime guard, erased assertions, and the compile-only declaration example.

## Topics

| # | File | Topic |
|---|------|-------|
| 01 | `basic-types.ts` | Primitives, arrays, tuples, any/unknown/never |
| 02 | `interfaces.ts` | Object shapes, optional/readonly, extends, implements |
| 03 | `type-aliases.ts` | Naming types, unions, function types, interface vs type |
| 04 | `enums.ts` | Numeric/string/const enums vs literal unions |
| 05 | [`05-functions.ts`](topics/05-functions.ts) | Optional/default/rest params, narrow and union-typed overload calls |
| 06 | `classes.ts` | Access modifiers, abstract classes, parameter properties |
| 07 | `generics.ts` | Generic functions/classes, constraints |
| 08 | `union-intersection.ts` | `\|` unions, `&` intersections, discriminated unions |
| 09 | `type-narrowing.ts` | `typeof`, `instanceof`, `in`, presence vs. truthiness |
| 10 | `utility-types.ts` | `Partial`, `Pick`, `Omit`, `Record`, `Readonly`, `ReturnType` |
| 11 | `mapped-conditional-types.ts` | Mapped keys, one-layer `infer` vs. `Awaited`, and distributive unions |
| 12 | `modules.ts` + `modules-lib.ts` + `modules-types.ts` | import/export, `import type` |
| 13 | `decorators.ts` | Legacy TypeScript class and method decorators; [compare with the standard model](#decorator-models) |
| 14 | `type-guards-assertions.ts` | Custom `is` guards vs `as`/`!` assertions |
| 15 | `declaration-files.ts` + `untyped-math-lib.d.ts` | Compile-time contract for a fictional untyped JS package (no runtime dependency) |

In [the functions lesson](topics/05-functions.ts), the public union overload
accepts a caller that cannot narrow its input; the two earlier overloads retain
precise returns for known strings and numbers. Run `npm run typecheck` to
check both caller forms, and see the [TypeScript overload handbook](https://www.typescriptlang.org/docs/handbook/2/functions.html#overload-signatures-and-the-implementation-signature)
for why the implementation signature alone does not expose an overload.

Use [the conditional types lesson](topics/11-mapped-conditional-types.ts) to
compare **a batch of one row type** with **a batch that can mix row types**.
Run `npm run typecheck`: the compiler verifies the negative assignment and the
`never` case. This distinguishes [distributed conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
from whole-union checks. For recursive promise unwrapping, use the standard
[`Awaited<T>` utility](https://www.typescriptlang.org/docs/handbook/utility-types.html#awaitedtype).


Every file is its own ES module (`export {}` where needed) so identically-named
examples across files (e.g. multiple `Shape`/`User` types) don't collide.


## Decorator models

[Topic 13](topics/13-decorators.ts) opts in to the legacy model via
`experimentalDecorators`. It logs a method call and returns its original
result. The class decorator replaces the constructor with a subclass that adds
a timestamp at runtime. TypeScript does not automatically add that property to
the declared class type, so the example checks it on the instance before use.

TypeScript 5.0 also supports the standard model without that flag. A standard
method decorator receives the method value and a context object, unlike the
legacy target/key/descriptor signature. Switching modes requires rewriting the
decorators, not just deleting a flag. The standard model is incompatible with
`emitDecoratorMetadata` and does not support parameter decorators. See the
[TypeScript 5.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#differences-with-experimental-legacy-decorators).
