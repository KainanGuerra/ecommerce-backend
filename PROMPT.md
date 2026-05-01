The system uses relational multi-tenant architecture.

Tenant is NOT stored directly in user.

Tenant association is handled through a join table.

----------------------------------------------------

# USER TENANT MODEL

There are three user profiles:

1. MASTER
2. PARTNER_ADMIN
3. CUSTOMER

----------------------------------------------------

# MASTER RULES

- Master users have global access
- Master users MUST NOT be linked to tenants
- Master users bypass tenant filters when required

----------------------------------------------------

# PARTNER ADMIN RULES

- Must be linked to EXACTLY ONE tenant
- Must manage only their tenant resources

----------------------------------------------------

# CUSTOMER RULES

- Can be linked to MULTIPLE tenants
- Must operate within active tenant context

----------------------------------------------------

# DATABASE MODEL

Tables:

users
tenants
user_tenants

----------------------------------------------------

# user_tenants Table

This table defines tenant context and profile type.

Columns:
- user_id
- tenant_id
- profile_type

----------------------------------------------------

# AUTHENTICATION RULES

JWT must include:

- user_id
- active_tenant_id
- profile_type

active_tenant_id MUST be validated against user_tenants.

----------------------------------------------------

# MULTI-TENANT ACCESS RULES

For any business operation:

1. Validate user belongs to tenant via user_tenants
2. Use active_tenant_id from JWT
3. NEVER trust tenant_id from payload

----------------------------------------------------

# FSM AUTHORIZATION RULE

Before any entity state transition:

System MUST validate:

- user belongs to tenant
- user has valid profile_type
- transition is allowed for profile_type

----------------------------------------------------

# PARTNER ADMIN CONSTRAINT

System must guarantee:

Partner admin users cannot be linked to more than one tenant.

----------------------------------------------------

# CUSTOMER CONSTRAINT

Customers can be linked to multiple tenants but must always operate within active tenant.

----------------------------------------------------

# MASTER ACCESS

Masters can access all tenants but must explicitly specify tenant context when performing tenant-scoped operations.
