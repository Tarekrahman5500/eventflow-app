# Graph Report - .  (2026-06-30)

## Corpus Check
- Corpus is ~3,073 words - fits in a single context window. You may not need a graph.

## Summary
- 389 nodes · 404 edges · 37 communities (33 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.78)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_NX Build Configuration|NX Build Configuration]]
- [[_COMMUNITY_Package Build Targets|Package Build Targets]]
- [[_COMMUNITY_E2E TypeScript Config|E2E TypeScript Config]]
- [[_COMMUNITY_NX Workspace Settings|NX Workspace Settings]]
- [[_COMMUNITY_Dev Dependencies Stack|Dev Dependencies Stack]]
- [[_COMMUNITY_Root Package Scripts|Root Package Scripts]]
- [[_COMMUNITY_Base TypeScript Config|Base TypeScript Config]]
- [[_COMMUNITY_E2E Package Config|E2E Package Config]]
- [[_COMMUNITY_Service Dependencies|Service Dependencies]]
- [[_COMMUNITY_E2E Package Config|E2E Package Config]]
- [[_COMMUNITY_API Gateway App Code|API Gateway App Code]]
- [[_COMMUNITY_Service Package Deps|Service Package Deps]]
- [[_COMMUNITY_Auth Service App Code|Auth Service App Code]]
- [[_COMMUNITY_App TypeScript Config|App TypeScript Config]]
- [[_COMMUNITY_Target Defaults Config|Target Defaults Config]]
- [[_COMMUNITY_NestJS Module Structure|NestJS Module Structure]]
- [[_COMMUNITY_Webpack Build Config|Webpack Build Config]]
- [[_COMMUNITY_E2E Test Lifecycle|E2E Test Lifecycle]]
- [[_COMMUNITY_VS Code Launch Config|VS Code Launch Config]]
- [[_COMMUNITY_ESLint Config Chain|ESLint Config Chain]]
- [[_COMMUNITY_Jest Test Config|Jest Test Config]]
- [[_COMMUNITY_VS Code Extensions|VS Code Extensions]]
- [[_COMMUNITY_Graph JSON Project Data|Graph JSON Project Data]]
- [[_COMMUNITY_API Gateway Service|API Gateway Service]]
- [[_COMMUNITY_Auth Service Deploy|Auth Service Deploy]]
- [[_COMMUNITY_Project JSON Targets|Project JSON Targets]]
- [[_COMMUNITY_Debug Config Targets|Debug Config Targets]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `Auth Service` - 10 edges
3. `api-gateway tsconfig.app.json` - 9 edges
4. `compilerOptions` - 8 edges
5. `compilerOptions` - 8 edges
6. `targets` - 7 edges
7. `serve` - 7 edges
8. `AppService` - 7 edges
9. `api-gateway root tsconfig` - 7 edges
10. `api-gateway tsconfig.spec.json` - 7 edges

## Surprising Connections (you probably didn't know these)
- `EventflowApp Project` --conceptually_related_to--> `NestJS Framework`  [INFERRED]
  README.md → package.json
- `EventflowApp Project` --conceptually_related_to--> `Auth Service`  [INFERRED]
  README.md → apps/auth-service/src/main.ts
- `EventflowApp Project` --conceptually_related_to--> `API Gateway`  [INFERRED]
  README.md → apps/api-gateway/webpack.config.js
- `Debug @eventflow-app/auth-service` --references--> `api-gateway tsconfig.app.json`  [INFERRED]
  .vscode/launch.json → apps/api-gateway/tsconfig.app.json
- `Debug @eventflow-app/eventflow-app` --references--> `api-gateway tsconfig.app.json`  [INFERRED]
  .vscode/launch.json → apps/api-gateway/tsconfig.app.json

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **API Gateway Application Assembly** — api_gateway_service, api_gateway_main, api_gateway_app_module, api_gateway_app_controller, api_gateway_app_service [EXTRACTED 1.00]
- **API Gateway Unit Test Suite** — api_gateway_app_controller_spec, api_gateway_app_service_spec, api_gateway_app_controller, api_gateway_app_service [EXTRACTED 1.00]
- **API Gateway E2E Test Suite** — api_gateway_e2e, api_gateway_e2e_spec, api_gateway_e2e_global_setup, api_gateway_e2e_global_teardown, api_gateway_e2e_test_setup, api_gateway_service [EXTRACTED 1.00]
- **Auth Service Architecture** — auth_service_app_module, auth_service_app_controller, auth_service_app_service [EXTRACTED 1.00]
- **Auth Service Test Suite** — auth_service_app_controller_spec, auth_service_app_service_spec, auth_service_e2e_spec [INFERRED 0.75]
- **E2E Test Lifecycle** — auth_service_e2e_global_setup, auth_service_e2e_test_setup, auth_service_e2e_spec, auth_service_e2e_global_teardown [EXTRACTED 1.00]
- **Root Configuration Suite** — eslint_config_mjs, jest_config_ts, jest_preset_js, nx_json, package_json, project_json, tsconfig_base_json, tsconfig_json [INFERRED 0.80]
- **EventflowApp Applications** — eventflow_app, auth_service, api_gateway, auth_service_e2e, api_gateway_e2e [INFERRED 0.90]
- **NestJS and NX Technology Stack** — nestjs, nx, eventflow_app [INFERRED 0.85]

## Communities (37 total, 4 thin omitted)

### Community 0 - "NX Build Configuration"
Cohesion: 0.05
Nodes (42): configurations, executor, options, development, production, cache, dependsOn, executor (+34 more)

### Community 1 - "Package Build Targets"
Cohesion: 0.05
Nodes (41): configurations, executor, options, development, production, cache, dependsOn, executor (+33 more)

### Community 2 - "E2E TypeScript Config"
Cohesion: 0.06
Nodes (37): api-gateway-e2e tsconfig, compilerOptions, esModuleInterop, noImplicitAny, noUnusedLocals, outDir, extends, include (+29 more)

### Community 3 - "NX Workspace Settings"
Cohesion: 0.09
Nodes (30): API Gateway, @eventflow-app/api-gateway-e2e, E2E Global Setup waitForPortOpen, E2E Global Teardown killPort, API Gateway E2E Spec, E2E Test Setup Axios Config, @eventflow-app/api-gateway Service, Auth Service (+22 more)

### Community 4 - "Dev Dependencies Stack"
Cohesion: 0.06
Nodes (31): devDependencies, eslint, eslint-config-prettier, @eslint/js, jest, jest-environment-node, jest-util, @nestjs/schematics (+23 more)

### Community 5 - "Root Package Scripts"
Cohesion: 0.11
Nodes (17): dependencies, axios, @nestjs/common, @nestjs/core, @nestjs/platform-express, reflect-metadata, rxjs, license (+9 more)

### Community 6 - "Base TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, composite, customConditions, declarationMap, emitDeclarationOnly, importHelpers, isolatedModules, lib (+10 more)

### Community 7 - "E2E Package Config"
Cohesion: 0.14
Nodes (13): dependsOn, executor, options, outputs, name, nx, implicitDependencies, targets (+5 more)

### Community 8 - "Service Dependencies"
Cohesion: 0.14
Nodes (13): dependencies, @nestjs/common, @nestjs/core, @nestjs/platform-express, reflect-metadata, rxjs, tslib, devDependencies (+5 more)

### Community 9 - "E2E Package Config"
Cohesion: 0.14
Nodes (13): dependsOn, executor, options, outputs, name, nx, implicitDependencies, targets (+5 more)

### Community 10 - "API Gateway App Code"
Cohesion: 0.28
Nodes (3): AppController, AppModule, AppService

### Community 11 - "Service Package Deps"
Cohesion: 0.15
Nodes (12): dependencies, @nestjs/common, @nestjs/core, @nestjs/platform-express, reflect-metadata, rxjs, tslib, devDependencies (+4 more)

### Community 12 - "Auth Service App Code"
Cohesion: 0.28
Nodes (3): AppController, AppModule, AppService

### Community 13 - "App TypeScript Config"
Cohesion: 0.17
Nodes (11): compilerOptions, emitDecoratorMetadata, experimentalDecorators, outDir, rootDir, target, tsBuildInfoFile, types (+3 more)

### Community 14 - "Target Defaults Config"
Cohesion: 0.18
Nodes (11): cache, cache, cache, cache, targetDefaults, dev, prod, serve (+3 more)

### Community 15 - "NestJS Module Structure"
Cohesion: 0.22
Nodes (8): compilerOptions, esModuleInterop, noImplicitAny, noUnusedLocals, outDir, extends, include, references

### Community 16 - "Webpack Build Config"
Cohesion: 0.22
Nodes (8): compilerOptions, emitDecoratorMetadata, experimentalDecorators, outDir, types, extends, include, references

### Community 17 - "E2E Test Lifecycle"
Cohesion: 0.47
Nodes (6): AppController GET /, AppController Unit Test, AppModule NestJS Module, AppService getData, AppService Unit Test, main.ts bootstrap entry

### Community 18 - "VS Code Launch Config"
Cohesion: 0.40
Nodes (3): api-gateway-e2e ESLint config, api-gateway ESLint config, Root ESLint config

### Community 19 - "ESLint Config Chain"
Cohesion: 0.40
Nodes (4): extends, files, include, references

### Community 20 - "Jest Test Config"
Cohesion: 0.40
Nodes (4): compileOnSave, extends, files, references

### Community 21 - "VS Code Extensions"
Cohesion: 0.50
Nodes (4): Auth Service AppController, AppController Unit Tests, Auth Service AppService, AppService Unit Tests

### Community 22 - "Graph JSON Project Data"
Cohesion: 0.50
Nodes (4): ESLint Configuration, Jest Configuration, Jest Preset, NX Workspace Configuration

## Knowledge Gaps
- **237 isolated node(s):** `name`, `version`, `private`, `implicitDependencies`, `executor` (+232 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `Dev Dependencies Stack` to `NX Workspace Settings`, `Root Package Scripts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `nx` connect `NX Workspace Settings` to `Dev Dependencies Stack`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Why does `targets` connect `Package Build Targets` to `Service Dependencies`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `Auth Service` (e.g. with `API Gateway` and `E2E Global Setup`) actually correct?**
  _`Auth Service` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `api-gateway tsconfig.app.json` (e.g. with `Debug @eventflow-app/auth-service` and `Debug @eventflow-app/eventflow-app`) actually correct?**
  _`api-gateway tsconfig.app.json` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _237 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `NX Build Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.05226480836236934 - nodes in this community are weakly interconnected._