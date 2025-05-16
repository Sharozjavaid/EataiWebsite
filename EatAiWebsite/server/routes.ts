import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSchema } from "@shared/schema";
import { z } from "zod";
import { sendWaitlistConfirmation } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  // Add waitlist entry
  app.post("/api/waitlist", async (req, res) => {
    try {
      const data = insertWaitlistSchema.parse(req.body);
      
      // Validate email format
      if (!z.string().email().safeParse(data.email).success) {
        return res.status(400).json({
          message: "Please provide a valid email address."
        });
      }
      
      try {
        const newEntry = await storage.addToWaitlist({
          ...data,
          joinedAt: new Date().toISOString()
        });
        
        // Send confirmation email
        await sendWaitlistConfirmation(data.name, data.email);
        
        return res.status(201).json({
          success: true,
          message: "You've been added to our waitlist!",
          entry: newEntry
        });
      } catch (error) {
        if (error instanceof Error && error.message.includes("unique")) {
          return res.status(409).json({
            message: "This email is already on our waitlist."
          });
        }
        throw error;
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: "Invalid data provided. Please check your inputs and try again."
        });
      }
      
      console.error("Waitlist submission error:", error);
      return res.status(500).json({
        message: "Something went wrong. Please try again later."
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
