import { AppShell } from "@/components/app-shell";
import { MetroPayCard } from "@/features/metro";
import { getWalletOverview } from "@/features/wallet";
import { getTransactionReceipt } from "@/features/history";
import { isTransportService } from "@/features/metro/services";

// HU06 + HU07: pagos de transporte público.
export default async function MetroPage({ searchParams }: PageProps<"/metro">) {
  const [{ error, receipt: receiptId, service }, wallet] = await Promise.all([
    searchParams,
    getWalletOverview(),
  ]);
  const receipt = await getTransactionReceipt(receiptId);
  const initialService = isTransportService(service) ? service : undefined;

  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <MetroPayCard
          key={initialService}
          initialService={initialService}
          balance={wallet.balance}
          error={error}
          receipt={receipt}
        />
      </div>
    </AppShell>
  );
}
