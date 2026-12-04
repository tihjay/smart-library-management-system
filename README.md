# Library Management System

## Overview

The Library Management System is a full-stack web application designed to support the management of library resources, borrowing requests, study space bookings, and user reviews. The system promotes efficient access to educational resources and aligns with **United Nations Sustainable Development Goal (SDG) 4: Quality Education**.

## Features

### Authentication
- User registration
- User login
- JWT-based authentication
- Role-based authorization

### Books Management
- Create books
- View books
- Update books
- Delete books
- Search books by title or author

### Borrow Requests
- Submit borrowing requests
- Approve borrowing requests
- Reject borrowing requests
- Track borrowing status
- Calculate fines for overdue books

### Space Bookings
- Create study space bookings
- View bookings
- Cancel bookings
- Manage booking schedules

### Reviews
- Add reviews for books
- View reviews by book
- Rate books from 1 to 5 stars
- Prevent duplicate reviews from the same user

## Technology Stack

### Frontend
- React
- React Router
- JavaScript
- CSS

### Backend
- NestJS
- TypeScript
- Prisma ORM

### Database
- PostgreSQL

### Authentication
- JWT
- Passport.js

### Testing
- Jest
- Supertest

## Schema Design Decisions

The Book model references Genre using a foreign key (`genreId`) instead of embedding genre information directly in the Book model.

This follows relational database design principles used in PostgreSQL. By storing genre information in a separate Genre table and referencing it from the Book table, the design avoids duplicate data, improves consistency, and makes maintenance easier.

For example, if a genre name changes, it only needs to be updated once in the Genre table rather than in every related Book record.

Additional relationships in the system include:

- Users to Borrow Requests (one-to-many)
- Users to Bookings (one-to-many)
- Users to Reviews (one-to-many)
- Books to Borrow Requests (one-to-many)
- Books to Reviews (one-to-many)
- Spaces to Bookings (one-to-many)

## Project Structure

```text
library-management-system
│
├── api
│   ├── src
│   │   ├── auth
│   │   ├── books
│   │   ├── genres
│   │   ├── borrow-requests
│   │   ├── bookings
│   │   ├── reviews
│   │   └── prisma
│
├── src
│   ├── components
│   ├── hooks
│   ├── pages
│   └── services
│
└── README.md
```

## Setup Instructions

### Backend

```bash
cd api
npm install
npm run start:dev
```

### Frontend

```bash
npm install
npm run dev
```

## Testing

Run unit tests:

```bash
npm test
```

Run e2e tests:

```bash
npm run test:e2e
```

## Advanced Feature

The application includes a Review System that allows users to rate and review books. Reviews are linked to both users and books and are displayed on individual book detail pages.

## Screenshots

Add screenshots of:

- Login Page
- Books Page
- Book Details Page
- Borrow Requests Page
- Bookings Page
- Reviews Feature

## Contributors

- Kelvin Muchui Kaimenyi