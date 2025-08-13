import express, { type Express, type Request, type Response } from 'express';
import dotenv from 'dotenv';
import apiRoutes from './routes.js';


// Load environment variables from .env file
dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Mount the API routes under the /api prefix
app.use('/api', apiRoutes);

// A simple root route to check if the server is up
app.get('/', (req: Request, res: Response) => {
  res.send('School Management System API is running!');
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});

