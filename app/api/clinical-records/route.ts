import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createId, now, readDb, updateDb } from "@/lib/local-db";

export async function GET(request: Request) {
  const session = await auth();

  if (!session?.user?.clinicId) {
    return NextResponse.json({ message: "Nao autenticado" }, { status: 401 });
  }
  const user = session.user;

  const { searchParams } = new URL(request.url);
  const patientId = searchParams.get("patientId");

  if (!patientId) {
    return NextResponse.json({ message: "patientId e obrigatorio" }, { status: 400 });
  }

  const db = await readDb();
  const records = db.clinicalRecords
    .filter((record) => record.clinicId === user.clinicId && record.patientId === patientId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return NextResponse.json({ records });
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.clinicId) {
    return NextResponse.json({ message: "Nao autenticado" }, { status: 401 });
  }
  const user = session.user;

  const body = await request.json();

  if (!body.patientId || !body.title || !body.description) {
    return NextResponse.json(
      { message: "Paciente, titulo e descricao sao obrigatorios" },
      { status: 400 }
    );
  }

  const record = await updateDb((db) => {
    const timestamp = now();
    const createdRecord = {
      id: createId(),
      clinicId: user.clinicId,
      patientId: body.patientId,
      dentistId: user.id,
      title: body.title,
      description: body.description,
      signedAt: body.sign ? timestamp : undefined,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    db.clinicalRecords.push(createdRecord);
    return createdRecord;
  });

  return NextResponse.json({ record }, { status: 201 });
}
