# NestJS Authentication Boilerplate

A simple NestJS authentication boilerplate with signup/login, role-based access control, and MongoDB integration.

## Features

- User signup and login
- JWT authentication
- Role-based access control (Admin/User)
- MongoDB integration with Mongoose
- Password hashing with bcrypt
- Input validation
- TypeScript support

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
```bash
cp .env.example .env
```
Edit `.env` with your MongoDB connection string and JWT secret.

3. **Start MongoDB** (if running locally):
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo

# Or install MongoDB locally
```

4. **Run the application:**
```bash
# Development
npm run start:dev

# Production
npm run start:prod
```

## API Endpoints

### Authentication

**POST /auth/signup**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "user"
}
```

**POST /auth/login**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**GET /auth/profile** (Protected)
- Requires: Bearer token
- Returns: User profile

**GET /auth/admin-only** (Admin only)
- Requires: Bearer token + Admin role
- Returns: Admin-only data

## Usage Examples

### 1. Create a user
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123",
    "name": "Admin User",
    "role": "admin"
  }'
```

### 2. Login
```bash
curl -X GET http://localhost:3000/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Project Structure

```
src/
├── auth/
│   ├── auth.controller.ts    # Auth endpoints
│   ├── auth.service.ts       # Auth business logic
│   ├── auth.module.ts        # Auth module
│   ├── jwt.strategy.ts       # JWT strategy
│   ├── roles.guard.ts        # Role-based guard
│   └── roles.decorator.ts    # Roles decorator
├── dto/
│   └── auth.dto.ts          # Data transfer objects
├── schemas/
│   └── user.schema.ts       # User MongoDB schema
├── app.module.ts            # Main app module
└── main.ts                  # Application entry point
```

## Environment Variables

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `PORT`: Server port (default: 3000)

## Roles

- `admin`: Full access to all endpoints
- `user`: Standard user access (default)

Use the `@Roles()` decorator and `RolesGuard` to protect endpoints by role.