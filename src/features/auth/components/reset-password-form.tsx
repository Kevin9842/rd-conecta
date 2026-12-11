import { KeyRound } from "lucide-react";
import { updatePassword } from "../actions";
import { messageFor } from "@/lib/messages";
import { ToastNotice } from "@/components/toast-notice";

type ResetPasswordFormProps = {
  error?: string | string[];
};

// HU02 Criterio 3: nueva contraseña tras abrir el enlace del correo.
export function ResetPasswordForm({ error }: ResetPasswordFormProps) {
  return (
    <div className="surface-card p-6 space-y-5">
      <div className="space-y-1.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <KeyRound className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Nueva contraseña</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Escribe la contraseña que usarás a partir de ahora.
        </p>
      </div>

      {error && (
        <ToastNotice
          variant="error"
          title="No se pudo actualizar la contraseña"
          description={messageFor(error) ?? "Revisa los datos e inténtalo de nuevo."}
        />
      )}

      <form action={updatePassword} className="flex flex-col gap-4">
        <label className="field-label">
          <span>Nueva contraseña</span>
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
        <button className="button">Guardar contraseña</button>
      </form>
    </div>
  );
}
