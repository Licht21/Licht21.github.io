# OpenMusic API - Version 3

OpenMusic API is a RESTful backend for managing songs, albums, users, playlists, and playlist collaborations. Version 3 adds album likes, album cover uploads, playlist export requests, and Redis caching to the authenticated PostgreSQL-backed API.

## What the API Does

- Creates, reads, updates, and deletes albums and songs.
- Searches songs by title and/or performer.
- Registers users and stores passwords as bcrypt hashes.
- Authenticates users with JWT access and refresh tokens.
- Creates playlists and manages their songs.
- Shares playlists with collaborators, with access limited to owners and collaborators.
- Records playlist song additions and removals in an activity history.
- Allows users to like and unlike albums and retrieve album like counts.
- Uploads album cover images to an S3-compatible bucket and saves a signed cover URL on the album.
- Queues playlist export requests in RabbitMQ for asynchronous processing.
- Caches album like counts in Redis and invalidates the cache when likes change.
- Validates API payloads with Joi and formats application errors as JSON.

## API Endpoints

### Albums

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/albums` | Create an album |
| `GET` | `/albums/{id}` | Get an album and its songs |
| `PUT` | `/albums/{id}` | Update an album |
| `DELETE` | `/albums/{id}` | Delete an album |
| `POST` | `/albums/{id}/covers` | Upload an album cover image |
| `POST` | `/albums/{id}/likes` | Like an album (JWT required) |
| `DELETE` | `/albums/{id}/likes` | Remove the current user's album like (JWT required) |
| `GET` | `/albums/{id}/likes` | Get the album's like count |

Album payload:

```json
{
  "name": "Open Album",
  "year": 2024
}
```

Cover images are sent as `multipart/form-data` using the `cover` field. The upload route accepts image content types `image/apng`, `image/avif`, `image/gif`, `image/jpeg`, `image/png`, and `image/webp`, with a maximum payload size of 512,000 bytes. It stores the file in S3 and saves a pre-signed URL on the album; that URL expires after one hour.

### Songs

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/songs` | Create a song |
| `GET` | `/songs` | Get all songs or filter them |
| `GET` | `/songs/{id}` | Get a song by ID |
| `PUT` | `/songs/{id}` | Update a song |
| `DELETE` | `/songs/{id}` | Delete a song |

Song filtering supports partial, case-insensitive `title` and `performer` query parameters, either separately or together:

```text
GET /songs?title=open
GET /songs?performer=artist
GET /songs?title=open&performer=artist
```

`duration` and `albumId` are optional in song payloads.

### Users and Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/users` | Register a user |
| `POST` | `/authentications` | Verify credentials and issue access and refresh tokens |
| `PUT` | `/authentications` | Exchange a valid refresh token for an access token |
| `DELETE` | `/authentications` | Revoke a refresh token |

Use the access token to call protected routes:

```text
Authorization: Bearer <accessToken>
```

### Playlists and Collaborations

All playlist and collaboration endpoints below require JWT authentication.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/playlists` | Create a playlist |
| `GET` | `/playlists` | List playlists owned by or shared with the user |
| `DELETE` | `/playlists/{id}` | Delete an owned playlist |
| `POST` | `/playlists/{id}/songs` | Add a song to a playlist |
| `GET` | `/playlists/{id}/songs` | Get playlist details and songs |
| `DELETE` | `/playlists/{id}/songs` | Remove a song from a playlist |
| `GET` | `/playlists/{id}/activities` | Get song add/remove activity history |
| `POST` | `/collaborations` | Add a collaborator to an owned playlist |
| `DELETE` | `/collaborations` | Remove a collaborator from an owned playlist |

### Playlist Export

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/export/playlists/{playlistId}` | Queue an export request for an accessible playlist (JWT required) |

The export request body contains a `targetEmail`. The API publishes the request to the durable RabbitMQ queue `export:playlist`; a separate consumer is needed to process the queued export.

## How It Is Organized

- `src/server.js` configures Hapi, JWT authentication, services, plugins, and common error handling.
- `src/api` contains route definitions and request handlers grouped by API feature.
- `src/services/postgres` implements PostgreSQL access and application data operations.
- `src/services/redis` caches album like counts.
- `src/services/S3` stores album cover images and generates pre-signed download URLs.
- `src/services/rabbitmq` publishes playlist export messages.
- `src/validator` defines and applies Joi request validation.
- `src/tokenize` creates and verifies JWT tokens.
- `migrations` creates and updates the PostgreSQL tables, including users, albums, songs, playlists, collaborations, activity records, refresh tokens, and album likes.

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file and configure the application and connected services:

```env
HOST=localhost
PORT=5000

PGHOST=localhost
PGPORT=5432
PGDATABASE=openmusic
PGUSER=postgres
PGPASSWORD=your-password

ACCESS_TOKEN_KEY=your-access-token-key
REFRESH_TOKEN_KEY=your-refresh-token-key
ACCESS_TOKEN_AGE=1800

REDIS_SERVER=localhost
RABBITMQ_SERVER=amqp://localhost

AWS_BUCKET_NAME=your-bucket
AWS_REGION=your-region
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
```

Apply the database migrations:

```bash
npm run migrate up
```

Start the server in development mode:

```bash
npm run start:dev
```

Or run it directly:

```bash
npm start
```

## Available Scripts

- `npm start` starts the API server.
- `npm run start:dev` starts the server with Nodemon.
- `npm run migrate up` applies database migrations.
- `npm run migrate down` rolls back the latest migration.
- `npm run lint` runs ESLint with automatic fixes enabled.

## Main Dependencies

- **Hapi** and **@hapi/jwt**: HTTP server, routing, and JWT authentication.
- **PostgreSQL (`pg`)**: persistent application data.
- **bcrypt**: password hashing.
- **Joi**: request validation.
- **Redis**: caching album like counts.
- **RabbitMQ (`amqplib`)**: asynchronous playlist export requests.
- **AWS SDK for JavaScript**: album cover storage and signed URLs.
- **node-pg-migrate**: database schema migrations.
