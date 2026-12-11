# RD Conecta

MVP: el ciudadano crea su cuenta, ve su saldo, lo recarga (simulado) y paga el Metro.

## Puesta en marcha

1. En Supabase: SQL Editor → pegar y ejecutar `supabase/migrations/001_wallet.sql`.
2. Crear `.env.local` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` usando los valores de Supabase (Project Settings → API).
3. `npm install` y `npm run dev` → http://localhost:3000

### Docker

En el servidor, crea `env.production` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; agrega `DATABASE_URL` si usarás Drizzle. Configura el remoto Git para usar SSH y asegúrate de que `/srv/.ssh/id_ed25519` y `/srv/.ssh/known_hosts` existan en el servidor. Ejecuta `docker compose --env-file env.production up -d --build` para iniciar la app de producción y el sincronizador. El servicio `git-sync` revisa `origin/main` cada minuto; si detecta un commit nuevo, actualiza el checkout y reconstruye la app. El sincronizador necesita acceso a `/var/run/docker.sock` para pedirle a Docker que despliegue la nueva imagen. `env.production` queda excluido de Git y del contexto de build. Supabase sigue siendo un servicio externo.

Si en Supabase está activo "Confirm email" (Authentication → Sign In / Providers), el usuario debe confirmar su correo antes de entrar.

## Flujo de trabajo

Nada va directo a `main`: rama por trabajo y Pull Request.
