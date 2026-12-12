// 13 — Legacy TypeScript class and method decorators (experimentalDecorators in tsconfig.json).
// Run: npm run run topics/13-decorators.ts

// A class decorator receives the constructor and can extend/replace it.
function LogClass<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    createdAt = new Date().toISOString();
  };
}

// A method decorator wraps a method — this one logs every call with its arguments.
function LogMethod(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`[LogMethod] calling ${propertyKey}(${args.map((a) => JSON.stringify(a)).join(", ")})`);
    return original.apply(this, args);
  };
  return descriptor;
}

@LogClass
class Greeter {
  constructor(public name: string) {}

  @LogMethod
  greet(greeting: string) {
    return `${greeting}, ${this.name}!`;
  }
}

const greeter = new Greeter("Aria");
console.log(greeter.greet("Hi"));
// The replacement constructor adds a property at runtime; the class type does not
// automatically include it. Narrow the actual instance before reading it.
if (!("createdAt" in greeter) || typeof greeter.createdAt !== "string") {
  throw new Error("The class decorator must add a timestamp");
}
console.log("decorator-added field:", greeter.createdAt);

console.log(`
This example uses the legacy target/key/descriptor method signature.
TypeScript also supports standard decorators with a value/context signature.
Dropping experimentalDecorators does not migrate this example.
`);
