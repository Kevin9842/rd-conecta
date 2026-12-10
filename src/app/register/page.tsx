import Link from "next/link";
import { signUp } from "@/app/actions";
import { messageFor } from "@/lib/messages";

// HU01
export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const { error } = await searchParams;

  return (
    <form action={signUp} className="flex flex-col gap-3">
      <h1 className="text-2xl font-semibold">Crear cuenta</h1>
      {error && <p role="alert" className="text-red-600">{messageFor(error)}</p>}
      <label>
        Nombre completo
        <input className="input" name="fullName" autoComplete="name" required />
      </label>
      <label>
        Correo electrónico
        <input className="input" name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Contraseña
        <input className="input" name="password" type="password" autoComplete="new-password" minLength={6} required />
      </label>
      <button className="button">Registrarme</button>
      <p>
        ¿Ya tienes cuenta? <Link className="underline" href="/login">Inicia sesión</Link>
      </p>
    </form>
  );
}
