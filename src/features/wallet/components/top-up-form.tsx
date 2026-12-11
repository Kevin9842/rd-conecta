"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Building2, CreditCard, ShieldAlert, Wallet } from "lucide-react";
import { topUp } from "../actions";
import { messageFor } from "@/lib/messages";

type TopUpFormProps = {
  error?: string | string[];
};

const QUICK_AMOUNTS = [100, 200, 500, 1000];

const PAYMENT_METHODS = [
  { id: "card", label: "Tarjeta débito / crédito", icon: CreditCard },
  { id: "bank", label: "Cuenta bancaria", icon: Building2 },
  { id: "declined_test", label: "Simular pago rechazado", icon: ShieldAlert },
] as const;

// HU05: Recarga de billetera (simulada, sin pasarela de pago real).
export function TopUpForm({ error }: TopUpFormProps) {
  const [amount, setAmount] = useState("200");
  const [method, setMethod] = useState<string>("card");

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
          Recarga
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <Wallet className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Recargar billetera</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Elige un método de pago e introduce el monto a acreditar.
        </p>
      </div>

      {error && (
        <p role="alert" className="alert-error">
          {messageFor(error)}
        </p>
      )}

      <form action={topUp} className="flex flex-col gap-4">
        <input type="hidden" name="method" value={method} />

        <div className="space-y-2">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Montos rápidos
          </span>
          <div className="grid grid-cols-4 gap-2">
            {QUICK_AMOUNTS.map((preset) => {
              const active = Number(amount) === preset;
              return (
                <motion.button
                  key={preset}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.2 }}
                  onClick={() => setAmount(String(preset))}
                  className={`rounded-xl border px-2 py-2 text-xs font-semibold tabular-nums transition-colors ${
                    active
                      ? "border-[#0b57d0] bg-[#d3e3fd] text-[#041e49] dark:border-[#a8c7fa] dark:bg-[#004a77] dark:text-[#c2e7ff]"
                      : "border-[#e0e3e7] bg-transparent text-[#444746] hover:bg-[#f0f4f9] dark:border-[#2e323d] dark:text-[#c4c7c5] dark:hover:bg-[#232730]"
                  }`}
                >
                  RD${preset}
                </motion.button>
              );
            })}
          </div>
        </div>

        <label className="field-label">
          <span>Monto personalizado (RD$)</span>
          <input
            className="input text-lg font-semibold tabular-nums"
            name="amount"
            type="number"
            min="1"
            max="10000"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </label>

        <div className="space-y-2">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Método de pago
          </span>
          <div className="grid gap-2">
            {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => {
              const selected = method === id;
              return (
                <motion.button
                  key={id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.2 }}
                  onClick={() => setMethod(id)}
                  className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                    selected
                      ? "border-blue-600 bg-blue-500/10 font-medium text-blue-700 dark:text-blue-300"
                      : "border-zinc-200 bg-white/50 text-zinc-700 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Recarga simulada: no se realiza ningún cobro real.
        </p>

        <motion.button
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", bounce: 0, duration: 0.2 }}
          className="button"
        >
          Confirmar recarga
        </motion.button>
      </form>
    </motion.div>
  );
}
