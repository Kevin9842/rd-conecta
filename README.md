# RD Conecta

MVP: el ciudadano crea su cuenta, ve su saldo, lo recarga (simulado) y paga el Metro.

## Puesta en marcha

1. En Supabase: SQL Editor → pegar y ejecutar `supabase/migrations/001_wallet.sql`.
2. Copiar `.env.example` a `.env.local` y llenar URL y llave (Project Settings → API).
3. `npm install` y `npm run dev` → http://localhost:3000

Si en Supabase está activo "Confirm email" (Authentication → Sign In / Providers), el usuario debe confirmar su correo antes de entrar.

## Flujo de trabajo

Nada va directo a `main`: rama por trabajo y Pull Request.
