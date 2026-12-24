# Git Assets Configuration & Design Artifacts

> [!IMPORTANT]
> **MANDATORY RULE:** All types involving the database (`@database/**`) MUST be imported from `@packages/**` via the `@gitassets/packages` package.
> - Database types must ONLY be imported; **NEVER** recreate or redefine them locally.
> - **NEVER** import types directly from the generated Prisma Client in the `database` package from any other package.

This directory (`config/`) contains the infrastructure configuration and design prototypes for the Git Assets project. It is essential for setting up the production/staging environment and referencing the initial UI designs.

## Directory Structure

### 1. `nginx/`
Contains the **Nginx** configuration used to proxy requests to the appropriate services (Frontend and API) and handle SSL termination.

*   **`nginx.conf.template`**: The main configuration template. It defines:
    *   **Port 80**: Redirects all traffic to HTTPS.
    *   **Port 443 (API)**: Proxies traffic from `${GITASSETS_API_DOMAIN}` to the backend service (`http://nodejs:3435`).
    *   **Port 443 (Web)**: Proxies traffic from `${GITASSETS_WEB_DOMAIN}` to the frontend service (`http://nextjs:3000`).
    *   **SSL**: Configured to use Let's Encrypt certificates via Certbot.
*   **`domains.env.example`**: Example environment variables file defining the domain names for the API and Web services.
*   **`nginx.conf.template.local`**: (Likely) A variant of the configuration for local development without SSL or with self-signed certificates.

### 2. `certbot/`
Contains configuration and storage for **Certbot** (Let's Encrypt), which manages SSL certificates for the production domains.

*   **`conf/`**: Stores the certificate configuration and renewal hooks.
*   **`www/`**: The web root used by Certbot for the HTTP-01 challenge (`.well-known/acme-challenge`) to validate domain ownership.

### 3. `.ui/`
Contains static HTML/CSS/JS mockups acting as the **Design System** and **Prototype** for the Git Assets platform. These files are useful references for styling and layout implementation in the main Next.js application.

*   **`home/`**: Landing page prototype.
*   **`marketplace/`**: Marketplace view prototype.
*   **`how-it-works/`**: "How it works" page prototype.
*   **`prices/`**: Pricing page prototype.

## Usage Guide

### Infrastructure Setup
This configuration is typically used in conjunction with **Docker Compose**. The `nginx.conf.template` is processed (usually by `envsubst`) to replace environment variables (like `${GITASSETS_WEB_DOMAIN}`) with actual values before Nginx starts.

**Key Environment Variables:**
Ensure these are set in your `.env` file or Docker environment:
*   `GITASSETS_WEB_DOMAIN`: The domain for the frontend (e.g., `gitassets.com`).
*   `GITASSETS_API_DOMAIN`: The domain for the API (e.g., `api.gitassets.com`).

### Design Reference
Developers should refer to the `.ui/` folder when implementing new pages or components to ensure consistency with the original design vision. Open the `.html` files directly in a browser to view the mockups.
