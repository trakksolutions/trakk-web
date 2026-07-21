"use client";

import { useState, type FormEvent } from "react";

type ContactFormState = {
  nombre: string;
  empresa: string;
  email: string;
  mensaje: string;
};

const initialState: ContactFormState = { nombre: "", empresa: "", email: "", mensaje: "" };

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();
      if (!response.ok) {
        setErrorMessage(result.error || "Hubo un problema al enviar el formulario.");
        setStatus("error");
        return;
      }

      setForm(initialState);
      setStatus("success");
    } catch (error) {
      setErrorMessage("No se pudo enviar el formulario. Revisa tu conexión e intenta de nuevo.");
      setStatus("error");
    }
  }

  const statusMessage =
    status === "success"
      ? "¡Formulario enviado! Recibimos tu solicitud y nuestro equipo te contactará pronto."
      : status === "error"
      ? errorMessage || "No se pudo enviar el formulario. Intenta de nuevo."
      : "Tu mensaje se enviará al equipo de TRAKK.";

  const statusClass =
    status === "success"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-100"
      : status === "error"
      ? "border-rose-500/20 bg-rose-500/10 text-rose-100"
      : "border-white/10 bg-white/[0.01] text-white/35";

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-9">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/70">
          Nombre
          <input
            required
            name="nombre"
            value={form.nombre}
            onChange={(event) => setForm({ ...form, nombre: event.target.value })}
            autoComplete="name"
            className="rounded-xl border border-white/10 bg-ink px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 focus:border-accent"
            placeholder="Tu nombre"
          />
        </label>
        <label className="grid gap-2 text-sm text-white/70">
          Empresa
          <input
            required
            name="empresa"
            value={form.empresa}
            onChange={(event) => setForm({ ...form, empresa: event.target.value })}
            autoComplete="organization"
            className="rounded-xl border border-white/10 bg-ink px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 focus:border-accent"
            placeholder="Nombre de la empresa"
          />
        </label>
      </div>

      <label className="mt-6 grid gap-2 text-sm text-white/70">
        Correo corporativo
        <input
          required
          type="email"
          name="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          autoComplete="email"
          className="rounded-xl border border-white/10 bg-ink px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 focus:border-accent"
          placeholder="nombre@empresa.com"
        />
      </label>

      <label className="mt-6 grid gap-2 text-sm text-white/70">
        ¿Qué te gustaría mejorar?
        <textarea
          required
          name="mensaje"
          rows={5}
          value={form.mensaje}
          onChange={(event) => setForm({ ...form, mensaje: event.target.value })}
          className="resize-none rounded-xl border border-white/10 bg-ink px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 focus:border-accent"
          placeholder="Cuéntanos brevemente sobre tu operación o reto."
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-ink transition hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Enviando…" : "Enviar solicitud"}
        <span aria-hidden="true">→</span>
      </button>

      <div className={`mt-6 rounded-3xl border p-4 text-sm ${statusClass}`} aria-live="polite">
        {statusMessage}
      </div>
    </form>
  );
}
