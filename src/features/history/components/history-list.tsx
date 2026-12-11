"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownLeft, ArrowLeft, ChevronDown, Clock, Receipt, TrainFront } from "lucide-react";
import type { HistoryItem } from "../queries";

type HistoryListProps = {
  items: HistoryItem[];
};

const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

// HU11: Historial con detalle expandible por transacción y estado vacío.
export function HistoryList({ items }: HistoryListProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);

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
          Movimientos
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <Receipt className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Historial de viajes y pagos</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Toca cualquier movimiento para ver su detalle completo.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-200 p-8 text-center space-y-2 dark:border-zinc-800">
          <Clock className="mx-auto h-7 w-7 text-zinc-400" />
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            No existen movimientos registrados
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Tus recargas y pagos de transporte aparecerán aquí.
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => {
            const isTopUp = item.type === "top_up";
            const isOpen = selectedId === item.id;
            const date = new Date(item.createdAt);

            return (
              <li
                key={item.id}
                className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/60 dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.2 }}
                  onClick={() => setSelectedId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        isTopUp
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                      }`}
                    >
                      {isTopUp ? (
                        <ArrowDownLeft className="h-4 w-4" />
                      ) : (
                        <TrainFront className="h-4 w-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {isTopUp ? "Recarga de billetera" : item.description || "Pago de transporte"}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {date.toLocaleDateString("es-DO", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-sm font-bold tabular-nums ${
                        isTopUp
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-zinc-900 dark:text-zinc-100"
                      }`}
                    >
                      {isTopUp ? "+" : "-"}
                      {money.format(item.amount)}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </motion.button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", bounce: 0, duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <dl className="grid grid-cols-2 gap-2 border-t border-zinc-200/70 bg-zinc-50/70 px-4 py-3 text-xs dark:border-zinc-800 dark:bg-zinc-950/40">
                        <div>
                          <dt className="text-zinc-500 dark:text-zinc-400">Tipo</dt>
                          <dd className="font-medium">
                            {isTopUp ? "Recarga" : "Pago de transporte"}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-zinc-500 dark:text-zinc-400">Estado</dt>
                          <dd className="font-medium text-emerald-600 dark:text-emerald-400">
                            Completado
                          </dd>
                        </div>
                        <div>
                          <dt className="text-zinc-500 dark:text-zinc-400">Fecha y hora</dt>
                          <dd className="font-medium tabular-nums">
                            {date.toLocaleString("es-DO")}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-zinc-500 dark:text-zinc-400">Referencia</dt>
                          <dd className="font-mono">#{item.id}</dd>
                        </div>
                      </dl>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      )}
    </motion.div>
  );
}

