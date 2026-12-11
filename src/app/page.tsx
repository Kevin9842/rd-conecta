import Link from "next/link";
import { ArrowDownLeft, BadgeCheck, IdCard, PlusCircle, Receipt, TrainFront } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { getTransactionHistory } from "@/features/history";
import { getIdentityStatus } from "@/features/identity";
import { WalletBalanceCard, getWalletOverview } from "@/features/wallet";
import { messageFor } from "@/lib/messages";

const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

// HU04: Pantalla principal responsive (mobile, tablet y PC).
export default async function Home({ searchParams }: PageProps<"/">) {
  const [{ message, recharged, balance: updatedBalance }, wallet, identity, recent] =
    await Promise.all([
      searchParams,
      getWalletOverview(),
      getIdentityStatus(),
      getTransactionHistory(4),
    ]);

  const showTopUpDetails =
    message === "top_up_ok" &&
    typeof recharged === "string" &&
    recharged !== "" &&
    typeof updatedBalance === "string" &&
    updatedBalance !== "";

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-[#5f6368] dark:text-[#9aa0a6]">
            Cuenta ciudadana
          </p>
          <h1 className="display-title text-2xl sm:text-3xl font-semibold">
            Hola, {wallet.fullName}
          </h1>
        </header>

        {message && (
          <div role="status" className="alert-success space-y-0.5">
            <p>{messageFor(message)}</p>
            {showTopUpDetails && (
              <p className="text-xs opacity-90 tabular-nums">
                Recargado: <strong>{money.format(Number(recharged))}</strong> · Nuevo saldo:{" "}
                <strong>{money.format(Number(updatedBalance))}</strong>
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Columna principal: tarjeta de saldo y accesos rápidos */}
          <div className="space-y-5 lg:col-span-7">
            <WalletBalanceCard balance={wallet.balance} identityLinked={identity.linked} />

            <section aria-label="Accesos rápidos" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Link
                href="/top-up"
                className="tactile surface-card flex flex-col items-start gap-2.5 p-4 hover:bg-[#f0f4f9] dark:hover:bg-[#232730]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3e3fd] text-[#041e49] dark:bg-[#004a77] dark:text-[#c2e7ff]">
                  <PlusCircle className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">Recargar</span>
              </Link>

              <Link
                href="/metro"
                className="tactile surface-card flex flex-col items-start gap-2.5 p-4 hover:bg-[#f0f4f9] dark:hover:bg-[#232730]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3e3fd] text-[#041e49] dark:bg-[#004a77] dark:text-[#c2e7ff]">
                  <TrainFront className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">Pagar Metro</span>
              </Link>

              <Link
                href="/history"
                className="tactile surface-card flex flex-col items-start gap-2.5 p-4 hover:bg-[#f0f4f9] dark:hover:bg-[#232730]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3e3fd] text-[#041e49] dark:bg-[#004a77] dark:text-[#c2e7ff]">
                  <Receipt className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">Historial</span>
              </Link>

              <Link
                href="/identity"
                className="tactile surface-card flex flex-col items-start gap-2.5 p-4 hover:bg-[#f0f4f9] dark:hover:bg-[#232730]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3e3fd] text-[#041e49] dark:bg-[#004a77] dark:text-[#c2e7ff]">
                  <IdCard className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">
                  {identity.linked ? "Mi cédula" : "Vincular"}
                </span>
              </Link>
            </section>
          </div>

          {/* Columna secundaria: identidad y últimos movimientos */}
          <div className="space-y-5 lg:col-span-5">
            <section className="surface-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Identidad ciudadana</h2>
                <Link
                  href="/identity"
                  className="text-xs font-medium text-[#0b57d0] hover:underline dark:text-[#a8c7fa]"
                >
                  {identity.linked ? "Ver detalle" : "Vincular ahora"}
                </Link>
              </div>
              {identity.linked ? (
                <div className="flex items-center gap-2.5 text-sm">
                  <BadgeCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="font-medium">Cédula verificada</p>
                    <p className="font-mono text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                      {identity.cedulaMasked}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                  Aún no has vinculado tu cédula a esta cuenta.
                </p>
              )}
            </section>

            <section className="surface-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Actividad reciente</h2>
                <Link
                  href="/history"
                  className="text-xs font-medium text-[#0b57d0] hover:underline dark:text-[#a8c7fa]"
                >
                  Ver todo
                </Link>
              </div>

              {recent.length === 0 ? (
                <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                  No existen movimientos registrados.
                </p>
              ) : (
                <ul className="divide-y divide-[#e0e3e7] dark:divide-[#2e323d]">
                  {recent.map((item) => {
                    const isTopUp = item.type === "top_up";
                    return (
                      <li key={item.id} className="flex items-center justify-between py-2.5 text-sm">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-[#444746] dark:bg-[#232730] dark:text-[#c4c7c5]">
                            {isTopUp ? (
                              <ArrowDownLeft className="h-4 w-4" />
                            ) : (
                              <TrainFront className="h-4 w-4" />
                            )}
                          </span>
                          <span className="truncate font-medium">
                            {isTopUp ? "Recarga" : item.description || "Pago del Metro"}
                          </span>
                        </div>
                        <span
                          className={`shrink-0 font-semibold tabular-nums ${
                            isTopUp ? "text-emerald-700 dark:text-emerald-400" : ""
                          }`}
                        >
                          {isTopUp ? "+" : "-"}
                          {money.format(item.amount)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
