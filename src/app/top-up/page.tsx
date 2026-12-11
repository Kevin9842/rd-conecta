import { TopUpForm } from "@/features/wallet";

// HU05: simulated, no real payment gateway.
export default async function TopUpPage({ searchParams }: PageProps<"/top-up">) {
  const { error } = await searchParams;

  return <TopUpForm error={error} />;
}
