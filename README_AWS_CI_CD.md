# AWS CI/CD Guide for ReactAWS Sample App

This guide walks you through automating build and deployment to AWS using ECR, CodeBuild, ECS, and CodePipeline.

## 1. Prerequisites
- AWS account
- AWS CLI configured
- GitHub repo connected to the project
- IAM user/role permissions for ECR, CodeBuild, CodePipeline, ECS, IAM, CloudWatch

## 2. Create ECR repository
1. Open the AWS Console and go to Amazon ECR.
2. Create a repository named `reactaws-sample`.
3. Note the repository URI.

## 3. Add the repository to GitHub
1. Push your code to GitHub if not already pushed.
2. Confirm `dev` branch exists.

## 4. Create a buildspec for CodeBuild
This project already includes `buildspec.yml`.

## 5. Create the CodeBuild project
1. Open AWS Console > CodeBuild > Create project.
2. Source provider: GitHub.
3. Repository: your repo.
4. Environment: `Managed image`, `Ubuntu`, `Standard`, `Node.js 20`.
5. Buildspec: use `buildspec.yml` from source.
6. Add environment variables if needed.

## 6. Create ECR push build steps
If you want to build a Docker image, update `buildspec.yml` with:
```yaml
phases:
  install:
    runtime-versions:
      nodejs: 20
  pre_build:
    commands:
      - echo Logging in to ECR
      - aws ecr get-login-password --region $AWS_DEFAULT_REGION | docker login --username AWS --password-stdin <AWS_ACCOUNT_ID>.dkr.ecr.$AWS_DEFAULT_REGION.amazonaws.com
      - export IMAGE_TAG=latest
  build:
    commands:
      - echo Building Docker image
      - docker build -t reactaws-sample .
      - docker tag reactaws-sample:latest <AWS_ACCOUNT_ID>.dkr.ecr.$AWS_DEFAULT_REGION.amazonaws.com/reactaws-sample:latest
  post_build:
    commands:
      - echo Pushing Docker image
      - docker push <AWS_ACCOUNT_ID>.dkr.ecr.$AWS_DEFAULT_REGION.amazonaws.com/reactaws-sample:latest
artifacts:
  files:
    - '**/*'
```

## 7. Deploy to ECS
1. Open AWS Console > ECS > Clusters > Create Cluster.
2. Choose `Networking only (Fargate)`.
3. Create a cluster.
4. Create a task definition using `ecs-task-definition.json`.
5. Create a service in the cluster using Fargate.
6. Configure the service to use the ECR image URI.

## 8. Create CodePipeline
1. Open AWS Console > CodePipeline > Create pipeline.
2. Source: GitHub repo.
3. Build: CodeBuild project.
4. Deploy: ECS.

## 9. Run the pipeline
- Every push to GitHub will trigger the pipeline.
- CodeBuild builds the app and pushes the container to ECR.
- CodePipeline deploys the updated task definition to ECS.

## 10. Notes
- For local dev, run:
  ```bash
  npm install
  npm run dev
  npm run server
  ```
- For production, the container serves the built React app and API from the same Express server.
- If you need HTTPS, attach an Application Load Balancer and an SSL certificate.
