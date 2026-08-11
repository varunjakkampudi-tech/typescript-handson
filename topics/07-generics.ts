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

// Generic function with multiple type params — merge two objects, keeping both types
function merge<A, B>(a: A, b: B): A & B {
  return { ...a, ...b };
}
const merged = merge({ name: "Aria" }, { age: 25 });
console.log(merged.name, merged.age); // TS knows both properties exist

export {}; // makes this file a module, so its declarations don't leak into other topic files
