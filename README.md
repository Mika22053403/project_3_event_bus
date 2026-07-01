# Event Bus (TypeScript)

## Overview

This project implements a lightweight Event Bus using TypeScript. It follows the Observer Pattern, allowing different parts of an application to communicate through events.

## Features

- Register event listeners (`on`)
- Emit events (`emit`)
- Remove listeners (`off`)
- Register one-time listeners (`once`)
- Supports multiple listeners
- Passes arguments to listeners
- Unit tested using Jest

## Project Structure

```
src/
├── EventBus.ts
├── index.ts
└── types.ts

tests/
└── EventBus.test.ts
```

## Installation

```bash
npm install
```

## Run the Project

```bash
npm start
```

or

```bash
npx ts-node src/index.ts
```

## Run Tests

```bash
npm test
```

## Example Usage

```typescript
const bus = new EventBus();

bus.on("login", (name) => {
    console.log(`Welcome ${name}`);
});

bus.emit("login", "Arosree");
```

## Design Decisions

- Used `Map` to efficiently store event listeners.
- Used arrays to support multiple listeners for the same event.
- Implemented `once()` using a wrapper function that removes itself after execution.
- Used TypeScript for type safety and readability.

## Assumptions

- Event names are strings.
- Listeners are synchronous functions.
- Removing a non-existent listener does nothing.

## Concepts Used

- Observer Pattern
- Callbacks
- TypeScript Generics (listener typing)
- Memory Management

## Future Improvements

- Async listeners
- Wildcard events
- Event history
- Listener priority