import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { signIn } from "../actions";
import { messageFor } from "@/lib/messages";
import { ToastNotice } from "@/components/toast-notice";

type LoginFormProps = {
  error?: string | string[];
  message?: string | string[];
};

// HU02: Inicio de sesión
export function LoginForm({ error, message }: LoginFormProps) {
  return (
    <div className="surface-card p-6 space-y-5">
      <div className="space-y-1.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">RD Conecta</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Inicia sesión para gestionar tu billetera y viajar en el Metro.
        </p>
      </div>

      {message && (
        <ToastNotice
          variant="success"
          title="Operación completada"
          description={messageFor(message) ?? "La operación se completó correctamente."}
        />
      )}
      {error && (
        <ToastNotice
          variant="error"
          title="No se pudo iniciar sesión"
          description={messageFor(error) ?? "Revisa tus datos e inténtalo de nuevo."}
        />
      )}

      <form action={signIn} className="flex flex-col gap-4">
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
        <label className="field-label">
          <div className="flex items-center justify-between">
            <span>Contraseña</span>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <input
            className="input"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
          />
        </label>
        <button className="button">Entrar</button>
      </form>

      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        ¿No tienes cuenta?{" "}
        <Link className="font-medium text-blue-600 hover:underline dark:text-blue-400" href="/register">
          Regístrate
        </Link>
      </p>
    </div>
  );
}
