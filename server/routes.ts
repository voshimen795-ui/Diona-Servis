import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
  console.error("ADMIN_PASSWORD environment variable is not set!");
  process.exit(1);
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session?.isAdmin) {
    next();
  } else {
    res.status(401).json({ message: "Neautorizovan pristup." });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/inquiries", async (req, res) => {
    try {
      const data = insertInquirySchema.parse(req.body);
      const inquiry = await storage.createInquiry(data);
      res.status(201).json(inquiry);
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        res.status(400).json({ message: validationError.message });
      } else {
        res.status(500).json({ message: "Greška pri slanju upita." });
      }
    }
  });

  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      req.session.isAdmin = true;
      res.json({ success: true });
    } else {
      res.status(401).json({ message: "Pogrešna lozinka." });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.get("/api/admin/check", (req, res) => {
    res.json({ isAdmin: !!req.session?.isAdmin });
  });

  app.get("/api/inquiries", requireAdmin, async (_req, res) => {
    try {
      const inquiries = await storage.getInquiries();
      res.json(inquiries);
    } catch {
      res.status(500).json({ message: "Greška pri učitavanju upita." });
    }
  });

  app.patch("/api/inquiries/:id/read", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id as string);
      const { read } = req.body;
      const inquiry = await storage.markInquiryRead(id, read);
      if (!inquiry) {
        res.status(404).json({ message: "Upit nije pronađen." });
        return;
      }
      res.json(inquiry);
    } catch {
      res.status(500).json({ message: "Greška pri ažuriranju upita." });
    }
  });

  app.delete("/api/inquiries/:id", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id as string);
      const deleted = await storage.deleteInquiry(id);
      if (!deleted) {
        res.status(404).json({ message: "Upit nije pronađen." });
        return;
      }
      res.json({ success: true });
    } catch {
      res.status(500).json({ message: "Greška pri brisanju upita." });
    }
  });

  return httpServer;
}