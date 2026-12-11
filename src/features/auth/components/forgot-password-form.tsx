import Link from "next/link";
import { KeyRound, ArrowLeft } from "lucide-react";
import { requestPasswordReset } from "../actions";
import { messageFor } from "@/lib/messages";
import { ToastNotice } from "@/components/toast-notice";

type ForgotPasswordFormProps = {
  error?: string | string[];
};

// HU02 Criterio 3: Recuperación de contraseña
export function ForgotPasswordForm({ error }: ForgotPasswordFormProps) {
  return (
    <div className="surface-card p-6 space-y-5">
      <div className="space-y-1.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <KeyRound className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Recuperar contraseña</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Introduce tu correo registrado y te enviaremos un enlace seguro para restablecerla.
        </p>
      </div>

      {error && (
        <ToastNotice
          variant="error"
          title="No se pudo enviar el enlace"
          description={messageFor(error) ?? "Revisa el correo e inténtalo de nuevo."}
        />
      )}

      <form action={requestPasswordReset} className="flex flex-col gap-4">
        <label className="field-label">
          <span>Correo electrónico</span>
          <input
            className="input"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nombre@correo.com"
            required
          />
        </label>
        <button className="button">Enviar enlace</button>
      </form>

      <Link
        href="/login"
        className="tactile inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al inicio de sesión
      </Link>
    </div>
  );
}

