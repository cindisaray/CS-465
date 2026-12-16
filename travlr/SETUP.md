# Travlr Getaways - Module Seven

## Backend Setup

1. Make sure MongoDB is running.
2. Run npm install in the travlr directory.
3. Copy .env.example to .env.
4. Replace the JWT_SECRET placeholder with your own strong random secret.
5. Run npm start.

## Angular Admin Setup

1. Open a separate terminal.
2. Navigate to app_admin.
3. Run npm install.
4. Run npx ng serve.
5. Open http://localhost:4200.

## Authentication

Register a test account using POST /api/register
with a name, email, and password in JSON format.
Then use those credentials to log in to the admin application.
