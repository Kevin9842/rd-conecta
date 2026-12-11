# RD Conecta

MVP: el ciudadano crea su cuenta, ve su saldo, lo recarga (simulado) y paga el Metro.

## Puesta en marcha

1. En Supabase: SQL Editor → pegar y ejecutar `supabase/migrations/001_wallet.sql`.
2. Crear `.env.local` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` usando los valores de Supabase (Project Settings → API).
3. `npm install` y `npm run dev` → http://localhost:3000

### Docker

En el servidor, crea `env.production` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; agrega `DATABASE_URL` si usarás Drizzle. Configura el remoto Git para usar SSH y asegúrate de que `/srv/.ssh/id_ed25519` y `/srv/.ssh/known_hosts` existan en el servidor. Ejecuta `docker compose --env-file env.production up -d --build` para iniciar la app de producción y el sincronizador. El servicio `git-sync` revisa `origin/main` cada minuto; si detecta un commit nuevo, actualiza el checkout y reconstruye la app. El sincronizador necesita acceso a `/var/run/docker.sock` para pedirle a Docker que despliegue la nueva imagen. `env.production` queda excluido de Git y del contexto de build. Supabase sigue siendo un servicio externo.

Si en Supabase está activo "Confirm email" (Authentication → Sign In / Providers), el usuario debe confirmar su correo antes de entrar.

### Correos de autenticación

En `env.production`, define `SITE_URL` con la URL pública de esta app. En Supabase, configura esa dirección como Site URL y agrega estas dos URLs exactas a Redirect URLs:

- `${SITE_URL}/auth/confirm?flow=signup`
- `${SITE_URL}/auth/confirm?flow=recovery`

Configura un SMTP personalizado en Supabase Auth para que los correos de activación y recuperación lleguen a usuarios externos. Mantén `{{ .ConfirmationURL }}` en las plantillas para que Supabase aplique el redirect configurado. La app solicita y valida los enlaces con Supabase Auth; el contenedor no necesita credenciales SMTP.

### Correos de autenticación

Configura `SITE_URL` en `env.production` con la URL pública de la app. En la configuración de URL de Supabase, usa esa URL como sitio y permite `${SITE_URL}/auth/confirm` como redirect. Para enviar correos a usuarios reales, configura un servidor SMTP personalizado en Supabase Auth. La app usa Supabase Auth para enviar la confirmación y la recuperación; no requiere credenciales SMTP en el contenedor.

## Flujo de trabajo

Nada va directo a `main`: rama por trabajo y Pull Request.
