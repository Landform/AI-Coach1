# Fly.io Deployment Guide - Mirror App

This document explains how we migrated the Mirror App to Fly.io, covering every detail of the process.

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Understanding Fly.io](#understanding-flyio)
3. [Prerequisites](#prerequisites)
4. [Backend Deployment](#backend-deployment)
5. [Database Setup](#database-setup)
6. [Frontend Deployment](#frontend-deployment)
7. [How Everything Connects](#how-everything-connects)
8. [Configuration Files Explained](#configuration-files-explained)
9. [Staying Within Free Tier](#staying-within-free-tier)
10. [Common Commands](#common-commands)
11. [Troubleshooting](#troubleshooting)

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         INTERNET                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Fly.io Edge Network                         │
│                    (Global CDN + Load Balancer)                  │
└─────────────────────────────────────────────────────────────────┘
                    │                       │
                    ▼                       ▼
    ┌───────────────────────┐   ┌───────────────────────┐
    │   Frontend App        │   │   Backend App         │
    │   (mirror-app-        │   │   (mirror-app-        │
    │    frontend)          │   │    backend)           │
    │                       │   │                       │
    │   - Nginx             │   │   - Node.js/Express   │
    │   - Static React      │   │   - REST API          │
    │   - Port 8080         │   │   - Port 8080         │
    │                       │   │                       │
    │   Tokyo (nrt)         │   │   Tokyo (nrt)         │
    │   256MB RAM           │   │   256MB RAM           │
    └───────────────────────┘   └───────────────────────┘
                                          │
                                          ▼
                                ┌───────────────────────┐
                                │   Postgres Database   │
                                │   (mirror-app-db)     │
                                │                       │
                                │   - Fly Postgres      │
                                │   - 1GB Storage       │
                                │   - Internal only     │
                                │                       │
                                │   Tokyo (nrt)         │
                                └───────────────────────┘
```

### Data Flow

1. User visits `https://mirror-app-frontend.fly.dev`
2. Fly's edge network routes to the frontend VM in Tokyo
3. Frontend serves static React app (HTML, CSS, JS)
4. React app makes API calls to `https://mirror-app-backend.fly.dev/api`
5. Backend processes requests and queries Postgres database
6. Database is only accessible internally (not from internet)

---

## Understanding Fly.io

### What is Fly.io?

Fly.io is a platform that runs your applications in lightweight VMs (called "Machines") close to your users. Unlike traditional cloud providers that give you servers to manage, Fly.io:

- **Builds Docker images** from your code
- **Deploys globally** across 30+ regions
- **Handles HTTPS/SSL** automatically
- **Auto-scales** based on traffic
- **Auto-stops** idle machines to save money

### Key Concepts

| Concept | Description |
|---------|-------------|
| **App** | A named application (e.g., `mirror-app-backend`) |
| **Machine** | A lightweight VM running your app |
| **Region** | Geographic location (e.g., `nrt` = Tokyo) |
| **fly.toml** | Configuration file defining how your app runs |
| **Secrets** | Encrypted environment variables |
| **Flycast** | Internal DNS for private networking |

### Why Fly.io?

- **Free tier**: 3 VMs, 3GB storage, 160GB bandwidth
- **Fast deployments**: ~30 seconds
- **Built-in Postgres**: Managed database included
- **Auto-sleep**: Machines stop when idle, start on request
- **Global edge network**: Low latency worldwide

---

## Prerequisites

### 1. Install Fly CLI

```powershell
# Windows (PowerShell as Admin)
powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"

# macOS/Linux
curl -L https://fly.io/install.sh | sh
```

The CLI installs to:
- Windows: `C:\Users\<username>\.fly\bin\flyctl.exe`
- macOS/Linux: `~/.fly/bin/flyctl`

### 2. Authenticate

```bash
flyctl auth login
```

This opens a browser where you log in or create a Fly.io account.

### 3. Verify Installation

```bash
flyctl version
flyctl auth whoami
```

---

## Backend Deployment

### Step 1: Create fly.toml

The `fly.toml` file tells Fly.io how to run your app.

**File: `backend/server/fly.toml`**

```toml
app = "mirror-app-backend"        # Unique app name on Fly.io
primary_region = "nrt"            # Tokyo region (closest to Japan)

[build]
# Empty = use Dockerfile in same directory

[env]
  PORT = "8080"                   # Fly expects port 8080
  NODE_ENV = "production"

[http_service]
  internal_port = 8080            # Port your app listens on
  force_https = true              # Redirect HTTP to HTTPS
  auto_stop_machines = "stop"     # Stop when no traffic (saves money)
  auto_start_machines = true      # Start when request comes in
  min_machines_running = 0        # Allow all machines to stop

[[vm]]
  memory = "256mb"                # Free tier limit
  cpu_kind = "shared"             # Shared CPU (free tier)
  cpus = 1
```

### Step 2: Prepare Dockerfile

**File: `backend/server/Dockerfile`**

```dockerfile
FROM node:20-alpine          # Small Linux + Node.js

WORKDIR /app                 # Set working directory

COPY package*.json ./        # Copy dependency files
RUN npm ci --only=production # Install only production deps

COPY src ./src               # Copy source code

USER node                    # Don't run as root (security)

EXPOSE 8080                  # Document the port

CMD ["node", "src/index.js"] # Start the app
```

### Step 3: Update Database Connection

We modified `src/db.js` to support both local development and Fly.io:

```javascript
const poolConfig = process.env.DATABASE_URL
  ? {
      // Production: Use Fly's DATABASE_URL
      connectionString: process.env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    }
  : {
      // Development: Use individual variables
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: process.env.DB_NAME || 'mirror',
      user: process.env.DB_USER || 'mirror_user',
      password: process.env.DB_PASSWORD,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    };

export const pool = new pg.Pool(poolConfig);
```

### Step 4: Create the App

```bash
cd backend/server
flyctl apps create mirror-app-backend --org personal
```

This registers the app name with Fly.io but doesn't deploy yet.

### Step 5: Deploy

```bash
flyctl deploy
```

What happens:
1. Fly reads `fly.toml`
2. Builds Docker image using your Dockerfile
3. Pushes image to Fly's registry
4. Creates VM(s) in Tokyo
5. Starts your app
6. Sets up HTTPS certificate
7. Configures DNS

---

## Database Setup

### Step 1: Create Postgres Cluster

```bash
flyctl postgres create \
  --name mirror-app-db \
  --region nrt \
  --vm-size shared-cpu-1x \
  --volume-size 1 \
  --initial-cluster-size 1
```

Parameters explained:
- `--name`: Database cluster name
- `--region nrt`: Tokyo (same as app for low latency)
- `--vm-size shared-cpu-1x`: Free tier VM
- `--volume-size 1`: 1GB storage (minimum)
- `--initial-cluster-size 1`: Single node (free tier)

### Step 2: Attach to Backend

```bash
flyctl postgres attach mirror-app-db --app mirror-app-backend
```

This command:
1. Creates a new database called `mirror_app_backend`
2. Creates a new user with a random password
3. Sets `DATABASE_URL` secret on your app
4. Grants the user access to the database

The `DATABASE_URL` format:
```
postgres://mirror_app_backend:PASSWORD@mirror-app-db.flycast:5432/mirror_app_backend?sslmode=disable
```

### Understanding Internal Networking

- `mirror-app-db.flycast` is an internal DNS name
- Only accessible from within your Fly.io organization
- Not exposed to the internet (secure)
- Uses Fly's private network (IPv6)

### Step 3: Set Additional Secrets

```bash
# Generate and set JWT secret
flyctl secrets set JWT_SECRET=$(openssl rand -base64 32) --app mirror-app-backend

# Set frontend URL for CORS
flyctl secrets set FRONTEND_URL=https://mirror-app-frontend.fly.dev --app mirror-app-backend
```

View secrets (names only):
```bash
flyctl secrets list --app mirror-app-backend
```

---

## Frontend Deployment

### Step 1: Create Dockerfile

The frontend uses a multi-stage build:

**File: `frontend/Dockerfile`**

```dockerfile
# Stage 1: Build the React app
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci                        # Install all deps (including dev)

COPY . .

# Build-time variable for API URL
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build                 # Creates /app/dist folder

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy built files from stage 1
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
```

**Why multi-stage?**
- Stage 1 has Node.js + all build tools (~900MB)
- Stage 2 has only Nginx + static files (~23MB)
- Final image is tiny and fast to deploy

### Step 2: Create Nginx Config

**File: `frontend/nginx.conf`**

```nginx
server {
    listen 8080;                              # Fly expects 8080
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression (smaller files = faster loads)
    gzip on;
    gzip_types text/plain text/css application/json
               application/javascript text/xml application/xml
               text/javascript;

    # Cache static assets for 1 year
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA routing: serve index.html for all routes
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Why SPA routing?**
React Router handles routes like `/login` or `/dashboard` on the client side. Without the `try_files` rule, Nginx would return 404 for these routes.

### Step 3: Create .dockerignore

**File: `frontend/.dockerignore`**

```
node_modules
dist
.git
*.md
.env*
```

This prevents copying unnecessary files, making builds faster.

### Step 4: Create fly.toml

**File: `frontend/fly.toml`**

```toml
app = "mirror-app-frontend"
primary_region = "nrt"

[build]
  [build.args]
    VITE_API_URL = "https://mirror-app-backend.fly.dev/api"

[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = "stop"
  auto_start_machines = true
  min_machines_running = 0

[[vm]]
  memory = "256mb"
  cpu_kind = "shared"
  cpus = 1
```

**Key difference:** The `[build.args]` section passes the API URL to Docker during build. This gets baked into the JavaScript bundle.

### Step 5: Deploy

```bash
cd frontend
flyctl apps create mirror-app-frontend --org personal
flyctl deploy
```

---

## How Everything Connects

### Request Flow Example: User Login

```
1. User visits https://mirror-app-frontend.fly.dev
   └── Fly edge routes to frontend VM in Tokyo
       └── Nginx serves index.html + JS bundle

2. React app loads in browser
   └── User enters email/password, clicks "Login"

3. JavaScript calls fetch('https://mirror-app-backend.fly.dev/api/auth/login')
   └── Fly edge routes to backend VM in Tokyo
       └── Express handles /api/auth/login route

4. Backend queries Postgres
   └── Connection: postgres://...@mirror-app-db.flycast:5432/...
       └── Database returns user record

5. Backend validates password, creates JWT
   └── Response: { token: "...", userId: "..." }

6. Frontend stores token in localStorage
   └── Subsequent requests include Authorization header
```

### Environment Variables Flow

**Backend (runtime):**
```
DATABASE_URL    → Set by `flyctl postgres attach`
JWT_SECRET      → Set by `flyctl secrets set`
FRONTEND_URL    → Set by `flyctl secrets set`
PORT            → Set in fly.toml [env]
NODE_ENV        → Set in fly.toml [env]
```

**Frontend (build time):**
```
VITE_API_URL    → Set in fly.toml [build.args]
                → Baked into JS bundle during build
                → Cannot be changed without redeploying
```

---

## Configuration Files Explained

### fly.toml Deep Dive

```toml
app = "mirror-app-backend"
```
- Unique identifier on Fly.io
- Used in URLs: `<app>.fly.dev`

```toml
primary_region = "nrt"
```
- Where machines are created by default
- `nrt` = Tokyo Narita
- Other options: `lax` (LA), `lhr` (London), `sin` (Singapore)

```toml
[build]
```
- Empty = use Dockerfile
- Can also specify `builder` for buildpacks

```toml
[env]
  PORT = "8080"
```
- Non-secret environment variables
- Visible in `fly.toml` (committed to git)

```toml
[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = "stop"
  auto_start_machines = true
  min_machines_running = 0
```
- `internal_port`: What your app listens on
- `force_https`: Redirect HTTP → HTTPS
- `auto_stop_machines`: Stop after ~5 min idle
- `auto_start_machines`: Wake on incoming request
- `min_machines_running`: 0 = all can sleep (free tier friendly)

```toml
[[vm]]
  memory = "256mb"
  cpu_kind = "shared"
  cpus = 1
```
- `memory`: RAM allocation (256mb is free tier max)
- `cpu_kind`: `shared` = free tier, `performance` = paid
- `cpus`: Number of CPU cores

---

## Staying Within Free Tier

### Free Tier Limits

| Resource | Free Allowance |
|----------|----------------|
| VMs (shared-cpu-1x) | 3 machines |
| Memory | 256MB per machine |
| Storage | 3GB total |
| Outbound bandwidth | 160GB/month |
| Postgres | Included (1 node) |

### Our Usage

| Component | VMs | Memory | Storage |
|-----------|-----|--------|---------|
| Backend | 1 | 256MB | - |
| Frontend | 1 | 256MB | - |
| Postgres | 1 | 256MB | 1GB |
| **Total** | **3** | **768MB** | **1GB** |

### Cost-Saving Configuration

1. **Auto-stop machines**: Machines sleep when idle
   ```toml
   auto_stop_machines = "stop"
   min_machines_running = 0
   ```

2. **Single machine per app**: We scaled to 1 machine each
   ```bash
   flyctl scale count 1 --app mirror-app-backend
   flyctl scale count 1 --app mirror-app-frontend
   ```

3. **Smallest VM size**:
   ```toml
   [[vm]]
     memory = "256mb"
     cpu_kind = "shared"
   ```

### Cold Start Tradeoff

When machines are stopped and a request comes in:
- Fly starts the machine (~2-5 seconds)
- First request is slow
- Subsequent requests are fast

This is acceptable for personal/low-traffic apps.

---

## Common Commands

### Deployment

```bash
# Deploy app
flyctl deploy

# Deploy with build logs
flyctl deploy --verbose

# Deploy without cache (full rebuild)
flyctl deploy --no-cache
```

### Monitoring

```bash
# View app status
flyctl status --app mirror-app-backend

# View recent logs
flyctl logs --app mirror-app-backend

# Stream logs live
flyctl logs --app mirror-app-backend -f

# Open monitoring dashboard
flyctl dashboard --app mirror-app-backend
```

### Scaling

```bash
# Scale to N machines
flyctl scale count 2 --app mirror-app-backend

# View current scale
flyctl scale show --app mirror-app-backend

# Change VM size (will incur costs if above free tier)
flyctl scale vm shared-cpu-1x --memory 512 --app mirror-app-backend
```

### Secrets

```bash
# Set a secret
flyctl secrets set MY_SECRET=value --app mirror-app-backend

# Set multiple
flyctl secrets set KEY1=val1 KEY2=val2 --app mirror-app-backend

# List secrets (names only)
flyctl secrets list --app mirror-app-backend

# Remove a secret
flyctl secrets unset MY_SECRET --app mirror-app-backend
```

### Database

```bash
# Connect to Postgres CLI
flyctl postgres connect --app mirror-app-db

# Proxy database to localhost (for local tools)
flyctl proxy 5432 --app mirror-app-db

# Then connect locally:
# psql postgres://postgres:PASSWORD@localhost:5432/mirror_app_backend
```

### SSH & Debugging

```bash
# SSH into a running machine
flyctl ssh console --app mirror-app-backend

# Run a one-off command
flyctl ssh console --app mirror-app-backend -C "node --version"
```

---

## Troubleshooting

### App Won't Start

**Check logs:**
```bash
flyctl logs --app mirror-app-backend
```

**Common issues:**
- Port mismatch: App must listen on `PORT` env var (8080)
- Missing dependencies: Check `npm ci` output in build logs
- Database connection: Verify `DATABASE_URL` is set

### Database Connection Failed

**Verify secret exists:**
```bash
flyctl secrets list --app mirror-app-backend
# Should show DATABASE_URL
```

**Check database is running:**
```bash
flyctl status --app mirror-app-db
```

**Test connection:**
```bash
flyctl postgres connect --app mirror-app-db
# Then: \l to list databases
```

### CORS Errors

**Symptom:** Browser console shows "blocked by CORS policy"

**Fix:** Ensure `FRONTEND_URL` is set correctly:
```bash
flyctl secrets set FRONTEND_URL=https://mirror-app-frontend.fly.dev --app mirror-app-backend
```

### Slow First Request

**This is normal** with `auto_stop_machines = "stop"`. The machine is waking up.

**To prevent (costs money):**
```toml
min_machines_running = 1
```

### Build Fails

**View build logs:**
```bash
flyctl deploy --verbose
```

**Common issues:**
- Missing `.dockerignore`: Huge context upload
- npm install fails: Check package.json syntax
- TypeScript errors: Run `npm run build` locally first

### Machine Keeps Restarting

**Check health:**
```bash
flyctl status --app mirror-app-backend
```

**Check logs for crash:**
```bash
flyctl logs --app mirror-app-backend
```

**Common causes:**
- Out of memory (256MB limit)
- Unhandled promise rejection
- Missing environment variable

---

## URLs Reference

| Service | URL |
|---------|-----|
| Frontend | https://mirror-app-frontend.fly.dev |
| Backend | https://mirror-app-backend.fly.dev |
| Backend Health | https://mirror-app-backend.fly.dev/api/health |
| Fly Dashboard | https://fly.io/apps |

---

## Files Created/Modified

```
mirror-app/
├── backend/
│   └── server/
│       ├── Dockerfile          # Container definition
│       ├── fly.toml            # Fly.io config
│       └── src/
│           └── db.js           # Modified for DATABASE_URL
├── frontend/
│   ├── Dockerfile              # Multi-stage build
│   ├── fly.toml                # Fly.io config
│   ├── nginx.conf              # Web server config
│   └── .dockerignore           # Exclude node_modules
└── FLYIO_DEPLOYMENT_GUIDE.md   # This document
```

---

## Next Steps

1. **Custom Domain**: Add your own domain
   ```bash
   flyctl certs create yourdomain.com --app mirror-app-frontend
   ```

2. **Monitoring**: Set up alerts
   ```bash
   flyctl dashboard --app mirror-app-backend
   ```

3. **Backups**: Configure database backups
   ```bash
   flyctl postgres backup list --app mirror-app-db
   ```

4. **CI/CD**: Automate deployments with GitHub Actions
   - Add `FLY_API_TOKEN` secret to GitHub
   - Create workflow that runs `flyctl deploy`
