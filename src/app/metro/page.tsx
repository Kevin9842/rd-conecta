import { AppShell } from "@/components/app-shell";
import { MetroPayCard } from "@/features/metro";
import { getWalletOverview } from "@/features/wallet";

// HU06: Pago del Metro
export default async function MetroPage({ searchParams }: PageProps<"/metro">) {
  const [{ error, message, line, balance: newBalance }, wallet] = await Promise.all([
    searchParams,
    getWalletOverview(),
  ]);

  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <MetroPayCard
          balance={wallet.balance}
          error={error}
          message={message}
          paidLine={line}
          newBalance={newBalance}
        />
      </div>
    </AppShell>
  );
}
