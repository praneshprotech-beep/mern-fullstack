# Front-end

## Local development

Copy `.env.example` to `.env.local` and set `VITE_API_URL` to the backend origin.
For local development, the default is `http://localhost:5000`.

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

## Deployment

Set `VITE_API_URL` in the frontend hosting provider to the backend's public origin,
without a trailing slash or `/api` suffix, then redeploy the frontend. The backend
must allow the deployed frontend origin through its `CLIENT_URL` setting for API
and Socket.IO requests.
