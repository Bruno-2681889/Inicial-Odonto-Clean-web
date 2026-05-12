import { auth } from "@/auth";
import { readDb } from "@/lib/local-db";

function csvValue(value: unknown) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

export async function GET() {
  const session = await auth();

  if (!session?.user?.clinicId) {
    return new Response("Nao autenticado", { status: 401 });
  }
  const user = session.user;

  const db = await readDb();
  const patients = db.patients.filter((patient) => patient.clinicId === user.clinicId);
  const header = [
    "Nome",
    "Nascimento",
    "Telefone",
    "Email",
    "Documento",
    "Convenio",
    "Alertas",
    "Observacoes"
  ];
  const rows = patients.map((patient) =>
    [
      patient.fullName,
      patient.birthDate,
      patient.phone,
      patient.email,
      patient.document,
      patient.insuranceName,
      patient.medicalAlerts,
      patient.notes
    ]
      .map(csvValue)
      .join(";")
  );
  const csv = [header.map(csvValue).join(";"), ...rows].join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="pacientes.csv"'
    }
  });
}
