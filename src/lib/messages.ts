// User-facing text by code: URLs only carry codes, so nobody can inject text into the page.
export const MESSAGES: Record<string, string> = {
  invalid_credentials: "Correo o contraseña incorrectos.",
  email_not_confirmed: "Confirma tu correo antes de iniciar sesión.",
  user_already_exists: "Ya existe una cuenta con ese correo.",
  weak_password: "La contraseña debe tener al menos 6 caracteres.",
  missing_fields: "Completa todos los campos obligatorios.",
  invalid_amount: "Ingresa un monto válido entre RD$1 y RD$10,000.",
  payment_declined: "La entidad de pago rechazó la transacción. Tu saldo no fue modificado.",
  check_email: "Cuenta creada. Revisa tu correo para confirmarla.",
  email_confirmed: "Correo confirmado. Tu cuenta ya está activa; inicia sesión para continuar.",
  auth_config_missing: "No se pudo generar el enlace de autenticación. Configura la URL pública del sitio e inténtalo de nuevo.",
  activation_link_invalid: "El enlace de activación no es válido o ya expiró. Regístrate de nuevo o contacta con soporte.",
  reset_email_sent: "Si el correo está registrado, enviamos un enlace para restablecer tu contraseña.",
  password_updated: "Contraseña actualizada correctamente.",
  same_password: "La nueva contraseña debe ser distinta de la anterior.",
  reset_link_invalid: "El enlace no es válido o ya expiró. Solicita uno nuevo.",
  top_up_ok:"Recarga realizada con éxito.",
  invalid_cedula: "La cédula ingresada no es válida. Verifica los 11 dígitos.",
  cedula_already_linked: "Esta cédula ya está vinculada a otra cuenta.",
  user_already_linked: "Tu cuenta ya tiene una cédula vinculada.",
  cedula_linked_ok: "Identidad validada y cédula vinculada correctamente.",
  insufficient_balance: "Saldo insuficiente para pagar el pasaje (RD$ 35.00). Recarga tu billetera.",
  metro_paid_ok: "Pasaje del Metro aprobado. ¡Buen viaje!",
  migration_pending: "Falta ejecutar la migración 002_identity_and_metro.sql en Supabase.",
  unknown: "Ocurrió un error. Intenta de nuevo.",
};

export function messageFor(code: string | string[] | undefined) {
  return typeof code === "string" ? (MESSAGES[code] ?? MESSAGES.unknown) : undefined;
}
