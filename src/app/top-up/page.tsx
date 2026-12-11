import { AppShell } from "@/components/app-shell";
import { TopUpForm, getWalletOverview } from "@/features/wallet";
import { getTransactionReceipt } from "@/features/history";
import { isTransportService } from "@/features/metro/services";

// HU05: recarga de demostración sin pasarela de pago real.
export default async function TopUpPage({ searchParams }: PageProps<"/top-up">) {
  const [{ error, receipt: receiptId, transport }, wallet] = await Promise.all([
    searchParams,
    getWalletOverview(),
  ]);
  const receipt = await getTransactionReceipt(receiptId);

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <TopUpForm
          error={error}
          receipt={receipt}
          balance={wallet.balance}
          transportService={isTransportService(transport) ? transport : undefined}
        />
      </div>
    </AppShell>
  );
}
