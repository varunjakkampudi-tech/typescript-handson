// 12 — Modules: import/export, default vs named, type-only imports.
// Run: npm run run topics/12-modules.ts

import Calculator, { PI, circleArea } from "./12-modules-lib";
import type { UserShape } from "./12-modules-types"; // type-only import — erased at compile time, zero runtime cost

const calc = new Calculator();
console.log("default export (class):", calc.add(2, 3));
console.log("named exports:", PI, circleArea(3).toFixed(2));

const typedUser: UserShape = { id: 1, name: "Aria" };
console.log("using a type-only import:", typedUser);

// `import type` vs `import`: use `import type` when you ONLY need the type, not the value —
// bundlers can then safely strip it out entirely, and it can never cause a circular-import
// runtime issue since nothing is actually executed.
