# Tasks

## 1. Configuración del entorno sin hosts hardcodeados

- [x] 1.1 Añadir `.env.deploy` a `.gitignore` y documentar `REGISTRY_HOST`, `REGISTRY_IMAGE`, `DEPLOY_HOST`, `DEPLOY_DIR`, `DEPLOY_SERVICE` en `.env.example` sin valores reales; verificar con `git check-ignore -v .env.deploy` y `grep` de que `.env.example` no contiene IPs ni hostnames literales.
- [x] 1.2 Crear `.env.deploy` local (gitignored) con los valores reales del registry y labserv002; verificar que `set -a && . ./.env.deploy && set +a && test -n "$REGISTRY_HOST" && test -n "$DEPLOY_HOST"` pasa y que `git status --short` no lo muestra.

## 2. Tareas mise de publicación y despliegue

- [x] 2.1 Implementar `[tasks."deploy:image"]` en `.mise.toml`: validar variables requeridas con `${VAR:?...}`, obtener `.env.prod` de `DEPLOY_HOST` por SSH a un temporal con `trap` de limpieza, construir con las cuatro build args y publicar `<REGISTRY_HOST>/<REGISTRY_IMAGE>:<TAG>` (SHA corto o `--tag`) más `latest`; verificar `mise run deploy:image` y confirmar ambos tags en el registry con el mismo digest.
- [x] 2.2 Implementar `[tasks."deploy:remote"]` en `.mise.toml`: aceptar `--tag`, validar variables, ejecutar por SSH `DEPLOY_TAG=<tag> docker compose pull <service> && DEPLOY_TAG=<tag> docker compose up -d --no-build --force-recreate <service>` en `DEPLOY_DIR`; verificar con `mise run deploy:remote --tag <tag-existente>` que el contenedor queda `Up` ejecutando esa imagen y sin ejecutar `build` ni `git clone` en el host.
- [x] 2.3 Implementar `[tasks.deploy]` encadenando `deploy:image` y `deploy:remote` con el mismo tag; verificar que `mise run deploy --tag <tag>` publica y aplica exactamente ese tag, y que 2.1/2.2 siguen ejecutables de forma independiente.

## 3. Compose del host

- [x] 3.1 Cambiar el bloque `www` de `~/domains/mx.com.crowsys/www/docker-compose.yml` en labserv002 de `build:` a `image: ${REGISTRY_HOST}/${REGISTRY_IMAGE:-crowsys-www}:${DEPLOY_TAG:-latest}`, conservando `www_cloudflare`, `.cloudflare/`, red `www` y `docker-compose.yml.bak-autostart`; verificar `ssh labserv002 'cd ~/domains/mx.com.crowsys/www && docker compose config --quiet'` y que `docker compose config | grep -i build` no devuelve nada para `www`.

## 4. Verify loop y rollback

- [x] 4.1 Añadir los gates post-flip a `deploy:remote`: HTTP 200 en `SITE_URL`, canonical igual a `SITE_URL/`, `robots.txt`, `sitemap.xml`, `docker compose ps` del servicio `Up`, y endpoint de analytics derivado de `PUBLIC_UMAMI_BASE` (`/script.js` si raíz/vacío, `<base>/script.js` si prefijo); verificar que una corrida buena imprime cada gate PASS y sale 0, y que al apuntar temporalmente `SITE_URL` a un valor incorrecto falla nombrando el gate de canonical.
- [x] 4.2 Añadir rollback al fallo de verificación: reportar el tag anterior y ofrecer/ejectar `mise run deploy:remote --tag <prev>`; verificar con una simulación controlada de gate fallido que el mensaje identifica el gate y que restaurar el tag anterior deja los gates en PASS.
- [x] 4.3 Ejecutar el ciclo completo `mise run deploy` contra labserv002 y repetirlo al menos una iteración tras cualquier ajuste, registrando tag, gates y resultado; criterio de aceptación: `curl -s -o /dev/null -w '%{http_code}' https://crowsystems.com.mx/` → 200, canonical `https://crowsystems.com.mx/`, `robots.txt` y `sitemap.xml` → 200 y `/umami/script.js` → 200, sin regresión en el tunnel.

## 5. Documentación y gate del change

- [x] 5.1 Actualizar `docs/how-to/deploy-to-production.md` con el flujo `mise run deploy`, las variables de `.env.deploy`, el verify loop y el rollback por tag; verificar que los comandos documentados coinciden con las tareas implementadas y que no mencionan hosts ni puertos literales.
- [x] 5.2 Correr el gate del repo (`bunx astro check`, `bunx vitest run`, `openspec validate --changes`) y verificar que todos pasan sin cambios en copy ni paridad en/es.

## Workflow follow-up

- Revisar los artefactos del change y ejecutar `/opsx-apply` para implementar las tareas.
- Tras desplegar y verificar, archivar con `openspec archive` y sincronizar el capability `registry-deploy` con `openspec sync-specs`.
