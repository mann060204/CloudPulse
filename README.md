# CloudPulse

A small MERN starter for a cloud infrastructure monitoring dashboard. The client is React with Vite, and the API is Express with an optional MongoDB connection through Mongoose.

## Requirements

- Node.js 18 or newer and npm
- MongoDB is optional. The API and its health check run when MongoDB is unavailable.

## Setup

Install dependencies from the repository root:

```sh
npm install --prefix client
npm install --prefix server
```

Copy `.env.example` to `server/.env` and set `MONGODB_URI` if you want the API to connect to MongoDB. Leave it unset to run without a database. Environment files are ignored by Git.

## Run locally

Start the API in one terminal:

```sh
npm start --prefix server
```

Start the Vite client in another terminal:

```sh
npm run dev --prefix client
```

Open the local URL printed by Vite. In development, Vite proxies `/api` requests to the API on port 5000.

## Health endpoint

`GET http://127.0.0.1:5000/api/health` returns a JSON response with the API status, current timestamp, and Mongoose connection state. The endpoint remains available if MongoDB is not configured or cannot be reached. Unknown API paths return a JSON 404 response.

## Build

Create a production client build with:

```sh
npm run build --prefix client
```

## Dependencies

- **Client:** React renders the interface, Vite provides the development server and production bundler, and the React Vite plugin enables JSX support.
- **Server:** Express serves the API, Mongoose provides MongoDB connectivity and connection state, and dotenv loads local environment settings.
