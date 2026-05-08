# Todo API

A NestJS Todo API with JWT authentication, PostgreSQL persistence, per-user todo ownership, DTO validation, and Swagger docs.

## Features

- User registration and login with hashed passwords
- JWT-protected todo CRUD
- Current-user profile endpoints
- Todo filtering, search, sorting, and pagination
- Swagger UI at `/api-docs`

## Environment

Create a `.env` file in the project root:

```bash
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=todo_app
JWT_SECRET=change-me
JWT_EXPIRES_IN=1d
```

## Setup

```bash
npm install
npm run build
npm run start:dev
```

The API listens on `http://localhost:3000`.

## API

Auth:

- `POST /auth/register`
- `POST /auth/login`

Users:

- `GET /users/me`
- `PUT /users/me`
- `DELETE /users/me`

Todos:

- `POST /todos`
- `GET /todos?status=pending&page=1&limit=5&search=task&sortBy=createdAt&order=DESC`
- `GET /todos/:id`
- `PUT /todos/:id`
- `DELETE /todos/:id`

Protected routes require:

```bash
Authorization: Bearer <access_token>
```

## Checks

```bash
npm run build
npm run lint
npm test
npm run test:e2e
```
