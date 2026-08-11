// 15b — a hand-written declaration file describing the shape of an untyped JS library.
// This simulates adding types for a plain-JS package that ships no types of its own.
declare module "untyped-math-lib" {
  export function double(n: number): number;
  export function square(n: number): number;
}
