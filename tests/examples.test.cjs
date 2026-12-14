const { execFileSync } = require("node:child_process");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

function runExample(file) {
  return execFileSync(process.execPath, [require.resolve("tsx/cli"), path.join("topics", file)], {
    cwd: root,
    encoding: "utf8",
  });
}

const examples = [
  "01-basic-types.ts",
  "02-interfaces.ts",
  "03-type-aliases.ts",
  "04-enums.ts",
  "05-functions.ts",
  "06-classes.ts",
  "07-generics.ts",
  "08-union-intersection.ts",
  "09-type-narrowing.ts",
  "10-utility-types.ts",
  "11-mapped-conditional-types.ts",
  "12-modules.ts",
  "13-decorators.ts",
  "14-type-guards-assertions.ts",
  "15-declaration-files.ts",
];

test("every documented topic example runs through the tsx runner", () => {
  for (const example of examples) {
    assert.doesNotThrow(() => runExample(example), `${example} should run`);
  }
});

test("functions example demonstrates the documented results", () => {
  const output = runExample("05-functions.ts");
  assert.match(output, /5 Hello, Aria Dr\. Aria 10/);
  assert.match(output, /hi 42/);
});

test("the overload example handles both runtime branches for a union input", () => {
  const output = runExample("05-functions.ts");
  assert.deepEqual(output.split(/\r?\n/).filter((line) => line.startsWith("union input:")), [
    "union input: string draft",
    "union input: number 24",
  ]);
});

test("the HTTP status example marks only the shown 2xx statuses successful", () => {
  const output = runExample("04-enums.ts");
  const statuses = output.split(/\r?\n/).filter((line) => line.startsWith("const enum: "));
  assert.deepEqual(statuses, [
    "const enum: 100 is successful: false",
    "const enum: 200 is successful: true",
    "const enum: 204 is successful: true",
    "const enum: 301 is successful: false",
    "const enum: 404 is successful: false",
    "const enum: 500 is successful: false",
  ]);
});

test("classes example calculates circle area and account balance", () => {
  const output = runExample("06-classes.ts");
  assert.match(output, /This shape has area 28\.27/);
  assert.match(output, /balance: 100/);
});

test("the classes lesson distinguishes compile-time private from a runtime private field", () => {
  const output = runExample("06-classes.ts");
  assert.match(output, /^TypeScript private radius is an own property: true$/m);
  assert.match(output, /^JavaScript private balance is an own property: false$/m);
});

test("generic and discriminated-union examples preserve their results", () => {
  assert.match(runExample("07-generics.ts"), /Aria 25/);
  assert.match(runExample("08-union-intersection.ts"), /circle area: 12\.57/);
  assert.match(runExample("08-union-intersection.ts"), /square area: 16/);
});

test("the generic profile chooses the right-hand setting and ignores extra keys", () => {
  const output = runExample("07-generics.ts");
  assert.match(output, /^Aria 25$/m);
  assert.match(output, /^overridden setting: COMPACT$/m);
});

test("module example resolves its runtime exports", () => {
  const output = runExample("12-modules.ts");
  assert.match(output, /default export \(class\): 5/);
  assert.match(output, /named exports: 3\.14159 28\.27/);
  assert.match(output, /using a type-only import: \{ id: 1, name: 'Aria' \}/);
});

test("the declaration example runs without loading the fictional package", () => {
  const output = runExample("15-declaration-files.ts");
  assert.match(output, /15-untyped-math-lib\.d\.ts/);
  assert.match(output, /no runtime code/);
});

test("legacy decorators preserve the method result and add an instance timestamp", () => {
  const output = runExample("13-decorators.ts");
  assert.match(output, /^\[LogMethod\] calling greet\("Hi"\)$/m);
  assert.match(output, /^Hi, Aria!$/m);
  assert.match(output, /^decorator-added field: \d{4}-\d{2}-\d{2}T[0-9:.]+Z$/m);
  assert.match(output, /legacy target\/key\/descriptor method signature/);
});

test("the Fish predicate rejects a non-callable swim property", () => {
  const output = runExample("14-type-guards-assertions.ts");
  assert.match(output, /^swimming$/m);
  assert.match(output, /^flying$/m);
  assert.match(output, /^metadata bird: flying$/m);
});

test("the string presence check preserves an empty string", () => {
  const output = runExample("09-type-narrowing.ts");
  const lengths = output.split(/\r?\n/).filter((line) =>
    line.startsWith("length:") || line === "no value provided",
  );
  assert.deepEqual(lengths, ["length: 2", "length: 0", "no value provided"]);
});

// Readonly is a TypeScript view; changing an alias is visible at runtime.
test("utility types distinguish a readonly view from a shallow frozen object", () => {
  const output = runExample("10-utility-types.ts");
  assert.match(output, /^Readonly view: Updated by alias dark$/m);
  assert.match(output, /^Readonly view frozen at runtime: false$/m);
  assert.match(output, /^Frozen copy: false Updated by alias dark$/m);
});

test("the JSON boundary validates unknown values before narrowing", () => {
  const output = runExample("14-type-guards-assertions.ts");
  const results = output.split(/\r?\n/).filter((line) => line.startsWith("retry config:"));
  assert.deepEqual(results, [
    "retry config: off",
    "retry config: 2 attempts",
    "retry config: malformed JSON",
    "retry config: invalid",
    "retry config: invalid",
    "retry config: invalid",
    "retry config: invalid",
    "retry config: invalid",
  ]);
});

test("the class deposit keeps state intact after invalid or overflowing credits", () => {
  const output = runExample("06-classes.ts");
  assert.match(output, /^invalid deposits rejected: 5$/m);
  assert.match(output, /^balance after rejections: 100$/m);
  assert.match(output, /^overflow deposit rejected: true$/m);
  assert.match(output, /^balance after overflow: 9007199254740991$/m);
});

test("decorator logging does not block calls with non-JSON arguments", () => {
  const output = runExample("13-decorators.ts");
  assert.match(output, /^\[LogMethod\] calling echo\(\[unserializable\], \[unserializable\]\)$/m);
  assert.match(output, /^echo preserved arguments: true true$/m);
});
