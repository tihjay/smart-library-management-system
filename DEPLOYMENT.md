# DEPLOYMENT.md

## Overview

This document describes the deployment process for the Library Management System backend and frontend applications.

## Backend Deployment

### Technology
- NestJS
- Prisma ORM
- PostgreSQL

### Deployment Steps

1. Install project dependencies.

```bash
npm install
```

2. Configure environment variables.

```env
DATABASE_URL=postgresql://username:password@host:5432/librarydb
JWT_SECRET=your-secret-key
```

3. Generate Prisma Client.

```bash
npx prisma generate
```

4. Run database migrations.

```bash
npx prisma migrate deploy
```

5. Build the application.

```bash
npm run build
```

6. Start the production server.

```bash
npm run start:prod
```

### Backend Environment Variables

```env
DATABASE_URL=
JWT_SECRET=
```

## Frontend Deployment

### Technology
- React
- Vite

### Deployment Steps

1. Install dependencies.

```bash
npm install
```

2. Build the project.

```bash
npm run build
```

3. Deploy the generated dist folder to the hosting platform.

### Frontend Environment Variables

```env
VITE_API_URL=https://your-backend-url.com
```

## Deployment Challenges and Resolutions

### Issue 1: Prisma Schema Updates

Problem:
Changes to the Prisma schema were not reflected in the application.

Solution:

```bash
npx prisma generate
```

was executed after each schema update.

---

### Issue 2: PostgreSQL Connection Configuration

Problem:
Application could not connect to the PostgreSQL database.

Solution:
Verified DATABASE_URL configuration and ensured PostgreSQL service was running.

---

### Issue 3: TypeScript Build Errors

Problem:
NestJS modules were not recognized after file changes.

Solution:
Restarted the TypeScript server and rebuilt the application.

---

### Issue 4: Review Feature Integration

Problem:
Review functionality initially lacked controller routes and frontend integration.

Solution:
Created Review model, service, controller endpoints, unit tests, e2e tests, and frontend review display functionality.

## Production URLs

Frontend URL:

```text
To be added after deployment.
```

Backend URL:

```text
To be added after deployment.
```