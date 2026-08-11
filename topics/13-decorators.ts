// 13 — Decorators: class/method decorators (experimentalDecorators, see tsconfig.json).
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

const greeter: any = new Greeter("Aria");
console.log(greeter.greet("Hi"));
console.log("decorator-added field:", greeter.createdAt);

console.log(`
Decorators are the foundation of frameworks like Angular (@Component, @Injectable)
and NestJS (@Controller, @Get). They're being standardized in modern JS (Stage 3),
so this syntax will eventually work without a compiler flag.
`);
