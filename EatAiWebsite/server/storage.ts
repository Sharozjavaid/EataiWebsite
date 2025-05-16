import { 
  users, 
  type User, 
  type InsertUser, 
  type WaitlistEntry, 
  type InsertWaitlist,
  waitlistEntries 
} from "@shared/schema";

// Interface with CRUD methods
export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  addToWaitlist(entry: InsertWaitlist & { joinedAt: string }): Promise<WaitlistEntry>;
  getWaitlistByEmail(email: string): Promise<WaitlistEntry | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private waitlist: Map<number, WaitlistEntry>;
  private userCurrentId: number;
  private waitlistCurrentId: number;

  constructor() {
    this.users = new Map();
    this.waitlist = new Map();
    this.userCurrentId = 1;
    this.waitlistCurrentId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userCurrentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getWaitlistByEmail(email: string): Promise<WaitlistEntry | undefined> {
    return Array.from(this.waitlist.values()).find(
      (entry) => entry.email === email,
    );
  }

  async addToWaitlist(entryData: InsertWaitlist & { joinedAt: string }): Promise<WaitlistEntry> {
    // Check for duplicate email
    const existingEntry = await this.getWaitlistByEmail(entryData.email);
    if (existingEntry) {
      throw new Error("Email already exists in waitlist - unique constraint violation");
    }
    
    const id = this.waitlistCurrentId++;
    const entry: WaitlistEntry = { ...entryData, id };
    this.waitlist.set(id, entry);
    return entry;
  }
}

export const storage = new MemStorage();
