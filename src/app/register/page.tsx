import { RegisterForm } from "@/features/auth";

// HU01
export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const { error } = await searchParams;

  return <RegisterForm error={error} />;
}
