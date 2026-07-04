---
apply: by model decision
---

- Target: `es2022`, module: `nodenext`, moduleResolution: `nodenext`.
- Root tsconfig at `tsconfig.base.json`; app configs in `apps/*/tsconfig.app.json`.
- Use `import` not `require`. Prefer `import type { ... }` for type-only imports.
- File-scoped exports — no default exports unless the framework requires it.
- Decorators: `experimentalDecorators` enabled (NestJS requires them).
- Strict mode enabled (`strict: true` in tsconfig).
- No `any` — use `unknown` if the type is truly indeterminate.
- Use `readonly` on constructor-injected properties (NestJS `private readonly service`).
- Nullable reference types: handle `null`/`undefined` explicitly, avoid optional chaining cascades.
