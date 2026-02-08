import { type Inquiry, type InsertInquiry, inquiries } from "@shared/schema";
import { db } from "./db";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  getInquiries(): Promise<Inquiry[]>;
  markInquiryRead(id: number, read: boolean): Promise<Inquiry | null>;
  deleteInquiry(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(inquiry: InsertInquiry): Promise<Inquiry> {
    const [result] = await db.insert(inquiries).values(inquiry).returning();
    return result;
  }

  async getInquiries(): Promise<Inquiry[]> {
    return db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  }

  async markInquiryRead(id: number, read: boolean): Promise<Inquiry | null> {
    const [result] = await db.update(inquiries).set({ read }).where(eq(inquiries.id, id)).returning();
    return result || null;
  }

  async deleteInquiry(id: number): Promise<boolean> {
    const [result] = await db.delete(inquiries).where(eq(inquiries.id, id)).returning();
    return !!result;
  }
}

export const storage = new DatabaseStorage();