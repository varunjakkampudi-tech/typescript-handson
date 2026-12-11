// 09 — Type Narrowing: typeof, instanceof, in, and truthiness checks refine a type in a branch.
// Run: npm run run topics/09-type-narrowing.ts

function printId(id: string | number) {
  if (typeof id === "string") {
    console.log("string id, uppercase:", id.toUpperCase()); // narrowed to string
  } else {
    console.log("number id, fixed:", id.toFixed(2));         // narrowed to number
  }
}
printId("abc"); printId(42);

class Dog { bark() { return "Woof!"; } }
class Cat { meow() { return "Meow!"; } }
function speak(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    console.log(animal.bark()); // narrowed to Dog
  } else {
    console.log(animal.meow()); // narrowed to Cat
  }
}
speak(new Dog()); speak(new Cat());

type Admin = { role: "admin"; permissions: string[] };
type Guest = { role: "guest" };
function describeUser(u: Admin | Guest) {
  if ("permissions" in u) {
    console.log("admin with permissions:", u.permissions); // `in` narrows by property presence
  } else {
    console.log("guest user");
  }
}
describeUser({ role: "admin", permissions: ["read", "write"] });
describeUser({ role: "guest" });

// A truthiness check would reject both undefined and the empty string.
// Match the actual contract: undefined means missing, but "" has a valid length of 0.
function printLength(value?: string) {
  if (value === undefined) {
    console.log("no value provided");
    return;
  }
  console.log("length:", value.length); // narrowed to string, including ""
}
printLength("hi");
printLength("");
printLength(undefined);

export {}; // makes this file a module, so its declarations don't leak into other topic files
