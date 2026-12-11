import { AppShell } from "@/components/app-shell";
import { IdentityCard, getIdentityStatus } from "@/features/identity";

// HU03: Vinculación de cédula
export default async function IdentityPage({ searchParams }: PageProps<"/identity">) {
  const [{ error, message }, status] = await Promise.all([searchParams, getIdentityStatus()]);

  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <IdentityCard status={status} error={error} message={message} />
      </div>
    </AppShell>
  );
}
