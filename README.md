# TODO API

A small Express-based Task API with in-memory data storage and Swagger UI documentation. It includes a root endpoint, a health check, and full CRUD routes for tasks.

## Install & Run

```bash
npm install && node index.js
```

Then open:

- API root: http://localhost:3000/
- Swagger UI: http://localhost:3000/docs

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Returns the API name, version, and listed endpoints. |
| GET | `/health` | Returns a simple health check response. |
| GET | `/tasks` | Returns all tasks. |
| GET | `/tasks/:id` | Returns one task by id. |
| POST | `/tasks` | Creates a new task. |
| PUT | `/tasks/:id` | Updates a task by id. |
| DELETE | `/tasks/:id` | Deletes a task by id. |

## Example curl output

```bash
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 116
ETag: W/"74-0Pn+G4S4CwNrFH9X5ysobOefSfw"
Date: Sat, 25 Jul 2026 08:20:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"title":"title1","done":true},{"id":2,"title":"title2","done":false},{"id":3,"title":"title3","done":true}]
```

## Swagger Screenshot

![Swagger UI screenshot](swagger-ui.png)
