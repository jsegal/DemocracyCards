import { type Card, type Resource, type AppState, type InsertCard, type UpdateCard, type InsertResource, type UpdateResource, type Settings, type Admin, type NotificationSubscription, type InsertNotificationSubscription } from "@shared/schema";
import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";
import { hashPassword } from "./lib/auth";

const DB_KEY = 'dw:state';
const BACKUPS_DIR = path.join(process.cwd(), 'backups');

export interface IStorage {
  // App State
  getAppState(): Promise<AppState>;
  updateAppState(state: AppState): Promise<void>;
  
  // Cards
  getCards(): Promise<Card[]>;
  getCard(id: string): Promise<Card | undefined>;
  createCard(card: InsertCard): Promise<Card>;
  updateCard(id: string, updates: UpdateCard): Promise<Card>;
  deleteCard(id: string): Promise<void>;
  
  // Resources
  getResources(): Promise<Resource[]>;
  getResource(id: string): Promise<Resource | undefined>;
  createResource(resource: InsertResource): Promise<Resource>;
  updateResource(id: string, updates: UpdateResource): Promise<Resource>;
  deleteResource(id: string): Promise<void>;
  reorderResources(resourceIds: string[]): Promise<void>;
  
  // Settings & Admin
  getSettings(): Promise<Settings>;
  updateSettings(settings: Partial<Settings>): Promise<void>;
  getAdmin(): Promise<Admin>;
  updateAdmin(admin: Partial<Admin>): Promise<void>;
  
  // Notifications
  addNotificationSubscription(subscription: NotificationSubscription): Promise<void>;
  removeNotificationSubscription(id: string): Promise<void>;
  getNotificationSubscriptions(): Promise<NotificationSubscription[]>;

  // Backups
  exportBackup(): Promise<{ cardsFile: string; resourcesFile: string }>;
}

export class MemStorage implements IStorage {
  private state: AppState | null = null;

  constructor() {
    this.initializeStorage();
  }

  private async initializeStorage() {
    if (!this.state) {
      // Initialize with default state
      const now = new Date().toISOString();
      
      // Load democracy cards from files
      const cards: Card[] = [];
      try {
        const cardsDir = path.join(process.cwd(), 'client/public/cards');
        const cardFiles = (await fs.readdir(cardsDir)).filter(file => file.endsWith('.png'));
        
        for (const filename of cardFiles) {
          const cardNumber = parseInt(filename.replace('.png', ''));
          cards.push({
            id: `card-${cardNumber}`,
            filename: filename,
            alt: `Democracy Action Card ${cardNumber}`,
            title: `Democracy Action #${cardNumber}`,
            status: 'active' as const,
            createdAt: now,
            updatedAt: now,
          });
        }
        console.log(`Initialized with ${cards.length} democracy cards`);
      } catch (error) {
        console.log('No cards directory found, starting with empty cards array');
      }
      
      // Set up admin account
      const adminPasswordHash = await hashPassword('JSegal417417!');
      
      this.state = {
        version: 1,
        cards: cards,
        resources: [
          {
            id: 'resource-democracy-docket',
            url: 'https://www.democracydocket.com',
            label: 'Democracy Docket',
            description: 'Legal actions and updates on voting rights and democracy cases.',
            tags: ['Legal', 'Rights'],
            order: 1,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'resource-run-for-something',
            url: 'https://runforsomething.net/',
            label: 'Run For Something',
            description: 'Helps young progressives run for down-ballot offices.',
            tags: ['Candidates', 'Run for Office'],
            order: 2,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'resource-vote-org',
            url: 'https://www.vote.org/am-i-registered-to-vote/',
            label: 'Vote.org',
            description: 'Check if you\'re registered and get voter tools.',
            tags: ['Registration', 'Tools'],
            order: 3,
            createdAt: now,
            updatedAt: now,
          },
        ],
        notificationSubscriptions: [],
        settings: {
          siteTitle: 'Democracy Wins!',
          enablePush: false,
          captionTemplate: "Today's #DemocracyWins action: {title}.\nDo one small thing to strengthen democracy. 💪\n{permalink}\n#Vote #CivicAction #Democracy",
        },
        admin: {
          emailHash: 'segalsmail@gmail.com', // In real app, this would be hashed
          passwordHash: adminPasswordHash,
          twoFA: {
            mode: 'disabled',
          },
        },
      };
    }
  }

  async getAppState(): Promise<AppState> {
    await this.initializeStorage();
    return this.state!;
  }

  async updateAppState(state: AppState): Promise<void> {
    this.state = state;
  }

  async getCards(): Promise<Card[]> {
    const state = await this.getAppState();
    return state.cards;
  }

  async getCard(id: string): Promise<Card | undefined> {
    const cards = await this.getCards();
    return cards.find(card => card.id === id);
  }

  async createCard(cardData: InsertCard): Promise<Card> {
    const state = await this.getAppState();
    const now = new Date().toISOString();
    const card: Card = {
      ...cardData,
      createdAt: now,
      updatedAt: now,
    };
    
    state.cards.push(card);
    await this.updateAppState(state);
    return card;
  }

  async updateCard(id: string, updates: UpdateCard): Promise<Card> {
    const state = await this.getAppState();
    const cardIndex = state.cards.findIndex(card => card.id === id);
    
    if (cardIndex === -1) {
      throw new Error('Card not found');
    }
    
    const updatedCard = {
      ...state.cards[cardIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    state.cards[cardIndex] = updatedCard;
    await this.updateAppState(state);
    return updatedCard;
  }

  async deleteCard(id: string): Promise<void> {
    const state = await this.getAppState();
    state.cards = state.cards.filter(card => card.id !== id);
    await this.updateAppState(state);
  }

  async getResources(): Promise<Resource[]> {
    const state = await this.getAppState();
    return state.resources.sort((a, b) => a.order - b.order);
  }

  async getResource(id: string): Promise<Resource | undefined> {
    const resources = await this.getResources();
    return resources.find(resource => resource.id === id);
  }

  async createResource(resourceData: InsertResource): Promise<Resource> {
    const state = await this.getAppState();
    const now = new Date().toISOString();
    const resource: Resource = {
      ...resourceData,
      createdAt: now,
      updatedAt: now,
    };
    
    state.resources.push(resource);
    await this.updateAppState(state);
    return resource;
  }

  async updateResource(id: string, updates: UpdateResource): Promise<Resource> {
    const state = await this.getAppState();
    const resourceIndex = state.resources.findIndex(resource => resource.id === id);
    
    if (resourceIndex === -1) {
      throw new Error('Resource not found');
    }
    
    const updatedResource = {
      ...state.resources[resourceIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    state.resources[resourceIndex] = updatedResource;
    await this.updateAppState(state);
    return updatedResource;
  }

  async deleteResource(id: string): Promise<void> {
    const state = await this.getAppState();
    state.resources = state.resources.filter(resource => resource.id !== id);
    await this.updateAppState(state);
  }

  async reorderResources(resourceIds: string[]): Promise<void> {
    const state = await this.getAppState();
    
    // Update order based on array position
    resourceIds.forEach((id, index) => {
      const resource = state.resources.find(r => r.id === id);
      if (resource) {
        resource.order = index + 1;
        resource.updatedAt = new Date().toISOString();
      }
    });
    
    await this.updateAppState(state);
  }

  async getSettings(): Promise<Settings> {
    const state = await this.getAppState();
    return state.settings;
  }

  async updateSettings(settings: Partial<Settings>): Promise<void> {
    const state = await this.getAppState();
    state.settings = { ...state.settings, ...settings };
    await this.updateAppState(state);
  }

  async getAdmin(): Promise<Admin> {
    const state = await this.getAppState();
    return state.admin;
  }

  async updateAdmin(admin: Partial<Admin>): Promise<void> {
    const state = await this.getAppState();
    state.admin = { ...state.admin, ...admin };
    await this.updateAppState(state);
  }

  async addNotificationSubscription(subscription: NotificationSubscription): Promise<void> {
    const state = await this.getAppState();
    // Remove any existing subscription with the same endpoint to avoid duplicates
    state.notificationSubscriptions = state.notificationSubscriptions.filter(
      sub => sub.endpoint !== subscription.endpoint
    );
    state.notificationSubscriptions.push(subscription);
    await this.updateAppState(state);
  }

  async removeNotificationSubscription(id: string): Promise<void> {
    const state = await this.getAppState();
    state.notificationSubscriptions = state.notificationSubscriptions.filter(
      sub => sub.id !== id
    );
    await this.updateAppState(state);
  }

  async getNotificationSubscriptions(): Promise<NotificationSubscription[]> {
    const state = await this.getAppState();
    return state.notificationSubscriptions;
  }

  async exportBackup(): Promise<{ cardsFile: string; resourcesFile: string }> {
    await fs.mkdir(BACKUPS_DIR, { recursive: true });
    
    const state = await this.getAppState();
    const date = new Date().toISOString().split('T')[0];
    
    const cardsFile = path.join(BACKUPS_DIR, `cards-${date}.json`);
    const resourcesFile = path.join(BACKUPS_DIR, `resources-${date}.json`);
    
    await fs.writeFile(cardsFile, JSON.stringify(state.cards, null, 2));
    await fs.writeFile(resourcesFile, JSON.stringify(state.resources, null, 2));
    
    return { cardsFile, resourcesFile };
  }
}

export const storage = new MemStorage();
