"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, BusFront, CableCar, TrainFront, Wallet } from "lucide-react";
import { payPublicTransport } from "../actions";
import type { TransportService } from "../services";
import { messageFor } from "@/lib/messages";
import type { TransactionReceipt } from "@/features/history/queries";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { ToastNotice } from "@/components/toast-notice";

type MetroPayCardProps = {
  balance: number | null;
  error?: string | string[];
  receipt: TransactionReceipt | null;
  initialService?: TransportService;
};

const FARE = 35;
const SERVICES = [
  { id: "metro_line_1", label: "Metro · Línea 1", detail: "Mamá Tingó ↔ Centro de los Héroes", icon: TrainFront },
  { id: "metro_line_2", label: "Metro · Línea 2", detail: "María Montez ↔ Concepción Bona", icon: TrainFront },
  { id: "omsa", label: "OMSA", detail: "Pago de pasaje con tu billetera RD Conecta", icon: BusFront },
  { id: "teleferico", label: "Teleférico", detail: "Pago de pasaje con tu billetera RD Conecta", icon: CableCar },
] as const;

const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

// HU06 + HU07: pago de Metro, OMSA y Teleférico desde una sola billetera.
export function MetroPayCard({ balance, error, receipt, initialService = "metro_line_1" }: MetroPayCardProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const confirmed = useRef(false);
  const [service, setService] = useState<TransportService>(initialService);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasEnough = balance !== null && balance >= FARE;
  const needsTopUp = balance === null ? error === "insufficient_balance" : !hasEnough;
  const blockedPaymentLabel = balance === null ? "Saldo no disponible" : "Saldo insuficiente";
  const selectedService = SERVICES.find((item) => item.id === service)!;
  const estimatedBalance = balance === null ? null : balance - FARE;
  const isTopUpReceipt = receipt?.type === "top_up";

  function guardSubmit(event: FormEvent<HTMLFormElement>) {
    if (confirmed.current) return;
    event.preventDefault();
    setConfirmOpen(true);
  }

  function confirmPayment() {
    confirmed.current = true;
    setIsSubmitting(true);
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
          Transporte
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <BusFront className="h-5 w-5" />
        </div>
        <h1 className="display-title text-2xl font-semibold">Pagar transporte público</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Elige un servicio y paga el pasaje con el saldo de tu billetera.
        </p>
      </div>

      {receipt && (
        <ToastNotice
          variant="success"
          title={isTopUpReceipt ? "Recarga completada" : "Pago realizado"}
          description={`${receipt.description ?? (isTopUpReceipt ? "Recarga de billetera" : "Pago de transporte")} · ${money.format(receipt.amount)}`}
        >
          Nuevo saldo: {receipt.balanceAfter === null
            ? balance === null ? "No disponible" : money.format(balance)
            : money.format(receipt.balanceAfter)} · Comprobante #{receipt.id}
        </ToastNotice>
      )}

      {error && (
        <ToastNotice
          variant="error"
          title="No se pudo completar el pago"
          description={messageFor(error) ?? "Revisa tu saldo e inténtalo de nuevo."}
        />
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="surface-tonal p-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Saldo disponible</p>
          <p className="mt-1 text-lg font-bold tabular-nums">
            {balance === null ? "No disponible" : money.format(balance)}
          </p>
        </div>
        <div className="surface-tonal p-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Pasaje</p>
          <p className="mt-1 text-lg font-bold tabular-nums text-blue-600 dark:text-blue-400">
            {money.format(FARE)}
          </p>
        </div>
      </div>

      <form ref={formRef} action={payPublicTransport} onSubmit={guardSubmit} className="space-y-4">
        <input type="hidden" name="service" value={service} />
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-medium">Selecciona el servicio</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {SERVICES.map(({ id, label, detail, icon: Icon }) => {
              const selected = service === id;
              return (
                <motion.button
                  key={id}
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.2 }}
                  onClick={() => setService(id)}
                  aria-pressed={selected}
                  className={`tactile flex min-h-20 items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    selected
                      ? "border-blue-600 bg-blue-500/10 text-blue-800 dark:border-blue-400 dark:text-blue-200"
                      : "border-zinc-200 bg-white/50 text-zinc-700 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  <span className={`mt-0.5 rounded-xl p-2 ${selected ? "bg-blue-500/10" : "bg-zinc-100 dark:bg-zinc-800"}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="mt-0.5 block text-xs opacity-75">{detail}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-sm dark:border-zinc-800">
          <span className="text-zinc-600 dark:text-zinc-400">{selectedService.label}</span>
          <span className="font-semibold tabular-nums">{money.format(FARE)}</span>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", bounce: 0, duration: 0.2 }}
          className="button"
          disabled={!hasEnough || isSubmitting}
        >
          {isSubmitting ? "Procesando…" : hasEnough ? "Revisar pago" : blockedPaymentLabel}
        </motion.button>
        {needsTopUp && (
          <Link href={{ pathname: "/top-up", query: { transport: service } }} className="button-tonal min-h-11 w-full">
            <Wallet className="h-4 w-4" aria-hidden="true" />
            Recargar billetera
          </Link>
        )}
      </form>

      <ConfirmationDialog
        open={confirmOpen}
        title="Confirmar pago de transporte"
        description="Verifica el servicio y el saldo que quedará después del pago."
        confirmLabel="Confirmar pago"
        busy={isSubmitting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmPayment}
      >
        <dl className="surface-tonal space-y-3 rounded-xl p-4 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-zinc-600 dark:text-zinc-400">Servicio</dt>
            <dd className="text-right font-semibold">{selectedService.label}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-zinc-600 dark:text-zinc-400">Monto del pasaje</dt>
            <dd className="font-semibold tabular-nums">{money.format(FARE)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-zinc-600 dark:text-zinc-400">Saldo actual</dt>
            <dd className="font-medium tabular-nums">{balance === null ? "No disponible" : money.format(balance)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-zinc-300/70 pt-3 font-semibold dark:border-zinc-700">
            <dt>Saldo después del pago</dt>
            <dd className="tabular-nums">{estimatedBalance === null ? "No disponible" : money.format(estimatedBalance)}</dd>
          </div>
        </dl>
      </ConfirmationDialog>
    </motion.div>
  );
}
