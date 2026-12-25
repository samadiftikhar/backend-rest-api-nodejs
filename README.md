# Social Feed API

A REST API for a social feed, built with Node.js, Express and MongoDB. It handles accounts, sign-in and image posts for the [Social Feed frontend](https://github.com/samadiftikhar/reeltimefeedapp).

## Features

- Sign-up and login with bcrypt-hashed passwords and JWTs that expire after one hour
- Create, read, update and delete posts, with only the author able to edit or delete
- PNG and JPEG uploads through Multer
- Paginated feed, newest first
- Live updates over Socket.IO when a post is created, edited or deleted
- Request validation and one central error handler

## Built with

Node.js, Express 5, MongoDB, Mongoose, JSON Web Tokens, bcryptjs, express-validator, Multer, Socket.IO

## Run it locally

You need a recent Node.js version (22 or later) and a MongoDB database.

```bash
git clone https://github.com/samadiftikhar/backend-rest-api-nodejs.git
cd backend-rest-api-nodejs
npm install
```

Copy the example settings, then fill in your own values in `.env`:

```bash
cp .env.example .env
```

Then start the server at `http://localhost:8000`:

```bash
npm start
```

## Endpoints

| Method | Path | Description | Token needed |
|---|---|---|---|
| PUT | `/auth/signup` | Create an account | No |
| POST | `/auth/login` | Log in and receive a token | No |
| GET | `/feed/posts?page=1&limit=10` | List posts | Yes |
| GET | `/feed/post/:postId` | Get one post | Yes |
| POST | `/feed/post` | Create a post with an image | Yes |
| PUT | `/feed/post/:postId` | Update your own post | Yes |
| DELETE | `/feed/post/:postId` | Delete your own post | Yes |

Send the token as `Authorization: Bearer <token>`. Creating and updating posts uses `multipart/form-data` with the fields `title`, `content` and `image`.

## Live updates

Connect with a Socket.IO client and pass the login token as `auth: { token }`. The server sends a `posts` event with an `action` of `create`, `update` or `delete`.

## Author

Abdul Samad Iftikhar · [LinkedIn](https://www.linkedin.com/in/abdulsamad-frontend)
