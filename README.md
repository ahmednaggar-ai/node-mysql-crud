# MySQL2 REST API (Users & Posts)

A simple REST API built with **Node.js**, **Express**, and **MySQL2** using raw SQL queries and modular routes/controllers.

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
