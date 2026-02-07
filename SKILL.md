# 🚀 MVP Construction Plan - White Label SaaS for Mechanical Workshops

---

# 🎯 MVP Objective

Validate the product with **1 to 3 pilot workshops**, delivering:

-   Professional digital presence
-   Product catalog
-   Service scheduling
-   Simple administrative panel
-   Basic white label
-   Differentiated pricing for partner clients

---

# 🧭 General Strategy

## MVP Focus

✔ Solve a real problem
✔ Rapid construction
✔ Low-cost infrastructure
✔ Prepared for multi-tenant
✔ Avoid overengineering

---

# 👥 Initial Audience

Workshops that:

-   Do not have a professional website
-   Do not have e-commerce
-   Do not have a scheduling system
-   Have low technical knowledge

---

# 🧱 MVP Architecture

User → Cloudflare → Frontend → Backend → Database → Storage

---

# ☁️ MVP Infrastructure

## 🌎 DNS + CDN

### Cloudflare (Free Plan)

Responsible for:

-   DNS
-   Automatic SSL
-   CDN Cache
-   Multi-domain
-   White Label Subdomains

---

## 🎨 Frontend

### Admin + Partner Admin

-   Framework: Nuxt 3
-   Hosting: Vercel

### White Label Store

-   Framework: Next.js
-   Reasons:
    -   SEO
    -   SSR
    -   ISR
    -   Catalog performance
-   Hosting: Vercel

---

## ⚙️ Backend

-   Framework: NestJS
-   ORM: TypeORM
-   Deploy: Railway

---

## 🗄️ Database

-   Managed PostgreSQL
-   Options:
    -   Railway PostgreSQL
    -   Neon PostgreSQL

---

## 🖼️ File Storage

-   Cloudflare R2
-   Storage for:
    -   Logos
    -   Product images
    -   Banners

---

# 🧬 Multi-Tenant Strategy

Tenant by column

All entities have:

tenant_id

---

# 🧑‍💼 User Profiles

## SUPER ADMIN

Responsible for:

-   Creating partners
-   Managing plans
-   Configuring domain
-   Global control

---

## ADMIN PARTNER

Responsible for:

-   Managing catalog
-   Managing services
-   Managing orders
-   Configuring brand

---

## END CUSTOMER

-   Views store
-   Buys products
-   Schedules services

---

# 📦 MVP Functionalities

## 🏢 Partner Registration

### SUPER ADMIN

-   Create partner
-   Configure subdomain
-   Upload logo
-   Configure colors
-   Define plan

---

## 🛒 Product Catalog

### ADMIN PARTNER

-   Create products
-   Define default price
-   Define retailer price
-   Configure progressive discount
-   Upload images

---

## 📅 Service Scheduling

-   Register services
-   Define service duration
-   Schedule by date/time
-   Customer registration
-   Scheduling status

---

## 🛍️ Public Store

-   Product listing
-   Product detail page
-   Retailer price button
-   Simple cart
-   Order finalization

---

# 🔐 Authentication

-   JWT
-   Roles:
    -   SUPER_ADMIN
    -   ADMIN_PARTNER
    -   CUSTOMER

---

# 🧪 Validation with Pilot Clients

## Objective

-   Validate usability
-   Validate perceived value
-   Validate pricing
-   Collect feedback

---

# 📅 Technical MVP Roadmap

## Phase 1 - Base Infrastructure

-   Configure Cloudflare
-   Create repositories
-   Setup Railway
-   Setup PostgreSQL
-   Setup R2

---

## Phase 2 - Core Backend

-   Authentication
-   Multi-tenant
-   Partner registration
-   Product registration
-   Service scheduling

---

## Phase 3 - Admin Frontend

-   Login
-   Dashboard
-   CRUD Products
-   CRUD Services
-   Brand configuration

---

## Phase 4 - White Label Store

-   Public catalog
-   Product page
-   Cart
-   Simple checkout
-   Public scheduling

---

## Phase 5 - Pilot Adjustments

-   Client onboarding
-   Feedback collection
-   UX adjustments
-   Bug fixes

---

# 💰 Estimated MVP Costs

| Service         | Estimated Cost |
| :-------------- | :------------- |
| Cloudflare      | R$ 0           |
| Vercel          | R$ 0           |
| Railway Backend | R$ 40-80       |
| PostgreSQL      | R$ 30-50       |
| Storage R2      | Cents          |

---

# 🎯 MVP Success Criteria

-   1-3 workshops using the system
-   At least 1 paying customer
-   Active catalog
-   Real appointments made
-   Positive feedback from partners

---

# 🚀 Next Steps Post-MVP

-   Analytics
-   Financial system
-   SEO improvements
-   Future mobile app
-   Level 2 layout customizations

---