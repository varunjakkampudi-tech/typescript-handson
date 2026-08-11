// 10 — Utility Types: Partial, Required, Pick, Omit, Record, Readonly, ReturnType.
// Run: npm run run topics/10-utility-types.ts

interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

// Partial<T> — makes every property optional (great for PATCH/update payloads)
function updateUser(id: number, changes: Partial<User>) {
  console.log(`updating user ${id} with`, changes);
}
updateUser(1, { name: "New Name" }); // only need to pass what's changing

// Required<T> — makes every property mandatory (opposite of Partial)
const completeUser: Required<User> = { id: 1, name: "Aria", email: "a@x.com", age: 25 };

// Pick<T, Keys> — build a smaller type from just some properties
type UserPreview = Pick<User, "id" | "name">;
const preview: UserPreview = { id: 1, name: "Aria" };

// Omit<T, Keys> — build a type with everything EXCEPT some properties
type UserWithoutEmail = Omit<User, "email">;
const noEmail: UserWithoutEmail = { id: 1, name: "Aria", age: 25 };

// Record<Keys, ValueType> — a dictionary/map type
const rolePermissions: Record<"admin" | "editor" | "guest", string[]> = {
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
  guest: ["read"],
};

// Readonly<T> — makes every property immutable
const frozenUser: Readonly<User> = { id: 1, name: "Aria", email: "a@x.com" };
// frozenUser.name = "New"; // Error: Cannot assign to 'name' because it is a read-only property

// ReturnType<T> — extracts a function's return type, without writing it twice
function createUser() { return { id: 1, name: "Aria" }; }
type CreatedUser = ReturnType<typeof createUser>; // { id: number; name: string }

console.log({ preview, noEmail, rolePermissions, frozenUser, completeUser });

export {}; // makes this file a module, so its declarations don't leak into other topic files
