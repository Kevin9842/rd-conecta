"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, TrainFront, Wallet } from "lucide-react";
import { payMetro } from "../actions";
import { messageFor } from "@/lib/messages";

type MetroPayCardProps = {
  balance: number | null;
  error?: string | string[];
  message?: string | string[];
  paidLine?: string | string[];
  newBalance?: string | string[];
};

const METRO_FARE = 35;
const LINES = [
  { id: "Línea 1", subtitle: "Mamá Tingó ↔ Centro de los Héroes" },
  { id: "Línea 2", subtitle: "María Montez ↔ Concepción Bona" },
  { id: "Teleférico", subtitle: "Gualey ↔ Charles de Gaulle" },
] as const;

const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

// HU06: Pago del Metro con feedback físico e inmediato.
export function MetroPayCard({
  balance,
  error,
  message,
  paidLine,
  newBalance,
}: MetroPayCardProps) {
  const [line, setLine] = useState<string>("Línea 1");
  const hasEnough = balance !== null && balance >= METRO_FARE;
  const paidOk = message === "metro_paid_ok";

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
          Transporte
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <TrainFront className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Pagar el Metro</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Selecciona tu línea y confirma el pasaje único de {money.format(METRO_FARE)}.
        </p>
      </div>

      {paidOk && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", bounce: 0, duration: 0.35 }}
          role="status"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-1.5"
        >
          <div className="flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-5 w-5" />
            <span>{messageFor(message)}</span>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-300">
            Servicio: <strong>{typeof paidLine === "string" ? paidLine : "Metro"}</strong> · Nuevo saldo:{" "}
            <strong className="tabular-nums">
              {typeof newBalance === "string" && newBalance !== ""
                ? money.format(Number(newBalance))
                : balance !== null
                  ? money.format(balance)
                  : "—"}
            </strong>
          </p>
        </motion.div>
      )}

      {error && (
        <div role="alert" className="alert-error space-y-2">
          <p>{messageFor(error)}</p>
          {error === "insufficient_balance" && (
            <Link
              href="/top-up"
              className="inline-flex items-center gap-1.5 font-semibold underline"
            >
              <Wallet className="h-3.5 w-3.5" />
              Ir a recargar billetera
            </Link>
          )}
        </div>
      )}

      <div className="flex items-center justify-between rounded-2xl bg-zinc-100/80 px-4 py-3 dark:bg-zinc-800/60">
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Saldo disponible</p>
          <p className="text-lg font-bold tabular-nums">
            {balance === null ? "No disponible" : money.format(balance)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Tarifa pasaje</p>
          <p className="text-lg font-bold tabular-nums text-blue-600 dark:text-blue-400">
            {money.format(METRO_FARE)}
          </p>
        </div>
      </div>

      <form action={payMetro} className="flex flex-col gap-4">
        <input type="hidden" name="line" value={line} />

        <div className="space-y-2">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Servicio disponible
          </span>
          <div className="grid gap-2">
            {LINES.map((item) => {
              const selected = line === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.2 }}
                  onClick={() => setLine(item.id)}
                  className={`flex flex-col rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                    selected
                      ? "border-blue-600 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                      : "border-zinc-200 bg-white/50 text-zinc-700 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300"
                  }`}
                >
                  <span className="text-sm font-semibold">{item.id}</span>
                  <span className="text-xs opacity-75">{item.subtitle}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", bounce: 0, duration: 0.2 }}
          className="button"
        >
          {hasEnough ? `Pagar ${money.format(METRO_FARE)}` : "Intentar pago"}
        </motion.button>
      </form>
    </motion.div>
  );
}

