# TypeScript Hands-On

Runnable, topic-by-topic TypeScript examples — a fresh, independent companion repo (not merged into any existing TypeScript repo).

## Running

```bash
npm install
npm run run topics/06-classes.ts   # runs any file via tsx
npm run typecheck                   # type-check everything with tsc --noEmit
```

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
| 09 | `type-narrowing.ts` | `typeof`, `instanceof`, `in`, truthiness narrowing |
| 10 | `utility-types.ts` | `Partial`, `Pick`, `Omit`, `Record`, `Readonly`, `ReturnType` |
| 11 | `mapped-conditional-types.ts` | Building types from types, `infer` |
| 12 | `modules.ts` + `modules-lib.ts` + `modules-types.ts` | import/export, `import type` |
| 13 | `decorators.ts` | Class & method decorators |
| 14 | `type-guards-assertions.ts` | Custom `is` guards vs `as`/`!` assertions |
| 15 | `declaration-files.ts` + `.d.ts` | Typing untyped JS packages |

Every file is its own ES module (`export {}` where needed) so identically-named
examples across files (e.g. multiple `Shape`/`User` types) don't collide.
