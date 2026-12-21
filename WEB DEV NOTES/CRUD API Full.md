- `npm init -y` for default start npm environment
- in package.json, you can add another script in object with `serve:"node index.js`, and `npm run serve ` does the job of running the main set file
- for TypeScript, you have to run `npm i @types/express`
- ```ts
import express, { type Request, type Response } from "express";

const app = express();

const port = Number(process.env.PORT) || 3000;

  

app.use(express.json());

  

app.get("/health", (_req: Request, res: Response) => {

res.json({ ok: true });

});

  

app.listen(port, () => {

console.log(`Listening on http://localhost:port`);

});
  ```
- `import express, { type Request, type Response } from "express";` — Imports the main `express` function used to create your server, along with the `Request` and `Response` types. Adding `type` tells TypeScript these are only for checking your code while you write it—they get removed when the code runs.
- `const app = express();` — Creates your actual Express application (commonly named `app`). Think of `app` as your server object where you will attach settings, middleware, and URL routes.
- `app.use(express.json());` — Turns on built-in middleware that reads incoming JSON data (like data sent from a frontend or Postman) and makes it easy to access inside your routes as `req.body`. Without this line, `req.body` would be `undefined` for JSON requests.
- `app.get("/health", (_req: Request, res: Response) => {` — Sets up a `GET` route at `/health`, which is a common endpoint used to check if a server is alive. `req` holds details about the incoming request and `res` is used to send a reply; the underscore in `_req` is a polite convention showing we know `req` is there, but we don't need it in this route.
- `res.json({ ok: true });` — Sends a JavaScript object back to the client formatted as JSON, and automatically tells the client that the response type is `application/json`.
- `});` — Closes the `/health` route handler function and the `app.get(...)` call.

- `app.listen(port, () => {` — Actually starts the server and tells your computer to listen for incoming HTTP requests on the chosen `port`.

- `console.log(\`Server running on http://localhost:${port}`);` — Prints a helpful message in your terminal once the server has successfully started, giving you a quick link to test it in your browser.
    
- `});` — Closes the callback function and the `app.listen(...)` call.
---
- app.listen(port, uselessFunc) actually starts the server to listen to the port
- `npm i nodemon`, and `nodemon main.ts` do the headache of restarting server on modifying files
---
# How to Build the Simple CRUD App — Step-by-Step Student Notes

  

These notes walk you through building this entire **Node.js + Express + TypeScript + MongoDB** CRUD backend from an empty folder to a tested, working API. Instead of just listing what the finished code looks like, each step shows you **what to write**, **why we write it**, and **how every line of syntax works**.

  

---

  

## Step 1: Initialize the Project (`package.json`)

  

Every Node.js project starts with a `package.json` file. It tracks the project name, the libraries you install, and the terminal commands (`scripts`) you run.

  

### What to write in `package.json`

  

```json

{

"name": "simple-crud-app",

"version": "1.0.0",

"description": "",

"main": "dist/main.js",

"scripts": {

"dev": "nodemon main.ts",

"build": "tsc",

"start": "node dist/main.js",

"test": "node --test main.test.ts"

},

"type": "module",

"dependencies": {

"@types/express": "^5.0.6",

"express": "^5.3.0",

"mongodb": "^7.10.1",

"nodemon": "^3.1.14"

}

}

```

  

### Line-by-line explanation

  

1. **`"type": "module"`**: Node.js supports two ways of sharing code between files: older CommonJS (`require(...)`) and modern ES Modules (`import ... from ...`). Setting `"type": "module"` lets us use modern `import` and `export` syntax everywhere.

2. **`"main": "dist/main.js"`**: When TypeScript compiles our code for production, it puts the output JavaScript file in `dist/main.js`. This tells Node where the compiled entry file lives.

3. **`"scripts"`**: Shortcuts you can run with `npm run <name>`:

- `npm run dev` runs `nodemon main.ts`. `nodemon` watches your files and automatically restarts the server whenever you save a change.

- `npm run build` runs `tsc` (the TypeScript compiler) to check all types and generate JavaScript files in `dist/`.

- `npm start` runs the compiled `dist/main.js` file (used in production).

- `npm test` runs `node --test main.test.ts`, using Node's built-in test runner.

4. **`"dependencies"`**:

- `express`: The web framework that listens for HTTP requests (`GET`, `POST`, etc.) and sends back responses.

- `@types/express`: Express is written in JavaScript, so TypeScript needs this extra package to know what types `express`, `Request`, and `Response` have.

- `mongodb`: The official driver that lets Node.js connect to a MongoDB database and run queries.

- `nodemon`: Auto-restarts your app during development.

  

---

  

## Step 2: Configure TypeScript (`tsconfig.json`) and `.gitignore`

Before writing TypeScript code, we tell the TypeScript compiler (`tsc`) what rules to follow.

### What to write in `tsconfig.json`

  

```json

{

"compilerOptions": {

"target": "ES2022",

"module": "NodeNext",

"moduleResolution": "NodeNext",

"rootDir": ".",

"outDir": "./dist",

"strict": true,

"esModuleInterop": true,

"skipLibCheck": true,

"forceConsistentCasingInFileNames": true,

"resolveJsonModule": true

},

"include": ["main.ts"],

"exclude": ["node_modules", "dist", "*.test.ts"]

}

```

  

### Why each setting is there

  

- **`target: "ES2022"`**: Tells TypeScript to output modern JavaScript (like `async`/`await`, classes, etc.) instead of converting everything to very old JavaScript.

- **`module: "NodeNext"` and `moduleResolution: "NodeNext"`**: Matches Node's modern ES Module rules so `import` paths work the same way in TypeScript and Node.js.

- **`rootDir: "."` and `outDir: "./dist"`**: Reads our `.ts` files from the main folder and writes the compiled `.js` files into a `dist/` folder so source and build files stay separate.

- **`strict: true`**: Turns on all strict safety checks. For example, if a variable could be `null` or `undefined`, TypeScript forces you to check for it before using it.

- **`esModuleInterop: true`**: Helps TypeScript import older CommonJS libraries (like `express`) smoothly using `import express from "express"`.

- **`skipLibCheck: true`**: Skips re-checking type files inside `node_modules` so builds are much faster.

- **`forceConsistentCasingInFileNames: true`**: Catches filename capitalization mismatches (e.g. `Main.ts` vs `main.ts`) that work on Windows/macOS but break on Linux servers.

- **`include` and `exclude`**: Only `main.ts` needs to be compiled into `dist/` for running the app. We exclude `node_modules`, `dist`, and `*.test.ts`.

  

### What to write in `.gitignore`

  

```text

node_modules/*

dist/

db.ts

db.js

```

  

- `node_modules/*`: Contains thousands of downloaded library files. Anyone else can recreate it with `npm install`, so we never push it to Git.

- `dist/`: Generated automatically when you run `npm run build`.

- `db.ts` and `db.js`: Ignored so local files containing database credentials aren't uploaded to GitHub.

  

---

  

## Step 3: Start `main.ts` — Imports and Configuration

  

Now we begin building `main.ts` from top to bottom. First, we import what we need and set up configuration values.

  

### Code to write

  

```ts

import express, { type NextFunction, type Request, type Response } from "express";

import { MongoClient, ObjectId, type Collection, type WithId } from "mongodb";

import { realpathSync } from "node:fs";

import { pathToFileURL } from "node:url";

  

const DEFAULT_MONGODB_URI =

"mongodb+srv://admin:123@cluster0.grgjsj8.mongodb.net/";

const MONGODB_URI = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;

const DB_NAME = process.env.DB_NAME || "simple_crud_app";

const COLLECTION_NAME = process.env.COLLECTION_NAME || "items";

  

const client = new MongoClient(MONGODB_URI);

```

  

### Understanding this step

  

1. **`import { type Request, type Response } ...`**: Putting `type` before `Request`, `Response`, `NextFunction`, `Collection`, and `WithId` tells TypeScript: *"I only use these for type-checking, not at runtime."* When Node.js runs `main.ts` directly, it strips out `type` imports cleanly.

2. **`node:fs` and `node:url`**: The `node:` prefix explicitly tells Node.js to load its built-in standard library modules (`fs` for file system, `url` for URL helpers) rather than looking in `node_modules`. We will use `realpathSync` and `pathToFileURL` in Step 10.

3. **`process.env.MONGODB_URI || DEFAULT_MONGODB_URI`**: `process.env` reads environment variables from your operating system. If `MONGODB_URI` is not set, `||` falls back to `DEFAULT_MONGODB_URI`. This lets you change the database URL, database name, or collection name without editing code.

4. **`new MongoClient(MONGODB_URI)`**: Creates a MongoDB client object ready to connect to your cluster. Note that creating the client does **not** open a network connection yet—that happens when we call `client.connect()`.

  

---

  

## Step 4: Define Data Shapes with TypeScript Interfaces

  

Before writing database queries or API routes, we define the exact shape of our data. An `interface` in TypeScript acts like a blueprint for an object.

  

### Code to write

  

```ts

export interface ItemInput {

name: string;

description?: string;

}

  

export interface ItemUpdateInput {

name?: string;

description?: string;

}

  

export interface ItemRecord {

name: string;

description: string;

createdAt: Date;

updatedAt: Date;

}

  

export interface ItemDocument extends ItemRecord {

_id: string;

}

  

export interface ItemRepository {

findAll(): Promise<ItemDocument[]>;

findById(id: string): Promise<ItemDocument | null>;

create(input: ItemInput): Promise<ItemDocument>;

updateById(id: string, input: ItemUpdateInput): Promise<ItemDocument | null>;

deleteById(id: string): Promise<boolean>;

}

```

  

### Understanding each blueprint

  

1. **`ItemInput`** (for creating an item with `POST` or replacing with `PUT`):

- `name` is required (`string`).

- `description?` has a question mark `?`, which means it is **optional** (`string | undefined`).

2. **`ItemUpdateInput`** (for partial updates with `PATCH`):

- Both `name?` and `description?` are optional because the user might only want to change one of them.

3. **`ItemRecord`** (what we store in MongoDB):

- Always has `name`, `description` (even if empty `""`), `createdAt`, and `updatedAt` timestamps.

4. **`ItemDocument extends ItemRecord`** (what our API sends back in JSON):

- `extends ItemRecord` means *"take everything from `ItemRecord` and add `_id: string`"*.

- Why `_id: string`? MongoDB stores `_id` as a special binary `ObjectId`, but JSON only understands strings, numbers, booleans, arrays, and objects. So we convert `_id` to a string before sending it to the client.

5. **`ItemRepository`** (the contract for database operations):

- Every function returns a `Promise<...>` because database calls are asynchronous (they take time over the network and use `async`/`await`).

- Notice `findById` returns `Promise<ItemDocument | null>` — if no item has that ID, it returns `null`.

- `deleteById` returns `Promise<boolean>` — `true` if something was deleted, `false` if no item matched.

  

---

  

## Step 5: Convert MongoDB Documents and Manage Connections

  

When MongoDB returns a document from `find()` or `findOne()`, its type is `WithId<ItemRecord>`. That is a MongoDB helper type meaning *"an `ItemRecord` plus `_id: ObjectId`"*.

  

### Code to write

  

```ts

function serializeItem(doc: WithId<ItemRecord>): ItemDocument {

return {

...doc,

_id: doc._id.toHexString(),

};

}

```

  

### How `serializeItem` works

  

- `...doc` (the **spread operator**) copies all properties of `doc` (`name`, `description`, `createdAt`, `updatedAt`, `_id`) into a brand new object.

- `_id: doc._id.toHexString()` immediately overwrites `_id` with its 24-character string version (e.g. `"65f1a2b3c4d5e6f7a8b9c0d1"`).

  

### Connection helpers

  

```ts

export async function connectToMongoDB(): Promise<MongoClient> {

await client.connect();

console.log("You successfully connected to MongoDB!");

return client;

}

  

// Call this only when your application terminates

export async function disconnectFromMongoDB(): Promise<void> {

await client.close();

}

```

  

- `connectToMongoDB()` opens the connection and returns the `client`. If connecting fails, it throws an error so `startServer()` knows not to start the web server without a database.

- `disconnectFromMongoDB()` closes the connection cleanly when the app exits.

  

---

  

## Step 6: Build the MongoDB Repository (`createMongoItemRepository`)

  

Instead of writing MongoDB queries inside our Express routes, we put all database logic in one place. This pattern is called the **Repository Pattern**—it keeps routes focused on HTTP and makes testing much easier.

  

### Code to write

  

```ts

export function createMongoItemRepository(

collection: Collection<ItemRecord>,

): ItemRepository {

return {

async findAll(): Promise<ItemDocument[]> {

const docs = await collection.find().sort({ createdAt: -1 }).toArray();

return docs.map(serializeItem);

},

  

async findById(id: string): Promise<ItemDocument | null> {

const doc = await collection.findOne({ _id: new ObjectId(id) });

return doc ? serializeItem(doc) : null;

},

  

async create(input: ItemInput): Promise<ItemDocument> {

const now = new Date();

const record: ItemRecord = {

name: input.name,

description: input.description ?? "",

createdAt: now,

updatedAt: now,

};

const result = await collection.insertOne(record);

return {

_id: result.insertedId.toHexString(),

...record,

};

},

  

async updateById(

id: string,

input: ItemUpdateInput,

): Promise<ItemDocument | null> {

const updates: Partial<ItemRecord> = {

updatedAt: new Date(),

};

if (input.name !== undefined) {

updates.name = input.name;

}

if (input.description !== undefined) {

updates.description = input.description;

}

  

const updated = await collection.findOneAndUpdate(

{ _id: new ObjectId(id) },

{ $set: updates },

{ returnDocument: "after" },

);

return updated ? serializeItem(updated) : null;

},

  

async deleteById(id: string): Promise<boolean> {

const result = await collection.deleteOne({ _id: new ObjectId(id) });

return result.deletedCount === 1;

},

};

}

```

  

### Step-by-step walkthrough of each method

  

1. **`findAll()`**:

- `collection.find()` creates a cursor for all documents in the collection.

- `.sort({ createdAt: -1 })` sorts newest first (`-1` = descending, `1` = ascending).

- `.toArray()` fetches the results into a JavaScript array.

- `docs.map(serializeItem)` converts every MongoDB document's `_id` to a string.

2. **`findById(id)`**:

- MongoDB stores `_id` as an `ObjectId`, not a plain string, so we wrap `id` in `new ObjectId(id)`.

- `doc ? serializeItem(doc) : null` is a **ternary operator**: if `doc` was found, serialize it; otherwise return `null`.

3. **`create(input)`**:

- `input.description ?? ""` uses the **nullish coalescing operator (`??`)**: if `input.description` is `undefined` or `null`, use `""` instead.

- `collection.insertOne(record)` inserts the document and gives back `result.insertedId` (the new `ObjectId` generated by MongoDB).

4. **`updateById(id, input)`**:

- `Partial<ItemRecord>` is a built-in TypeScript helper that makes every property of `ItemRecord` optional (`name?`, `description?`, `createdAt?`, `updatedAt?`). That lets us build an `updates` object containing only the fields that are changing.

- `{ $set: updates }` is MongoDB's update operator—it updates only the fields in `updates` without wiping out `createdAt` or other fields.

- `{ returnDocument: "after" }` tells MongoDB: *"Give me back the document **after** the update is applied"* (by default, it returns the old document from before the update).

5. **`deleteById(id)`**:

- `collection.deleteOne(...)` returns `{ deletedCount: 1 }` if an item was removed, or `{ deletedCount: 0 }` if nothing matched. Comparing `result.deletedCount === 1` gives us a clean `true` or `false`.

  

---

  

## Step 7: Write Input Validation Functions

  

Clients can send anything—empty strings, missing fields, arrays instead of objects, or invalid IDs. We validate inputs *before* calling the repository so the database stays clean and users get helpful `400 Bad Request` messages.

  

### 1. Validating `POST` and `PUT` bodies

  

```ts

function validateCreateBody(

body: unknown,

): { data?: ItemInput; error?: string } {

if (!body || typeof body !== "object" || Array.isArray(body)) {

return { error: "Request body must be a JSON object" };

}

  

const { name, description } = body as Record<string, unknown>;

if (typeof name !== "string" || name.trim().length === 0) {

return { error: "Field 'name' is required and must be a non-empty string" };

}

if (description !== undefined && typeof description !== "string") {

return { error: "Field 'description' must be a string" };

}

  

return {

data: {

name: name.trim(),

description: description?.trim() ?? "",

},

};

}

```

  

**Why each line is written this way:**

- `body: unknown`: We don't trust `req.body` yet, so we treat it as `unknown`.

- `if (!body || typeof body !== "object" || Array.isArray(body))`: In JavaScript, `typeof null` is `"object"` and `typeof []` is also `"object"`. Checking `!body` catches `null`/`undefined`, and `Array.isArray(body)` rejects JSON arrays like `[1, 2, 3]`.

- `body as Record<string, unknown>`: Now that we know `body` is a plain object, this TypeScript **type assertion** says *"treat `body` as an object with string keys and unknown values"* so we can destructure `name` and `description`.

- `name.trim().length === 0`: Rejects strings that are just spaces like `" "`.

- `description?.trim() ?? ""`: `?.` (**optional chaining**) only calls `.trim()` if `description` is not `undefined`/`null`. Then `?? ""` defaults it to `""` if it was omitted.

  

### 2. Validating `PATCH` bodies

  

```ts

function validatePatchBody(

body: unknown,

): { data?: ItemUpdateInput; error?: string } {

if (!body || typeof body !== "object" || Array.isArray(body)) {

return { error: "Request body must be a JSON object" };

}

  

const { name, description } = body as Record<string, unknown>;

if (name === undefined && description === undefined) {

return { error: "At least one of 'name' or 'description' must be provided" };

}

  

const data: ItemUpdateInput = {};

if (name !== undefined) {

if (typeof name !== "string" || name.trim().length === 0) {

return { error: "Field 'name' must be a non-empty string" };

}

data.name = name.trim();

}

if (description !== undefined) {

if (typeof description !== "string") {

return { error: "Field 'description' must be a string" };

}

data.description = description.trim();

}

  

return { data };

}

```

  

- Unlike `POST` and `PUT`, `PATCH` allows updating just `name` or just `description`, as long as at least one of them is sent.

  

### 3. Validating `:id` in URLs

  

```ts

function getValidatedId(req: Request, res: Response): string | null {

const id = req.params.id;

if (typeof id !== "string" || !ObjectId.isValid(id)) {

res.status(400).json({ error: "Invalid item ID" });

return null;

}

return id;

}

```

  

- `new ObjectId("hello")` throws an exception and crashes if `"hello"` isn't a valid 24-character hex string.

- `ObjectId.isValid(id)` checks the format safely. If invalid, this helper sends `400 Bad Request` immediately and returns `null` so the route handler knows to `return` early.

  

---

  

## Step 8: Build the Express App and CRUD Routes (`createApp`)

  

Now we wire up Express. Notice that `createApp(repository)` takes `repository` as a parameter instead of hardcoding MongoDB inside the routes. That's called **dependency injection**—in production we pass the MongoDB repository, and in tests we pass an in-memory repository.

  

### Middleware + Health Route + Read Routes

  

```ts

export function createApp(repository: ItemRepository) {

const app = express();

  

app.use(express.json());

  

app.get("/", (_req: Request, res: Response) => {

res.send("Hello From NODE API");

});

  

app.get("/items", async (_req: Request, res: Response, next: NextFunction) => {

try {

const items = await repository.findAll();

res.json(items);

} catch (err) {

next(err);

}

});

  

app.get(

"/items/:id",

async (req: Request, res: Response, next: NextFunction) => {

try {

const id = getValidatedId(req, res);

if (!id) return;

  

const item = await repository.findById(id);

if (!item) {

res.status(404).json({ error: "Item not found" });

return;

}

  

res.json(item);

} catch (err) {

next(err);

}

},

);

```

  

**What is happening here:**

- `app.use(express.json())` runs on every incoming request. It reads the raw HTTP body and parses JSON into `req.body`.

- `_req` has a leading underscore to show TypeScript and readers that `req` isn't used in that route.

- `try { ... } catch (err) { next(err); }`: If the database throws an error, passing `err` to `next(err)` forwards it straight to Express's error handler instead of hanging the request.

  

### Create, Update, and Delete Routes

  

```ts

app.post(

"/items",

async (req: Request, res: Response, next: NextFunction) => {

try {

const { data, error } = validateCreateBody(req.body);

if (error || !data) {

res.status(400).json({ error });

return;

}

  

const created = await repository.create(data);

res.status(201).json(created);

} catch (err) {

next(err);

}

},

);

  

app.put(

"/items/:id",

async (req: Request, res: Response, next: NextFunction) => {

try {

const id = getValidatedId(req, res);

if (!id) return;

  

const { data, error } = validateCreateBody(req.body);

if (error || !data) {

res.status(400).json({ error });

return;

}

  

const updated = await repository.updateById(id, data);

if (!updated) {

res.status(404).json({ error: "Item not found" });

return;

}

  

res.json(updated);

} catch (err) {

next(err);

}

},

);

  

app.patch(

"/items/:id",

async (req: Request, res: Response, next: NextFunction) => {

try {

const id = getValidatedId(req, res);

if (!id) return;

  

const { data, error } = validatePatchBody(req.body);

if (error || !data) {

res.status(400).json({ error });

return;

}

  

const updated = await repository.updateById(id, data);

if (!updated) {

res.status(404).json({ error: "Item not found" });

return;

}

  

res.json(updated);

} catch (err) {

next(err);

}

},

);

  

app.delete(

"/items/:id",

async (req: Request, res: Response, next: NextFunction) => {

try {

const id = getValidatedId(req, res);

if (!id) return;

  

const deleted = await repository.deleteById(id);

if (!deleted) {

res.status(404).json({ error: "Item not found" });

return;

}

  

res.json({ message: "Item deleted", id });

} catch (err) {

next(err);

}

},

);

```

  

**Notice the HTTP status codes:**

- `200 OK` (default for `res.json(...)`): Used for successful `GET`, `PUT`, `PATCH`, and `DELETE`.

- `201 Created`: Used for `POST` because a brand new resource was created.

- `400 Bad Request`: Used when the client sent an invalid ID or invalid JSON body.

- `404 Not Found`: Used when the ID format is valid, but no item with that ID exists in the database.

  

---

  

## Step 9: Add 404 Fallback and Global Error Middleware

  

At the bottom of `createApp`, after all routes, we add two catch-all handlers:

  

```ts

app.use((_req: Request, res: Response) => {

res.status(404).json({ error: "Route not found" });

});

  

app.use(

(err: unknown, _req: Request, res: Response, _next: NextFunction) => {

if (

err instanceof SyntaxError &&

"status" in err &&

(err as { status?: number }).status === 400

) {

res.status(400).json({ error: "Invalid JSON payload" });

return;

}

  

console.error(err);

res.status(500).json({ error: "Internal server error" });

},

);

  

return app;

}

```

  

### How these two middlewares work

  

1. **404 handler (`app.use((_req, res) => ...)`)**: Express checks routes from top to bottom. If a request reaches this middleware, it means none of our routes matched, so we return `404` `{ "error": "Route not found" }`.

2. **Error handler (4 parameters: `err, _req, res, _next`)**: Express knows a middleware is an error handler *specifically because it has 4 parameters*.

- Why check `err instanceof SyntaxError && "status" in err && (err as { status?: number }).status === 400`?

- If a user sends broken JSON like `{bad-json`, `express.json()` creates a `SyntaxError` with `status: 400` and passes it here.

- Because `err` has type `unknown`, TypeScript won't let us write `err.status` directly.

- First, `err instanceof SyntaxError` and `"status" in err` verify at runtime that `err` is a `SyntaxError` with a `status` property.

- Then `(err as { status?: number }).status === 400` tells TypeScript to treat `err` as an object with an optional numeric `status` property so we can compare it to `400` and return a clean `400 Invalid JSON payload` response.

- Any other error logs to the console and returns `500 Internal server error` without leaking sensitive stack traces to the client.

  

---

  

## Step 10: Start the Server and Shut Down Cleanly

  

At the end of `main.ts`, we connect to MongoDB, start Express, listen for shutdown signals, and make sure tests don't accidentally boot the server.

  

### Code to write

  

```ts

export async function startServer(): Promise<void> {

const connectedClient = await connectToMongoDB();

const collection = connectedClient

.db(DB_NAME)

.collection<ItemRecord>(COLLECTION_NAME);

const repository = createMongoItemRepository(collection);

const app = createApp(repository);

  

const port = Number(process.env.PORT) || 3000;

const server = app.listen(port, () => {

console.log(`Listening on http://localhost:${port}`);

});

  

const shutdown = async () => {

console.log("Shutting down server...");

server.close(async () => {

await disconnectFromMongoDB();

process.exit(0);

});

};

  

process.on("SIGINT", shutdown);

process.on("SIGTERM", shutdown);

}

  

const isEntryPoint =

typeof process.argv[1] === "string" &&

import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href;

  

if (isEntryPoint) {

startServer().catch((err) => {

console.error("Failed to start server:", err);

process.exit(1);

});

}

```

  

### Explaining every detail

  

1. **Order of startup**: We `await connectToMongoDB()` *before* `app.listen(port)`. That guarantees the database is ready before any user can send requests.

2. **Graceful shutdown (`SIGINT` / `SIGTERM`)**:

- `SIGINT` is sent when you press `Ctrl+C` in your terminal.

- `SIGTERM` is sent by servers/containers when stopping your app.

- `server.close(...)` stops accepting new requests, finishes any in-progress requests, then closes the MongoDB connection (`disconnectFromMongoDB()`) and exits cleanly (`process.exit(0)`).

3. **Why `isEntryPoint` exists**:

- When `main.test.ts` runs `import { createApp } from "./main.ts"`, Node executes the top-level code in `main.ts`.

- If `startServer()` ran unconditionally, importing `main.ts` in a test would try to connect to MongoDB Atlas and bind port `3000`!

- `process.argv[1]` is the path of the file Node was launched with. `realpathSync(...)` resolves any symlinks, and `pathToFileURL(...).href` converts it to a `file://` URL. `import.meta.url` is the `file://` URL of `main.ts`. They only match when you run `main.ts` directly (`node main.ts` or `nodemon main.ts`), not when a test imports it.

  

---

  

## Walkthrough: Tracing a Real Request Through `main.ts`

  

To really understand how all the functions in `main.ts` work together, let's trace what happens step-by-step when a client sends:

  

```http

POST /items

Content-Type: application/json

  

{ "name": " Notebook ", "description": "A5 dotted" }

```

  

1. **Request arrives at Express**:

- The HTTP server (`app.listen(port)`) hands the request to Express.

2. **`express.json()` middleware runs first**:

- It reads the raw text body, parses it into a JavaScript object `{ name: " Notebook ", description: "A5 dotted" }`, and attaches it to `req.body`.

- *(If the JSON had a syntax error, `express.json()` would skip all routes and jump straight to the 4-argument error handler at the bottom of `createApp`, returning `400 Invalid JSON payload`.)*

3. **Express matches `POST /items`**:

- It skips `GET /`, `GET /items`, and `GET /items/:id` because the method and path don't match, and enters the `app.post("/items", ...)` handler.

4. **Validation runs (`validateCreateBody(req.body)`)**:

- Confirms `req.body` is a non-null, non-array object.

- Checks that `name` is a non-empty string and `description` is a string.

- Trims spaces and returns `{ data: { name: "Notebook", description: "A5 dotted" } }`.

5. **Repository writes to MongoDB (`repository.create(data)`)**:

- Inside `createMongoItemRepository`, `create` creates `now = new Date()`, builds `record` with `createdAt: now` and `updatedAt: now`, and calls `await collection.insertOne(record)`.

- MongoDB generates a unique `ObjectId` (`result.insertedId`) and saves the document.

- `create` converts `result.insertedId.toHexString()` into a string `_id` and returns the full `ItemDocument`.

6. **Express sends the response**:

- `res.status(201).json(created)` sets the HTTP status to `201 Created` and sends the JSON back to the client.

  

Now imagine the client sends **`PATCH /items/not-a-valid-id`**:

1. `express.json()` runs, then Express matches `app.patch("/items/:id", ...)`.

2. `getValidatedId(req, res)` checks `ObjectId.isValid("not-a-valid-id")` → `false`.

3. It immediately sends `400` `{ "error": "Invalid item ID" }` and returns `null`.

4. The route sees `if (!id) return;` and stops—MongoDB is never even called!

  

---

  

## Step 11: Write Automated Tests (`main.test.ts`)

  

Writing tests lets us verify all CRUD routes and error cases automatically without manually clicking around in Postman every time we change code.

  

### 1. Create an In-Memory Repository for Tests

  

In `main.test.ts`, we implement the same `ItemRepository` interface using a JavaScript `Map` instead of MongoDB:

  

```ts

class InMemoryItemRepository implements ItemRepository {

private items = new Map<string, ItemDocument>();

  

clear(): void {

this.items.clear();

}

  

async findAll(): Promise<ItemDocument[]> {

return Array.from(this.items.values()).sort(

(a, b) => b.createdAt.getTime() - a.createdAt.getTime(),

);

}

  

async findById(id: string): Promise<ItemDocument | null> {

return this.items.get(id) ?? null;

}

  

async create(input: ItemInput): Promise<ItemDocument> {

const now = new Date();

const doc: ItemDocument = {

_id: new ObjectId().toHexString(),

name: input.name,

description: input.description ?? "",

createdAt: now,

updatedAt: now,

};

this.items.set(doc._id, doc);

return doc;

}

  

async updateById(

id: string,

input: ItemUpdateInput,

): Promise<ItemDocument | null> {

const existing = this.items.get(id);

if (!existing) return null;

  

const updated: ItemDocument = {

...existing,

...(input.name !== undefined ? { name: input.name } : {}),

...(input.description !== undefined

? { description: input.description }

: {}),

updatedAt: new Date(),

};

this.items.set(id, updated);

return updated;

}

  

async deleteById(id: string): Promise<boolean> {

return this.items.delete(id);

}

}

```

  

**Explaining the tricky spread syntax in `updateById`:**

```ts

...(input.name !== undefined ? { name: input.name } : {})

```

- If `input.name` was provided, it evaluates to `{ name: input.name }` and spreads `name` onto `updated` (overwriting `existing.name`).

- If `input.name` was `undefined`, it evaluates to `{}` (an empty object) and spreads nothing, keeping `existing.name` as-is.

  

### 2. Spin Up the Express App on a Temporary Port and Test Routes

  

```ts

describe("Simple CRUD API", () => {

const repository = new InMemoryItemRepository();

let server: Server;

let baseUrl: string;

  

before(async () => {

const app = createApp(repository);

await new Promise<void>((resolve) => {

server = app.listen(0, () => {

const address = server.address() as AddressInfo;

baseUrl = `http://127.0.0.1:${address.port}`;

resolve();

});

});

});

  

after(async () => {

await new Promise<void>((resolve, reject) => {

server.close((err) => (err ? reject(err) : resolve()));

});

});

  

beforeEach(() => {

repository.clear();

});

```

  

- **`app.listen(0)`**: Port `0` tells the OS to pick any free random port, so tests never fail if port `3000` is already busy.

- **`before`, `after`, `beforeEach`**:

- `before` starts the test server once before any tests run.

- `beforeEach` clears the in-memory `Map` before each `it(...)` test so tests don't interfere with each other.

- `after` closes the server when all tests finish so Node exits cleanly.

  

Inside the `it(...)` blocks, we use Node's built-in `fetch(...)` to send real HTTP requests (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) to `baseUrl` and `assert.equal(...)` to check status codes and JSON bodies:

1. `GET /` returns `200` and `"Hello From NODE API"`.

2. Full CRUD lifecycle: `POST /items` (`201`) → `GET /items` (`200`, length 1) → `GET /items/:id` (`200`) → `PUT /items/:id` (`200`) → `PATCH /items/:id` (`200`) → `DELETE /items/:id` (`200`) → `GET /items/:id` (`404`).

3. Validation & error handling: blank `name` (`400`), invalid `ObjectId` (`400`), valid but non-existent `ObjectId` (`404`), empty `PATCH` body (`400`), malformed JSON (`400`), and unknown route (`404`).

  

---

  

## Step 12: Run, Build, and Test Your Project

  

Once all files are in place, use these commands in your terminal:

  

```bash

# 1. Compile TypeScript to dist/ and verify there are no type errors

npm run build

  

# 2. Run the automated test suite

npm test

  

# 3. Start the live server in development mode (requires MongoDB access)

npm run dev

```

  

### Quick `curl` Commands to Test Manually

  

With `npm run dev` running on `http://localhost:3000`:

  

```bash

# Create an item

curl -X POST http://localhost:3000/items \

-H "Content-Type: application/json" \

-d '{"name": "Keyboard", "description": "Mechanical 75%"}'

  

# List all items

curl http://localhost:3000/items

  

# Get one item (replace <ID> with the _id from POST)

curl http://localhost:3000/items/<ID>

  

# Full update (PUT)

curl -X PUT http://localhost:3000/items/<ID> \

-H "Content-Type: application/json" \

-d '{"name": "Mechanical Keyboard", "description": "Wireless 75%"}'

  

# Partial update (PATCH)

curl -X PATCH http://localhost:3000/items/<ID> \

-H "Content-Type: application/json" \

-d '{"description": "Wired 75%"}'

  

# Delete an item

curl -X DELETE http://localhost:3000/items/<ID>

```