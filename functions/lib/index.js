import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { https } from "firebase-functions";
initializeApp();
const db = getFirestore();
export const sendContactMessage = https.onCall(async (data) => {
    try {
        const { nombre, empresa, email, mensaje } = data;
        // Validación
        if (!nombre || !email || !mensaje) {
            throw new https.HttpsError("invalid-argument", "Nombre, correo y mensaje son obligatorios.");
        }
        // Guardar en Firestore
        await db.collection("contactos").add({
            nombre: nombre.trim(),
            empresa: (empresa || "").trim(),
            email: email.trim(),
            mensaje: mensaje.trim(),
            createdAt: new Date(),
        });
        return { success: true };
    }
    catch (error) {
        console.error("Error al procesar contacto:", error);
        if (error instanceof https.HttpsError) {
            throw error;
        }
        throw new https.HttpsError("internal", "No se pudo procesar tu solicitud. Intenta de nuevo más tarde.");
    }
});
//# sourceMappingURL=index.js.map
