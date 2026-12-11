# RD Conecta

MVP: el ciudadano crea su cuenta, consulta su saldo, recarga y paga el Metro, OMSA o el Teleférico.

## Puesta en marcha

1. En Supabase, ejecuta en orden las migraciones de `supabase/migrations` (incluida `003_transport_and_transaction_notices.sql` para los pagos de OMSA/Teleférico y sus comprobantes dentro de la app).
2. Crea `.env.local` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` desde la configuración API de Supabase.
3. Ejecuta `npm install` y `npm run dev` para abrir http://localhost:3000.

## Docker en producción

Crea `env.production` con `SITE_URL=https://rd-conecta.kevin.services`, `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Agrega `DATABASE_URL` si usas Drizzle. Inicia con `docker compose --env-file env.production up -d --build`.

El servicio `git-sync` revisa `origin/main` cada minuto y reconstruye la app cuando encuentra un commit nuevo. Necesita un remoto Git por SSH, `/srv/.ssh/id_ed25519`, `/srv/.ssh/known_hosts` y acceso a `/var/run/docker.sock`. `env.production` no se debe subir a Git.

## Activación y recuperación por correo

El código usa Supabase Auth para registro, activación y restablecimiento. Para probar el envío a direcciones externas, configura un SMTP personalizado en Supabase Auth. En sus ajustes de SMTP, establece el correo remitente autorizado y el nombre **RD Conecta**. El contenedor no necesita credenciales SMTP.

En Supabase Auth usa `https://rd-conecta.kevin.services` como Site URL. Agrega estas URLs exactas en Redirect URLs:

- `https://rd-conecta.kevin.services/auth/confirm?flow=signup`
- `https://rd-conecta.kevin.services/auth/confirm?flow=recovery`

En Supabase Dashboard, abre Authentication → Email Templates. Copia `supabase/templates/confirmation.html` en la plantilla Confirm signup y usa el asunto `Confirma tu cuenta de RD Conecta`. Copia `supabase/templates/recovery.html` en Reset password y usa `Restablece tu contraseña de RD Conecta`. Mantén `{{ .ConfirmationURL }}` en los botones y desactiva el seguimiento de clics del proveedor para que no reescriba los enlaces.

La configuración del remitente y las plantillas se guarda en Supabase Dashboard; los archivos del repositorio sirven como fuente para copiarlas.

## Flujo de trabajo

Nada va directamente a `main`: trabaja en una rama y abre un Pull Request.
