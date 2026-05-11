import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

export type Role = "admin" | "dentist" | "reception" | "finance";

export type Clinic = {
  id: string;
  name: string;
  document?: string;
  phone?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type User = {
  id: string;
  clinicId: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  cro?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Patient = {
  id: string;
  clinicId: string;
  fullName: string;
  birthDate?: string;
  phone?: string;
  email?: string;
  document?: string;
  insuranceName?: string;
  medicalAlerts?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type Appointment = {
  id: string;
  clinicId: string;
  patientId: string;
  dentistId?: string;
  startsAt: string;
  endsAt: string;
  status: "scheduled" | "confirmed" | "in_service" | "completed" | "missed" | "cancelled";
  procedureLabel?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type ClinicalRecord = {
  id: string;
  clinicId: string;
  patientId: string;
  dentistId?: string;
  title: string;
  description: string;
  signedAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type LocalDatabase = {
  clinics: Clinic[];
  users: User[];
  patients: Patient[];
  appointments: Appointment[];
  clinicalRecords: ClinicalRecord[];
  treatmentPlans: unknown[];
  invoices: unknown[];
};

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "db.txt");

const emptyDb: LocalDatabase = {
  clinics: [],
  users: [],
  patients: [],
  appointments: [],
  clinicalRecords: [],
  treatmentPlans: [],
  invoices: []
};

export function createId() {
  return randomUUID();
}

export function now() {
  return new Date().toISOString();
}

export async function readDb(): Promise<LocalDatabase> {
  try {
    const file = await readFile(dbPath, "utf8");
    return { ...emptyDb, ...JSON.parse(file) };
  } catch {
    await writeDb(emptyDb);
    return structuredClone(emptyDb);
  }
}

export async function writeDb(db: LocalDatabase) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(dbPath, `${JSON.stringify(db, null, 2)}\n`, "utf8");
}

export async function updateDb<T>(updater: (db: LocalDatabase) => T | Promise<T>) {
  const db = await readDb();
  const result = await updater(db);
  await writeDb(db);

  return result;
}
