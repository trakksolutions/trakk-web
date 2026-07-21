import { NextResponse } from "next/server";
import { db } from "@/lib/firebaseAdmin";

type ContactBody = {
  nombre?: string;
  empresa?: string;
  email?: string;
  mensaje?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;
    const nombre = body.nombre?.trim();
    const empresa = body.empresa?.trim() ?? "";
    const email = body.email?.trim();
    const mensaje = body.mensaje?.trim();

    if (!nombre || !email || !mensaje) {
      return NextResponse.json({ error: "Nombre, correo y mensaje son obligatorios." }, { status: 400 });
    }

    await db.collection("contactos").add({
      nombre,
      empresa,
      email,
      mensaje,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error creando contacto en Firebase:", error);
    return NextResponse.json({ error: "No se pudo enviar el formulario. Intenta de nuevo más tarde." }, { status: 500 });
  }
}
