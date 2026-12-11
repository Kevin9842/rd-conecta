import { AppShell } from "@/components/app-shell";
import { MetroPayCard } from "@/features/metro";
import { getWalletOverview } from "@/features/wallet";
import { getTransactionReceipt } from "@/features/history";

// HU06 + HU07: pagos de transporte público.
export default async function MetroPage({ searchParams }: PageProps<"/metro">) {
  const [{ error, receipt: receiptId }, wallet] = await Promise.all([
    searchParams,
    getWalletOverview(),
  ]);
  const receipt = await getTransactionReceipt(receiptId);

  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <MetroPayCard
          balance={wallet.balance}
          error={error}
          receipt={receipt}
        />
      </div>
    </AppShell>
  );
}
