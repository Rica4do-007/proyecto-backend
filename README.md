# DrillUp

DrillUp is a full-stack sports-training web application. Athletes watch coach-led drills, build their own training routines and schedule them on a calendar.

**Live application:** https://drillup.onrender.com
(The free hosting plan sleeps when idle; the first visit can take up to a minute.)

## Features

- Account registration and login with JSON Web Tokens
- Protected pages: Activity, Creating Routine and Account Settings
- Full CRUD on routines: create, list, favourite and schedule (update), delete
- Video library with 15 drills, filtered by sport and type, played from YouTube
- Monthly calendar to schedule routines
- Services catalogue with a selection box
- Responsive single-page interface

## Technologies

Node.js 22, Express 5, MongoDB Atlas with Mongoose 9, JSON Web Tokens (jsonwebtoken), bcryptjs, validator, cors, dotenv. Front end in plain HTML, CSS and JavaScript. Deployed on Render.

## Run it locally

1. Install Node.js 22 and MongoDB (or create a free MongoDB Atlas cluster).
2. Clone the repository and install the dependencies:

   ```
   git clone https://github.com/Rica4do-007/proyecto-backend.git
   cd proyecto-backend
   npm install
   ```

3. Create a `.env` file in the project root:

   ```
   MONGO_URI=mongodb://localhost:27017/task_manager
   JWT_SECRET=change-me-to-a-long-random-string
   PORT=3000
   ```

4. Load the video library into the database, then start the server:

   ```
   npm run seed
   npm run dev
   ```

5. Open http://localhost:3000

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGO_URI` | yes | MongoDB connection string, including the database name |
| `JWT_SECRET` | yes | Secret that signs and verifies tokens |
| `PORT` | no | HTTP port; defaults to 3000 |

Never commit the `.env` file.

## Project structure

```
app.js                 Express server entry point
src/
  config/db.js         MongoDB connection
  controllers/         Request handlers (auth, tasks, videos)
  middlewares/         authMiddleware: verifies the JWT
  models/              Mongoose schemas: users, tasks, videos
  routes/              Route definitions
seed/                  Script that loads the video library
public/                Front end: pages, css, js, images, logo
```

## API summary

| Method | Route | Description | Token |
| --- | --- | --- | --- |
| POST | `/app/auth/register` | Create an account | no |
| POST | `/app/auth/login` | Log in and receive a token | no |
| GET, PUT, DELETE | `/app/auth/me` | Read, update or delete the account | yes |
| GET, POST | `/app/tasks` | List or create the user's routines | yes |
| PUT, DELETE | `/app/tasks/:id` | Update or delete one routine | yes |
| GET | `/app/videos` | List videos, optional `?sport=` and `?category=` | no |
| GET | `/app/health` | Server status | no |

## Documentation

The final report, the User Manual and the Technical Documentation are delivered with the project.
