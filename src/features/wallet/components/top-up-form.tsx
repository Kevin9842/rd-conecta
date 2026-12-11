"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, CircleDollarSign, Wallet } from "lucide-react";
import { topUp } from "../actions";
import { messageFor } from "@/lib/messages";
import type { TransactionReceipt } from "@/features/history/queries";

type TopUpFormProps = {
  balance: number | null;
  error?: string | string[];
  receipt: TransactionReceipt | null;
};

const QUICK_AMOUNTS = [100, 200, 500, 1000];
const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

// HU05: experiencia guiada de recarga para la billetera de demostración.
export function TopUpForm({ balance, error, receipt }: TopUpFormProps) {
  const [amount, setAmount] = useState("200");
  const completedTopUp = receipt?.type === "top_up" ? receipt : null;
  const numericAmount = Number(amount);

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
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
            <div className="space-y-1">
              <h2 className="font-semibold text-emerald-800 dark:text-emerald-200">Recarga completada</h2>
              <p className="text-sm text-emerald-900/90 dark:text-emerald-100/90">
                Agregaste {money.format(completedTopUp.amount)} a tu billetera.
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                Saldo después de la recarga: <strong className="tabular-nums">
                  {completedTopUp.balanceAfter === null
                    ? balance === null ? "No disponible" : money.format(balance)
                    : money.format(completedTopUp.balanceAfter)}
                </strong>
                <span className="ml-2 text-zinc-500 dark:text-zinc-400">Comprobante #{completedTopUp.id}</span>
              </p>
            </div>
          </div>
        </motion.section>
      )}

      {error && (
        <div role="alert" aria-live="assertive" className="alert-error">
          {messageFor(error)}
        </div>
      )}

      <form action={topUp} className="space-y-5">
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

        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-3 text-xs leading-5 text-zinc-600 dark:text-zinc-300">
          Esta es una recarga de demostración. No se procesa ningún cobro real.
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", bounce: 0, duration: 0.2 }}
          className="button"
        >
          Confirmar recarga
        </motion.button>
      </form>
    </motion.div>
  );
}
