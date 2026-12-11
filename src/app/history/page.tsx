import { AppShell } from "@/components/app-shell";
import { HistoryList, getTransactionHistory } from "@/features/history";

// HU11: Historial de viajes y pagos
export default async function HistoryPage() {
  const items = await getTransactionHistory();

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <HistoryList items={items} />
      </div>
    </AppShell>
  );
}
