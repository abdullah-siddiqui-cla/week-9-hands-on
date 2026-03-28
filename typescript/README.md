# Exercise: TypeScript basics — types, compile, and run

In this exercise you will write a small **TypeScript** program, give it **explicit types**, compile it to JavaScript with the official compiler, and run the output with Node. The difficulty is similar to the **nodejs-core-modules** and **nodejs** hands-on: a few focused tasks and short hints, no frameworks.

## What you need (packages)

Install these in your exercise folder (for example `typescript/starter/` or the folder where you keep `package.json`):

| Package | Role |
|--------|------|
| **`typescript`** | The `tsc` compiler: turns `.ts` files into `.js`. |
| **`@types/node`** | Type definitions for Node built-ins (`fs`, `path`, `process`, etc.). Use this if your code uses Node APIs. |

**Optional (not required for this README):**

- **`tsx`** — run `.ts` files directly without a separate compile step (handy while experimenting; the tasks below still use `tsc` + `node` so you see the compile pipeline).

**Example install (you run this yourself):**

```bash
npm install -D typescript @types/node
```

---

## One-time setup

1. Create a folder for your work (e.g. `starter/` next to this README).
2. Add `package.json` (`npm init -y` if you like).
3. Install the packages above.
4. Create **`tsconfig.json`** in that folder. A **simple** setup (CommonJS output, works smoothly with `node dist/index.js`):

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "moduleResolution": "node",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "skipLibCheck": true,
    "esModuleInterop": true
  },
  "include": ["src"]
}
```

5. Put your source files under **`src/`**. Compiled `.js` files will appear under **`dist/`** (do not edit `dist/` by hand).

**Compile and run:**

```bash
npx tsc
node dist/index.js
```

---

## Application idea

You will build a tiny **reading list** CLI: add books in code, list them with typed data, then optionally read a small JSON file so you practice **typing external data**.

---

## Task 1: Hello TypeScript

- Create **`src/index.ts`**.
- Declare a variable with an **explicit type**, e.g. `const message: string = "Hello, TypeScript";`
- Log it with `console.log`.
- Compile with `npx tsc` and run `node dist/index.js`.

---

## Task 2: A typed function

- Define a function **`formatBookTitle(title: string, year: number): string`** that returns a single string (for example: `title` and `year` combined in a readable way).
- Call it from `index.ts` with two arguments and `console.log` the result.

---

## Task 3: An interface and a list

- Define an **`interface Book`** with at least:

  - `title: string`
  - `author: string`
  - `read: boolean` (whether you finished the book)

- Create an **array** of type **`Book[]`** with two or three sample books.
- Write a function **`listUnread(books: Book[]): Book[]`** that returns only books where `read` is `false`.
- Log the unread books (for example with `console.log` and a short message).

---

## Task 4: Read JSON from disk with a type

- Add **`books.json`** in the **same folder as `tsconfig.json`** (next to `src/`, not inside `dist/`). Put a JSON **array** of objects that match your `Book` shape.
- From **`src/index.ts`**, use Node’s **`fs`** and **`path`** with **`readFileSync`**.
- After compile, your script runs from **`dist/index.js`**, so `__dirname` is the **`dist`** folder. Point at the file one level up, for example:

```typescript
import fs from "fs";
import path from "path";

const filePath = path.join(__dirname, "..", "books.json");
const raw = fs.readFileSync(filePath, "utf8");
const data = JSON.parse(raw) as Book[];
```

- Use a **type assertion** (`as Book[]`) only when you trust the file contents (keep the sample file small and correct).
- Print how many books were loaded, or print their titles.

**Optional alternative:** turn on **`"resolveJsonModule": true`** in `tsconfig.json`, put **`books.json`** inside **`src/`**, and **`import books from "./books.json"`**. That avoids `fs` for this file but still practices typing imported data.

---

## Suggested folder structure

```
typescript/
├── README.md          ← this file
└── starter/           ← your work (example name)
    ├── package.json
    ├── tsconfig.json
    ├── books.json     ← Task 4 data (sibling of src/)
    ├── src/
    │   └── index.ts
    └── dist/          ← generated after tsc (gitignore this)
        └── index.js
```

---

## Testing checklist

- `npx tsc` completes with **no errors**.
- `node dist/index.js` prints your messages and book output as expected.
- Changing a variable to the wrong type (e.g. assign a number to a `string`) shows a **compile-time error** in the editor or from `tsc`.

---

## Notes for instructors / students

- **Node 18+** (or **20+**) works well with current TypeScript and this `tsconfig`.
- Add **`dist/`** and **`node_modules/`** to **`.gitignore`** if you commit student work.
- This exercise intentionally stays on the **command line** and **core language types**; it does not use Express, React, or bundlers.

Happy typing.
