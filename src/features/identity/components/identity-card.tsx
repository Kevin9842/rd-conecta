"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, BadgeCheck, IdCard, Lock } from "lucide-react";
import { linkCedula } from "../actions";
import { messageFor } from "@/lib/messages";
import type { IdentityStatus } from "../queries";
import { ToastNotice } from "@/components/toast-notice";

type IdentityCardProps = {
  status: IdentityStatus;
  error?: string | string[];
  message?: string | string[];
};

function formatCedulaInput(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 10) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 10)}-${digits.slice(10)}`;
}

// HU03: Vinculación de cédula con validación visual instantánea y protección de datos.
export function IdentityCard({ status, error, message }: IdentityCardProps) {
  const [cedula, setCedula] = useState("");
  const digitsCount = cedula.replace(/\D/g, "").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
      className="surface-card p-6 space-y-5"
    >
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="tactile inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Inicio
        </Link>
        <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
          Identidad
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <IdCard className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Vinculación de cédula</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Valida tu identidad ciudadana para usar tu cuenta como medio de identificación.
        </p>
      </div>

      {message && (
        <ToastNotice
          variant="success"
          title="Identidad actualizada"
          description={messageFor(message) ?? "La operación se completó correctamente."}
        />
      )}
      {error && (
        <ToastNotice
          variant="error"
          title="No se pudo completar la operación"
          description={messageFor(error) ?? "Revisa los datos e inténtalo de nuevo."}
        />
      )}

      {status.linked ? (
        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 space-y-2">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
            <BadgeCheck className="h-5 w-5" />
            <span>Cédula verificada</span>
          </div>
          <p className="font-mono text-lg tracking-wider text-zinc-900 dark:text-zinc-100">
            {status.cedulaMasked}
          </p>
          {status.verifiedAt && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Vinculada el {new Date(status.verifiedAt).toLocaleDateString("es-DO")}
            </p>
          )}
        </div>
      ) : (
        <form action={linkCedula} className="flex flex-col gap-4">
          <label className="field-label">
            <div className="flex items-center justify-between">
              <span>Número de cédula (11 dígitos)</span>
              <span className="text-xs tabular-nums text-zinc-400">{digitsCount}/11</span>
            </div>
            <input
              className="input font-mono tracking-wider"
              name="cedula"
              inputMode="numeric"
              placeholder="001-0000000-0"
              value={cedula}
              onChange={(e) => setCedula(formatCedulaInput(e.target.value))}
              required
            />
          </label>
          <motion.button
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", bounce: 0, duration: 0.2 }}
            className="button"
            disabled={digitsCount !== 11}
          >
            Validar y vincular
          </motion.button>
        </form>
      )}

      <div className="flex items-start gap-2 rounded-xl bg-zinc-100/80 p-3 text-xs text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-400">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
        <span>
          Protección de datos: validamos tu cédula de forma segura y no almacenamos información del chip.
        </span>
      </div>
    </motion.div>
  );
}

