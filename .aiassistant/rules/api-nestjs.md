---
apply: by model decision
---

- Package manager: always use `bun`, never `npm` or `yarn`.
- Controller: `@Controller('prefix')`, inject service via constructor (`private readonly service: AppService`).
- Module: `@Module({ controllers: [...], providers: [...] })`.
- Use `@Get()`, `@Post()`, `@Put()`, `@Delete()` decorators, never raw `req/res`.
- Don't use `@Body(new ValidationPipe())` — we use `nestjs-zod` with the `ZodValidationPipe` registered globally via `APP_PIPE` in `AppModule`. Validation is automatic on `@Body()`, `@Query()`, `@Params()` when the parameter type is a Zod DTO.
- DTOs: define a Zod schema (Zod **v4** syntax), then export a class `extending createZodDto(schema.readonly())`. Use the class as the type on `@Body()` / `@Query()` / `@Params()`. Place in `*.schema.ts` files. The schema itself stays mutable; `.readonly()` is applied only on the DTO so the schema can be extended for update variants.
- Zod v4: use dedicated methods instead of chaining — `z.email()` not `z.string().email()`, `z.url()` not `z.string().url()`, `z.uuid()` not `z.string().uuid()`. Import `z` from `'zod'`.
- Service layer: stateless, injectable, single responsibility. Methods <= 15 lines.
- Exception filters: extend `ExceptionFilter` for custom error responses.
- Global prefix is set to `api` in `main.ts`.
- Port: auth-service on 3001, api-gateway on 3000 (default).
