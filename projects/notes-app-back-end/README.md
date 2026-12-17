# Notes App Backend

This project is a RESTful API for creating and managing notes. It is built with JavaScript and Node.js using Hapi as the HTTP server framework.

## Features

- Create a note
- Retrieve all notes
- Retrieve a note by ID
- Update an existing note
- Delete a note

Notes are stored in memory in `src/notes.js`. Every note has an `id`, `title`, `tags`, `body`, `createdAt`, and `updatedAt` field. Data is not persisted and is cleared when the server stops.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/notes` | Creates a note |
| `GET` | `/notes` | Returns all notes |
| `GET` | `/notes/{id}` | Returns a note by ID |
| `PUT` | `/notes/{id}` | Updates a note by ID |
| `DELETE` | `/notes/{id}` | Deletes a note by ID |

### Create or update a note

Send a JSON request body with the following fields:

```json
{
  "title": "My note",
  "tags": ["personal", "important"],
  "body": "Note content"
}
```

IDs are generated with `nanoid`. The server enables CORS for all origins.

## Installation and Running

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run start:dev
```

The API runs at `http://localhost:8080` in development mode.

## OpenAPI Documentation

The complete API specification follows the OpenAPI 3.0 standard and is available in [openapi.json](./openapi.json). It can be imported into Swagger UI, Swagger Editor, Postman, or another OpenAPI-compatible tool.

## Tools

- **@hapi/hapi**: creates the RESTful API and handles HTTP requests
- **nanoid**: generates unique note IDs
- **nodemon**: restarts the development server when source files change
- **ESLint**: checks JavaScript code style

Run the linter with:

```bash
npm run lint
```
