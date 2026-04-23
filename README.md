# MySQL2 REST API (Users & Posts)

A simple REST API built with Node.js, Express, and MySQL2 using raw SQL queries and modular routes/controllers.

## Features

- Users module:
  - Create user
  - Get all users
  - Get user by id
  - Update user
  - Delete user
- Posts module:
  - Create post (with user existence check)
  - Get all posts (joined with user info)
  - Get post by id (joined with user info)
  - Update post
  - Delete post

## Tech Stack

- Node.js (ES Modules)
- Express
- MySQL2
- Nodemon (dev server)

## Project Structure

```bash
src/
  app.controller.js
  main.js
  database/
    connection.js
  modules/
    users/
      user.service.js
      users.controller.js
      users.route.js
    posts/
      posts.service.js
      posts.controller.js
      posts.route.js
```

## Prerequisites

- Node.js (v18+ recommended)
- MySQL Server running locally
- A MySQL database named: `mysql2`

## Database Setup

Create database and basic tables:

```sql
CREATE DATABASE IF NOT EXISTS mysql2;
USE mysql2;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  age INT NOT NULL
);

CREATE TABLE IF NOT EXISTS posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  userId INT NOT NULL,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

## Installation

```bash
npm install
```

## Run the Project

```bash
npm run dev
```

Server runs on:

- `http://localhost:3000`

## API Base URL

- `http://localhost:3000/api`

## Endpoints

### Users

- `GET /api/users` - get all users
- `GET /api/users/:id` - get one user
- `POST /api/users` - create user
- `PUT /api/users/:id` - update user
- `DELETE /api/users/:id` - delete user

#### Create User Body

```json
{
  "name": "Mario",
  "email": "mario@test.com",
  "age": 22
}
```

### Posts

- `GET /api/posts` - get all posts (with user info)
- `GET /api/posts/:id` - get one post (with user info)
- `POST /api/posts` - create post
- `PUT /api/posts/:id` - update post
- `DELETE /api/posts/:id` - delete post

#### Create Post Body

```json
{
  "title": "My first post",
  "content": "Hello from mysql2 project",
  "userId": 1
}
```

## Root Test Route

- `GET /` runs `SELECT 1 + 1 AS RESULT` to verify DB connection.

## Notes

- SQL placeholders (`?`) are used in core queries to reduce SQL injection risks.
- Update DB credentials in `src/database/connection.js` to match your local setup.

## Author

- Ahmed ALnaggar
