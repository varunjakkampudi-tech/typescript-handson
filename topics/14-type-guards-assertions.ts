// 14 — Type Guards & Assertions: custom `is` predicates and the `as` assertion (use sparingly).
// Run: npm run run topics/14-type-guards-assertions.ts

interface Fish { swim(): void; }
interface Bird { fly(): void; }

// Check the method itself, not only whether a property is present.
// A user-defined type guard — the `pet is Fish` return type tells TS how to narrow afterward.
function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet && typeof pet.swim === "function";
}

function move(pet: Fish | Bird) {
  if (isFish(pet)) {
    pet.swim(); // narrowed to Fish
  } else {
    pet.fly(); // narrowed to Bird
  }
}
move({ swim: () => console.log("swimming") });
move({ fly: () => console.log("flying") });
// Structural types allow a Bird to carry unrelated metadata with the same property name.
const birdWithMetadata = { fly: () => console.log("metadata bird: flying"), swim: "not a method" };
move(birdWithMetadata);

// A predicate over Fish | Bird is not a parser for unknown input.
type RetryConfig =
  | { mode: "off" }
  | { mode: "limited"; maxAttempts: number };

function isRetryConfig(value: unknown): value is RetryConfig {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  if (!("mode" in value)) return false;
  if (value.mode === "off") return true;
  if (value.mode !== "limited" || !("maxAttempts" in value)) return false;
  const attempts = value.maxAttempts;
  // The numeric bounds are this example's product contract, not a TypeScript rule.
  return typeof attempts === "number" && Number.isInteger(attempts)
    && attempts >= 1 && attempts <= 5;
}

function describeRetryConfig(value: unknown) {
  if (!isRetryConfig(value)) return "invalid";
  return value.mode === "off" ? "off" : `${value.maxAttempts} attempts`;
}

// Decode syntax before checking the application shape. Keep the catch scoped
// to parsing so bugs in the shape validator are not reported as malformed JSON.
function describeRetryConfigJson(text: string) {
  let decoded: unknown;
  try {
    decoded = JSON.parse(text);
  } catch (error) {
    if (error instanceof SyntaxError) return "malformed JSON";
    throw error;
  }
  return describeRetryConfig(decoded);
}

for (const text of [
  '{"mode":"off"}',
  '{"mode":"limited","maxAttempts":2}',
  '{"mode":',
  'null',
  '[]',
  '{"mode":"limited","maxAttempts":"2"}',
  '{"mode":"limited","maxAttempts":6}',
  '{"mode":"limited","maxAttempts":1.5}',
]) {
  console.log("retry config:", describeRetryConfigJson(text));
}

// Type assertion (`as`) — YOU are telling the compiler the type, overriding its own inference.
// It does NOT perform any runtime check or conversion — use only when you know more than TS does.
const someValue: unknown = "this is a string";
const stringLength: number = (someValue as string).length; // safe here because we know it's a string

// The non-null assertion `!` tells TS "this is definitely not null/undefined"
function findUser(id: number): { name: string } | undefined {
  return id === 1 ? { name: "Aria" } : undefined;
}
const found = findUser(1)!; // asserting it's NOT undefined — dangerous if wrong!
console.log("non-null assertion result:", found.name);

console.log(`
Rule of thumb: prefer guards that actually check the expected shape over assertions
("as", "!") wherever possible — assertions can lie to the compiler and crash at runtime.
`);
console.log("stringLength via assertion:", stringLength);

export {}; // makes this file a module, so its declarations don't leak into other topic files
