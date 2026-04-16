import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import authRoutes from './routes/auth.routes';
import noteRoutes from './routes/note.routes';
import courseRoutes from './routes/course.routes';

const app = express();

// Middleware
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/courses', courseRoutes);

// Vite Integration (to keep the frontend working)
export const setupVite = async (app: express.Application) => {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
};

export default app;
