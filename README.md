# Giftos Microservices

## Overview

Giftos is a modern e-commerce/gifting platform built with a microservices architecture using **NestJS**, **TypeORM**, and **PostgreSQL**. The project features an API Gateway that routes requests to dedicated microservices for various functionalities.

### Key Features
- **User Management**: Authentication, registration, roles (user/admin).
- **Product Catalog**: CRUD operations for products.
- **Shopping Cart**: Add/update/remove items.
- **Feedback System**: User reviews and ratings.
- **Notifications**: Email/SMS notifications (placeholder service).
- **API Gateway**: Unified entry point with auth guards and microservices communication (TCP).

### Architecture
- **Monorepo** managed by Nest CLI.
- **Database**: PostgreSQL (single DB: `giftos_microservice`).
- **Communication**: HTTP REST + TCP microservices.
- **Ports**:
  - API Gateway HTTP: `3000`
  - Microservices TCP: Various (auto).

### Tech Stack
- Backend: NestJS 11, TypeScript
- ORM: TypeORM
- DB: PostgreSQL
- Auth: JWT, Passport, bcrypt
- Validation: class-validator
- Linting: ESLint, Prettier
- Testing: Jest

## Prerequisites
- Node.js (v20+)
- PostgreSQL (v14+)
- npm/yarn/pnpm

## Quick Start (From Scratch After Cloning from GitHub)

1. **Clone the repository**:
   ```
   git clone https://github.com/YOUR_USERNAME/giftos-microservices.git
   cd giftos-microservices/giftos-microservice
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Configure Database**:
   - Each service has a `src/config.ts` file with hardcoded DB credentials.
   - Update them in **all** services:
     ```
     apps/*/src/config.ts
     ```
     ```typescript
     export const DB_PORT = 5432;
     export const USER_NAME = 'your_db_username';  // e.g., 'postgres'
     export const DB_PASSWORD = 'your_db_password';
     ```
   - **Create the database** in PostgreSQL:
     ```
     CREATE DATABASE giftos_microservice;
     ```
   - Ensure PostgreSQL is running on `localhost:5432`.

4. **Start Microservices** (in separate terminals):
   ```
   # Terminal 1: API Gateway (required first)
   npm run start:api-gateway  # or npm run start:api-gateway:dev if available

   # Terminal 2: User Service
   npm run start:user-service

   # Terminal 3: Product Service
   npm run start:product-service

   # Terminal 4: Cart Service
   npm run start:cart-service

   # Terminal 5: Feedback Service
   npm run start:feedback-service

   # Terminal 6: Notification Service
   npm run start:notification-service
   ```

5. **Access the API**:
   - Open [http://localhost:3000](http://localhost:3000)
   - Test endpoints (e.g., user registration, product list).

## Development Scripts
```bash
npm run build          # Build all apps
npm run start:dev      # Dev mode (if configured)
npm run lint           # Lint code
npm run test           # Run tests
npm run test:e2e       # E2E tests
npm run format         # Format code
```

## Production Deployment
1. Update `config.ts` with production DB creds (use env vars recommended).
2. Build: `npm run build`
3. Run: `npm run start:prod` (per service).
4. Use Docker/PM2/K8s for orchestration.
5. Set `synchronize: false` in TypeORM for prod.

## API Documentation
- Use Swagger/Postman.
- Base URL: `http://localhost:3000`
- Endpoints:
  - `/auth/*`: Login/Register
  - `/products/*`: CRUD products
  - `/cart/*`: Cart operations
  - `/user/*`: Profile
  - `/feedback/*`: Reviews

## Folder Structure
```
giftos-microservice/
├── apps/
│   ├── api-gateway/     # HTTP Gateway + Auth
│   ├── user-service/    # Users & Auth
│   ├── product-service/ # Products
│   ├── cart-service/    # Shopping Cart
│   ├── feedback-service/# Reviews
│   └── notification-service/ # Notifications
├── package.json
├── nest-cli.json
└── tsconfig.*
```

## Contributing
1. Fork & PR
2. Follow ESLint/Prettier
3. Add tests

## Troubleshooting
- DB connection: Check `config.ts` creds, ensure DB exists/running.
- Port conflicts: Kill processes on 3000/4000.
- Microservices: Start gateway last if TCP issues.
- Sync: TypeORM `synchronize: true` creates tables automatically.

## License
UNLICENSED (Private project)

Happy Gifting! 🎁

