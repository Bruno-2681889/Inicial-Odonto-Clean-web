import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createId, now, readDb, updateDb } from "@/lib/local-db";

export async function GET() {
  const session = await auth();

  if (!session?.user?.clinicId) {
    return NextResponse.json({ message: "Nao autenticado" }, { status: 401 });
  }
  const user = session.user;

  const db = await readDb();
  const patients = db.patients
    .filter((patient) => patient.clinicId === user.clinicId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 50);

  return NextResponse.json({ patients });
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.clinicId) {
    return NextResponse.json({ message: "Nao autenticado" }, { status: 401 });
  }
  const user = session.user;

  const body = await request.json();

  if (!body.fullName) {
    return NextResponse.json({ message: "Nome do paciente e obrigatorio" }, { status: 400 });
  }

  const patient = await updateDb((db) => {
    const timestamp = now();
    const createdPatient = {
      id: createId(),
      clinicId: user.clinicId,
      fullName: body.fullName,
      birthDate: body.birthDate || undefined,
      phone: body.phone,
      email: body.email,
      document: body.document,
      insuranceName: body.insuranceName,
      medicalAlerts: body.medicalAlerts,
      notes: body.notes,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    db.patients.push(createdPatient);
    return createdPatient;
  });

  return NextResponse.json({ patient }, { status: 201 });
}
