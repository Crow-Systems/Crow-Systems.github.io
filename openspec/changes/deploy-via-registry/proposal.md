# Proposal

## Why

Hoy la publicación de `crowsystems.com.mx` exige mantener un checkout actualizado dentro de labserv002 y ejecutar `mise run deploy` ahí (`docker compose up -d --build`), lo que obliga a sincronizar código y secretos en el host de producción. Además el flujo no tiene una comprobación automática post-flip ni una forma reproducible de repetir o revertir un deploy en sesiones posteriores. Publicar una imagen inmutable desde la estación de trabajo a un registry privado, y desplegarla por tag en labserv002, elimina la dependencia del checkout y hace verificable cada iteración.

## What Changes

- Se añaden tareas `mise` locales que construyen la imagen, la etiquetan con un tag inmutable (más `latest`) y la empujan al registry privado; el host remoto solo hace `pull` y `up -d` sobre una imagen, sin `build` ni clone.
- Todo host, puerto, ruta y nombre de imagen se lee de variables de entorno (`REGISTRY_HOST`, `REGISTRY_IMAGE`, `DEPLOY_HOST`, `DEPLOY_DIR`, `DEPLOY_SERVICE`, `DEPLOY_TAG`), nunca se hardcodea en `.mise.toml` ni en `docker-compose.yml`. Las variables faltantes producen error explícito.
- `docker-compose.yml` de labserv002 pasa de `build: context: .` a `image: ${REGISTRY_HOST}/${REGISTRY_IMAGE:-crowsys-www}:${DEPLOY_TAG:-latest}`, conservando `www_cloudflare`, `.cloudflare/` y la red `www`. El `.env.prod` del host sigue siendo la única fuente de build args y runtime.
- Se documenta `.env.deploy` (gitignored) y sus claves en `.env.example`, y se actualiza `docs/how-to/deploy-to-production.md` con el flujo registry-based.
- **Verify loop del deploy**: cada ejecución encadena `build -> push -> pull/up -> gates de verificación` (HTTP 200, canonical, `robots.txt`, `sitemap.xml` y endpoint de analytics derivado de `PUBLIC_UMAMI_BASE`). Si algún gate falla, el comando reporta el fallo y ejecuta rollback al tag anterior; el resultado queda registrado para que la siguiente sesión o iteración pueda repetir el ciclo sobre el estado observado.
- El esquema de analytics de producción (`/umami/*` con `PUBLIC_UMAMI_BASE=/umami`) permanece intacto; la diferencia entre entorno local y prod es deliberada y el verify loop la respeta comprobando el endpoint correspondiente al entorno desplegado.

## Capabilities

### New Capabilities
- `registry-deploy`: Imagen inmutable publicada en registry privado, despliegue por tag sin checkout en el host y verify loop reproducible con rollback y trazabilidad entre iteraciones.

### Modified Capabilities
(none)

## Impact

- `.mise.toml`: nuevas tareas de deploy/verify y reemplazo del flujo `tasks.build` / `tasks.deploy` actual.
- `docker-compose.yml` (y su copia de runtime en `~/domains/mx.com.crowsys/www/docker-compose.yml` de labserv002): `image:` en lugar de `build:`.
- `.env.example`, `.gitignore`, `docs/how-to/deploy-to-production.md`.
- Dependencias externas: registry privado `REGISTRY_HOST` con auth Docker ya configurada en ambos hosts; tunnel de Cloudflare existente sin cambios.
- No cambian copy, forms, audio, rutas ni SEO; `SITE_URL` y canonicals siguen gobernados por `.env.prod`.
