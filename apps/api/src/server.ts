import { createApp } from "./app";
import { getPort } from "./utils/get-port";

const app = createApp();

function startServer() {
  try {
    const port = getPort(process.env.PORT);

    app
      .listen({ port })
      .then(() => {
        app.log.info(`Server is running on http://localhost:${port}`);
      })
      .catch((err) => {
        app.log.error(err);
        process.exit(1);
      });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

startServer();
