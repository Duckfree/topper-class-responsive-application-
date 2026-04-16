import app, { setupVite } from './app';
import { connectToDB } from './config/database';
import { config } from './config/config';

const startServer = async () => {
  // Connect to Database
  await connectToDB();

  // Setup Vite for frontend
  await setupVite(app);

  // Start listening
  app.listen(config.PORT, () => {
    console.log(`Server is running on port ${config.PORT}`);
  });
};

startServer();
