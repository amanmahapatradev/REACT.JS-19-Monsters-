# 📘 Complete TypeScript Handbook & Concept Notes

A comprehensive, structured reference guide covering core to advanced TypeScript concepts with practical code examples.

---

## 📌 Table of Contents
1. [Type Annotation & Inference](#1-type-annotation--inference)
2. [Primitive Types](#2-primitive-types)
3. [Special Types (`any`, `unknown`, `never`, `void`)](#3-special-types)
4. [Arrays & Tuples](#4-arrays--tuples)
5. [Objects, Type Aliases & Interfaces](#5-objects-type-aliases--interfaces)
6. [Type Alias vs Interface](#6-type-alias-vs-interface)
7. [Unions, Intersections & Literal Types](#7-unions-intersections--literal-types)
8. [Functions & Overloads](#8-functions--overloads)
9. [Type Narrowing & Guards](#9-type-narrowing--guards)
10. [Type Assertions & Operators](#10-type-assertions--operators)
11. [Generics (Reusable Code)](#11-generics)
12. [Built-in Utility Types](#12-built-in-utility-types)
13. [Classes & Access Modifiers](#13-classes--access-modifiers)
14. [Enums](#14-enums)
15. [TypeScript with React (Quick Cheatsheet)](#15-typescript-with-react-cheatsheet)

---

## 1. Type Annotation & Inference

### Type Annotation Syntax
Explicitly tell TypeScript what type a variable holds:
```typescript
let variableName: Type = value;
```

```typescript
let username: string = "Aman";
let age: number = 24;
let isDeveloper: boolean = true;
```

### Type Inference
TypeScript automatically infers the type based on the initial assigned value:
```typescript
let city = "Bengaluru"; // Inferred as: string
// city = 100;         // ❌ Error: Type 'number' is not assignable to type 'string'.
```

---

## 2. Primitive Types

| Type | Example | Description |
| :--- | :--- | :--- |
| `string` | `"Hello"`, `'World'`, `` `Value: ${val}` `` | Text values |
| `number` | `42`, `3.14`, `-10`, `0xff` | All integer and floating-point values |
| `boolean` | `true`, `false` | Logical values |
| `null` | `null` | Intentional absence of value |
| `undefined` | `undefined` | Variable declared but not assigned |
| `symbol` | `Symbol("key")` | Unique and immutable identifier |
| `bigint` | `9007199254740991n` | Arbitrary precision integers |

```typescript
let count: number = 10;
let user: string = "Aman";
let isActive: boolean = false;
let emptyValue: null = null;
let notAssigned: undefined = undefined;
```

---

## 3. Special Types

### `any` vs `unknown`
* **`any`** turns off all type checking (use sparingly or avoid):
  ```typescript
  let data: any = "hello";
  data = 42;
  data.toUpperCase(); // Runtime Crash if data is a number!
  ```
* **`unknown`** (Type-safe alternative to `any`): requires checking before calling methods:
  ```typescript
  let input: unknown = "hello";
  // input.toUpperCase(); // ❌ Error: 'input' is of type 'unknown'

  if (typeof input === "string") {
    console.log(input.toUpperCase()); // ✅ Safe!
  }
  ```

### `void` vs `never`
* **`void`**: used for functions that do not return a value:
  ```typescript
  function logMessage(msg: string): void {
    console.log(msg);
  }
  ```
* **`never`**: represents values that never occur (e.g., functions that throw an error or infinite loops):
  ```typescript
  function throwError(errorMsg: string): never {
    throw new Error(errorMsg);
  }
  ```

---

## 4. Arrays & Tuples

### Arrays
```typescript
// Number array
let numbers: number[] = [1, 2, 3, 4];
let scores: Array<number> = [95, 88, 76]; // Generic syntax

// String array
let names: string[] = ["Aman", "Alex", "Sam"];

// Union array (can hold numbers or strings)
let mixed: (string | number)[] = ["Age", 25, "Score", 100];

// Readonly array (cannot be modified)
let readOnlyList: readonly number[] = [1, 2, 3];
// readOnlyList.push(4); // ❌ Error: push does not exist on readonly array
```

### Tuples
Fixed-length array with predefined types in exact order:
```typescript
let person: [string, number];
person = ["Aman", 24]; // ✅ Valid
// person = [24, "Aman"]; // ❌ Error: Order matters

// Optional tuple elements
let rgb: [number, number, number, number?] = [255, 255, 0];

// Readonly tuple
const point: readonly [number, number] = [10, 20];
```

---

## 5. Objects, Type Aliases & Interfaces

### Inline Object Annotation
```typescript
const user: { name: string; age: number; isAdmin?: boolean } = {
  name: "Aman",
  age: 24,
};
```

### Type Alias (`type`)
Defines a shape or custom type:
```typescript
type User = {
  readonly id: number;      // Cannot be reassigned after initialization
  name: string;
  email: string;
  age?: number;             // Optional property
};

const user1: User = {
  id: 101,
  name: "Aman",
  email: "aman@example.com",
};

// user1.id = 102; // ❌ Error: Cannot assign to 'id' because it is a read-only property.
```

### Interface (`interface`)
Used to define contracts for object shapes:
```typescript
interface Product {
  id: number;
  title: string;
  price: number;
  description?: string;
}

const shoe: Product = {
  id: 1,
  title: "Running Shoe",
  price: 99.99,
};
```

---

## 6. Type Alias vs Interface

| Feature | Interface (`interface`) | Type Alias (`type`) |
| :--- | :--- | :--- |
| **Extends / Combines** | `interface B extends A` | `type B = A & { ... }` |
| **Declaration Merging** | ✅ Yes (same name merges) | ❌ No (duplicate identifier error) |
| **Primitives / Unions** | ❌ Cannot represent unions directly | ✅ `type ID = string \| number;` |
| **Best For** | Object shapes, public APIs, libraries | Unions, primitives, complex types |

```typescript
// Interface Extension:
interface Animal {
  name: string;
}
interface Dog extends Animal {
  breed: string;
}

// Type Intersection:
type AnimalType = { name: string };
type DogType = AnimalType & { breed: string };

// Declaration Merging (Interfaces only):
interface Car {
  brand: string;
}
interface Car {
  model: string;
}
// Car now requires both 'brand' and 'model'
```

---

## 7. Unions, Intersections & Literal Types

### Union Types (`|`)
Allows a variable to be one of multiple types:
```typescript
let id: string | number;
id = 101;     // ✅
id = "ABC101"; // ✅
```

### Literal Types
Restrict a variable to exact specific values:
```typescript
type Theme = "light" | "dark" | "system";
let currentTheme: Theme = "dark";
// currentTheme = "blue"; // ❌ Error

type Status = 200 | 400 | 404 | 500;
```

### Intersection Types (`&`)
Combines multiple types into one:
```typescript
type Draggable = { drag: () => void };
type Resizable = { resize: () => void };

type UIWidget = Draggable & Resizable;

const widget: UIWidget = {
  drag: () => console.log("dragging"),
  resize: () => console.log("resizing"),
};
```

### Discriminated Unions (Tagged Unions)
A pattern for distinguishing between different data structures using a shared literal property:
```typescript
type NetworkSuccess = {
  status: "success";
  data: string[];
};

type NetworkError = {
  status: "error";
  error: string;
};

type NetworkState = NetworkSuccess | NetworkError;

function handleResponse(state: NetworkState) {
  if (state.status === "success") {
    console.log(state.data); // ✅ Inferred as NetworkSuccess
  } else {
    console.log(state.error); // ✅ Inferred as NetworkError
  }
}
```

---

## 8. Functions & Overloads

### Parameter & Return Types
```typescript
function add(x: number, y: number): number {
  return x + y;
}

// Arrow function syntax:
const multiply = (a: number, b: number): number => a * b;
```

### Optional & Default Parameters
```typescript
function greet(name: string, greeting: string = "Hello", title?: string): string {
  return `${greeting}, ${title ? title + " " : ""}${name}`;
}
```

### Rest Parameters
```typescript
function sumAll(...numbers: number[]): number {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
```

### Function Type Signatures
```typescript
type MathOp = (a: number, b: number) => number;

const divide: MathOp = (a, b) => a / b;
```

### Function Overloads
```typescript
function format(value: string): string;
function format(value: number): string;
function format(value: any): string {
  if (typeof value === "string") return value.trim();
  return value.toFixed(2);
}
```

---

## 9. Type Narrowing & Guards

TypeScript gets smarter as you check conditions:

```typescript
// 1. typeof Guard (for primitives)
function printId(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}

// 2. instanceof Guard (for classes)
class Dog {
  bark() { console.log("Woof!"); }
}
class Cat {
  meow() { console.log("Meow!"); }
}
function speak(pet: Dog | Cat) {
  if (pet instanceof Dog) {
    pet.bark();
  } else {
    pet.meow();
  }
}

// 3. 'in' Operator Guard (checking property existence)
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    animal.swim();
  } else {
    animal.fly();
  }
}

// 4. Custom Type Predicate ('pet is Dog')
function isDog(animal: any): animal is Dog {
  return animal instanceof Dog;
}
```

---

## 10. Type Assertions & Operators

### Type Assertion (`as`)
Tell the compiler you know better than it does (use carefully):
```typescript
const myCanvas = document.getElementById("main-canvas") as HTMLCanvasElement;
```

### Non-null Assertion Operator (`!`)
Asserts that a value is neither `null` nor `undefined`:
```typescript
let element = document.querySelector("#app");
element!.innerHTML = "Loaded"; // Asserts element is not null
```

### `keyof` Operator
Extracts keys of an object type as a union of string literals:
```typescript
type Person = { name: string; age: number };
type PersonKeys = keyof Person; // "name" | "age"
```

### Indexed Access Types
Access the type of a specific property:
```typescript
type PersonAge = Person["age"]; // number
```

---

## 11. Generics

Write reusable, flexible code that works with any type while maintaining full type safety.

### Generic Functions
```typescript
function getFirstElement<T>(array: T[]): T | undefined {
  return array[0];
}

const firstNumber = getFirstElement([10, 20, 30]);      // Type: number | undefined
const firstString = getFirstElement(["a", "b", "c"]);  // Type: string | undefined
```

### Generic Interfaces & Types
```typescript
interface ApiResponse<T> {
  status: number;
  data: T;
  error?: string;
}

type UserData = { name: string; role: string };
const response: ApiResponse<UserData> = {
  status: 200,
  data: { name: "Aman", role: "Developer" },
};
```

### Generic Constraints (`extends`)
Restrict the types allowed:
```typescript
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(item: T): void {
  console.log(item.length);
}

logLength("hello");       // ✅ strings have .length
logLength([1, 2, 3]);     // ✅ arrays have .length
// logLength(123);        // ❌ Error: numbers do not have .length
```

---

## 12. Built-in Utility Types

| Utility Type | Description | Example |
| :--- | :--- | :--- |
| `Partial<T>` | Makes all properties in `T` optional | `type UpdateUser = Partial<User>;` |
| `Required<T>` | Makes all properties in `T` required | `type StrictUser = Required<User>;` |
| `Readonly<T>` | Makes all properties in `T` immutable | `type ImmutableUser = Readonly<User>;` |
| `Pick<T, K>` | Extracts a subset of properties `K` from `T` | `type UserContact = Pick<User, "email">;` |
| `Omit<T, K>` | Removes properties `K` from `T` | `type UserNoId = Omit<User, "id">;` |
| `Record<K, T>` | Creates an object type with keys `K` and values `T` | `type RoleMap = Record<string, number>;` |
| `Exclude<T, U>` | Excludes types in `U` from union `T` | `type T0 = Exclude<"a"\|"b"\|"c", "a">; // "b"\|"c"` |
| `Extract<T, U>` | Extracts types in `U` from union `T` | `type T1 = Extract<"a"\|"b"\|"c", "a"\|"f">; // "a"` |
| `NonNullable<T>` | Removes `null` and `undefined` from `T` | `type Valid = NonNullable<string \| null>; // string` |
| `ReturnType<T>` | Extracts the return type of a function type `T` | `type R = ReturnType<typeof add>; // number` |

---

## 13. Classes & Access Modifiers

```typescript
class Account {
  public readonly id: number;      // Public and cannot be changed
  public owner: string;            // Accessible everywhere
  private _balance: number;        // Accessible ONLY inside this class
  protected branch: string;        // Accessible inside this class and child subclasses

  // Shorthand parameter properties in constructor:
  constructor(id: number, owner: string, balance: number, branch: string) {
    this.id = id;
    this.owner = owner;
    this._balance = balance;
    this.branch = branch;
  }

  // Getter & Setter
  get balance(): number {
    return this._balance;
  }

  set balance(amount: number) {
    if (amount >= 0) this._balance = amount;
  }
}
```

---

## 14. Enums

### Numeric Enum
```typescript
enum Direction {
  Up = 1,
  Down,   // 2
  Left,   // 3
  Right,  // 4
}
```

### String Enum
```typescript
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}
```

> **Pro Tip**: In modern TypeScript, string union literals (`type OrderStatus = "PENDING" | "SHIPPED" | "DELIVERED"`) are often preferred over enums because they produce zero JavaScript runtime output.

---

## 15. TypeScript with React (Cheatsheet)

### Typing Props
```tsx
type ButtonProps = {
  title: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  children?: React.ReactNode;
};

export const Button: React.FC<ButtonProps> = ({ title, onClick, variant = "primary" }) => {
  return <button className={`btn-${variant}`} onClick={onClick}>{title}</button>;
};
```

### Typing Hooks
```tsx
// useState
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);

// useRef
const inputRef = useRef<HTMLInputElement>(null);

// Form & Click Events
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};

const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log("Clicked:", e.clientX);
};
```
