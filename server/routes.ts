import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import aiChatRouter from './routes/ai-chat';
import githubStatsRouter from './routes/github-stats';
import fs from 'fs';
import path from 'path';

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Chat endpoint
  app.use('/api/ai-chat', aiChatRouter);
  
  // GitHub stats and CV download
  app.use('/api/github-stats', githubStatsRouter);
  app.use('/api', githubStatsRouter);

  // Direct route for resume download
  app.get('/resume.pdf', (req, res) => {
    const resumePath = path.join(__dirname, '..', 'attached_assets', 'Resume-MD-Shakeel_1755202023443.pdf');
    
    if (fs.existsSync(resumePath)) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="Resume-MD-Shakeel.pdf"');
      
      const fileStream = fs.createReadStream(resumePath);
      fileStream.pipe(res);
      
      fileStream.on('error', (error: NodeJS.ErrnoException) => {
        console.error('Error reading resume file:', error);
        if (!res.headersSent) {
          res.status(500).send('Error reading resume file');
        }
      });
    } else {
      console.error('Resume file not found at path:', resumePath);
      res.status(404).json({ error: 'Resume file not found' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
