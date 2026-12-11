import { BadgeCheck, CreditCard } from "lucide-react";

const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

type WalletBalanceCardProps = {
  balance: number | null;
  identityLinked?: boolean;
};

// HU04: Tarjeta de saldo con estética Material Design 3 (plana, sin brillos).
export function WalletBalanceCard({ balance, identityLinked }: WalletBalanceCardProps) {
  return (
    <section className="rounded-2xl bg-[#0b57d0] p-6 text-white dark:bg-[#0842a0]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#d3e3fd]">
          <CreditCard className="h-3.5 w-3.5" />
          Billetera RD Conecta
        </span>
        {identityLinked && (
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white">
            <BadgeCheck className="h-3.5 w-3.5" />
            Cédula verificada
          </span>
        )}
      </div>

      <div className="mt-5 space-y-1">
        <h2 className="text-xs font-medium text-[#d3e3fd]">Saldo disponible</h2>
        {balance === null ? (
          <div className="space-y-3">
            <p className="text-sm">No se pudo consultar el saldo.</p>
            <form action="/" method="get">
              <button className="button-tonal" type="submit">
                Reintentar
              </button>
            </form>
          </div>
        ) : (
          <p className="display-title text-3xl sm:text-4xl font-bold tabular-nums">
            {money.format(balance)}
          </p>
        )}
      </div>
    </section>
  );
}
