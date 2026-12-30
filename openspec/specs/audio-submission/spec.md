# audio-submission Specification

## Purpose

Covers voice-note capture and upload so visitors can send messy details by audio instead of typing a spec.

## Requirements

### Requirement: Browser audio capture with safe fallback
The system SHALL capture audio via MediaRecorder with mime-type fallback, 300s cap, live levels, and clean resource teardown.

#### Scenario: Recording starts and stops safely
- **WHEN** a visitor starts then stops recording
- **THEN** the system produces a playable blob, stops tracks and timers, and reports duration

#### Scenario: Unsupported mime falls back
- **WHEN** `audio/webm` is unsupported
- **THEN** the system uses the first supported type among mp4, mp3, wav, ogg, else webm

### Requirement: Playback, discard, and error feedback
The system SHALL provide playback, guarded discard, and localized mic/playback error feedback.

#### Scenario: Playback works or explains failure
- **WHEN** a visitor plays a recording on an unsupported browser
- **THEN** the system shows the play-error message and tracks playback-error analytics

#### Scenario: Destructive discard requires confirm
- **WHEN** a visitor deletes or re-records over an existing blob
- **THEN** the system asks for confirm with discard/cancel labels before clearing

### Requirement: Audio upload with mapped failures
The system SHALL upload audio plus identity fields and map size, format, network, and server failures to localized messages.

#### Scenario: Oversized audio is rejected clearly
- **WHEN** upload fails with upload-too-large
- **THEN** the system shows the too-large message suggesting a shorter recording without losing identity fields

#### Scenario: Offline upload shows network error
- **WHEN** upload fails due to network TypeError
- **THEN** the system shows the network-error message and keeps the recording for retry
