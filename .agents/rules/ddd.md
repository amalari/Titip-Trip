---
trigger: always_on
---

# Domain-Driven Design (DDD) Rules for React & React Native

This document defines the architectural guidelines and rules for implementing Domain-Driven Design (DDD) across both the React Web application (`apps/web`) and React Native Mobile application (`apps/mobile`) within the monorepo.

---

## 1. Monorepo Layered Architecture

To achieve clean separation of concerns and maximum code reusability, code is divided into the following layers:

```
├── packages/
│   ├── shared/         # 1. Pure Domain Layer (Shared Entities, Value Objects, Validation)
│   └── ui/             # 2. Shared Presentation Elements (Cross-platform designs)
└── apps/
    ├── web/            # 3. React Web App (Web Presentation & SSR/BFF Infrastructure)
    └── mobile/         # 4. React Native App (Mobile Presentation & Native Storage Infrastructure)
```

---

## 2. Core Architectural Rules

### Rule 1: Shared Single Source of Truth for Domain Logic
* All core business rules, entity models (like `User`, `Trip`, `OTP`), validations (Zod schemas), and DTO interfaces must reside in `packages/shared`.
* Both **React (Web)** and **React Native (Mobile)** must import and reference these models directly.

### Rule 2: Pure Domain Objects (No Platform Pollution)
* Code inside the domain layer must remain **100% pure TypeScript**.
* Absolutely no platform-specific imports are allowed:
  * **No Web imports**: `window`, `document`, `<div />`, `localStorage`.
  * **No Native imports**: `react-native`, `AsyncStorage`, `<View />`, `StyleSheet`.

### Rule 3: Decouple UI from Network & State (Hooks & Actions)
* Presentation components (views) must not contain fetch statements, raw state mutation algorithms, or SQL queries.
* **In React (Web)**: Use React Router server loaders/actions (BFF/SSR) or TanStack Query hooks to handle data flow.
* **In React Native (Mobile)**: Use application hooks (Zustand/TanStack Query) to coordinate native client requests.

---

## 3. Web vs. Mobile Presentation Rules

Since the React (Web) and React Native (Mobile) runtime environments differ, the presentation layer splits:

| Layer / Concern | React Web (`apps/web`) | React Native (`apps/mobile`) |
| :--- | :--- | :--- |
| **Routing** | React Router (Server-side routing + loader actions) | React Navigation (Client-side stack & tab managers) |
| **Storage** | Cookies (HTTP-only) & SessionStorage | Expo SecureStore & AsyncStorage |
| **Target Resolution** | Resolved from standard files (`Button.tsx`) | Resolved from `.native` suffix (`Button.native.tsx`) |
| **DOM Elements** | Standard semantic HTML (`<main>`, `<h1>`, `<input>`) | Native UI primitives (`<SafeAreaView>`, `<TextInput>`) |

### Standard Code Splitting Protocol
When creating components in `packages/ui` that contain platform-dependent UI primitives:
1. Define identical props inside `Component.tsx` (for Web) and `Component.native.tsx` (for Mobile).
2. Metro will automatically pack the `.native.tsx` version for the native app, while Vite will compile the standard `.tsx` version for the Web.
