// User-facing text by code: URLs only carry codes, so nobody can inject text into the page.
export const MESSAGES: Record<string, string> = {
  invalid_credentials: "Correo o contraseña incorrectos.",
  email_not_confirmed: "Confirma tu correo antes de iniciar sesión.",
  user_already_exists: "Ya existe una cuenta con ese correo.",
  weak_password: "La contraseña debe tener al menos 6 caracteres.",
  missing_fields: "Completa todos los campos.",
  invalid_amount: "Ingresa un monto entre RD$1 y RD$10,000.",
  check_email: "Cuenta creada. Revisa tu correo para confirmarla.",
  top_up_ok: "Recarga realizada con éxito.",
  unknown: "Ocurrió un error. Intenta de nuevo.",
};

export function messageFor(code: string | string[] | undefined) {
  return typeof code === "string" ? (MESSAGES[code] ?? MESSAGES.unknown) : undefined;
}
