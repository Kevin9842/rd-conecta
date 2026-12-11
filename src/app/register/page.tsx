import { RegisterForm } from "@/features/auth";

// HU01
export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <RegisterForm error={error} />
      </div>
    </div>
  );
}
