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

The classes example prints a shape area and an account balance. The runner executes a single example through `tsx`; it does not type-check the project. Run `npm run typecheck` separately to check all examples with [the project compiler settings](tsconfig.json). `npm test` runs every topic through the same runner and checks representative output so runtime regressions are caught too. CI verifies Node.js 22 and 24 on Windows and Linux. Follow [types at runtime](docs/types-at-runtime.md) to compare a tested runtime guard, erased assertions, and the compile-only declaration example.

## Topics

| # | File | Topic |
|---|------|-------|
| 01 | `basic-types.ts` | Primitives, arrays, tuples, any/unknown/never |
| 02 | `interfaces.ts` | Object shapes, optional/readonly, extends, implements |
| 03 | `type-aliases.ts` | Naming types, unions, function types, interface vs type |
| 04 | `enums.ts` | Numeric/string/const enums vs literal unions |
| 05 | `functions.ts` | Optional/default/rest params, overloads |
| 06 | `classes.ts` | Access modifiers, abstract classes, parameter properties |
| 07 | `generics.ts` | Generic functions/classes, constraints |
| 08 | `union-intersection.ts` | `\|` unions, `&` intersections, discriminated unions |
| 09 | `type-narrowing.ts` | `typeof`, `instanceof`, `in`, presence vs. truthiness |
| 10 | `utility-types.ts` | `Partial`, `Pick`, `Omit`, `Record`, `Readonly`, `ReturnType` |
| 11 | `mapped-conditional-types.ts` | Building types from types, `infer` |
| 12 | `modules.ts` + `modules-lib.ts` + `modules-types.ts` | import/export, `import type` |
| 13 | `decorators.ts` | Class & method decorators |
| 14 | `type-guards-assertions.ts` | Custom `is` guards vs `as`/`!` assertions |
| 15 | `declaration-files.ts` + `untyped-math-lib.d.ts` | Compile-time contract for a fictional untyped JS package (no runtime dependency) |

Every file is its own ES module (`export {}` where needed) so identically-named
examples across files (e.g. multiple `Shape`/`User` types) don't collide.
