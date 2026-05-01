# Tasks: Backend White Label E-commerce + Scheduling

**Feature Branch**: `001-whitelabel-ecommerce-backend` | **Date**: 2026-02-07 | **Spec**: specs/001-whitelabel-ecommerce-backend/spec.md
**Plan**: specs/001-whitelabel-ecommerce-backend/plan.md

## Implementation Strategy

This project will be implemented using an MVP-first approach, with incremental delivery focused on completing user stories in priority order. Tasks are grouped into logical phases to manage dependencies and enable parallel development where possible.

## Phase 1: Setup

Goal: Initialize the NestJS project, configure core development tools, and establish foundational infrastructure integrations.

- [X] T001 Create NestJS project using `@nestjs/cli` in `backend/`.
- [X] T002 Configure TypeScript compiler options in `backend/tsconfig.json` for NestJS.
- [X] T003 Create core project directories: `backend/src/modules/auth`, `backend/src/modules/partner`, `backend/src/modules/product`, `backend/src/modules/appointment`, `backend/src/modules/order`, `backend/src/common`, `backend/src/config`.
- [X] T004 Install TypeORM and PostgreSQL dependencies (`@nestjs/typeorm`, `typeorm`, `pg`) in `backend/package.json`.
- [X] T005 Implement initial TypeORM configuration for PostgreSQL connection in `backend/src/config/database.config.ts`.
- [X] T006 Install Cloudflare R2 client (`@aws-sdk/client-s3`) in `backend/package.json`.
- [X] T007 Implement Cloudflare R2 client setup in `backend/src/config/r2.config.ts`.
- [X] T008 Install JWT dependencies (`@nestjs/jwt`, `passport-jwt`) in `backend/package.json`.
- [X] T009 Add initial JWT configuration in `backend/src/config/jwt.config.ts`.
- [X] T010 Install logging library (e.g., `winston`) in `backend/package.json`.
- [X] T011 Implement structured logging configuration in `backend/src/common/logger.ts`.
- [X] T012 Install Prometheus client (`prom-client`) in `backend/package.json`.
- [X] T013 Implement Prometheus metrics setup and exposure in `backend/src/common/metrics.ts`.
- [X] T014 Install OpenTelemetry dependencies (`@opentelemetry/api`, `@opentelemetry/sdk-node`, etc.) in `backend/package.json`.
- [X] T015 Implement OpenTelemetry tracing setup in `backend/src/config/tracing.config.ts`.
- [X] T016 Create `backend/src/main.ts` with basic NestFactory bootstrap.
- [X] T017 Install `@nestjs/config` and `dotenv` in `backend/package.json`.
- [X] T018 Configure environment variables loading in `backend/src/config/env.config.ts`.
- [X] T019 Install Jest (`@nestjs/testing`, `jest`, `ts-jest`) in `backend/package.json`.
- [X] T020 Configure Jest for unit and integration testing in `backend/jest-unit.json` and `backend/jest-integration.json`.

## Phase 2: Foundational

Goal: Establish core architectural patterns for multi-tenancy, error handling, and fundamental entity definitions. These tasks are prerequisites for all user stories.

- [ ] T021 Define base `BaseEntity` with `tenant_id` and common fields in `backend/src/common/entities/base.entity.ts`.
- [ ] T022 Implement `MultiTenancyInterceptor` to extract `tenant_id` from request and set it in `Request` context in `backend/src/common/interceptors/multi-tenancy.interceptor.ts`.
- [ ] T023 Create `TenantMiddleware` to enforce `tenant_id` presence for partner/customer routes in `backend/src/common/middleware/tenant.middleware.ts`.
- [ ] T024 Implement a global `ExceptionFilter` for consistent error responses, incorporating logging and tracing context in `backend/src/common/filters/all-exceptions.filter.ts`.
- [ ] T025 Create a `ValidationPipe` for DTO validation in `backend/src/common/pipes/validation.pipe.ts`.
- [ ] T026 Define `UserRole` enum and `User` entity structure (basic fields, no tenant_id for Admin Master, optional tenant_id for End Customer) in `backend/src/modules/auth/entities/user.entity.ts`.
- [ ] T027 Create `Partner` entity with `subdomain` and `customDomain` fields, including `tenant_id` in `backend/src/modules/partner/entities/partner.entity.ts`.
- [ ] T028 Apply `BaseEntity` to `User` and `Partner` entities where appropriate, handling multi-tenancy implications.

- [ ] T028a Implement API design considerations for distinct Admin and E-commerce frontends, ensuring proper separation of concerns and access control at the API gateway/controller level.

## Phase 3: User Story 1 - User Authentication (Priority: P1)

Goal: Implement user authentication for all user types, including JWT generation and Google OpenID support.
Independent Test Criteria: Users can successfully log in using credentials or Google OpenID, receiving correct JWT with appropriate roles.

- [ ] T029 [US1] Create DTOs for user registration, login, and Google OpenID authentication in `backend/src/modules/auth/dto/`.
- [ ] T030 [US1] Implement `AuthService` for user creation, credential validation, and JWT generation in `backend/src/modules/auth/auth.service.ts`.
- [ ] T031 [US1] Implement local authentication strategy (`PassportStrategy`) using username/password in `backend/src/modules/auth/strategies/jwt.strategy.ts`.
- [ ] T032 [US1] Implement Google OpenID authentication strategy (`PassportStrategy`) in `backend/src/modules/auth/strategies/google.strategy.ts`.
- [ ] T033 [US1] Create `AuthController` with endpoints for `login`, `register`, and `google-login` in `backend/src/modules/auth/auth.controller.ts`.
- [ ] T034 [US1] Implement `JwtAuthGuard` for protecting authenticated routes in `backend/src/modules/auth/guards/jwt-auth.guard.ts`.
- [ ] T035 [US1] Create `RolesGuard` for role-based access control (RBAC) in `backend/src/modules/auth/guards/roles.guard.ts`.
- [ ] T036 [US1] Implement `Role` decorator to mark roles required for specific routes in `backend/src/common/decorators/roles.decorator.ts`.
- [ ] T037 [US1] Create initial `AuthModule` to consolidate authentication components in `backend/src/modules/auth/auth.module.ts`.
- [ ] T038 [US1] Add unit tests for `AuthService` in `backend/tests/unit/auth.service.spec.ts`.
- [ ] T039 [US1] Add integration tests for `AuthController` endpoints in `backend/tests/integration/auth.controller.spec.ts`.

## Phase 4: User Story 2 - Admin Master Partner & User Management (Priority: P1)

Goal: Enable Admin Masters to perform CRUD operations on partners and manage users (Admin Partner or End Customer roles).
Independent Test Criteria: An Admin Master can successfully create/update/delete partners and create/manage Admin Partner or End Customer users.

- [ ] T040 [P] [US2] Create DTOs for partner management (create, update, read) in `backend/src/modules/partner/dto/`.
- [ ] T041 [P] [US2] Create DTOs for user management (create, update) by Admin Master in `backend/src/modules/auth/dto/`.
- [ ] T042 [P] [US2] Implement `PartnerService` for CRUD operations on partners in `backend/src/modules/partner/partner.service.ts`.
- [ ] T043 [P] [US2] Implement `UserService` (or extend `AuthService`) for Admin Master to create/manage users with specific roles in `backend/src/modules/auth/user.service.ts`.
- [ ] T044 [P] [US2] Create `PartnerController` with CRUD endpoints for partners, protected by `RolesGuard` (Admin Master role) in `backend/src/modules/partner/partner.controller.ts`.
- [ ] T045 [P] [US2] Extend `UserController` (or `AuthController`) with endpoints for Admin Master to create/manage users, protected by `RolesGuard` (Admin Master role) in `backend/src/modules/auth/user.controller.ts`.
- [ ] T046 [P] [US2] Create `PartnerModule` to consolidate partner management components in `backend/src/modules/partner/partner.module.ts`.
- [ ] T047 [P] [US2] Add unit tests for `PartnerService` in `backend/tests/unit/partner.service.spec.ts`.
- [ ] T048 [P] [US2] Add integration tests for `PartnerController` endpoints in `backend/tests/integration/partner.controller.spec.ts`.
- [ ] T049 [P] [US2] Add unit tests for `UserService` (or extended `AuthService`) in `backend/tests/unit/user.service.spec.ts`.
- [ ] T050 [P] [US2] Add integration tests for Admin Master user management endpoints in `backend/tests/integration/user.controller.spec.ts`.

## Phase 5: User Story 3 - Admin Partner Management (Priority: P1)

Goal: Provide Admin Partners with full control over product management (including stock) and service appointment management for their specific workshop.
Independent Test Criteria: An Admin Partner can successfully create, update, and manage products (including stock levels) and service appointments for their specific workshop.

- [ ] T051 [P] [US3] Create DTOs for product management (create, update, read) in `backend/src/modules/product/dto/`.
- [ ] T052 [P] [US3] Create `Product` entity with fields for name, description, price, stock, images (R2 URLs), associated with `tenant_id` in `backend/src/modules/product/entities/product.entity.ts`.
- [ ] T053 [P] [US3] Implement `ProductService` for CRUD operations on products, enforcing `tenant_id` scope in `backend/src/modules/product/product.service.ts`.
- [ ] T054 [P] [US3] Create `ProductController` with CRUD endpoints for products, protected by `RolesGuard` (Admin Partner role) and `TenantMiddleware` in `backend/src/modules/product/product.controller.ts`.
  - [ ] T054.1 Implement pagination for product listing endpoints.
- [ ] T055 [P] [US3] Create DTOs for service management (create, update, read) in `backend/src/modules/appointment/dto/`.
- [ ] T056 [P] [US3] Create `Service` entity with fields for name, description, duration, price, associated with `tenant_id` in `backend/src/modules/appointment/entities/service.entity.ts`.
- [ ] T057 [P] [US3] Implement `ServiceService` for CRUD operations on services, enforcing `tenant_id` scope in `backend/src/modules/appointment/service.service.ts`.
- [ ] T058 [P] [US3] Create `ServiceController` with CRUD endpoints for services, protected by `RolesGuard` (Admin Partner role) and `TenantMiddleware` in `backend/src/modules/appointment/service.controller.ts`.
  - [ ] T058.1 Implement pagination for service listing endpoints.
- [ ] T059 [P] [US3] Create DTOs for appointment management (create, update, read) in `backend/src/modules/appointment/dto/`.
- [ ] T060 [P] [US3] Create `Appointment` entity with fields for service, customer, datetime, status, associated with `tenant_id` in `backend/src/modules/appointment/entities/appointment.entity.ts`.
- [ ] T061 [P] [US3] Implement `AppointmentService` for CRUD operations on appointments, enforcing `tenant_id` scope in `backend/src/modules/appointment/appointment.service.ts`.
  - [ ] T061.1 Ensure transactional integrity for appointment creation and critical updates within `AppointmentService`.
- [ ] T062 [P] [US3] Create `AppointmentController` with CRUD endpoints for appointments, protected by `RolesGuard` (Admin Partner role) and `TenantMiddleware` in `backend/src/modules/appointment/appointment.controller.ts`.
  - [ ] T062.1 Implement pagination for appointment listing endpoints.
- [ ] T063 [P] [US3] Create `ProductModule` and `AppointmentModule` to consolidate components in `backend/src/modules/product/product.module.ts` and `backend/src/modules/appointment/appointment.module.ts`.
- [ ] T064 [P] [US3] Add unit tests for `ProductService` in `backend/tests/unit/product.service.spec.ts`.
- [ ] T065 [P] [US3] Add integration tests for `ProductController` endpoints in `backend/tests/integration/product.controller.spec.ts`.
- [ ] T066 [P] [US3] Add unit tests for `ServiceService` in `backend/tests/unit/service.service.spec.ts`.
- [ ] T067 [P] [US3] Add integration tests for `ServiceController` endpoints in `backend/tests/integration/service.controller.spec.ts`.
- [ ] T068 [P] [US3] Add unit tests for `AppointmentService` in `backend/tests/unit/appointment.service.spec.ts`.
- [ ] T069 [P] [US3] Add integration tests for `AppointmentController` endpoints in `backend/tests/integration/appointment.controller.spec.ts`.

## Phase 6: User Story 4 - End Customer E-commerce & Scheduling (Priority: P1)

Goal: Enable end customers to browse products, create orders, manage appointments, inquire about shipping, make payments, and receive notifications.
Independent Test Criteria: An End Customer can browse products, successfully place an order, view their past orders, schedule a service, and receive relevant email notifications.

- [ ] T070 [P] [US4] Create DTOs for order management (create, read) in `backend/src/modules/order/dto/`.
- [ ] T071 [P] [US4] Create DTOs for shipping inquiry in `backend/src/modules/order/dto/`.
- [ ] T072 [P] [US4] Create DTOs for payment processing in `backend/src/modules/order/dto/`.
- [ ] T073 [P] [US4] Create `Order` entity with fields for products, quantities, total, status, customer, associated with `tenant_id` in `backend/src/modules/order/entities/order.entity.ts`.
- [ ] T074 [P] [US4] Implement `OrderService` for creating and retrieving orders, enforcing `tenant_id` scope in `backend/src/modules/order/order.service.ts`.
  - [ ] T074.1 Ensure transactional integrity for order creation and critical updates within `OrderService`.
- [ ] T075 [P] [US4] Implement `ShippingService` for inquiring about shipping costs and options in `backend/src/modules/order/shipping.service.ts`.
- [ ] T076 [P] [US4] Implement `PaymentGatewayService` for integrating with a payment gateway to process payments in `backend/src/modules/order/payment-gateway.service.ts`.
- [ ] T077 [P] [US4] Implement `NotificationService` for sending email notifications for orders and appointments in `backend/src/modules/common/notification.service.ts`.
- [ ] T078 [P] [US4] Create `OrderController` with endpoints for creating orders, retrieving customer's orders, shipping inquiry, and payment processing, protected by `JwtAuthGuard` and `TenantMiddleware` in `backend/src/modules/order/order.controller.ts`.
  - [ ] T078.1 Implement pagination for order listing endpoints.
- [ ] T079 [P] [US4] Update `AppointmentController` to allow End Customers to perform CRUD operations on their own appointments, protected by `JwtAuthGuard` and `TenantMiddleware` in `backend/src/modules/appointment/appointment.controller.ts`.
- [ ] T080 [P] [US4] Create `OrderModule` to consolidate order management components in `backend/src/modules/order/order.module.ts`.
- [ ] T081 [P] [US4] Add unit tests for `OrderService` in `backend/tests/unit/order.service.spec.ts`.
- [ ] T082 [P] [US4] Add integration tests for `OrderController` endpoints (create, retrieve, shipping, payment) in `backend/tests/integration/order.controller.spec.ts`.
- [ ] T083 [P] [US4] Add unit tests for `ShippingService` in `backend/tests/unit/shipping.service.spec.ts`.
- [ ] T084 [P] [US4] Add unit tests for `PaymentGatewayService` in `backend/tests/unit/payment-gateway.service.spec.ts`.
- [ ] T085 [P] [US4] Add unit tests for `NotificationService` in `backend/tests/unit/notification.service.spec.ts`.
- [ ] T086 [P] [US4] Update integration tests for `AppointmentController` to include End Customer CRUD operations in `backend/tests/integration/appointment.controller.spec.ts`.

## Phase 7: User Story 5 - White Label Domain Configuration (Priority: P2)

Goal: Support custom domain configuration for partners, allowing white-label sites to be accessible via both subdomains and custom domains.
Independent Test Criteria: A partner's white-label e-commerce site can be accessed successfully via both its subdomain and a configured custom domain.

- [ ] T087 [P] [US5] Update `Partner` entity to ensure `subdomain` and `customDomain` fields are properly indexed for fast lookup in `backend/src/modules/partner/entities/partner.entity.ts`.
- [ ] T088 [P] [US5] Implement a domain resolution service (`DomainService`) to map incoming hostnames to `tenant_id` (using `Partner` entity) in `backend/src/common/services/domain.service.ts`.
- [ ] T089 [P] [US5] Integrate `DomainService` into `MultiTenancyInterceptor` to resolve `tenant_id` based on hostname in `backend/src/common/interceptors/multi-tenancy.interceptor.ts`.
- [ ] T090 [P] [US5] Create DTOs for Admin Master to configure `customDomain` for partners in `backend/src/modules/partner/dto/`.
- [ ] T091 [P] [US5] Update `PartnerService` to allow Admin Master to update `customDomain` for a partner in `backend/src/modules/partner/partner.service.ts`.
- [ ] T092 [P] [US5] Update `PartnerController` with an endpoint for Admin Master to configure `customDomain`, protected by `RolesGuard` (Admin Master role) in `backend/src/modules/partner/partner.controller.ts`.
- [ ] T093 [P] [US5] Add unit tests for `DomainService` in `backend/tests/unit/domain.service.spec.ts`.
- [ ] T094 [P] [US5] Add integration tests for `MultiTenancyInterceptor` with domain resolution in `backend/tests/integration/multi-tenancy.interceptor.spec.ts`.
- [ ] T095 [P] [US5] Add integration tests for `PartnerController` custom domain configuration endpoint in `backend/tests/integration/partner.controller.spec.ts`.

## Final Phase: Polish & Cross-Cutting Concerns

Goal: Address system-wide quality, security, performance, and documentation aspects before deployment.

- [ ] T096 [P] Implement health check endpoints (e.g., `/health`, `/metrics`) in `backend/src/common/controllers/health.controller.ts`.
- [ ] T097 [P] Review and refine all DTOs for data validation and consistency across all modules in `backend/src/modules/**/dto/`.
- [ ] T098 [P] Ensure all services and controllers correctly utilize logging, metrics, and tracing as configured in Phase 1 and 2 in `backend/src/modules/**/*.ts`.
- [ ] T099 [P] Implement graceful shutdown logic for the NestJS application in `backend/src/main.ts`.
- [ ] T100 [P] Conduct a security review of all authentication and authorization mechanisms (JWT validation, RBAC enforcement) in `backend/src/modules/auth/**/*.ts`.
- [ ] T101 [P] Optimize database queries and TypeORM relations for performance (e.g., eager/lazy loading, indexing) in `backend/src/modules/**/entities/*.entity.ts` and `backend/src/modules/**/*.service.ts`.
- [ ] T101.1 [P] Implement global pagination mechanisms for API endpoints returning large datasets, including DTOs for pagination parameters and response metadata.
- [ ] T102 [P] Create API documentation using OpenAPI/Swagger in `backend/src/main.ts` and `backend/src/modules/**/*.controller.ts`.
- [ ] T103 [P] Finalize environment variable configurations and ensure secure handling of sensitive data in `backend/src/config/env.config.ts`.
- [ ] T104 [P] Add end-to-end tests covering critical user flows (Admin Master managing partner, Admin Partner managing products, End Customer ordering) in `backend/tests/e2e/`.
- [ ] T105 [P] Update `README.md` with setup instructions, API endpoints, and development guidelines.
- [ ] T106 [P] Review `spec.md` to clarify the distinct purpose and relationship between Functional Requirements and User Stories, reducing high-level descriptive duplication.

## Dependencies

User Story 1 -> Foundation for all other user stories requiring authentication.
User Story 2 -> Required for setting up partners which are central to multi-tenancy.
User Story 3 & 4 can be developed in parallel after User Story 2.
User Story 5 can be developed in parallel after User Story 2.

## Parallel Execution Opportunities

- Phase 4 (Admin Master) can proceed in parallel with some foundational elements.
- Phase 5 (Admin Partner) and Phase 6 (End Customer) tasks are largely independent of each other after foundational setup and can be worked on in parallel by different teams/developers.
- Most test-related tasks within each phase are parallelizable with their respective implementation tasks.
- Performance, security, and documentation tasks in the Final Phase can be initiated earlier in the development cycle as cross-cutting concerns.

## MVP Scope

For the initial MVP, the focus will be on delivering User Stories 1, 2, 3, and 4, ensuring a fully functional core for authentication, partner management, product/appointment management for partners, and e-commerce/scheduling for end customers. User Story 5 (White Label Domain Configuration) can be considered a fast follow-up after the core MVP is validated.
