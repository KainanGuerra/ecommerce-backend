# 🚀 Backend Development Plan --- SaaS White Label Workshops

------------------------------------------------------------------------

# 🎯 Project Goal

Build a multi-tenant SaaS backend platform that allows mechanical
workshops to operate white label digital stores, manage services, and
schedule appointments.

------------------------------------------------------------------------

# 🧱 Core Technology Stack

-   NestJS
-   TypeORM
-   PostgreSQL
-   Redis
-   Docker + Docker Compose
-   lodash
-   date-fns
-   Vitest
-   @nestjs/throttler
-   FSM (Finite State Machine) for domain entities

------------------------------------------------------------------------

# 🧬 Multi-Tenant Architecture Plan

## Tenant Model

Tenancy is implemented through relational mapping:

Tables: - users - tenants - user_tenants

------------------------------------------------------------------------

## User Profiles

### MASTER

-   Global access
-   No tenant association

### PARTNER_ADMIN

-   Must belong to exactly one tenant
-   Manages tenant resources

### CUSTOMER

-   May belong to multiple tenants
-   Operates within selected tenant context

------------------------------------------------------------------------

## Tenant Context Rules

-   tenant_id must come from JWT active context
-   tenant_id must be validated through user_tenants
-   Cross-tenant data access is forbidden

------------------------------------------------------------------------

# 🏗️ System Architecture Plan

## Layer Structure

### Controllers

-   Request handling
-   DTO validation
-   Use case orchestration

### Use Cases / Services

-   Business rules
-   FSM transitions
-   Transaction orchestration

### Domain Layer

-   Entities
-   FSM logic
-   Domain invariants

### Repositories

-   Database persistence
-   Query building
-   ORM mapping

### Infrastructure

-   Redis
-   Storage integrations
-   External services

------------------------------------------------------------------------

# 🔄 FSM Implementation Plan

Each entity must include:

-   State definition
-   Allowed transitions
-   Transition validation
-   Domain-level transition execution
-   Full unit test coverage

Target FSM Entities:

-   Order
-   Appointment
-   Product lifecycle
-   Service lifecycle
-   Partner lifecycle

------------------------------------------------------------------------

# 🔐 Authentication Plan

## JWT Requirements

Token must contain:

-   user_id
-   active_tenant_id
-   profile_type
-   roles

------------------------------------------------------------------------

## Authorization Plan

-   Role-based guards
-   Tenant membership validation
-   FSM permission enforcement

------------------------------------------------------------------------

# 📦 Database Design Plan

All business entities must include:

-   id (ULID or UUID)
-   tenant_id
-   created_at
-   updated_at

Tenant-based indexing mandatory.

------------------------------------------------------------------------

# ⚡ Performance Strategy

-   Pagination required for all listing endpoints
-   Redis caching for frequently accessed resources
-   Prevent N+1 queries
-   Query optimization through joins

------------------------------------------------------------------------

# 🚦 Rate Limiting Plan

Using:

@nestjs/throttler

Redis must be used as distributed storage.

Rules: - Public endpoints strict limits - Authenticated endpoints
tenant-aware limits

------------------------------------------------------------------------

# 🧪 Testing Strategy

Testing Framework: Vitest

------------------------------------------------------------------------

## Unit Tests

Required for: - FSM transitions - Domain services - Use cases

------------------------------------------------------------------------

## Integration Tests

Required for: - Controllers - Repository operations - Auth flows

------------------------------------------------------------------------

# 🐳 Environment Plan

Docker Compose must provide:

Services: - API - PostgreSQL - Redis

Environment must run fully locally.

------------------------------------------------------------------------

# 🧰 Utility Guidelines

-   lodash → data manipulation and safety helpers
-   date-fns → all date/time calculations

Avoid native Date for business logic.

------------------------------------------------------------------------

# 📡 API Standard Plan

Versioning: /v1/

Response Pattern:

{ "data": {}, "meta": {}, "errors": \[\] }

------------------------------------------------------------------------

# 🚫 Anti-Pattern Prevention Plan

Disallowed: - Fat controllers - Business logic in repositories - Direct
ORM in controllers - Hardcoded tenant logic - FSM transitions outside
domain

------------------------------------------------------------------------

# 🔄 Transaction Plan

Transactions required when:

-   Creating orders
-   Creating appointments
-   Multi-table updates
-   FSM transitions affecting external entities

------------------------------------------------------------------------

# 🧠 AI Development Tooling Plan

## Context7 MCP

Must be used for: - Code context recovery - Architectural navigation -
LLM development assistance

------------------------------------------------------------------------

## Serena Refactoring Tool

Repository: https://github.com/oraios/serena

Usage: - Refactoring support - Structural code analysis - Dependency
graph exploration

------------------------------------------------------------------------

# 🚀 MVP Scope Plan

Focus on:

-   Partner onboarding
-   Product catalog
-   Service scheduling
-   Public store endpoints
-   Authentication and tenant switching

------------------------------------------------------------------------

# 📈 Post-MVP Expansion Plan

Prepare architecture to support:

-   Financial modules
-   Analytics
-   Mobile API
-   Notification systems
-   Multi-region scaling

------------------------------------------------------------------------

# 📌 Development Priorities

1.  Multi-tenant security
2.  Domain correctness
3.  FSM consistency
4.  Testability
5.  Maintainability
6.  Performance optimization when needed

------------------------------------------------------------------------
