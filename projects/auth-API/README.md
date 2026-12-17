# Authentication API

This project is a Node.js authentication service built with Hapi and PostgreSQL. It provides user registration, login, JWT access and refresh tokens, token refresh, and logout.

## What the Code Does

- Registers users with a unique username and fullname.
- Hashes passwords with bcrypt before storing them.
- Checks login credentials and returns a JWT access token and refresh token.
- Stores refresh tokens in PostgreSQL so they can be checked and revoked.
- Issues a new access token when a valid refresh token is submitted.
- Logs a user out by deleting the submitted refresh token from the database.
- Translates domain and application errors into consistent HTTP error responses.

Usernames may contain only letters, numbers, and underscores, and are limited to 50 characters. Passwords are never returned by the registration endpoint.

## API Endpoints

### Register a user

`POST /users`

Request body:

```json
{
  "username": "sample_user",
  "password": "your-password",
  "fullname": "Sample User"
}
```

Returns `201 Created` with the registered user's `id`, `username`, and `fullname`.

### Log in

`POST /authentications`

Request body:

```json
{
  "username": "sample_user",
  "password": "your-password"
}
```

Returns `201 Created` with `accessToken` and `refreshToken`.

### Refresh an access token

`PUT /authentications`

Request body:

```json
{
  "refreshToken": "<refresh-token>"
}
```

Returns a new `accessToken` if the refresh token is valid and present in the database.

### Log out

`DELETE /authentications`

Request body:

```json
{
  "refreshToken": "<refresh-token>"
}
```

Deletes the refresh token, preventing it from being used again.

## Project Structure

- `src/Interfaces/http/api` defines Hapi routes and HTTP handlers.
- `src/Applications/use_case` implements registration, login, refresh, and logout flows.
- `src/Applications/security` defines password-hashing and token-management interfaces.
- `src/Domains` contains user and authentication entities and repository contracts.
- `src/Infrastructures/repository` implements the PostgreSQL repositories.
- `src/Infrastructures/security` provides bcrypt and JWT implementations.
- `src/Infrastructures/container.js` wires dependencies and use cases together.
- `src/Infrastructures/http/createServer.js` configures the Hapi server and error responses.
- `migrations` creates the `users` and `authentications` tables.
- `src/**/_test` contains unit and integration tests.

## Requirements

- Node.js and npm
- PostgreSQL

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and configure:

```env
PORT=5000

PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=your-password
PGDATABASE=auth_api

ACCESS_TOKEN_KEY=your-access-token-secret
REFRESH_TOKEN_KEY=your-refresh-token-secret
ACCESS_TOKEN_AGE=1800
```

Apply the database migrations:

```bash
npm run migrate up
```

Start the development server:

```bash
npm run start:dev
```

The server uses `localhost` outside production and `0.0.0.0` in production. Its port is set with `PORT`.

## Scripts

```bash
npm start             # Start the API server
npm run start:dev     # Start with Nodemon
npm test              # Run the Jest tests
npm run test:watch    # Run Jest in watch mode with coverage
npm run migrate up    # Apply database migrations
npm run migrate down  # Roll back the latest migration
```

Tests can use a separate `.test.env` file. `npm run migrate:test` runs migrations using that environment file.

## Main Dependencies

- **Hapi**: HTTP server and routing
- **PostgreSQL (`pg`)**: persistent users and refresh-token storage
- **bcrypt**: password hashing and comparison
- **@hapi/jwt**: access and refresh JWT creation and verification
- **instances-container**: dependency injection for repositories and use cases
- **node-pg-migrate**: database schema migrations
- **Jest**: automated tests
