// 07 — Generics: reusable, type-safe components that work over a variety of types.
// Run: npm run run topics/07-generics.ts

// Without generics you'd need `any` (losing type safety) or duplicate this per type.
function identity<T>(value: T): T {
  return value;
}
const numResult = identity<number>(42);       // T is explicitly number
const strResult = identity("hello");          // T is inferred as string

// A generic class — a type-safe stack that works for ANY element type
class Stack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
  get size(): number { return this.items.length; }
}
const numberStack = new Stack<number>();
numberStack.push(1); numberStack.push(2);
console.log("stack pop:", numberStack.pop(), "size:", numberStack.size);

// Generic constraints — `T extends { length: number }` means T must HAVE a length property
function logLength<T extends { length: number }>(value: T): T {
  console.log("length:", value.length);
  return value;
}
logLength("hello");       // strings have .length
logLength([1, 2, 3]);     // arrays have .length
// logLength(42);          // Error: number doesn't have .length

type ProfileDefaults<Setting> = { readonly name: string; readonly setting: Setting };
type ProfileOverrides<Setting> = { readonly age: number; readonly setting: Setting };
type Profile<Setting> = { name: string; age: number; setting: Setting };

// A shallow spread uses the last value for a repeated key, not an intersection.
// Project the known required fields first: extra structural properties in either
// input cannot overwrite the output's other fields.
function mergeProfile<Previous, Next>(
  defaults: ProfileDefaults<Previous>,
  overrides: ProfileOverrides<Next>,
): Profile<Next> {
  const base = { name: defaults.name, setting: defaults.setting };
  const update = { age: overrides.age, setting: overrides.setting };
  return { ...base, ...update };
}

const overrides = { age: 25, setting: "compact", name: 123 };
const merged = mergeProfile({ name: "Aria", setting: 2 }, overrides);
const setting: string = merged.setting; // inferred from the right-hand value
console.log(merged.name, merged.age);
console.log("overridden setting:", setting.toUpperCase());

type AssertNumber<Value extends number> = Value;
// @ts-expect-error The old number type does not survive the overwrite.
type PreviousSettingDoesNotSurvive = AssertNumber<typeof merged.setting>;

// This is a fixed-field projection, not a universal deep merge: nested values
// are copied by reference, input readonly does not freeze the output, and a
// missing optional override needs a separate rule about whether to retain the
// original value. This example only accepts a required setting on each side.
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-2.html#generic-spread-expressions-in-object-literals

export {}; // makes this file a module, so its declarations don't leak into other topic files
