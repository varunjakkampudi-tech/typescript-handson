// 02 — Interfaces: object shapes, optional/readonly props, extending, implementing.
// Run: npm run run topics/02-interfaces.ts

interface User {
  readonly id: number;   // can only be set once, at creation
  name: string;
  email?: string;        // optional — may be omitted
}

const user: User = { id: 1, name: "Aria" };
// user.id = 2; // Error: Cannot assign to 'id' because it is a read-only property

interface Admin extends User {
  permissions: string[]; // interfaces can extend other interfaces
}
const admin: Admin = { id: 2, name: "Zed", permissions: ["read", "write"] };

// Interfaces describe function shapes too
interface Greeter {
  (name: string): string; // callable signature
}
const greet: Greeter = (name) => `Hello, ${name}`;

// A class can formally promise to implement an interface
class Employee implements User {
  readonly id: number;
  name: string;
  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}

console.log(user, admin, greet("Aria"), new Employee(3, "Nova"));

export {}; // makes this file a module, so its declarations don't leak into other topic files
