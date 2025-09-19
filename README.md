# GLOB-SECURITY

Microservice for Quick Report (Globales' course project) focused on **User Authentication**.

---

## Tech Stack

- **Node.js** + **TypeScript**
- **Express 5**
- **PostgreSQL** (pg Pool)
- **Validation**: express-validator
- **Authentication**: bcrypt (hashing), custom JWT utility
- **Email**: Nodemailer (Gmail)
- **Containerization**: Fully integrated with Docker Compose

---

## Project Structure

```text
src/
  app.ts                # Express app and route mounting
  server.ts             # HTTP server bootstrap
  constants.ts          # Enums, messages, validation rules
  config/
    DatabaseConfig.ts   # pg Pool configured from env
    EmailConfig.ts      # nodemailer transporter from env
  controllers/
    UserController.ts
    RecoverPasswordController.ts
  routes/
    UserRoutes.ts
    RecoverPasswordRoutes.ts
  middlewares/
    InputValidation.ts 
  repository/
    UserRepository.ts
    PaymentInfoRepository.ts
    RecoverPasswordRepository.ts
  schemas/
    User.ts
    PaymentInfo.ts
    RecoverPassword.ts
  utils/
    auth.ts             # hash/compare password
    jwt.ts              # sign JWT
    sanitizeUser.ts     # strips sensitive fields
    token.ts            # generate numeric OTP
```

---

## Setup & Configuration

### 1. Prerequisites

- Node.js 20+
- Yarn or npm
- (Optional) Docker + Docker Compose

### 2. Environment Variables

Create a `.env` file at the project root:

```env
# Server
PORT=3000
BASE_URL_API=/api

# Database
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=GLOB_DB
DB_HOST=localhost
DB_PORT=5432

# Auth/JWT
JWT_SECRET=replace_me_with_a_long_random_secret
JWT_EXPIRES_IN=1d

# Email 
GOOGLE_APP_EMAIL=youremail@gmail.com
GOOGLE_APP_PASSWORD=your_app_password

# Frontend client (used in recovery email template)
CLIENT_URL=http://localhost:5173
```

### 3. Local Development

```bash
# Install dependencies
npm install
# or
yarn install

# Run in dev mode (ts-node + nodemon)
npm run dev
# or
yarn dev
```

### 4. Production Build

```bash
npm run build
npm start
```

---

## Docker & Compose Integration

This service is designed to run as part of the **Docker Compose stack** with other services like PostgreSQL and pgAdmin.

### Dockerfile (Production)

```dockerfile
FROM node:22.12

RUN mkdir -p /home/app
WORKDIR /home/app

COPY . .
RUN npm install && npm run build

EXPOSE 3000

WORKDIR /home/app/dist
CMD ["node", "server.js"]
```

### Docker Compose (Full Stack)
This is just an example of how this service would work on a compose context.

```yaml
services:
  GLOB-DB:
    image: postgres:17.6
    volumes:
      - db-data:/var/lib/postgresql
    env_file:
      - .env
    expose:
      - 5432

  GLOB-ADMIN-DB:
    image: dpage/pgadmin4
    volumes:
      - admin-db:/var/lib/pgadmin
    env_file:
      - .env
    ports:
      - "8080:8080"

  glob-security:
    build: ./GLOB-SECURITY
    env_file:
      - .env
    ports:
      - "3000:3000"
    depends_on:
      - GLOB-DB
    restart: always
    develop:
      watch:
        - action: sync+restart
          path: ./GLOB-SECURITY
          target: /home/app

volumes:
  db-data:
  admin-db:
```

Run the full stack:

```bash
docker compose up --build
```

- Builds and runs **glob-security**
- Spins up **PostgreSQL** and **pgAdmin**
- Connects all services on the same network
- Enables **hot reload** in development (`sync+restart`)

---

## 🌐 API Overview

Base path: `{BASE_URL_API}` (default: `/api`)

### Main Endpoints

| Method | Path | Description |
|-------|------|-------------|
| GET | `/users` | Get users with optional filters |
| POST | `/users` | Create user (with optional payment info) |
| PUT | `/users/:id` | Update user (with payment info upsert) |
| DELETE | `/users/:id` | Soft delete / deactivate user |
| POST | `/users/login` | Login and receive JWT |
| POST | `/recoverPassword` | Request OTP and email link |
| POST | `/recoverPassword/validate` | Validate OTP |

> **Notes:**
> - `express-validator` ensures input validation on create, update, login, and recovery endpoints.
> - Passwords are securely hashed using bcrypt.
> - API responses return sanitized user objects (no password fields).

---

## 🧰 Troubleshooting

- **Database connection issues** → Verify `DB_HOST`, `DB_PORT`, and PostgreSQL is running.
- **Emails not being sent** → Check `GOOGLE_APP_EMAIL` + `GOOGLE_APP_PASSWORD` (use Google App Passwords).
- **JWT token invalid** → Ensure `JWT_SECRET` matches between client/server and token is not expired.

