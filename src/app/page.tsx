import Link from "next/link";
import { signOut } from "@/features/auth/actions";
import { WalletBalanceCard, getWalletOverview } from "@/features/wallet";
import { messageFor } from "@/lib/messages";

// HU04
export default async function Home({ searchParams }: PageProps<"/">) {
  const { message } = await searchParams;
  const { fullName, balance } = await getWalletOverview();

  return (
    <>
      <h1 className="text-2xl font-semibold">Hola, {fullName}</h1>
      {message && <p role="status" className="text-green-700">{messageFor(message)}</p>}
      <WalletBalanceCard balance={balance} />
      <Link className="button text-center" href="/top-up">Recargar saldo</Link>
      <form action={signOut}>
        <button className="w-full underline">Cerrar sesión</button>
      </form>
    </>
  );
}
