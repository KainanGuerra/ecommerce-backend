# 🤖 AI Development Context --- Backend SaaS for White Label Workshops

------------------------------------------------------------------------

# 📌 Project Overview

This project is the backend for a White Label SaaS platform tailored for small to medium-sized mechanical workshops. It enables them to establish a professional digital presence with e-commerce capabilities and service scheduling, all managed through a multi-tenant system across three distinct user roles: Admin Master, Admin Partner, and End Customer. The system will support white-label domains and subdomains for partner identification. API requests will follow a structured path: `api.{environment}.meusaas.com.br/{moduleName}`.

The system allows workshops to create their own digital presence with:

-   Product catalog
-   Service scheduling
-   Online store
-   Administrative panel
-   Brand customization
-   Multi-tenant per partner

The initial goal is to validate the product with pilot clients while maintaining simplicity and low infrastructure cost.

------------------------------------------------------------------------

# 🎯 MVP Objective

Validate the product with **1 to 3 pilot workshops**, delivering a white-label backend system that enables e-commerce, service scheduling, and multi-tenant management across Admin Master, Admin Partner, and End Customer user roles. This includes:

-   Professional digital presence
-   Product catalog
-   Service scheduling
-   Simple administrative panel
-   Basic white label with custom domain support
-   Differentiated pricing for partner clients

------------------------------------------------------------------------

# 🧭 General Strategy

## MVP Focus

✔ Solve a real problem
✔ Rapid construction and delivery
✔ Architectural simplicity
✔ Low-cost infrastructure
✔ Prepared for multi-tenant scaling
✔ Avoid over-engineering
✔ Highly readable code
✔ Strong separation of concerns

------------------------------------------------------------------------

# 👥 Initial Audience

Workshops that:

-   Do not have a professional website
-   Do not have e-commerce
-   Do not have a scheduling system
-   Have low technical knowledge

------------------------------------------------------------------------

# 🧠 Business Domain

## User
Represents a user of the system (Admin Master, Admin Partner, End Customer) with roles, credentials, and associated `tenant_id`s.

## Tenant
Represents a workshop/partner. Every business entity must belong to a tenant.

## Partner
Company/workshop that uses the platform, associated with a subdomain and potentially a custom domain.

## Product
Items sold by a partner, including stock, pricing, and images. Associated with a `tenant_id`.

## Service
Services offered by a partner, including duration and scheduling information. Associated with a `tenant_id`.

## Appointment
A scheduled service for an End Customer, with states: Pending, Confirmed, Completed, Cancelled, Rescheduled. Associated with user, service, and `tenant_id`.

## Order
A purchase made by an End Customer, with states: Pending, Processing, Shipped, Delivered, Cancelled. Associated with user, products, and `tenant_id`.

------------------------------------------------------------------------

# 👥 User Roles

## SUPER_ADMIN (Admin Master)

-   Can log into the platform, obtaining permissions and roles via JWT.
-   Can perform CRUD operations on partners.
-   Can create and manage users with `ADMIN_PARTNER` or `CUSTOMER` roles.
-   Operates globally and does not require a direct `tenant_id` association for global management actions.
-   Accesses only the administrative panel.

## ADMIN_PARTNER

-   Can log into the platform, obtaining permissions and roles via JWT. `tenant_id` is included in the JWT.
-   Has total control over their workshop's product management (including stock).
-   Manages service appointments (create, read, update, delete appointments).
-   Configures brand.
-   Accesses only the administrative panel.

## CUSTOMER (End Customer)

-   Can log into the platform, obtaining permissions and roles via JWT. `tenant_id` is included in the JWT (potentially multiple, added on sign-up/sign-in to partner).
-   Can log in via Google using OpenID.
-   Can view product catalogs.
-   Can create orders.
-   Can perform CRUD operations on their own service appointments.
-   Can inquire about shipping costs and options.
-   Can realize payments via integrated payment gateway.
-   Receives notifications via email for orders or appointments.
-   Accesses only the e-commerce frontend.

------------------------------------------------------------------------

# 🏗️ Architecture

## Pattern

-   Pragmatic Clean Architecture
-   Domain-oriented design
-   Use Case Driven

------------------------------------------------------------------------

## Layers

### Controllers

-   Receive HTTP requests
-   Validate DTOs
-   Call Use Cases
-   Return Response DTOs

❌ Never contain business rules

------------------------------------------------------------------------

### Use Cases / Services

-   Implement business rules
-   Orchestrate domain
-   Ensure operational integrity

------------------------------------------------------------------------

### Domain / Entities

-   Represent domain concepts
-   Contain business invariants
-   Do not depend on frameworks

------------------------------------------------------------------------

### Repositories

-   Data persistence
-   Queries
-   ORM Mapping

❌ Do not contain business rules

------------------------------------------------------------------------

### Infrastructure

-   Integration with external services
-   Storage
-   Authentication
-   Email
-   Future queues

------------------------------------------------------------------------

# 🧬 Multi-Tenant Rules

## Mandatory Rules

-   Every query must filter by tenant
-   Never return cross-tenant data
-   Tenant must come from the authenticated context
-   Tenant must never come from the payload

------------------------------------------------------------------------

# 🔐 Authentication & Authorization

## Authentication

-   JWT required for all user roles.
-   Token must contain:
    -   `user_id`
    -   `tenant_id` (for Admin Partner and End Customer, potentially multiple for End Customer)
    -   `role`
-   Support for Google OpenID for user authentication.

## Authorization

-   Guards + Roles

------------------------------------------------------------------------

# 📦 Tech Stack

-   **Language**: TypeScript (Node.js)
-   **Framework**: NestJS (for Backend API)
-   **ORM**: TypeORM
-   **Database**: PostgreSQL (for primary data)
-   **Storage**: Cloudflare R2 (for logos, product images, banners)
-   **Authentication**: JWT, Google OpenID
-   **Deployment**: Railway (for Backend)

------------------------------------------------------------------------

# 🧪 Testing Strategy

## Unit Tests

Mandatory for:
-   Use Cases
-   Domain logic

## Integration Tests

Mandatory for:
-   Controllers
-   Database interactions

------------------------------------------------------------------------

# 📦 Coding Standards

## DTO Rules

-   Controllers must use DTOs for input and output
-   Never expose Entities directly

## Functions

-   Single responsibility
-   Avoid side effects

------------------------------------------------------------------------

# 🚫 Anti Patterns

-   Fat Controllers
-   Business logic in Repository
-   DTOs reused as Entities
-   Hardcoded tenant_id
-   Queries without tenant filter

------------------------------------------------------------------------

# ⚙️ Performance Guidelines

-   Avoid N+1 queries
-   Pagination required
-   Index tenant_id

------------------------------------------------------------------------

# 🗄️ Database Conventions

## Primary Keys

Preferably ULID or UUID.

## Timestamps

-   created_at
-   updated_at

------------------------------------------------------------------------

# 🖼️ Storage Rules

Cloudflare R2 for:
-   Logos
-   Product images
-   Banners

Never store files in the database.

------------------------------------------------------------------------

# 📡 API Conventions

## Versioning

/v1/

## Response Pattern

``` json
{
  "data": {},
  "meta": {},
  "errors": []
}
```

------------------------------------------------------------------------

# 🔍 Validation Rules

-   Use class-validator
-   Never trust external input

------------------------------------------------------------------------

# 📚 Error Handling

-   Use standardized NestJS Exceptions
-   Implement retry mechanisms with exponential backoff, circuit breakers for external service calls, graceful degradation for non-critical features, clear user feedback, and comprehensive logging for external service errors.
-   Never return stack trace to the client.

------------------------------------------------------------------------

# 📊 Logging

-   Log critical errors and business events.
-   Implement structured logging for all critical operations and errors.
-   Expose Prometheus-compatible metrics for key performance indicators (APM, DB queries, external calls).
-   Integrate distributed tracing for request lifecycle visibility.
-   Never log: passwords, tokens, sensitive data.

------------------------------------------------------------------------

# 🔄 Transaction Rules

Critical operations must use transactions:
-   Order creation
-   Appointment creation

------------------------------------------------------------------------

# 📦 MVP Functionalities

This section details the core functionalities required for the MVP, based on user stories and functional requirements.

## Functional Requirements

-   **FR-001**: System MUST provide user authentication for Admin Master, Admin Partner, and End Customer roles, returning JWTs with appropriate permissions and roles. Admin Master users operate globally, while Admin Partner users are associated with a single tenant, and End Customer users can be associated with multiple tenants (on sign-up/sign-in).
-   **FR-002**: System MUST support Google OpenID for user authentication.
-   **FR-003**: System MUST allow Admin Master users to perform CRUD operations on partners, targeting specific tenants via the URL path (e.g., PATCH `tenant/{id}`).
-   **FR-004**: System MUST allow Admin Master users to create and manage users with `ADMIN_PARTNER` or `CLIENTE_FINAL` roles. For End Customers, the system MUST associate the user with the `tenant_id` of the whitelabel used during sign-up, and update the association via a specific patch route on subsequent sign-ins to other partners.
-   **FR-005**: System MUST enable Admin Partner users to manage their workshop's product catalog (create, read, update, delete products, including stock management).
-   **FR-006**: System MUST enable Admin Partner users to manage service appointments (create, read, update, delete appointments).
-   **FR-007**: System MUST provide a public-facing e-commerce interface for End Customers to view products.
-   **FR-008**: System MUST allow End Customers to create orders.
-   **FR-009**: System MUST enable End Customers to perform CRUD operations on their own service appointments.
-   **FR-010**: System MUST provide functionality for End Customers to inquire about shipping costs and options.
-   **FR-011**: System MUST integrate with a payment gateway to process End Customer payments.
-   **FR-012**: System MUST send email notifications to End Customers for order and appointment-related events.
-   **FR-013**: System MUST support custom domain configuration for partners, making the white-label site accessible via both a subdomain and the custom domain.
-   **FR-014**: System MUST separate the administrative panel (for Admins) and the e-commerce frontend (for End Customers).
-   **FR-015**: System MUST use tenants and subdomains to identify partners.
-   **FR-016**: System MUST implement robust error handling and recovery mechanisms for external service failures (Google OpenID, payment gateway), including retry mechanisms with exponential backoff, circuit breakers, graceful degradation, clear user feedback, and comprehensive logging.
-   **FR-017**: System MUST implement a comprehensive observability strategy, including structured logging for critical operations and errors, Prometheus-compatible metrics for key performance indicators (APM, DB queries, external calls), and distributed tracing for request lifecycle visibility.
-   **FR-018**: System MUST provide scalability sufficient for small to medium-sized businesses.

## User Stories

### User Story 1 - User Authentication (Priority: P1)
**Description**: All user types (Admin Master, Admin Partner, End Customer) can log into the platform, receiving their respective permissions and roles via JWT in the response body. Users can also log in via Google using OpenID.
**Why this priority**: Fundamental for any user interaction with the platform and role-based access control.

### User Story 2 - Admin Master Partner & User Management (Priority: P1)
**Description**: The Admin Master can perform CRUD (Create, Read, Update, Delete) operations on partners and manage users (creating Admin Partner or End Customer roles).
**Why this priority**: Essential for platform administration and onboarding new workshops/users.

### User Story 3 - Admin Partner Management (Priority: P1)
**Description**: An Admin Partner has full control over their product management (including stock) and service appointment management.
**Why this priority**: Core functionality for workshops to manage their business operations on the platform.

### User Story 4 - End Customer E-commerce & Scheduling (Priority: P1)
**Description**: End customers can view products, create orders, perform CRUD operations on their appointments, inquire about shipping, make payments, and receive email notifications for orders or appointments.
**Why this priority**: The primary interface and functionality for the end-users of the workshops, driving business value.

### User Story 5 - White Label Domain Configuration (Priority: P2)
**Description**: The system must allow partners to define their own domain URL. The white-label site should be accessible via both the standard white-label URL (e.g., `partner1.meusaas.com.br`) and the partner's custom domain (e.g., `partner1.com.br`).
**Why this priority**: Important for brand customization and professional presence for partners.

------------------------------------------------------------------------

# 🧩 AI Tooling & Assistants

## Context7 MCP

This project recommends using Context7 MCP for:

-   Contextual code retrieval
-   Better architectural understanding
-   Semantic repository navigation
-   LLM assistance during code generation

------------------------------------------------------------------------

## Serena AI Refactoring Tool

Recommended tool: https://github.com/oraios/serena

Use for:

-   AI-assisted refactoring
-   Structural analysis of the project
-   Dependency navigation
-   Incremental design improvements

------------------------------------------------------------------------

# 🤖 AI Assistant Guidelines

When generating code:

1.  Always respect multi-tenant isolation
2.  Never add dependencies without justification
3.  Follow existing patterns
4.  Create tests along with business rules
5.  Explicitly use DTOs
6.  Never access ORM directly in controllers
7.  Prioritize simplicity
8.  Prefer composition over inheritance

------------------------------------------------------------------------

# 🚀 MVP Scope Limitations

Avoid:

-   Microservices
-   Event sourcing
-   Complex CQRS
-   Advanced financial systems
-   Breaking multi-tenant by column strategy
-   Violating strict data isolation

------------------------------------------------------------------------

# 📈 Future Expansion Awareness

Code should allow evolution for:

-   Analytics
-   Financial system
-   SEO improvements
-   Future mobile app
-   Level 2 layout customizations
-   External integrations
-   Notification system

------------------------------------------------------------------------

# 🎯 MVP Success Criteria

-   100% of defined user roles can successfully authenticate and access appropriate sections of the platform within 2 seconds.
-   Admin Master users can successfully perform CRUD operations for partners and users with 100% data integrity.
-   Admin Partner users can manage 100% of their product catalog and service appointments without errors.
-   End Customers can successfully browse products, place orders, schedule appointments, and receive email notifications.
-   Partner white-label sites are accessible via both subdomains and custom domains with 99.9% uptime.
-   The system ensures strict multi-tenant data isolation, preventing cross-tenant data access.
-   The system effectively scales to meet the demands of small to medium-sized businesses.

------------------------------------------------------------------------

# 📎 Domain Glossary

-   **User**: A person interacting with the system (Admin Master, Admin Partner, End Customer).
-   **Tenant**: A workshop/partner using the platform. All business entities are associated with a tenant.
-   **Partner**: A company or workshop utilizing the platform, identified by a subdomain and potentially a custom domain.
-   **Product**: An item sold by a partner, including stock, pricing, and images.
-   **Service**: A service offered by a partner, with defined duration and scheduling information.
-   **Appointment**: A scheduled service for an End Customer, with states: Pending, Confirmed, Completed, Cancelled, Rescheduled.
-   **Order**: A purchase made by an End Customer, with states: Pending, Processing, Shipped, Delivered, Cancelled.

------------------------------------------------------------------------
