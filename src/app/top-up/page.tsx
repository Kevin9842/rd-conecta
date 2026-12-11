import { AppShell } from "@/components/app-shell";
import { TopUpForm } from "@/features/wallet";

// HU05: simulated, no real payment gateway.
export default async function TopUpPage({ searchParams }: PageProps<"/top-up">) {
  const { error } = await searchParams;

  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <TopUpForm error={error} />
      </div>
    </AppShell>
  );
}
