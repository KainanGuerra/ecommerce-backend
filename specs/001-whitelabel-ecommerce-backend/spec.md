# Feature Specification: Backend White Label E-commerce + Scheduling

**Feature Branch**: `001-whitelabel-ecommerce-backend`  
**Created**: 2026-02-07  
**Status**: Draft  
**Input**: User description: "Vamos criar um sistema back-end para 3 tipos de usuários. O sistema se trata de um white label de e-commerce + feature de agendamento. O cliente principal serão oficinas mecanicas de pequeno e médio porte. Iremos trabalhar com tenants e subdominios para identificar qual o parceiro. Ex: front: parceiro1.meusaas.com.br Todas requisições a api serão feitas considerando o path: api.{enviroment}.meusaas.com.br/{moduleName} # Tipos de usuários 1. Admin Master 2. Admin Partner 3. CUSTOMER # Ações dos usuários 1. Todos vão poder logar na plataforma, obtendo suas devidas permissões e roles como resposta no body de resposta usando jwt. 2. Haverá opção de logar via google utilizando openId. 3. ADMIN_MASTER pode fazer CRUD de parceiros e fazer CRUD de usuarios com role ADMIN_PARTNER ou CUSTOMER 4. ADMIN_PARTNER tem total controle sobre sua gestão de produtos, estoque e agendamentos de serviços. 5. CUSTOMER pode visualizar produtos, criar pedidos, fazer crud de seus agendamentos, fazer consulta de frete, realizar pagamento, receber notificações via email de seus pedidos ou agendamentos. 6. É necessário uma feature no qual é possivel definir a url de dominio do parceiro. Sendo possivel acessar o whitelabel seja pela URL padrão parceiro1.meusaas.com.br ou pelo proprio dominio que o parceiro tenha direito. exemplo: parceiro1.com.br. Ficando assim o site disponivel nos dois dominios, tanto via whitelabel quanto via dominio proprio. 7. CUSTOMER irá acessar apenas o e-commerce. Já os ADMINS poderão acessar apenas o painel administrativo. Sendo assim teremos 2 front-ends."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - User Authentication (Priority: P1)
**Description**: All user types (Admin Master, Admin Partner, End Customer) can log into the platform, receiving their respective permissions and roles via JWT in the response body. Users can also log in via Google using OpenID.
**Why this priority**: Fundamental for any user interaction with the platform and role-based access control.
**Independent Test**: A user can successfully log in using credentials and/or Google OpenID, and receive the correct JWT with appropriate roles.
**Acceptance Scenarios**:
1.  **Given** a registered user (Admin Master, Admin Partner, or End Customer) with valid credentials, **When** they attempt to log in, **Then** they receive a valid JWT containing their `user_id` and `roles`. `tenant_id` will be included for Admin Partner (single) and End Customer (potentially multiple, added on sign-up/sign-in to partner). Admin Masters operate globally and do not require a direct `tenant_id` association for their global management actions.
2.  **Given** a user attempting to log in via Google OpenID, **When** they complete the Google authentication flow, **Then** they are successfully authenticated and receive a valid JWT.

### User Story 2 - Admin Master Partner & User Management (Priority: P1)
**Description**: The Admin Master can perform CRUD (Create, Read, Update, Delete) operations on partners and manage users (creating Admin Partner or End Customer roles).
**Why this priority**: Essential for platform administration and onboarding new workshops/users.
**Independent Test**: An Admin Master can successfully create a new partner, update an existing partner, and create a new Admin Partner or End Customer user.
**Acceptance Scenarios**:
1.  **Given** an Admin Master user, **When** they create a new partner, **Then** the partner is successfully registered in the system.
2.  **Given** an Admin Master user, **When** they create a new user with the role `ADMIN_PARTNER` or `CUSTOMER`, **Then** the user is created with the specified role.
3.  **Given** an Admin Master user, **When** they update an existing partner's details, **Then** the partner's information is updated.

### User Story 3 - Admin Partner Management (Priority: P1)
**Description**: An Admin Partner has full control over their product management (including stock) and service appointment management.
**Why this priority**: Core functionality for workshops to manage their business operations on the platform.
**Independent Test**: An Admin Partner can successfully create, update, and manage products (including stock levels) and service appointments for their specific workshop.
**Acceptance Scenarios**:
1.  **Given** an Admin Partner user, **When** they create a new product, **Then** the product is added to their workshop's catalog with initial stock.
2.  **Given** an Admin Partner user, **When** they update the stock of an existing product, **Then** the stock level is updated.
3.  **Given** an Admin Partner user, **When** they manage service appointments, **Then** they can view, create, and modify appointments for their workshop.

### User Story 4 - End Customer E-commerce & Scheduling (Priority: P1)
**Description**: End customers can view products, create orders, perform CRUD operations on their appointments, inquire about shipping, make payments, and receive email notifications for orders or appointments.
**Why this priority**: The primary interface and functionality for the end-users of the workshops, driving business value.
**Independent Test**: An End Customer can browse products, successfully place an order, view their past orders, schedule a service, and receive relevant email notifications.
**Acceptance Scenarios**:
1.  **Given** an End Customer user, **When** they browse the product catalog, **Then** they can view product details.
2.  **Given** an End Customer user, **When** they create a new order, **Then** the order is successfully placed and they receive an email confirmation.
3.  **Given** an End Customer user, **When** they schedule a new appointment, **Then** the appointment is registered and they receive an email confirmation.
4.  **Given** an End Customer user, **When** they inquire about shipping for a product, **Then** they receive valid shipping options and costs.
5.  **Given** an End Customer user, **When** they complete a payment for an order, **Then** the payment is processed and the order status is updated.

### User Story 5 - White Label Domain Configuration (Priority: P2)
**Description**: The system must allow partners to define their own domain URL. The white-label site should be accessible via both the standard white-label URL (e.g., `partner1.meusaas.com.br`) and the partner's custom domain (e.g., `partner1.com.br`).
**Why this priority**: Important for brand customization and professional presence for partners.
**Independent Test**: A partner's white-label e-commerce site can be accessed successfully via both its subdomain and a configured custom domain.
**Acceptance Scenarios**:
1.  **Given** a partner with a configured custom domain, **When** a user accesses the partner's site via the custom domain, **Then** the site loads correctly.
2.  **Given** a partner, **When** a user accesses the partner's site via its `subdomain.meusaas.com.br` URL, **Then** the site loads correctly.

### Edge Cases
- What happens when a user tries to access a non-existent subdomain? (Should redirect to a default page or show a 404).
- How does the system handle failed payment attempts? (System should implement retry mechanisms with exponential backoff, circuit breakers, and provide clear user feedback with alternative actions).
- What happens if an Admin Partner tries to access another partner's data? (Should be blocked by multi-tenant isolation).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide user authentication for Admin Master, Admin Partner, and End Customer roles, returning JWTs with appropriate permissions and roles. Admin Master users operate globally, while Admin Partner users are associated with a single tenant, and End Customer users can be associated with multiple tenants (on sign-up/sign-in).
- **FR-002**: System MUST support Google OpenID for user authentication.
- **FR-003**: System MUST allow Admin Master users to perform CRUD operations on partners, targeting specific tenants via the URL path (e.g., PATCH `tenant/{id}`).
- **FR-004**: System MUST allow Admin Master users to create and manage users with `ADMIN_PARTNER` or `CUSTOMER` roles. For End Customers, the system MUST associate the user with the `tenant_id` of the whitelabel used during sign-up, and update the association via a specific patch route on subsequent sign-ins to other partners.
- **FR-005**: System MUST enable Admin Partner users to manage their workshop's product catalog (create, read, update, delete products, including stock management).
- **FR-006**: System MUST enable Admin Partner users to manage service appointments (create, read, update, delete appointments).
- **FR-007**: System MUST provide a public-facing e-commerce interface for End Customers to view products.
- **FR-008**: System MUST allow End Customers to create orders.
- **FR-009**: System MUST enable End Customers to perform CRUD operations on their own service appointments.
- **FR-010**: System MUST provide functionality for End Customers to inquire about shipping costs and options.
- **FR-011**: System MUST integrate with a modular payment gateway system to support multiple providers (e.g., MercadoPago, AbacatePay) and allow easy integration of new payment gateways.
- **FR-012**: System MUST send email notifications to End Customers for order and appointment-related events via SendGrid, with the ability for partners to enable/disable this feature.
- **FR-013**: System MUST support custom domain configuration for partners, making the white-label site accessible via both a subdomain and the custom domain.
- **FR-014**: System MUST separate the administrative panel (for Admins) and the e-commerce frontend (for End Customers).
- **FR-015**: System MUST use tenants and subdomains to identify partners.
- **FR-016**: System MUST implement robust error handling and recovery mechanisms for external service failures (Google OpenID, payment gateway), including retry mechanisms with exponential backoff, circuit breakers, graceful degradation, clear user feedback, and comprehensive logging.
- **FR-017**: System MUST implement a comprehensive observability strategy, including structured logging for critical operations and errors, Prometheus-compatible metrics for key performance indicators (APM, DB queries, external calls), and distributed tracing for request lifecycle visibility.
- **FR-018**: System MUST provide scalability sufficient for small to medium-sized businesses, supporting up to 500 concurrent users at peak.

### Key Entities *(include if feature involves data)*

- **User**: (Admin Master, Admin Partner, End Customer) with roles, credentials, associated tenant_id.
- **Partner**: Represents a workshop, associated with a subdomain and potentially a custom domain.
- **Product**: Items sold by a partner, includes stock, pricing, images. Associated with a tenant_id.
- **Service**: Services offered by a partner, includes duration, scheduling information. Associated with a tenant_id.
- **Appointment**: A scheduled service for an End Customer, with states: Pending, Confirmed, Completed, Cancelled, Rescheduled. Associated with user and service, tenant_id.
- **Order**: A purchase made by an End Customer, with states: Pending, Processing, Shipped, Delivered, Cancelled. Associated with user and products, tenant_id.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of defined user roles can successfully authenticate and access appropriate sections of the platform within 2 seconds.
- **SC-002**: Admin Master users can successfully perform CRUD operations for partners and users with 100% data integrity.
- **SC-003**: Admin Partner users can manage 100% of their product catalog and service appointments without errors.
- **SC-004**: End Customers can successfully browse products, place orders, schedule appointments, and receive email notifications.
- **SC-005**: Partner white-label sites are accessible via both subdomains and custom domains with 99.9% uptime.
- **SC-006**: The system ensures strict multi-tenant data isolation, preventing cross-tenant data access.
- **SC-007**: The system effectively scales to meet the demands of small to medium-sized businesses, supporting up to 500 concurrent users at peak.

## Clarifications

### Session 2026-02-07
- **Q**: How are Admin Master users associated with tenants (partners) for their management actions? Also, how are End Customers associated with multiple `tenant_id`s? Is it through a direct relationship, or are they managed independently by each partner's `ADMIN_PARTNER`?
- **A**:
    A) Master can make CRUD operations passing the tenant_id via url path (e.g. PATCH tenant/{id}).
    B) On Customer first access to the platform, he will sign up and then, together with the user creation request, the tenant_id of that whitelabel he is using will be added to the user.
    C) If the user has already signed up on the platform of any other partner, he only needs to proceed with the sign in, then the tenant_id of that partner will be added to the user via a specific patch route.
- **Q**: What are the key states and transitions for orders and appointments?
- **A**: **Orders**: Pending, Processing, Shipped, Delivered, Cancelled. **Appointments**: Pending, Confirmed, Completed, Cancelled, Rescheduled.
- **Q**: What are the expected error handling and recovery mechanisms for external service failures (e.g., Google OpenID, payment gateway)?
- **A**: Implement retry mechanisms with exponential backoff, circuit breakers for external service calls, graceful degradation for non-critical features, and clear user feedback with alternative actions. Log all external service errors for monitoring and analysis.
- **Q**: What are the logging, monitoring, and tracing requirements for the backend system?
- **A**: Implement structured logging for all critical operations and errors, expose Prometheus-compatible metrics for key performance indicators (APM, DB queries, external calls), and integrate distributed tracing for request lifecycle visibility.
- **Q**: Which specific payment gateway(s) should be integrated?
- **A**: We need to build a multi payment gateway, can be MercadoPago, AbacatePay or another payment gateway, gotta be easy to implement new payment gateways.
- **Q**: What email service or method should be used for sending notifications?
- **A**: Email feature can be disabled depending on the partner, if enable, we are using SendGrid.
- **Q**: Are there any specific requirements for product image processing (e.g., resizing, watermarking) before storing in R2?
- **A**: Do not need for now.
- **Q**: What are the target metrics for "sufficient scalability for small to medium-sized businesses"?
- **A**: 500 concurrent users max simultaneously at peak.
- **Q**: Should the role `CUSTOMER` be standardized to `End Customer` throughout the specification?
- **A**: CUSTOMER role is going to be named CUSTOMER role.