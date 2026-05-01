<!--
Sync Impact Report:
- Version change: 0.0.0 (implicit) -> 0.1.0
- Modified principles:
    - I. Rapid Delivery & Architectural Simplicity
    - II. Multi-Tenant by Column
    - III. Clean Architecture & Domain-Oriented Design
    - IV. Robust Authentication & Authorization
    - V. Comprehensive Testing
- Added sections: "Tech Stack & Coding Standards", "Performance, Data & API Guidelines"
- Removed sections: None
- Templates requiring updates:
    - .specify/templates/plan-template.md: ✅ updated
    - .specify/templates/spec-template.md: ⚠ pending (no direct changes, but usage guided by constitution)
    - .specify/templates/tasks-template.md: ⚠ pending (no direct changes, but usage guided by constitution)
    - .gemini/commands/*.toml: ✅ updated (checked for CLAUDE, none found)
- Follow-up TODOs: None.
-->
# Backend SaaS for White Label Workshops Constitution

## Core Principles

### I. Rapid Delivery & Architectural Simplicity
Prioritize rapid delivery, architectural simplicity, and avoiding over-engineering. Maintain a strong separation of concerns and highly readable code.

### II. Multi-Tenant by Column
All entities must belong to a tenant, identified by `tenant_id`. Every query must filter by tenant, never returning cross-tenant data. Tenant context must come from authentication, not payload.

### III. Clean Architecture & Domain-Oriented Design
Follow Pragmatic Clean Architecture and Domain-oriented design. Controllers receive requests, validate DTOs, and call Use Cases (never contain business rules). Use Cases implement business rules and orchestrate the domain. Entities represent domain concepts and invariants. Repositories handle data persistence and ORM mapping (never contain business rules).

### IV. Robust Authentication & Authorization
JWT is mandatory, containing `user_id`, `tenant_id`, and `roles`. Authorization is handled via Guards and Roles.

### V. Comprehensive Testing
Unit tests are mandatory for Use Cases and Domain logic. Integration tests are mandatory for Controllers and Database interactions.

## Tech Stack & Coding Standards

### Tech Stack
Framework: NestJS, ORM: TypeORM, Database: PostgreSQL, Storage: Cloudflare R2, Deploy: Railway.

### Coding Standards
Controllers must use DTOs for input and output (never expose Entities directly). Functions must have single responsibility and avoid side effects.

### Anti-Patterns
Avoid Fat Controllers, business logic in Repositories, DTOs reused as Entities, hardcoded `tenant_id`, and queries without tenant filter.

## Performance, Data & API Guidelines

### Performance Guidelines
Avoid N+1 queries, require pagination, and index `tenant_id`.

### Database Conventions
Prefer ULID or UUID for primary keys. Include `created_at` and `updated_at` timestamps.

### Storage Rules
Cloudflare R2 for logos, product images, banners. Never store files in the database.

### API Conventions
Versioning at `/v1/`. Standardized response pattern: `{"data": {}, "meta": {}, "errors": []}`.

### Validation Rules
Use `class-validator`. Never trust external input.

### Error Handling
Use standardized NestJS Exceptions. Never return stack trace to the client.

### Logging
Log critical errors and business events. Never log passwords, tokens, or sensitive data.

### Transaction Rules
Critical operations (e.g., order creation, appointment creation) must use transactions.

## Governance

This constitution supersedes all other practices.
Amendments require documentation, approval, and a migration plan.
All Pull Requests/reviews must verify compliance.
Complexity must be justified.
The `GEMINI.md` file provides runtime development guidance.
AI Assistant Guidelines: When generating code, always respect multi-tenant isolation, never add dependencies without justification, follow existing patterns, create tests along with business rules, explicitly use DTOs, never access ORM directly in controllers, prioritize simplicity, and prefer composition over inheritance.

**Version**: 0.1.0 | **Ratified**: 2026-02-07 | **Last Amended**: 2026-02-07
