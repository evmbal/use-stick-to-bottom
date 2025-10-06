# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A lightweight zero-dependency React library for smoothly sticking scrollable content to the bottom, designed primarily for AI chat applications. Used in production by [bolt.new by StackBlitz](https://bolt.new).

## Core Architecture

The library exports two main APIs:

1. **`useStickToBottom` hook** (src/useStickToBottom.ts) - Low-level hook that provides refs and control functions
2. **`<StickToBottom>` component** (src/StickToBottom.tsx) - Higher-level component wrapper that manages refs and provides context

### Key Concepts

- **Scroll Anchoring**: Prevents viewport jumps when content above resizes
- **Escape Detection**: Distinguishes user scrolling from programmatic scrolling using velocity tracking and mouse/wheel events
- **Spring Animation System**: Uses velocity-based physics (damping, stiffness, mass) instead of easing functions for smooth streaming content
- **ResizeObserver Integration**: Monitors content size changes to maintain bottom stick behavior

### State Management

The `StickToBottomState` (src/useStickToBottom.ts:16-39) tracks:
- Current scroll position and animation state
- `isAtBottom`: Whether currently at bottom (within threshold)
- `escapedFromLock`: Whether user scrolled away manually
- Spring animation physics (velocity, accumulated scroll)

### Animation System

Animations use spring physics with three parameters:
- `damping` (0-1): How much to slow down the animation
- `stiffness`: How quickly animation reaches target speed
- `mass`: Inertial mass (higher = slower)

Can be configured per-event: `initial`, `resize`, or via `scrollToBottom()` options.

## Development Commands

```bash
# Run demo development server
pnpm dev

# Build library for distribution (compiles TypeScript to dist/)
pnpm build

# Lint with Biome
pnpm lint

# Auto-fix lint issues
pnpm lint:fix
```

## Building & Publishing

- Library source: `src/` directory
- Demo/development: `demo/` directory
- Build outputs TypeScript declarations to `dist/`
- Uses `tsc -b` for type-checked builds with `isolatedDeclarations: true`
- `prepublishOnly` script automatically builds before npm publish

## TypeScript Configuration

Three separate tsconfig files:
- `tsconfig.app.json`: Library source compilation (strict mode, isolated declarations)
- `tsconfig.demo.json`: Demo application
- `tsconfig.node.json`: Build tooling (Vite config)

Uses `NodeNext` module resolution and targets ES2020.

## Code Quality

- **Biome** for linting (not ESLint/Prettier)
- Configured to allow some flexibility: `noExplicitAny: off`, `noNonNullAssertion: off`
- Source files include StackBlitz copyright headers
- Supports React 16.8+ through 19.x (peer dependency)
