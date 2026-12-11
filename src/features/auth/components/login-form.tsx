import Link from "next/link";
import { signIn } from "../actions";
import { messageFor } from "@/lib/messages";

type LoginFormProps = {
  error?: string | string[];
  message?: string | string[];
};

// HU02: Inicio de sesión
export function LoginForm({ error, message }: LoginFormProps) {
  return (
    <form action={signIn} className="flex flex-col gap-3">
      <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
      {message && <p role="status" className="text-green-700">{messageFor(message)}</p>}
      {error && <p role="alert" className="text-red-600">{messageFor(error)}</p>}
      <label>
        Correo electrónico
        <input className="input" name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Contraseña
        <input className="input" name="password" type="password" autoComplete="current-password" required />
      </label>
      <button className="button">Entrar</button>
      <p>
        ¿No tienes cuenta? <Link className="underline" href="/register">Regístrate</Link>
      </p>
    </form>
  );
}

