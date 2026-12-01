# Mongoose Demo - User Management System

## Aim
To implement and understand MongoDB Object Data Modeling (ODM) in a Node.js/Express application using Mongoose, featuring schema definitions, document validation, error handling, and CRUD operations.

## Student Information
- **Name:** Garvit Maheshwari
- **SAP ID:** 590012802

## Technologies Used
- Node.js
- Express.js
- MongoDB & Mongoose
- dotenv

## Requirements
- Node.js 18 or later and npm
- MongoDB running locally or a MongoDB connection URI
- A modern web browser and terminal
- Dependencies from `package.json`

## Files
- `Server.js` — Main application file containing MongoDB connection logic, Mongoose User Schema and Model, and Express routes.
- `package.json` — Project dependencies and run scripts.

## Schema Definition
The `User` schema defines:
- `username`: String, required, unique
- `email`: String, required, unique
- `password`: String, required
- `createdAt`: Date, default `Date.now`

## API Endpoints & Routes
- `GET /` — Renders an interactive web interface with signup, login, and user listing forms.
- `POST /signup` — Validates and creates a new user document in MongoDB.
- `POST /login` — Validates credentials against existing MongoDB user records.
- `GET /users` — Retrieves and displays all registered users (passwords excluded).

## How to Run

1. Navigate to the directory:
   ```bash
   cd lab/mongoose-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure MongoDB connection:
   Create a `.env` file or export `MONGODB_URI`:
   ```bash
   # Optional: Defaults to local mongodb://127.0.0.1:27017/userManagement
   MONGODB_URI=your_mongodb_connection_string
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. Visit `http://localhost:3000/` in your browser.

## Steps to Perform
1. Start MongoDB and configure `MONGODB_URI` if the default local database is not used.
2. Start the Express server and open the home page.
3. Submit the signup form with a new username, email, and password.
4. Try submitting the same username or email again and observe validation or duplicate-key handling.
5. Use the login form with matching and non-matching credentials.
6. View the user list and confirm password fields are excluded from the displayed results.
7. Stop the server with `Ctrl+C` when finished.

## Learning Outcome
Gained practical understanding of connecting Node.js applications to MongoDB via Mongoose, defining strongly-typed schemas with built-in validation, handling duplicate key errors, and executing asynchronous database queries with `async/await`.
