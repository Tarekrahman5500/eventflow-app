---
apply: by model decision
instructions: when ask for create dto model
---

- Zod 4 is current stable (`zod@^4.0.0`, latest 4.4.3). Install with `bun add zod`.
- Import: `import { z } from "zod"` (no `/v4` subpath needed — v4 is the default export).
- Zod 4 is 14x faster than v3 for string parsing, 7x faster for arrays, 2KB gzipped core.
- `.parse()` validates and returns typed data; `.safeParse()` returns `{ success, data }` without throwing.
- Use `z.object({...})` for DTOs. Use `z.string()`, `z.number()`, `z.boolean()`, `z.enum([...])` for primitives.
- Use `z.undefined()` for required keys that may be undefined; add `.optional()` if the key can be absent.
- Tuple defaults now materialize correctly: `z.tuple([z.string(), z.string().default("fallback")])`.
- Use `.refine()` for custom async/sync validation logic.
- `.transform()` lets you coerce values after validation.
- NestJS integration: define Zod schemas in a `*.schema.ts` file next to your DTO, use `@Body()` with manual `.parse()` or a Zod validation pipe.
- Schema composition: `z.object({ ...baseSchema.shape, extraField: z.string() })`.
- For enum patterns: `z.enum(["admin", "user"])`.
