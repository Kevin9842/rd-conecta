import { ForgotPasswordForm } from "@/features/auth";

// HU02 Criterio 3: Recuperación de contraseña
export default async function ForgotPasswordPage({ searchParams }: PageProps<"/forgot-password">) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <ForgotPasswordForm error={error} />
      </div>
    </div>
  );
}
