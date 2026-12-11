"use client";

import { useRef, useState, type FormEvent } from "react";
import { LogOut } from "lucide-react";
import { signOut } from "@/features/auth/actions";
import { ConfirmationDialog } from "@/components/confirmation-dialog";

type SignOutControlProps = {
  variant: "sidebar" | "mobile";
};

export function SignOutControl({ variant }: SignOutControlProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const confirmed = useRef(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const isMobile = variant === "mobile";

  function guardSubmit(event: FormEvent<HTMLFormElement>) {
    if (confirmed.current) return;
    event.preventDefault();
    setConfirmOpen(true);
  }

  function confirmSignOut() {
    confirmed.current = true;
    setBusy(true);
    setConfirmOpen(false);
    formRef.current?.requestSubmit();
  }

  return (
    <>
      <form ref={formRef} action={signOut} onSubmit={guardSubmit}>
        <button
          type="submit"
          className={`tactile flex items-center gap-3 rounded-full font-medium text-[#444746] hover:bg-[#f0f4f9] dark:text-[#c4c7c5] dark:hover:bg-[#232730] ${
            isMobile ? "px-3 py-1.5 text-xs" : "w-full px-4 py-2.5 text-sm"
          }`}
        >
          <LogOut className={isMobile ? "h-3.5 w-3.5" : "h-4 w-4 shrink-0"} />
          <span>{isMobile ? "Salir" : "Cerrar sesión"}</span>
        </button>
      </form>

      <ConfirmationDialog
        open={confirmOpen}
        title="¿Cerrar sesión?"
        description="Confirma si quieres salir de tu cuenta de RD Conecta."
        confirmLabel="Cerrar sesión"
        busy={busy}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmSignOut}
      >
        <div className="surface-tonal rounded-xl p-3 text-sm text-zinc-600 dark:text-zinc-300">
          Para volver a consultar tu billetera tendrás que iniciar sesión otra vez.
        </div>
      </ConfirmationDialog>
    </>
  );
}
