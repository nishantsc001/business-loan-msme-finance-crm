import fs from 'fs';
import path from 'path';
import os from 'os';
import { 
  Lead, 
  Employee, 
  LendingPartner, 
  LeadFollowUp, 
  BlogPost, 
  SystemSettings, 
  TestimonialItem,
  LeadStatus 
} from './types';
import { 
  INITIAL_LEADS, 
  INITIAL_EMPLOYEES, 
  INITIAL_PARTNERS, 
  INITIAL_FOLLOWUPS, 
  INITIAL_BLOG_POSTS, 
  INITIAL_SETTINGS, 
  INITIAL_TESTIMONIALS 
} from './mock-seed';

interface DatabaseSchema {
  leads: Lead[];
  employees: Employee[];
  partners: LendingPartner[];
  followups: LeadFollowUp[];
  blogs: BlogPost[];
  testimonials: TestimonialItem[];
  settings: SystemSettings;
  counter: {
    leadNextNumber: number;
    followupNextNumber: number;
    docNextNumber: number;
  };
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const TMP_DB_FILE = path.join(os.tmpdir(), 'pragati-business-loan-db.json');

declare global {
  // eslint-disable-next-line no-var
  var __PRAGATI_DB_CACHE__: DatabaseSchema | undefined;
  // eslint-disable-next-line no-var
  var __PRAGATI_USE_TMP_DB__: boolean | undefined;
}

function createDefaultDb(): DatabaseSchema {
  return JSON.parse(
    JSON.stringify({
      leads: INITIAL_LEADS,
      employees: INITIAL_EMPLOYEES,
      partners: INITIAL_PARTNERS,
      followups: INITIAL_FOLLOWUPS,
      blogs: INITIAL_BLOG_POSTS,
      testimonials: INITIAL_TESTIMONIALS,
      settings: INITIAL_SETTINGS,
      counter: {
        leadNextNumber: 106,
        followupNextNumber: 5,
        docNextNumber: 103,
      },
    })
  ) as DatabaseSchema;
}

function writeAtomic(targetFile: string, content: string): void {
  const dir = path.dirname(targetFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tempPath = path.join(dir, `.db.tmp.${Date.now()}.${Math.random().toString(36).slice(2, 7)}`);
  fs.writeFileSync(tempPath, content, 'utf-8');
  try {
    fs.renameSync(tempPath, targetFile);
  } catch {
    fs.writeFileSync(targetFile, content, 'utf-8');
    try {
      if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
    } catch {
      // ignore temp cleanup error
    }
  }
}

function ensureInitialized(): DatabaseSchema {
  if (globalThis.__PRAGATI_USE_TMP_DB__ && globalThis.__PRAGATI_DB_CACHE__) {
    return globalThis.__PRAGATI_DB_CACHE__;
  }

  if (globalThis.__PRAGATI_USE_TMP_DB__) {
    for (const candidate of [TMP_DB_FILE, DB_FILE]) {
      try {
        if (fs.existsSync(candidate)) {
          const parsed = JSON.parse(fs.readFileSync(candidate, 'utf-8')) as DatabaseSchema;
          globalThis.__PRAGATI_DB_CACHE__ = parsed;
          return parsed;
        }
      } catch {
        // try next candidate
      }
    }
    const fresh = createDefaultDb();
    globalThis.__PRAGATI_DB_CACHE__ = fresh;
    return fresh;
  }

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE)) {
      const initialDb = createDefaultDb();
      writeAtomic(DB_FILE, JSON.stringify(initialDb, null, 2));
      globalThis.__PRAGATI_DB_CACHE__ = initialDb;
      return initialDb;
    }

    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseSchema;
    globalThis.__PRAGATI_DB_CACHE__ = parsed;
    return parsed;
  } catch (error) {
    console.error('Primary DB read/init fallback triggered:', error);
    globalThis.__PRAGATI_USE_TMP_DB__ = true;
    for (const candidate of [TMP_DB_FILE, DB_FILE]) {
      try {
        if (fs.existsSync(candidate)) {
          const parsed = JSON.parse(fs.readFileSync(candidate, 'utf-8')) as DatabaseSchema;
          globalThis.__PRAGATI_DB_CACHE__ = parsed;
          return parsed;
        }
      } catch {
        // try next candidate
      }
    }
    const fallback = createDefaultDb();
    globalThis.__PRAGATI_DB_CACHE__ = fallback;
    return fallback;
  }
}

function saveDb(data: DatabaseSchema): void {
  globalThis.__PRAGATI_DB_CACHE__ = data;
  const serialized = JSON.stringify(data, null, 2);

  if (!globalThis.__PRAGATI_USE_TMP_DB__) {
    try {
      writeAtomic(DB_FILE, serialized);
      return;
    } catch (error) {
      console.warn('Primary DB path not writable, switching to tmp storage:', error);
      globalThis.__PRAGATI_USE_TMP_DB__ = true;
    }
  }

  try {
    writeAtomic(TMP_DB_FILE, serialized);
  } catch (tmpError) {
    console.warn('Tmp DB path write failed, retaining in-memory DB state:', tmpError);
  }
}

// ============ LEADS REPOSITORY ============

export async function getAllLeads(): Promise<Lead[]> {
  const db = ensureInitialized();
  return db.leads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getLeadById(id: string): Promise<Lead | null> {
  const db = ensureInitialized();
  return db.leads.find(l => l.id === id) || null;
}

export async function createLead(data: Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'history' | 'notes' | 'documents'>): Promise<Lead> {
  const db = ensureInitialized();
  const nextNum = db.counter.leadNextNumber || 106;
  const leadId = `BR-2026-${String(nextNum).padStart(5, '0')}`;
  db.counter.leadNextNumber = nextNum + 1;

  const now = new Date().toISOString();
  const newLead: Lead = {
    ...data,
    id: leadId,
    history: [
      {
        id: `HIST-${Date.now()}`,
        previousStatus: 'new_lead',
        newStatus: data.status || 'new_lead',
        changedById: 'SYSTEM',
        changedByName: 'Online Application Portal',
        reason: 'Customer submitted business loan application via website',
        timestamp: now
      }
    ],
    notes: [
      {
        id: `NOTE-${Date.now()}`,
        authorId: 'SYSTEM',
        authorName: 'System Bot',
        content: `Application received from ${data.fullName} (${data.businessName}) for ₹${data.requiredAmountLakhs} Lakhs (${data.loanProduct.replace(/_/g, ' ')}).`,
        createdAt: now
      }
    ],
    documents: [],
    createdAt: now,
    updatedAt: now
  };

  db.leads.unshift(newLead);

  // Also auto-schedule initial follow-up task
  const fuNum = db.counter.followupNextNumber || 5;
  db.counter.followupNextNumber = fuNum + 1;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const autoFollowup: LeadFollowUp = {
    id: `FU-${String(fuNum).padStart(3, '0')}`,
    leadId: newLead.id,
    customerName: newLead.fullName,
    customerPhone: newLead.mobile,
    businessName: newLead.businessName,
    scheduledDate: tomorrowStr,
    scheduledTime: '11:00',
    assignedToId: newLead.assignedEmployeeId || 'EMP-000',
    assignedToName: newLead.assignedEmployeeName || 'Gopikant Jha',
    notes: `Initial qualification call for new enquiry ${newLead.id} (${newLead.businessName}).`,
    status: 'pending',
    createdAt: now
  };
  db.followups.unshift(autoFollowup);

  saveDb(db);
  return newLead;
}

export async function updateLead(id: string, updates: Partial<Lead>, modifierName = 'Admin', modifierId = 'EMP-ADMIN'): Promise<Lead | null> {
  const db = ensureInitialized();
  const index = db.leads.findIndex(l => l.id === id);
  if (index === -1) return null;

  const current = db.leads[index];
  const now = new Date().toISOString();

  // Status transition tracking
  const history = [...(current.history || [])];
  if (updates.status && updates.status !== current.status) {
    history.push({
      id: `HIST-${Date.now()}`,
      previousStatus: current.status,
      newStatus: updates.status,
      changedById: modifierId,
      changedByName: modifierName,
      reason: updates.notes && updates.notes.length > current.notes.length 
        ? updates.notes[updates.notes.length - 1].content 
        : `Status changed to ${updates.status.replace(/_/g, ' ')}`,
      timestamp: now
    });
  }

  const updated: Lead = {
    ...current,
    ...updates,
    history,
    updatedAt: now
  };

  db.leads[index] = updated;
  saveDb(db);
  return updated;
}

export async function addLeadNote(id: string, content: string, authorName: string, authorId: string): Promise<Lead | null> {
  const db = ensureInitialized();
  const index = db.leads.findIndex(l => l.id === id);
  if (index === -1) return null;

  const current = db.leads[index];
  const newNote = {
    id: `NOTE-${Date.now()}`,
    authorId,
    authorName,
    content,
    createdAt: new Date().toISOString()
  };

  current.notes = [...(current.notes || []), newNote];
  current.updatedAt = new Date().toISOString();
  db.leads[index] = current;
  saveDb(db);
  return current;
}

// ============ FOLLOW-UPS REPOSITORY ============

export async function getAllFollowUps(): Promise<LeadFollowUp[]> {
  const db = ensureInitialized();
  return db.followups;
}

export async function createFollowUp(data: Omit<LeadFollowUp, 'id' | 'createdAt'>): Promise<LeadFollowUp> {
  const db = ensureInitialized();
  const num = db.counter.followupNextNumber || 5;
  db.counter.followupNextNumber = num + 1;
  const newFu: LeadFollowUp = {
    ...data,
    id: `FU-${String(num).padStart(3, '0')}`,
    createdAt: new Date().toISOString()
  };
  db.followups.unshift(newFu);
  saveDb(db);
  return newFu;
}

export async function updateFollowUpStatus(id: string, status: LeadFollowUp['status'], outcome?: string): Promise<LeadFollowUp | null> {
  const db = ensureInitialized();
  const index = db.followups.findIndex(f => f.id === id);
  if (index === -1) return null;

  db.followups[index].status = status;
  if (outcome) db.followups[index].outcome = outcome;
  if (status === 'completed') db.followups[index].completedAt = new Date().toISOString();

  saveDb(db);
  return db.followups[index];
}

// ============ LENDING PARTNERS REPOSITORY ============

export async function getAllPartners(): Promise<LendingPartner[]> {
  const db = ensureInitialized();
  return db.partners;
}

export async function savePartner(partner: LendingPartner): Promise<LendingPartner> {
  const db = ensureInitialized();
  const index = db.partners.findIndex(p => p.id === partner.id);
  if (index === -1) {
    db.partners.unshift(partner);
  } else {
    db.partners[index] = partner;
  }
  saveDb(db);
  return partner;
}

export async function deletePartner(id: string): Promise<boolean> {
  const db = ensureInitialized();
  const initialLength = db.partners.length;
  db.partners = db.partners.filter(p => p.id !== id);
  if (db.partners.length !== initialLength) {
    saveDb(db);
    return true;
  }
  return false;
}

// ============ EMPLOYEES REPOSITORY ============

export async function getAllEmployees(): Promise<Employee[]> {
  const db = ensureInitialized();
  return db.employees;
}

export async function saveEmployee(employee: Employee): Promise<Employee> {
  const db = ensureInitialized();
  const index = db.employees.findIndex(e => e.id === employee.id);
  if (index === -1) {
    db.employees.push(employee);
  } else {
    db.employees[index] = employee;
  }
  saveDb(db);
  return employee;
}

// ============ BLOG & TESTIMONIALS ============

export async function getAllBlogPosts(publishedOnly = false): Promise<BlogPost[]> {
  const db = ensureInitialized();
  if (publishedOnly) {
    return db.blogs.filter(b => b.published);
  }
  return db.blogs;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const db = ensureInitialized();
  return db.blogs.find(b => b.slug === slug) || null;
}

export async function saveBlogPost(post: BlogPost): Promise<BlogPost> {
  const db = ensureInitialized();
  const index = db.blogs.findIndex(b => b.id === post.id);
  if (index === -1) {
    db.blogs.unshift(post);
  } else {
    db.blogs[index] = post;
  }
  saveDb(db);
  return post;
}

export async function getTestimonials(activeOnly = true): Promise<TestimonialItem[]> {
  const db = ensureInitialized();
  if (activeOnly) {
    return db.testimonials.filter(t => t.isActive && t.isPermissioned);
  }
  return db.testimonials;
}

// ============ SETTINGS ============

export async function getSystemSettings(): Promise<SystemSettings> {
  const db = ensureInitialized();
  return db.settings;
}

export async function updateSystemSettings(settings: Partial<SystemSettings>): Promise<SystemSettings> {
  const db = ensureInitialized();
  db.settings = { ...db.settings, ...settings };
  saveDb(db);
  return db.settings;
}
