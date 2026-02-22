# Backend Project Overview

This is a Node.js and Express backend application written in TypeScript. It currently provides user authentication features (Signup and Login) and is structured to handle expense management.

## Tech Stack

*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Language:** TypeScript
*   **Database:** MongoDB (using Mongoose ODM)
*   **Authentication:** JSON Web Tokens (JWT) & bcryptjs for password hashing
*   **Validation:** Joi (for request body validation)

## Project Structure

*   **`src/server.ts`**: The main entry point of the application. It sets up the Express server, middleware (CORS, body-parser), connects to the database, and registers routes.
*   **`src/dbconnect/db.ts`**: Handles the connection to the MongoDB database using Mongoose.
*   **`src/models/usermodel.ts`**: Defines the Mongoose schema and model for a User. A user has a `name`, `email`, `password`, and an array of `expense` items (each with `text`, `amount`, and `createdat`).
*   **`src/routes/authroutes.ts`**: Defines the API routes for authentication (`/auth/login` and `/auth/signup`).
*   **`src/controller/authcontroller.ts`**: Contains the core logic for user registration and login.
    *   `signup`: Validates if a user exists, hashes the password, and creates a new user in the database.
    *   `login`: Verifies user credentials, checks the hashed password, and generates a JWT token for session management.
*   **`src/middlewares/authvalidation.ts`**: Express middleware that uses Joi to validate the request body before it reaches the controllers. It ensures the email, password, and name follow specific constraints.
*   **`src/controller/expensecontroller.ts`**: Currently an empty file, reserved for future expense management logic.

## Setup & Running Locally

### 1. Prerequisites
Ensure you have Node.js and npm installed.

### 2. Environment Variables
You need to set up a `.env` file in the root directory with the following variables:
```env
PORT=8080
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### 3. Installation
Install the project dependencies:
```bash
npm install
```

### 4. Running the Application
The project uses `nodemon` and `tsc` for compilation and hot-reloading. 

To build the TypeScript code into JavaScript:
```bash
npm run build
```

To start the server (which will also build the code first):
```bash
npm start
```
The server will typically start on `http://localhost:8080`.

## API Endpoints

### Authentication (`/auth`)
*   **POST `/auth/signup`**
    *   **Description:** Register a new user.
    *   **Body:** `{ "name": "John Doe", "email": "john@example.com", "password": "securepassword123" }`
*   **POST `/auth/login`**
    *   **Description:** Authenticate an existing user and receive a JWT.
    *   **Body:** `{ "email": "john@example.com", "password": "securepassword123" }`
    *   **Response:** Returns a success message, user info, and the `jwtToken`.

## Future Work
*   Implement the logic in `expensecontroller.ts` to manage user expenses (add, retrieve, delete) utilizing the embedded `expense` array in the `userModel`.
