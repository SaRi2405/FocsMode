
  # Mobile Educational App Design

  This is a code bundle for Mobile Educational App Design. The original project is available at https://www.figma.com/design/4aYgi2rBVJzGVJZrIJistF/Mobile-Educational-App-Design.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Deploying to Railway

  This project can be deployed to Railway using Nixpacks (no Dockerfile required).

  - Build command: `npm ci && npm run build`
  - Start command: `npm run start`

  The `start` script serves the built `dist` folder and listens on `0.0.0.0` using Railway's provided `PORT`.
  