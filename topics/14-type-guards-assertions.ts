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
Rule of thumb: prefer type GUARDS (runtime-checked, safe) over type ASSERTIONS
("as", "!") wherever possible — assertions can lie to the compiler and crash at runtime.
`);
console.log("stringLength via assertion:", stringLength);

export {}; // makes this file a module, so its declarations don't leak into other topic files
