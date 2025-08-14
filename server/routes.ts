import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import aiChatRouter from "./routes/ai-chat";
import githubStatsRouter from "./routes/github-stats";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Chat endpoint
  app.use('/api/ai-chat', aiChatRouter);
  
  // GitHub stats and CV download
  app.use('/api/github-stats', githubStatsRouter);
  app.use('/api', githubStatsRouter);

  const httpServer = createServer(app);

  return httpServer;
}
