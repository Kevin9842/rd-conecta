import { AppShell } from "@/components/app-shell";
import { TopUpForm, getWalletOverview } from "@/features/wallet";
import { getTransactionReceipt } from "@/features/history";

// HU05: recarga de demostración sin pasarela de pago real.
export default async function TopUpPage({ searchParams }: PageProps<"/top-up">) {
  const [{ error, receipt: receiptId }, wallet] = await Promise.all([
    searchParams,
    getWalletOverview(),
  ]);
  const receipt = await getTransactionReceipt(receiptId);

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <TopUpForm error={error} receipt={receipt} balance={wallet.balance} />
      </div>
    </AppShell>
  );
}
