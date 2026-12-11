import Link from "next/link";
import { topUp } from "../actions";
import { messageFor } from "@/lib/messages";

type TopUpFormProps = {
  error?: string | string[];
};

// HU05: Recarga de billetera (simulada, sin pasarela de pago real).
export function TopUpForm({ error }: TopUpFormProps) {
  return (
    <form action={topUp} className="flex flex-col gap-3">
      <h1 className="text-2xl font-semibold">Recargar saldo</h1>
      {error && <p role="alert" className="text-red-600">{messageFor(error)}</p>}
      <label>
        Monto (RD$)
        <input className="input" name="amount" type="number" min="1" max="10000" step="0.01" required />
      </label>
      <p className="text-sm text-zinc-500">Recarga simulada: no se realiza ningún cobro real.</p>
      <button className="button">Recargar</button>
      <Link className="text-center underline" href="/">Volver</Link>
    </form>
  );
}

