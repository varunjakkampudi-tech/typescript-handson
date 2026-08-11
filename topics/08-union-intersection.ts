// 08 — Union & Intersection Types: combining types with | and &.
// Run: npm run run topics/08-union-intersection.ts

// Union: value can be ONE of several types
type StringOrNumber = string | number;
function formatId(id: StringOrNumber): string {
  return typeof id === "number" ? `#${id}` : id.toUpperCase();
}
console.log(formatId(42), formatId("abc"));

// Discriminated union — a common, powerful pattern using a shared "kind" literal field
type CircleShape = { kind: "circle"; radius: number };
type SquareShape = { kind: "square"; side: number };
type UnionShape = CircleShape | SquareShape;

function area(shape: UnionShape): number {
  switch (shape.kind) {
    case "circle": return Math.PI * shape.radius ** 2; // TS knows `shape` is CircleShape here
    case "square": return shape.side ** 2;               // and SquareShape here
  }
}
console.log("circle area:", area({ kind: "circle", radius: 2 }).toFixed(2));
console.log("square area:", area({ kind: "square", side: 4 }));

// Intersection: value must satisfy ALL combined types simultaneously
type HasName = { name: string };
type HasAge = { age: number };
type Person = HasName & HasAge; // must have BOTH name and age

const person: Person = { name: "Aria", age: 25 };
console.log(person);

export {}; // makes this file a module, so its declarations don't leak into other topic files
