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
  const date = searchParams.get("date");
  const start = date ? new Date(`${date}T00:00:00`) : new Date();
  const end = new Date(start);
  end.setDate(start.getDate() + 1);

  const db = await readDb();
  const appointments = db.appointments
    .filter((appointment) => {
      const startsAt = new Date(appointment.startsAt);

      return (
        appointment.clinicId === user.clinicId &&
        startsAt >= start &&
        startsAt < end
      );
    })
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .map((appointment) => ({
      ...appointment,
      patient: db.patients.find((patient) => patient.id === appointment.patientId)
    }));

  return NextResponse.json({ appointments });
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.clinicId) {
    return NextResponse.json({ message: "Nao autenticado" }, { status: 401 });
  }
  const user = session.user;

  const body = await request.json();

  if (!body.patientId || !body.startsAt || !body.endsAt) {
    return NextResponse.json({ message: "Paciente, inicio e fim sao obrigatorios" }, { status: 400 });
  }

  const appointment = await updateDb((db) => {
    const timestamp = now();
    const createdAppointment = {
      id: createId(),
      clinicId: user.clinicId,
      patientId: body.patientId,
      dentistId: body.dentistId,
      startsAt: body.startsAt,
      endsAt: body.endsAt,
      status: body.status ?? "scheduled",
      procedureLabel: body.procedureLabel,
      notes: body.notes,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    db.appointments.push(createdAppointment);
    return createdAppointment;
  });

  return NextResponse.json({ appointment }, { status: 201 });
}
