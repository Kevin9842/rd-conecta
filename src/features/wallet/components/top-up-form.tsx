"use client";

import { useActionState, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, CircleDollarSign, Wallet } from "lucide-react";
import { topUp } from "../actions";
import { messageFor } from "@/lib/messages";
import type { TransactionReceipt } from "@/features/history/queries";
import type { TransportService } from "@/features/metro/services";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { ToastNotice } from "@/components/toast-notice";

type TopUpFormProps = {
  balance: number | null;
  error?: string | string[];
  receipt: TransactionReceipt | null;
  transportService?: TransportService;
};

const QUICK_AMOUNTS = [100, 200, 500, 1000];
const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

// HU05: experiencia guiada de recarga para la billetera de demostración.
export function TopUpForm({ balance, error, receipt, transportService }: TopUpFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const confirmed = useRef(false);
  const [amount, setAmount] = useState("200");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [, submitTopUp, isSubmitting] = useActionState(topUp, null);
  const completedTopUp = receipt?.type === "top_up" ? receipt : null;
  const numericAmount = Number(amount);
  const estimatedBalance = balance === null || !Number.isFinite(numericAmount)
    ? null
    : balance + numericAmount;

  function guardSubmit(event: FormEvent<HTMLFormElement>) {
    if (confirmed.current) {
      confirmed.current = false;
      return;
    }
    event.preventDefault();
    setConfirmOpen(true);
  }

  function confirmTopUp() {
    confirmed.current = true;
    setConfirmOpen(false);
    formRef.current?.requestSubmit();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
      className="surface-card space-y-6 p-5 sm:p-7"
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
          Billetera
        </span>
      </div>

      <header className="space-y-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <Wallet className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Recarga tu billetera</h1>
        <p className="max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400">
          Elige cuánto agregar. El nuevo saldo se reflejará en tu cuenta al confirmar.
        </p>
      </header>

      {completedTopUp && (
        <ToastNotice
          variant="success"
          title="Recarga completada"
          description={`Agregaste ${money.format(completedTopUp.amount)} a tu billetera.`}
        >
          Saldo después de la recarga: {completedTopUp.balanceAfter === null
            ? balance === null ? "No disponible" : money.format(balance)
            : money.format(completedTopUp.balanceAfter)} · Comprobante #{completedTopUp.id}
        </ToastNotice>
      )}

      {error && (
        <ToastNotice
          variant="error"
          title="No se pudo completar la recarga"
          description={messageFor(error) ?? "Revisa los datos e inténtalo de nuevo."}
        />
      )}

      <form ref={formRef} action={submitTopUp} onSubmit={guardSubmit} className="space-y-5">
        {transportService && <input type="hidden" name="transport" value={transportService} />}
        <fieldset className="space-y-2.5">
          <legend className="text-sm font-medium">Selecciona un monto</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {QUICK_AMOUNTS.map((preset) => {
              const active = Number(amount) === preset;
              return (
                <motion.button
                  key={preset}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.2 }}
                  onClick={() => setAmount(String(preset))}
                  aria-pressed={active}
                  className={`tactile rounded-xl border px-3 py-3 text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    active
                      ? "border-[#0b57d0] bg-[#d3e3fd] text-[#041e49] dark:border-[#a8c7fa] dark:bg-[#004a77] dark:text-[#c2e7ff]"
                      : "border-[#e0e3e7] bg-transparent text-[#444746] hover:bg-[#f0f4f9] dark:border-[#2e323d] dark:text-[#c4c7c5] dark:hover:bg-[#232730]"
                  }`}
                >
                  RD$ {preset.toLocaleString("es-DO")}
                </motion.button>
              );
            })}
          </div>
        </fieldset>

        <label className="field-label">
          <span>Monto personalizado</span>
          <span className="relative block">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm text-zinc-500 dark:text-zinc-400">
              RD$
            </span>
            <input
              className="input pl-14 text-lg font-semibold tabular-nums"
              name="amount"
              type="number"
              inputMode="decimal"
              min="1"
              max="10000"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              aria-describedby="top-up-limit"
              required
            />
          </span>
          <span id="top-up-limit" className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
            Mínimo RD$1 · máximo RD$10,000
          </span>
        </label>

        <section aria-label="Resumen de recarga" className="surface-tonal flex items-center justify-between gap-4 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 dark:bg-zinc-900 dark:text-blue-300">
              <CircleDollarSign className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Vas a agregar</p>
              <p aria-live="polite" className="text-sm font-semibold tabular-nums">
                {Number.isFinite(numericAmount) && numericAmount > 0 ? money.format(numericAmount) : money.format(0)}
              </p>
            </div>
          </div>
          <span className="text-right text-xs text-zinc-500 dark:text-zinc-400">
            Se acredita<br />al confirmar
          </span>
        </section>

        <motion.button
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", bounce: 0, duration: 0.2 }}
          className="button"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Procesando…" : "Revisar recarga"}
        </motion.button>
      </form>

      <ConfirmationDialog
        open={confirmOpen}
        title="Confirmar recarga"
        description="Revisa el monto y el saldo estimado antes de confirmar."
        confirmLabel="Confirmar recarga"
        busy={isSubmitting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmTopUp}
      >
        <dl className="surface-tonal space-y-3 rounded-xl p-4 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-zinc-600 dark:text-zinc-400">Monto a recargar</dt>
            <dd className="font-semibold tabular-nums">{money.format(numericAmount || 0)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-zinc-600 dark:text-zinc-400">Saldo actual</dt>
            <dd className="font-medium tabular-nums">{balance === null ? "No disponible" : money.format(balance)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-zinc-300/70 pt-3 font-semibold dark:border-zinc-700">
            <dt>Saldo después de recargar</dt>
            <dd className="tabular-nums">{estimatedBalance === null ? "No disponible" : money.format(estimatedBalance)}</dd>
          </div>
        </dl>
      </ConfirmationDialog>
    </motion.div>
  );
}
