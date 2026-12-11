import { LoginForm } from "@/features/auth";

// HU02
export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { error, message } = await searchParams;

  return <LoginForm error={error} message={message} />;
}
