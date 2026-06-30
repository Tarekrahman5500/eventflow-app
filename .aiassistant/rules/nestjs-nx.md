---
name: nestjs-nx
description: NestJS + NX monorepo conventions
paths: ["apps/**/*.ts", "apps/**/package.json"]
---
- NX workspace with `apps/` directory. Two apps: `auth-service` and `api-gateway`.
- Both use NestJS 11 with `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`.
- Import from `@nestjs/common` (not `@nestjs/common` subpaths).
- Use `NestFactory.create(AppModule)` in `main.ts`.
- Set global prefix via `app.setGlobalPrefix('api')`.
- Use `@nx/webpack/plugin` for building — webpack config at `apps/*/webpack.config.js`.
- `project.json` at root defines workspace-level `dev` and `prod` targets.
- Run via `nx serve @eventflow-app/{name}` or `npm run dev` (starts both apps).
- Use Zod 4 (`zod@^4.0.0`) for DTO/input validation in NestJS controllers.
