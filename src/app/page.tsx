import Link from "next/link";
import { signOut } from "@/app/actions";
import { createClient } from "@/lib/supabase/server";
import { messageFor } from "@/lib/messages";

const money = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

// HU04
export default async function Home({ searchParams }: PageProps<"/">) {
  const { message } = await searchParams;
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  // RLS returns only this user's wallet.
  const { data: wallet, error } = await supabase.from("wallets").select("balance").single();

  return (
    <>
      <h1 className="text-2xl font-semibold">
        Hola, {claims?.claims.user_metadata?.full_name ?? "ciudadano"}
      </h1>
      {message && <p role="status" className="text-green-700">{messageFor(message)}</p>}
      <section className="rounded-xl bg-blue-700 p-6 text-white">
        <h2 className="text-sm">Saldo disponible</h2>
        <p className="text-3xl font-bold">
          {error ? "No disponible" : money.format(Number(wallet.balance))}
        </p>
      </section>
      <Link className="button text-center" href="/top-up">Recargar saldo</Link>
      <form action={signOut}>
        <button className="w-full underline">Cerrar sesión</button>
      </form>
    </>
  );
}
