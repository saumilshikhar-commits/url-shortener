# URL Shortener — Backend

A secure URL Shortener REST API built using Node.js, Express.js and MongoDB.

## Features

- Create short URLs with automatically generated codes
- Create custom short codes
- Redirect short URLs to original URLs
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Access token and refresh token rotation
- Token revocation and logout
- URL expiration
- Click tracking and analytics
- User dashboard and URL management
- Pagination and search
- Rate limiting
- Input validation and sanitization
- Centralized error handling
- Security headers using Helmet

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt
- nanoid
- Supertest
- Node.js Test Runner

## Project Structure

```text
BACKEND/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
├── tests/
├── app.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Installation

Clone the repository and enter the backend directory:

```bash
cd BACKEND
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure your MongoDB connection string and generate a secure access token secret.

## Environment Variables

| Variable                | Description               |
| ----------------------- | ------------------------- |
| PORT                    | Backend server port       |
| MONGO_URI               | MongoDB connection string |
| BASE_URL                | Backend base URL          |
| FRONTEND_URL            | Allowed frontend origin   |
| ACCESS_TOKEN_SECRET     | JWT signing secret        |
| ACCESS_TOKEN_EXPIRES_IN | Access token expiry       |

## Run Locally

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

## Run Tests

```bash
npm test
```

The project uses Node.js's built-in test runner and Supertest for automated API testing.

## API Routes

### Authentication

| Method | Endpoint           | Description      |
| ------ | ------------------ | ---------------- |
| POST   | /api/auth/register | Register a user  |
| POST   | /api/auth/login    | Login            |
| POST   | /api/auth/refresh  | Refresh tokens   |
| GET    | /api/auth/me       | Get current user |
| POST   | /api/auth/logout   | Logout           |

### URL Management

| Method | Endpoint                    | Description              |
| ------ | --------------------------- | ------------------------ |
| POST   | /api/create                 | Create short URL         |
| GET    | /api/my-urls                | Get user's URLs          |
| GET    | /api/urls/:shortCode        | Get URL analytics        |
| GET    | /api/urls/:shortCode/clicks | Get click analytics      |
| GET    | /api/dashboard              | Get dashboard statistics |
| DELETE | /api/urls/:shortCode        | Delete a short URL       |

### Public Redirect

```text
GET /:shortCode
```

## Security

- Passwords are hashed before storage.
- Protected routes require authentication.
- Access tokens are verified using JWT.
- Refresh tokens are rotated and stored as hashes.
- Revoked tokens are checked during authentication.
- Rate limiting protects sensitive endpoints.
- Request bodies have a 10KB size limit.
- Helmet provides HTTP security headers.

## License

ISC

```

Save the file.

**Important:** This README documents the backend only. We'll create the main project README after the frontend and deployment are complete.

Reply `done` when saved.

**Progress:** Documentation is underway; deployment preparation and final GitHub review remain afterward.
```
