// 06 — Classes: access modifiers, readonly, abstract classes, parameter properties.
// Run: npm run run topics/06-classes.ts

abstract class Shape {
  abstract area(): number; // subclasses MUST implement this — Shape itself can't be `new`ed

  describe(): string {
    return `This shape has area ${this.area().toFixed(2)}`;
  }
}

class Circle extends Shape {
  // This parameter property declares and assigns radius in one line.
  // TypeScript checks private and readonly access; the emitted field is still an ordinary property.
  constructor(private readonly radius: number) {
    super();
  }
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class BankAccount {
  #balance = 0;                      // JavaScript private field: not an ordinary property
  protected owner: string;           // TypeScript checks access in this class and subclasses
  public readonly accountId: string; // TypeScript disallows ordinary reassignment

  constructor(owner: string, accountId: string) {
    this.owner = owner;
    this.accountId = accountId;
  }

  // This teaching example stores positive integer minor units, not decimal money.
  deposit(amount: number): void {
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      throw new RangeError("Deposit must be a positive safe integer");
    }
    const nextBalance = this.#balance + amount;
    if (!Number.isSafeInteger(nextBalance)) {
      throw new RangeError("Deposit exceeds the safe balance range");
    }
    this.#balance = nextBalance;
  }

  getBalance(): number {
    return this.#balance;
  }
}

const circle = new Circle(3);
console.log(circle.describe());

const account = new BankAccount("Aria", "ACC-001");
account.deposit(100);
console.log("balance:", account.getBalance());

function rejectsDeposit(target: BankAccount, amount: number): boolean {
  try {
    target.deposit(amount);
    return false;
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return true;
  }
}

const rejected = [0, -1, 0.5, NaN, Infinity].filter((amount) =>
  rejectsDeposit(account, amount),
);
console.log("invalid deposits rejected:", rejected.length);
console.log("balance after rejections:", account.getBalance());

const maximumAccount = new BankAccount("Practice", "ACC-002");
maximumAccount.deposit(Number.MAX_SAFE_INTEGER);
console.log("overflow deposit rejected:", rejectsDeposit(maximumAccount, 1));
console.log("balance after overflow:", maximumAccount.getBalance());
// Property presence demonstrates the output shape without exposing any values.
const own = (object: object, key: string): boolean =>
  Object.prototype.hasOwnProperty.call(object, key);
console.log("TypeScript private radius is an own property:", own(circle, "radius"));
console.log("JavaScript private balance is an own property:", own(account, "balance") || own(account, "#balance"));

// Compile-only check: never call this function; the example above is the runtime demonstration.
function checkPrivateModifier(shape: Circle): void {
  // @ts-expect-error TypeScript rejects ordinary dot access to this private member.
  void shape.radius;
}

export {}; // makes this file a module, so its declarations don't leak into other topic files
