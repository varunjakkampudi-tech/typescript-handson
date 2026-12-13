# From a TypeScript type to a runtime decision

The repository deliberately runs two checks: `npm run typecheck` runs
`tsc --noEmit` against the project, while `npm run run -- <file>` executes
one example with `tsx`. A successful execution is not evidence that the
whole project type-checks.

## Follow the type-guard lesson

In [topic 14](../topics/14-type-guards-assertions.ts), `move` receives a
`Fish | Bird`. The `pet is Fish` predicate tells TypeScript how to narrow
the union. Its implementation is real JavaScript: it checks for the
`swim` property and verifies that the value is a function before choosing
the method. The metadata bird in the example has a string named `swim`;
it takes the `fly()` branch.

```mermaid
flowchart TD
    A["move receives a Fish or Bird"] --> B{"Does swim exist and is it a function?"}
    B -->|Yes| C["Guard returns true; TypeScript narrows to Fish"]
    B -->|No| D["Guard returns false; TypeScript narrows to Bird"]
    C --> E["Runtime executes swim()"]
    D --> F["Runtime executes fly()"]
    G["Bird with string-valued swim metadata"] -.-> B
```

This predicate assumes a value already known to be in the stated union. It
does not check that an arbitrary value is an object or has a callable
`fly` method. For unknown input from HTTP or JSON, validate the complete
shape before passing it to a function that expects the union. The `as` and
`!` examples in this file influence TypeScript's checks; neither adds
runtime validation nor converts a value.

The same topic assigns a parsed JSON value to `unknown` and checks it
before narrowing to a discriminated retry configuration. Mode `off`
needs no count. Mode `limited` needs an integer from 1 to 5; a numeric
string, a fraction, and an out-of-range number are rejected. The guard
also rejects `null` and arrays. Syntax errors in malformed JSON occur
before this guard and should be handled at the parse boundary. This
example validates already-decoded JSON data, not arbitrary JavaScript
objects with custom getters or proxies.

A type predicate influences compiler narrowing; TypeScript does not
verify that its implementation actually enforces the claimed shape. See
the [TypeScript narrowing handbook](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates).

## Compare to an ambient declaration

[Topic 15](../topics/15-declaration-files.ts) uses a type query against the
fictional module described in
[`15-untyped-math-lib.d.ts`](../topics/15-untyped-math-lib.d.ts). The type
query does not load a runtime module. The example function deliberately is
not called, because the package is not installed. Its
`@ts-expect-error` line makes the compiler check that passing a string to
`double` remains a type error. Running the file alone prints notes but
does not perform that compiler assertion. A declaration by itself neither
implements a package nor verifies a real package's behavior.

## Verify locally

From the repository root, run the [setup](../README.md#quick-start), then:

```sh
npm run run -- topics/14-type-guards-assertions.ts
npm run run -- topics/15-declaration-files.ts
npm run typecheck
npm test
```

Topic 14 prints `swimming`, `flying`, and `metadata bird: flying`.
Topic 15 prints the declaration-file lesson without loading the fictional
module. The [compiler configuration](../tsconfig.json) includes both
examples and the local declaration file.
