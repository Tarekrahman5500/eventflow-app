---
name: tdd
description: "Strict TDD: RED → GREEN → REFACTOR, one test at a time."
---
RULE: RED → GREEN → REFACTOR, one test at a time. Minimum code to pass.
1. Write a failing test (RED) — describe the expected behavior
2. Write minimum code to pass (GREEN) — no extra code
3. Refactor if needed — then repeat for next test case

## NestJS specifics
- Unit tests: `*.spec.ts` next to the file under test (Jest via `@nx/jest`)
- Use `@nestjs/testing` `Test.createTestingModule({...})` for module-level tests
- E2E tests: in `apps/*-e2e/` using Axios + Jest
- Mock NestJS providers with `{ provide: Service, useValue: mockObj }`
- Run with `npx nx test @eventflow-app/{project}`

<output_format>
tests + passing · files changed vs spec · next test to write
</output_format>
