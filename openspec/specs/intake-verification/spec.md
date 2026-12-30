# intake-verification Specification

## Purpose

Defines how the consulting intake's island hydration, audio draft persistence bridge, and audio/text submission paths are verified so failures in the verification environment are distinguishable from product regressions.

## Requirements

### Requirement: Hydration verification reflects interactive readiness
The verification helper SHALL confirm that the consulting form island has completed hydration rather than relying on an attribute already present in server-rendered HTML, and SHALL fail fast with a diagnostic when hydration does not complete.

#### Scenario: Island fails to hydrate due to a dependency load error
- **WHEN** the island's dynamic module import fails (for example, a stale optimize-dep 504 from the dev server)
- **THEN** the verification helper fails before interacting with the recorder and reports that hydration did not complete

#### Scenario: Island hydrates successfully
- **WHEN** the island's client module loads and binds event handlers
- **THEN** the verification helper resolves and recorder controls respond to clicks

### Requirement: Hermetic verification of audio submission
The local verification suite SHALL be able to exercise audio upload success, mapped upload errors, and post-submit recorder reset without a running backend, using intercepted responses at the configured `PUBLIC_API_BASE_URL` paths.

#### Scenario: Audio upload succeeds
- **WHEN** a recorded blob and valid identity fields are submitted and `/audio/upload` returns success
- **THEN** the form shows the localized audio success status, clears the draft, and resets the recorder to its initial state

#### Scenario: Audio upload fails with a mapped server error
- **WHEN** `/audio/upload` returns a mapped error key such as `SERVER_UPLOAD_TOO_LARGE` or `SERVER_INVALID_FORMAT`
- **THEN** the form shows the corresponding localized alert without losing the recorded blob or identity field values

#### Scenario: Audio mode submitted without a recording
- **WHEN** valid identity fields are submitted in audio mode with no blob
- **THEN** the form shows the localized audio-required alert and does not issue an upload request

### Requirement: Unit-level verification of audio draft persistence
The unit suite SHALL verify the audio draft storage contract for save, load, and clear without a browser backend, including duration propagation and fallback when duration is absent.

#### Scenario: Audio blob and duration are saved and restored
- **WHEN** a blob with a duration is saved under the consulting draft key
- **THEN** loading the same key returns a non-empty blob of the same type and the stored duration

#### Scenario: Audio draft is cleared
- **WHEN** the consulting draft audio is cleared
- **THEN** loading the same key returns no blob and zero duration

#### Scenario: Storage is unavailable
- **WHEN** the underlying storage backend rejects or is unavailable
- **THEN** save and clear do not throw and load returns an empty result

### Requirement: Documented clean verification procedure
The test documentation SHALL describe how to reset a stale dev-server Vite dependency cache before running the verification gate, and the documented commands SHALL reproduce a green audio suite from a clean local server state.

#### Scenario: Stale optimize-dep cache causes hydration errors
- **WHEN** a running dev server serves outdated prebundled dependency hashes (`504 Outdated Optimize Dep`)
- **THEN** following the documented reset procedure removes the stale cache and restores a working local verification run
