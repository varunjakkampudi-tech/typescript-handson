// 12b — a small module imported by 12-modules.ts.
export const PI = 3.14159;
export function circleArea(r: number): number {
  return PI * r * r;
}
export default class Calculator {
  add(a: number, b: number) { return a + b; }
}
