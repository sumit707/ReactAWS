# Sample React App (Vite)

Minimal Vite + React sample app.

Install dependencies and start dev server:

```bash
npm install
npm run dev
```

Run the API server (in a separate terminal) to fetch live NSE data via Yahoo Finance:

```bash
npm run server
```

Vite dev server defaults to port `5173`. This project includes `vite.config.js` to force the dev server to `5173` and proxy `/api` requests to the local API server on port `4000`.

Start the frontend dev server:

```bash
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

Production container:

```bash
npm run build
npm start
```

AWS CI/CD overview:

1. Create an ECR repository.
2. Create an AWS CodeBuild project with `buildspec.yml`.
3. Create an Amazon ECS cluster and Fargate service.
4. Create an AWS CodePipeline pipeline that builds the image from GitHub and deploys to ECS.

This repo includes `Dockerfile`, `buildspec.yml`, and `ecs-task-definition.json` templates for AWS deployment.
