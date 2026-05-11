import { randomBytes, randomUUID, scryptSync } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

const clinicName = process.env.SEED_CLINIC_NAME ?? "Odonto Clean";
const adminName = process.env.SEED_ADMIN_NAME ?? "Dra. Jessica Karoline";
const adminEmail = (process.env.SEED_ADMIN_EMAIL ?? "admin@odontocloud.local").toLowerCase();
const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "admin123456";
const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "db.txt");

function now() {
  return new Date().toISOString();
}

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = scryptSync(password, salt, 64);

  return `${salt}:${key.toString("hex")}`;
}

async function readDb() {
  try {
    const file = await readFile(dbPath, "utf8");
    return JSON.parse(file);
  } catch {
    return {
      clinics: [],
      users: [],
      patients: [],
      appointments: [],
      clinicalRecords: [],
      treatmentPlans: [],
      invoices: []
    };
  }
}

const db = await readDb();
const timestamp = now();
let clinic = db.clinics.find((item) => item.name === clinicName);

if (!clinic) {
  clinic = {
    id: randomUUID(),
    name: clinicName,
    active: true,
    createdAt: timestamp,
    updatedAt: timestamp
  };
  db.clinics.push(clinic);
}

const existingUser = db.users.find((item) => item.email === adminEmail);
let adminUser = existingUser;

if (!existingUser) {
  adminUser = {
    id: randomUUID(),
    clinicId: clinic.id,
    name: adminName,
    email: adminEmail,
    passwordHash: hashPassword(adminPassword),
    role: "admin",
    active: true,
    createdAt: timestamp,
    updatedAt: timestamp
  };

  db.users.push(adminUser);

  console.log(`Admin criado: ${adminEmail}`);
} else {
  console.log(`Admin ja existe: ${adminEmail}`);
}

function addPatient(fullName, phone, medicalAlerts, insuranceName = "Particular") {
  let patient = db.patients.find(
    (item) => item.clinicId === clinic.id && item.fullName === fullName
  );

  if (!patient) {
    patient = {
      id: randomUUID(),
      clinicId: clinic.id,
      fullName,
      phone,
      email: `${fullName.toLowerCase().replaceAll(" ", ".")}@exemplo.com`,
      document: "",
      insuranceName,
      medicalAlerts,
      notes: "Cadastro de exemplo para testar o sistema.",
      createdAt: timestamp,
      updatedAt: timestamp
    };
    db.patients.push(patient);
  }

  return patient;
}

function addAppointment(patient, startsAt, endsAt, procedureLabel, status = "confirmed") {
  const exists = db.appointments.some(
    (item) => item.clinicId === clinic.id && item.patientId === patient.id && item.startsAt === startsAt
  );

  if (!exists) {
    db.appointments.push({
      id: randomUUID(),
      clinicId: clinic.id,
      patientId: patient.id,
      dentistId: adminUser.id,
      startsAt,
      endsAt,
      status,
      procedureLabel,
      notes: "Consulta de exemplo.",
      createdAt: timestamp,
      updatedAt: timestamp
    });
  }
}

function addClinicalRecord(patient, title, description, signed = true) {
  const exists = db.clinicalRecords.some(
    (item) => item.clinicId === clinic.id && item.patientId === patient.id && item.title === title
  );

  if (!exists) {
    db.clinicalRecords.push({
      id: randomUUID(),
      clinicId: clinic.id,
      patientId: patient.id,
      dentistId: adminUser.id,
      title,
      description,
      signedAt: signed ? timestamp : undefined,
      createdAt: timestamp,
      updatedAt: timestamp
    });
  }
}

const marina = addPatient("Marina Lopes", "(11) 98842-1102", "Alergia a penicilina");
const rafael = addPatient("Rafael Nunes", "(21) 97771-9033", "Hipertensao controlada");
const clara = addPatient("Clara Ribeiro", "(31) 99148-2210", "Sem alertas");
const joao = addPatient("Joao Henrique", "(41) 99912-4510", "Diabetes tipo 2");

addAppointment(marina, "2026-05-06T08:30:00.000-03:00", "2026-05-06T09:30:00.000-03:00", "Profilaxia e avaliacao");
addAppointment(rafael, "2026-05-06T10:00:00.000-03:00", "2026-05-06T11:00:00.000-03:00", "Canal - sessao 2", "in_service");
addAppointment(clara, "2026-05-06T13:30:00.000-03:00", "2026-05-06T14:30:00.000-03:00", "Instalacao de coroa");
addAppointment(joao, "2026-05-06T16:00:00.000-03:00", "2026-05-06T17:00:00.000-03:00", "Orcamento ortodontico");

addClinicalRecord(marina, "Anamnese inicial", "Paciente relatou alergia a penicilina. Sem dor espontanea.");
addClinicalRecord(rafael, "Evolucao endodontica", "Sessao 2 realizada no elemento 36. Retorno em 7 dias.");
addClinicalRecord(clara, "Plano aprovado", "Tratamento restaurador aprovado com pagamento parcelado.");

await mkdir(dataDir, { recursive: true });
await writeFile(dbPath, `${JSON.stringify(db, null, 2)}\n`, "utf8");
console.log(`Clinica: ${clinic.name}`);
console.log("Exemplos cadastrados: pacientes, agenda e prontuario.");
console.log(`Arquivo: ${dbPath}`);
