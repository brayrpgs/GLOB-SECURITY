# GLOB-SECURITY

Microservice for Quick Report (Globales' course project) focused on User Auth.

## Tech Stack
- **Node.js** + **TypeScript**
- **Express 5**
- **PostgreSQL** (pg Pool)
- **Validation**: express-validator
- **Auth**: bcrypt (hash), custom JWT util
- **Email**: Nodemailer (Gmail)
- **Docker**: ready-to-build image

## Project Structure
```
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
 
## Getting Started

### Prerequisites
- Node.js 20+
- Yarn or npm
- (Optional) Docker

### Environment Variables
Create a `.env` at the root and set corresponding values. This is an example:

```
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

### Install & Run (Dev)
```bash
# install
npm i
# or
yarn install

# dev (ts-node + nodemon)
npm run dev
# or
yarn dev
```

### Build & Run (Prod)
```bash
npm run build
npm start
```

### Docker
```bash
# build image
docker build -t glob-security:latest .

# run container
docker run --env-file .env -p 3000:33000 glob-security:latest
```

## API Overview
The service exposes REST endpoints under `{BASE_URL_API}` (default `/api`). 
See full OpenAPI spec in [`docs/openapi.yaml`](docs/openapi.yaml).
You can also test this API when running on /docs.

### Base Paths
- `GET /api/users` — query users by filters
- `POST /api/users` — create user (optional payment info)
- `PUT /api/users/:id` — update user (optional payment info upsert)
- `DELETE /api/users/:id` — soft-delete / deactivate user
- `POST /api/users/login` — login, returns JWT
- `POST /api/recoverPassword` — request OTP and email link
- `POST /api/recoverPassword/validate` — validate OTP
> Notes:
> - `express-validator` runs on create/update/login/recover endpoints and returns 400 with `errors[]` when invalid.
> - Passwords are hashed with bcrypt before persistence.
> - Responses generally return sanitized user objects (no hashed password).

## Troubleshooting
- **DB connection error**: verify `DB_HOST`, `DB_PORT`, credentials, and that PostgreSQL is reachable from the container/host.
- **Emails not sent**: ensure `GOOGLE_APP_EMAIL/GOOGLE_APP_PASSWORD` are configured (use App Passwords).
- **JWT invalid**: check `JWT_SECRET` and token expiry.
