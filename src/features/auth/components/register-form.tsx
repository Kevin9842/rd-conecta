import Link from "next/link";
import { UserPlus } from "lucide-react";
import { signUp } from "../actions";
import { messageFor } from "@/lib/messages";
import { ToastNotice } from "@/components/toast-notice";

type RegisterFormProps = {
  error?: string | string[];
};

// HU01: Registro de usuario
export function RegisterForm({ error }: RegisterFormProps) {
  return (
    <div className="surface-card p-6 space-y-5">
      <div className="space-y-1.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <UserPlus className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Crear cuenta</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Tu billetera digital para el transporte público de RD.
        </p>
      </div>

      {error && (
        <ToastNotice
          variant="error"
          title="No se pudo crear la cuenta"
          description={messageFor(error) ?? "Revisa los datos e inténtalo de nuevo."}
        />
      )}

      <form action={signUp} className="flex flex-col gap-4">
        <label className="field-label">
          <span>Nombre completo</span>
          <input
            className="input"
            name="fullName"
            autoComplete="name"
            placeholder="Juan Pérez"
            required
          />
        </label>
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
          <span>Contraseña</span>
          <input
            className="input"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Mínimo 6 caracteres"
            minLength={6}
            required
          />
        </label>
        <button className="button">Registrarme</button>
      </form>

      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        ¿Ya tienes cuenta?{" "}
        <Link className="font-medium text-blue-600 hover:underline dark:text-blue-400" href="/login">
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
