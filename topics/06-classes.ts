// 06 — Classes: access modifiers, readonly, abstract classes, parameter properties.
// Run: npm run run topics/06-classes.ts

abstract class Shape {
  abstract area(): number; // subclasses MUST implement this — Shape itself can't be `new`ed

  describe(): string {
    return `This shape has area ${this.area().toFixed(2)}`;
  }
}

class Circle extends Shape {
  // "parameter properties" — `private readonly radius` declares AND assigns the field in one line
  constructor(private readonly radius: number) {
    super();
  }
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class BankAccount {
  private balance: number = 0;      // only accessible inside this class
  protected owner: string;           // accessible in this class + subclasses
  public readonly accountId: string; // accessible anywhere, settable once

  constructor(owner: string, accountId: string) {
    this.owner = owner;
    this.accountId = accountId;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const circle = new Circle(3);
console.log(circle.describe());

const account = new BankAccount("Aria", "ACC-001");
account.deposit(100);
console.log("balance:", account.getBalance());
// account.balance; // Error: 'balance' is private and only accessible within class 'BankAccount'

export {}; // makes this file a module, so its declarations don't leak into other topic files
