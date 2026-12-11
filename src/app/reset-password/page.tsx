import { ResetPasswordForm } from "@/features/auth";

// HU02 Criterio 3: solo llega aquí con sesión (proxy.ts manda a /login a quien no la tenga).
export default async function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <ResetPasswordForm error={error} />
      </div>
    </div>
  );
}
