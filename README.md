# TypeScript Learning Playground

This repository is a lightweight sandbox for experimenting with core TypeScript features. It ships with a few self-documented lesson modules (basic types, generics, classes) that can be run from the CLI and extended with your own examples.

## Prerequisites

- Node.js 18+ (Node 20 is recommended)
- npm 9+

## Available scripts

- `npm run dev` – execute the lesson runner directly with `ts-node` for rapid feedback
- `npm run build` – compile TypeScript to JavaScript into `dist/`
- `npm run typecheck` – run the type-checker without emitting files
- `npm run start` – run the compiled output from `dist/index.js`
- `npm run clean` – remove the build output folder

## Project structure

```
src/
├── index.ts            # CLI entry point / lesson runner
└── lessons/            # Individual lesson modules
    ├── basicTypes.ts   # Primitive + object typing samples
    ├── functions.ts    # Generic helpers and typing patterns
    └── classes.ts      # Interface + class implementation sample
```

## Extending the lessons

1. Create a new file inside `src/lessons/` and export a function that returns a list of log strings.
2. Register the lesson in `src/index.ts` by pushing it into the `lessons` array with a title and `run` function.
3. Run `npm run dev` to see your new lesson in action.

Happy learning!
