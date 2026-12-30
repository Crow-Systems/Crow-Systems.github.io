# Spec Delta

## Purpose

Publishes the static site as an immutable Docker image through a private registry and deploys it to the live host by tag, with a repeatable verification and rollback loop.

## ADDED Requirements

### Requirement: Configurable deployment endpoints
The deploy command SHALL obtain the registry host, image name, SSH host, remote deploy directory, and service name from environment variables, and SHALL fail before any build or push when a required variable is missing. No host, port, or registry address SHALL be hardcoded in versioned deploy configuration.

#### Scenario: Required variable missing
- **WHEN** the deploy command runs without `REGISTRY_HOST` set
- **THEN** it exits non-zero before building or pushing and names the missing variable

#### Scenario: Different registry or host
- **WHEN** `REGISTRY_HOST` and `DEPLOY_HOST` are set to different values
- **THEN** the image is pushed to the configured registry and the remote command runs on the configured host without editing any file

### Requirement: Immutable image publish
The deploy command SHALL build the static site image using the build arguments from the single production environment source, tag it with an immutable identifier derived from the commit or an explicit tag, and also update the moving `latest` tag in the registry.

#### Scenario: Successful publish
- **WHEN** the deploy command runs on a clean checkout
- **THEN** the registry contains both the immutable tag and `latest` pointing to the same image digest

#### Scenario: Explicit tag
- **WHEN** the caller supplies an explicit tag
- **THEN** that tag is used for the immutable image instead of the derived commit identifier

### Requirement: Checkout-free remote deployment
The remote host SHALL run the published image by pulling it from the configured registry and recreating only the web service, without cloning or building the repository on that host, while preserving the existing tunnel, credentials, environment file, and network.

#### Scenario: Deploy on host without checkout
- **WHEN** the remote deploy runs on a host that has only compose configuration, environment file, and tunnel credentials
- **THEN** the web container runs the pulled image and the existing tunnel continues routing to it

#### Scenario: Rollback to previous tag
- **WHEN** the caller requests a previously published immutable tag
- **THEN** the remote host runs that tag without rebuilding or pushing

### Requirement: Post-deploy verification loop
The deploy command SHALL verify the live site after every flip by checking HTTP 200 on the root, the canonical URL matching `SITE_URL`, `robots.txt`, `sitemap.xml`, and the analytics endpoint derived from `PUBLIC_UMAMI_BASE` of the deployed environment. It SHALL fail when any check fails and report which check failed, so the next invocation or session can act on the observed state.

#### Scenario: All checks pass
- **WHEN** the deployed site serves the expected canonical and endpoints
- **THEN** the command exits zero and reports the tag deployed and the checks passed

#### Scenario: Verification fails
- **WHEN** the canonical or analytics endpoint check fails after the container flip
- **THEN** the command exits non-zero, reports the failing check, and makes rollback to the previous tag available

### Requirement: Single source of production environment
The build arguments and runtime environment of a deployment SHALL come from the same `.env.prod` on the deploy host, including the `PUBLIC_UMAMI_BASE` setting that determines the analytics path; local and production analytics path differences SHALL be preserved rather than overwritten.

#### Scenario: Build matches runtime analytics path
- **WHEN** `.env.prod` on the deploy host sets `PUBLIC_UMAMI_BASE` to a path prefix
- **THEN** the built bundle and the live analytics verification use that same path prefix
