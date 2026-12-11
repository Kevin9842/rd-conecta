import { LoginForm } from "@/features/auth";

// HU02
export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { error, message } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <LoginForm error={error} message={message} />
      </div>
    </div>
  );
}
