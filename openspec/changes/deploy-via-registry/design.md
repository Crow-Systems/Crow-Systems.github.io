# Design

## Context

labserv002 ya ejecuta `mx_com_crowsystems-www-1` (Caddy 2.11.4) y `mx_com_crowsystems-www_cloudflare-1` (tunnel `10341301-...` → `http://www:80`) desde `/home/chris/domains/mx.com.crowsys/www`, con `.env.prod`, `.cloudflare/` y red Docker `mx_com_crowsystems_www`. Hoy `docker-compose.yml` usa `build: context: .`, por lo que publicar exige traer el checkout al host y compilar ahí (`mise run deploy`). Existe un registry privado con auth Docker configurada tanto en la estación local como en labserv002, y la imagen `crowsys-www:latest` ya está publicada allí.

El esquema de analytics difiere por entorno de forma intencional: local usa `@analytics` en raíz y producción usa `/umami/*` con `PUBLIC_UMAMI_BASE=/umami`. El diseño no las unifica.

## Goals / Non-Goals

**Goals:**
- Un único comando local (`mise run deploy`) que publique imagen inmutable y haga flip en el host remoto sin clonar ni compilar allí.
- Cero hosts, puertos ni rutas hardcodeadas en archivos versionados.
- Verify loop con criterios objetivos y rollback accesible, repetible en sesiones futuras.

**Non-Goals:**
- Cambiar el tunnel, DNS, Cloudflare o la arquitectura de hosting.
- Unificar los esquemas de analytics local y producción.
- Cambiar copy, formularios, audio, rutas o SEO.
- Añadir un sistema de CI/CD externo o promoción automática entre ambientes.

## Decisions

### 1. Tres tareas mise encadenadas, sin lógica duplicada
`deploy:image` (build + tag + push), `deploy:remote` (SSH pull + flip + verify) y `deploy` (compone ambas). `deploy:remote` acepta `--tag` para rollback sin re-publicar. Se eligió sobre un único script monolítico porque permite re-ejecutar cada fase por separado al diagnosticar un fallo del verify loop, y reutiliza la convención `description`/`usage` ya presente en `.mise.toml`.

### 2. Configuración por entorno, fallo rápido
`.env.deploy` (gitignored, local) define `REGISTRY_HOST`, `REGISTRY_IMAGE`, `DEPLOY_HOST`, `DEPLOY_DIR`, `DEPLOY_SERVICE`. Cada tarea valida con `${VAR:?...}` antes de cualquier acción; `docker-compose.yml` del host usa `${REGISTRY_HOST}/${REGISTRY_IMAGE:-crowsys-www}:${DEPLOY_TAG:-latest}` resuelto desde `.env.prod` del host más `DEPLOY_TAG` pasado por SSH. Alternativa descartada: defaults con IP literals en `.mise.toml` (viola la regla de no hardcodear hosts y hace opaco el cambio de registry).

### 3. `.env.prod` del host como única fuente de build args
`deploy:image` obtiene `.env.prod` de `DEPLOY_HOST` por SSH a un archivo temporal con `trap` de limpieza y lo sourcea para las cuatro build args (`SITE_URL`, `PUBLIC_UMAMI_BASE`, `UMAMI_WEBSITE_ID`, `UMAMI_RECORDER_WEBSITE_ID`). Así bundle y runtime comparten exactamente el mismo `PUBLIC_UMAMI_BASE` y no se duplican secretos en la estación local. Alternativa descartada: mantener una copia local de `.env.prod` (riesgo de drift silencioso entre build y producción).

### 4. Tag inmutable + `latest`
Cada deploy etiqueta con `--tag` o el SHA corto de `HEAD` y además actualiza `latest`. El compose del host fija `DEPLOY_TAG` en cada invocación, de modo que el estado desplegado es trazable y el rollback es solo `mise run deploy:remote --tag <sha-anterior>`. `latest` se mantiene solo como conveniencia para arranques manuales.

### 5. Verify loop con criterio de éxito verificable
Tras `docker compose up -d --no-build --force-recreate <service>`, la tarea ejecuta gates en orden y falla en el primero que no pase:
1. `curl -fsS` a `SITE_URL` → 200 y `<link rel="canonical" href="<SITE_URL>/">`.
2. `robots.txt` y `sitemap.xml` → 200.
3. Endpoint de analytics derivado de `PUBLIC_UMAMI_BASE`: `/script.js` si es `/` o vacío; `<base>/script.js` si es prefijo.
4. `docker compose ps` del servicio → `Up`.

Si un gate falla, se imprime el gate fallido y el comando para revertir al tag anterior; `deploy:remote --tag <prev>` completa el ciclo. Cada corrida deja en stdout el tag y el resultado de cada gate, que sirve de entrada a la siguiente iteración o sesión (principio de `karpathy-guidelines`: criterio de éxito verificable, cambio mínimo, y no dar por terminado hasta medir). El loop no reintenta automáticamente en bucle infinito: un fallo es un resultado observable que exige corregir la causa o hacer rollback.

### 6. Migración mínima del compose del host
Se modifica únicamente el bloque `www` de `~/domains/mx.com.crowsys/www/docker-compose.yml` en labserv002: `build:` → `image:`. Se respeta la copia `docker-compose.yml.bak-autostart` existente y el `cloudflare` service ya retirado en ese archivo. `www_cloudflare`, `.cloudflare/` y la red no se tocan.

## Risks / Trade-offs

- **El host remoto depende del registry estar disponible** → Mitigación: imagen `crowsys-www:latest` ya presente en labserv002 como fallback inmediato; `docker compose pull` falla explícitamente antes de recrear el contenedor si el registry no responde.
- **Drift entre `.env.deploy` local y `.env.prod` del host** → Mitigación: la tarea valida variables requeridas y toma las build args del host, no de local.
- **Cambio de esquema de analytics en una iteración futura** → Mitigación: el verify gate deriva la ruta de `PUBLIC_UMAMI_BASE`, así que detecta el desajuste en vez de pasarlo por alto.
- **Pérdida de visibilidad del tag desplegado tras `latest`** → Mitigación: el compose del host usa `DEPLOY_TAG` explodeado por la tarea y stdout registra el SHA aplicado.
- **SSH a labserv002 requiere auth ya configurada** → Mitigación: el alias `labserv002` existe y funciona con BatchMode; no se guardan credenciales nuevas en el repo.

## Migration Plan

1. Añadir `.env.deploy` (gitignored) en local y documentar sus claves en `.env.example`.
2. Cambiar `docker-compose.yml` en labserv002 a `image:` con `${REGISTRY_HOST}` y `${DEPLOY_TAG}`.
3. Ejecutar `mise run deploy` desde local → verificar gates → confirmar `https://crowsystems.com.mx/` responde 200 con canonical `.com.mx`.
4. Rollback: `mise run deploy:remote --tag <sha-anterior>` (o re-pushear el tag anterior si se prefiere usar `latest`).

## Open Questions

Ninguna que bloquee la especificación o el desglose de tareas.
