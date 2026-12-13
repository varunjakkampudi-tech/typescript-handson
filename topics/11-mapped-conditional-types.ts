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

// A one-layer example of 'infer'; for JavaScript await semantics use Awaited<T>.
type UnwrapOne<T> = T extends Promise<infer U> ? U : T;
type Resolved = UnwrapOne<Promise<number>>; // number
type Nested = Promise<Promise<number>>;
type OneLayer = UnwrapOne<Nested>; // Promise<number>
type FullyAwaited = Awaited<Nested>; // number

// A bare type parameter on the left of 'extends' distributes across a union.
// A homogeneous import batch can contain only draft rows or only published rows.
type Draft = { state: "draft"; draftId: string };
type Published = { state: "published"; publicId: string };
type ImportRow = Draft | Published;

type HomogeneousBatch<T> = T extends unknown ? readonly T[] : never;
type MixedBatch<T> = [T] extends [unknown] ? readonly T[] : never;

// Compile these assignments to prove the intended difference. The negative
// example is type-checked but never executed by the lesson.
function checkBatchContracts(draft: Draft, published: Published): void {
  const homogeneous: HomogeneousBatch<ImportRow> = [draft, draft];
  const mixed: MixedBatch<ImportRow> = [draft, published];
  // @ts-expect-error A heterogeneous batch is not a member of Draft[] | Published[].
  const rejected: HomogeneousBatch<ImportRow> = [draft, published];
  void [homogeneous, mixed, rejected];
}

type Expect<T extends true> = T;
type IsAssignable<From, To> = [From] extends [To] ? true : false;
// Distribution over an empty union yields no members; wrapping keeps the container.
type EmptyDistributes = Expect<IsAssignable<HomogeneousBatch<never>, never>>;
type EmptyWrapped = Expect<IsAssignable<readonly never[], MixedBatch<never>>>;
type AwaitedIsNotOneLayer = Expect<IsAssignable<FullyAwaited, number>>;
type InferPeelsOneLayer = Expect<IsAssignable<OneLayer, Promise<number>>>;

console.log({ readonlyUser, partialUser });
console.log("These type-level examples (IsString, UnwrapOne, Getters) only exist at compile time —");
console.log("run `npm run typecheck` and hover over the type aliases in your editor to inspect them.");

export {}; // makes this file a module, so its declarations don't leak into other topic files
