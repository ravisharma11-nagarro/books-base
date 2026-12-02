# Monorepo (Express Books API + Next.js Apps)

A Turborepo monorepo managed with **npm workspaces**, containing an Express backend API and two Next.js frontend applications.

## Project Structure

```text
├── apis/
│   └── books/          # Express API service (Port 4000)
├── apps/
│   ├── web/            # Primary Next.js web application (Port 3000)
│   └── docs/           # Next.js documentation site (Port 3001)
├── packages/           # Shared UI, ESLint, and TypeScript configs
├── package.json        # Root npm workspace configuration
└── turbo.json          # Turborepo pipeline & task configuration
```

## Prerequisites

* **Node.js** (v18 or higher recommended)
* **npm** (v9 or higher)

## Getting Started

### 1. Clone the Repository

```bash
git clone [<your-repository-url>](https://github.com/ravisharma11-nagarro/books-base.git)
cd [<your-repo-folder>](https://github.com/ravisharma11-nagarro/books-base.git)
```

### 2. Install Dependencies

Run the install command from the **root directory** to install dependencies and link all workspaces (`apis/*`, `apps/*`, and `packages/*`):

```bash
npm install
```

### 3. Configure Environment Variables

Create `.env` files in each workspace as needed before starting the servers:

* **`apis/books/.env`**
  ```env
  PORT=5000
  ```
* **`apps/web/.env.local`**
  ```env
  NEXT_PUBLIC_API_URL=http://localhost:5000
  ```
* **`apps/docs/.env.local`**
  ```env
  NEXT_PUBLIC_API_URL=http://localhost:4000
  ```

## Running the Applications

All commands should be run from the **root directory**.

### Run All Apps Simultaneously

```bash
npm run dev
```

Once running, access each service at:
* **Docs App:** `http://localhost:3000`
* **Web App:** `http://localhost:3001`
* **Books API:** `http://localhost:5000`

### Run Individual Workspaces

Use Turborepo's `--filter` flag to run specific apps:

```bash
# Run only the Express Books API
npx turbo run dev --filter=books

# Run only the Next.js Web app
npx turbo run dev --filter=web

# Run only the Next.js Docs app
npx turbo run dev --filter=docs
```

## Useful Workspace Commands

### Add a Package to a Specific Workspace

```bash
# Add a dependency to the Express API
npm install <package-name> --workspace=books

# Add a dependency to the Web app
npm install <package-name> --workspace=web
```

### Build & Lint

```bash
# Build all apps and packages
npm run build

# Lint all apps and packages
npm run lint
```
