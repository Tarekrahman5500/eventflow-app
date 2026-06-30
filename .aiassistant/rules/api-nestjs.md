---
apply: always
---

- Controller: `@Controller('prefix')`, inject service via constructor (`private readonly service: AppService`).
- Module: `@Module({ controllers: [...], providers: [...] })`.
- Use `@Get()`, `@Post()`, `@Put()`, `@Delete()` decorators, never raw `req/res`.
- Use `@Body(new ValidationPipe())` for input validation (or custom Zod pipe if used).
- DTOs as plain classes or Zod schemas. If using Zod, define in `*.schema.ts` files.
- Service layer: stateless, injectable, single responsibility. Methods <= 15 lines.
- Exception filters: extend `ExceptionFilter` for custom error responses.
- Global prefix is set to `api` in `main.ts`.
- Port: auth-service on 3001, api-gateway on 3000 (default).
