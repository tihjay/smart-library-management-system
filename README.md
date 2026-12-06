# Smart Library Management System

## Overview

The Smart Library Management System is a full-stack web application designed to support the management of library resources, users, borrowing requests, book reviews, genres, and study-space bookings.

The project aims to make access to educational resources easier and more organized. It also aligns with **United Nations Sustainable Development Goal (SDG) 4: Quality Education**.

## Features

### Authentication

- User registration
- User login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based authorization
- Persistent user accounts stored in PostgreSQL

### Book Management

- Create books
- View books
- View individual book details
- Update books
- Delete books
- Search books by title or author
- Organize books by genre
- Track ISBN and total number of copies

### Genres

- Create genres
- View genres
- Update genres
- Delete genres
- Link books to genres using a foreign key

### Borrow Requests

- Authenticated users can submit borrowing requests
- Borrow requests are linked to the logged-in user
- Borrow requests are linked to individual books
- New requests begin with a `PENDING` status
- Librarian roles can view borrowing requests
- Borrow request statuses can be updated
- The backend includes overdue fine-calculation logic

### Reviews

- Authenticated users can review books
- Rate books from 1 to 5
- Add comments to reviews
- View reviews for an individual book
- Reviews are linked to the authenticated user
- Reviews are linked to individual books
- Duplicate reviews from the same user for the same book are prevented at the database level

### Space Bookings

The backend includes models and endpoints for study-space bookings. The project preserves this functionality, although the space-booking frontend was not the main focus of the final integration work.

## Technology Stack

### Frontend

- React
- Vite
- React Router
- JavaScript
- Axios
- Fetch API

### Backend

- NestJS
- TypeScript
- Prisma ORM
- REST API

### Database

- PostgreSQL

### Authentication

- JSON Web Tokens (JWT)
- Passport.js
- bcrypt

### Testing

- Jest
- Supertest

## Architecture

The application is separated into two main parts:

- `api` contains the NestJS backend and Prisma database configuration.
- `client` contains the React/Vite frontend.

The frontend communicates with the backend through REST API requests.

During local development:

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`

## Database Design

The application uses PostgreSQL with Prisma ORM.

### User

Stores registered users.

Important fields include:

- `id`
- `email`
- `password`
- `role`

Users can have multiple:

- Borrow requests
- Bookings
- Reviews

### Genre

Stores book categories.

Important fields include:

- `id`
- `name`

A genre can contain multiple books.

### Book

Stores library books.

Important fields include:

- `id`
- `title`
- `author`
- `isbn`
- `totalCopies`
- `genreId`

The `genreId` field references the Genre table.

### BorrowRequest

Stores requests from users who want to borrow books.

Important fields include:

- `userId`
- `bookId`
- `status`
- `requestedAt`
- `approvedAt`
- `dueDate`
- `returnedAt`
- `fineAmount`

Borrow request statuses include:

- `PENDING`
- `APPROVED`
- `BORROWED`
- `RETURNED`
- `REJECTED`

### Review

Stores book reviews.

Important fields include:

- `rating`
- `comment`
- `userId`
- `bookId`
- `createdAt`

A user can submit only one review for a particular book.

### Space

Represents a study space that can be booked.

Important fields include:

- `id`
- `name`
- `capacity`

### Booking

Stores study-space bookings.

Important fields include:

- `userId`
- `spaceId`
- `startTime`
- `endTime`
- `status`

## Schema Design Decisions

The `Book` model references `Genre` using a foreign key (`genreId`) instead of storing the genre name directly inside every book record.

This reduces duplicated genre data and helps maintain consistency.

For example, if a genre name changes, the genre record can be updated without changing every related book.

The main relationships include:

- User to BorrowRequest: one-to-many
- User to Booking: one-to-many
- User to Review: one-to-many
- Genre to Book: one-to-many
- Book to BorrowRequest: one-to-many
- Book to Review: one-to-many
- Space to Booking: one-to-many

Reviews also use a unique constraint on `userId` and `bookId` to prevent the same user from reviewing the same book more than once.

## Project Structure

```text
smart-library-management-system
|
|-- api
|   |-- prisma
|   |   |-- migrations
|   |   `-- schema.prisma
|   |
|   |-- src
|   |   |-- auth
|   |   |-- books
|   |   |-- genres
|   |   |-- borrow-requests
|   |   |-- bookings
|   |   |-- reviews
|   |   `-- prisma
|   |
|   |-- test
|   `-- package.json
|
|-- client
|   |-- src
|   |   |-- components
|   |   |-- context
|   |   |-- hooks
|   |   |-- pages
|   |   `-- services
|   |
|   |-- index.html
|   `-- package.json
|
|-- docs
|-- README.md
|-- DEPLOYMENT.md
|-- CONTRIBUTIONS.md
`-- .gitignore