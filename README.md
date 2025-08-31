# NestJS Task Management Application

This is a NestJS application for managing tasks. It provides a RESTful API to create, retrieve, update, and delete tasks, along with features such as authentication, logging, caching, and metrics monitoring.

## Features

- **CRUD Operations**: Manage tasks with endpoints to create, read, update, and delete tasks.
- **Task Status**: Mark tasks as completed or pending.
- **Task Counter**: Get a count of completed and pending tasks.
- **JWT Authentication**: Secure API endpoints with JWT-based authentication.
- **Logging**: Full-featured logging system with file-based and MongoDB logging.
- **Caching**: Cache responses for the most accessed endpoints using Redis.
- **Rate Limiting**: Protect API endpoints from excessive requests.
- **Input Validation**: Use DTOs for validating input data.
- **API Documentation**: Automatically generated API documentation using Swagger.
- **Testing**: Unit and integration tests with at least 100% coverage.
- **Metrics Monitoring**: Monitor API performance with a dedicated metrics endpoint.
- **Pagination**: Support for pagination on the tasks retrieval endpoint.

## Technologies Used

- **NestJS**: Framework for building efficient and scalable server-side applications.
- **TypeScript**: A superset of JavaScript that adds static types.
- **MySQL**: Relational database for data persistence.
- **Redis**: In-memory data structure store for caching.
- **MongoDB**: NoSQL database for logging.
- **Docker**: Containerization for easy deployment.

## Project Structure

```
nestjs-task-app
├── src
│   ├── app.module.ts
│   ├── main.ts
│   ├── tasks
│   │   ├── tasks.controller.ts
│   │   ├── tasks.service.ts
│   │   ├── tasks.module.ts
│   │   ├── dto
│   │   │   ├── create-task.dto.ts
│   │   │   └── update-task.dto.ts
│   │   └── entities
│   │       └── task.entity.ts
│   ├── users
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── users.module.ts
│   │   ├── dto
│   │   │   └── user.dto.ts
│   │   └── entities
│   │       └── user.entity.ts
│   ├── auth
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── guards
│   │   │   └── jwt-auth.guard.ts
│   │   └── dto
│   │       ├── login.dto.ts
│   │       └── register.dto.ts
│   └── logging
       ├── logging.module.ts
       └── logging.service.ts
├── test
│   ├── tasks
│   │   ├── tasks.controller.spec.ts
│   │   ├── tasks.service.spec.ts
│   │   └── entities
│   │       └── task.entity.spec.ts
│   ├── users
│   │   ├── users.controller.spec.ts
│   │   └── users.service.spec.ts
│   └── auth
│       ├── auth.controller.spec.ts
│       └── auth.service.spec.ts
├── docker-compose.yml
├── Dockerfile
├── .env
├── .env.example
├── .eslintrc.js
├── .prettierrc
├── jest.config.js
├── nest-cli.json
├── package.json
├── tsconfig.build.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- MySQL
- Docker (for containerization)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd nestjs-task-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in the required values.

4. Build the application:
   ```
   npm run build
   ```

5. Run the application:
   ```
   npm run start:dev
   ```

### Docker

To run the application using Docker, use the following command:
```
docker-compose up --build
```

### API Endpoints

#### Authentication
- **POST /auth/register**: Register a new user
- **POST /auth/login**: Login and get access token


#### Tasks
- **POST /tasks**: Create a new task
- **GET /tasks**: Retrieve all tasks (filter by status)
- **GET /tasks/:id**: Retrieve a specific task by ID
- **PUT /tasks/:id**: Update an existing task
- **DELETE /tasks/:id**: Delete a task by ID

### API Usage Examples

#### Authentication

1. Register a new user:
```bash
curl -X POST http://localhost:3000/auth/register \
-H "Content-Type: application/json" \
-d '{
  "email": "user@example.com",
  "password": "password123",
  "username": "testuser"
}'
```
Response:
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "testuser"
}
```

2. Login:
```bash
curl -X POST http://localhost:3000/auth/login \
-H "Content-Type: application/json" \
-d '{
  "email": "user@example.com",
  "password": "password123"
}'
```
Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Tasks

1. Create a new task (requires authentication):
```bash
curl -X POST http://localhost:3000/tasks \
-H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "title": "Complete README",
  "description": "Update project documentation"
}'
```
Response:
```json
{
  "id": 1,
  "title": "Complete README",
  "description": "Update project documentation",
  "isCompleted": false,
  "createdAt": "2025-08-31T20:00:00.000Z",
  "updatedAt": "2025-08-31T20:00:00.000Z"
}
```

2. Get all tasks:
```bash
curl -X GET http://localhost:3000/tasks \
-H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```
Response:
```json
[
  {
    "id": 1,
    "title": "Complete README",
    "description": "Update project documentation",
    "isCompleted": false,
    "createdAt": "2025-08-31T20:00:00.000Z",
    "updatedAt": "2025-08-31T20:00:00.000Z"
  }
]
```

3. Update a task:
```bash
curl -X PUT http://localhost:3000/tasks/1 \
-H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "isCompleted": true
}'
```
Response:
```json
{
  "id": 1,
  "title": "Complete README",
  "description": "Update project documentation",
  "isCompleted": true,
  "createdAt": "2025-08-31T20:00:00.000Z",
  "updatedAt": "2025-08-31T20:00:00.000Z"
}
```

4. Delete a task:
```bash
curl -X DELETE http://localhost:3000/tasks/1 \
-H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Testing

Run unit tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:cov
```

View coverage report:
```bash
open coverage/lcov-report/index.html
```

### License

This project is licensed under the MIT License.