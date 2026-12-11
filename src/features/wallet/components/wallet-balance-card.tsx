const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

type WalletBalanceCardProps = {
  balance: number | null;
};

// HU04: tarjeta de saldo disponible.
export function WalletBalanceCard({ balance }: WalletBalanceCardProps) {
  return (
    <section className="rounded-xl bg-blue-700 p-6 text-white">
      <h2 className="text-sm">Saldo disponible</h2>
      <p className="text-3xl font-bold">
        {balance === null ? "No disponible" : money.format(balance)}
      </p>
    </section>
  );
}

