// 05 — Functions: typed params/returns, optional/default params, overloads, rest params.
// Run: npm run run topics/05-functions.ts

function add(a: number, b: number): number {
  return a + b;
}

// Optional param (?) must come after required ones; default params provide a fallback value
function greet(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}`;
}
function describe(name: string, title?: string): string {
  return title ? `${title} ${name}` : name;
}

// Rest params collect any number of extra arguments into an array
function sum(...nums: number[]): number {
  return nums.reduce((total, n) => total + n, 0);
}

// Function overloads: multiple call signatures for the SAME implementation,
// giving precise return types based on the input type.
function parseValue(value: string): string;
function parseValue(value: number): number;
function parseValue(value: string | number): string | number {
  return typeof value === "string" ? value.trim() : value * 2;
}

console.log(add(2, 3), greet("Aria"), describe("Aria", "Dr."), sum(1, 2, 3, 4));
console.log(parseValue("  hi  "), parseValue(21)); // "hi", 42 — each call is typed precisely

export {}; // makes this file a module, so its declarations don't leak into other topic files
