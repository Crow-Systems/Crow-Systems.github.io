# traffic-insight Specification

## Purpose

Defines read-only traffic insight reporting that separates human visits from bot traffic and summarizes funnel, source, and page performance for Crow Systems' website.

## Requirements

### Requirement: Truth snapshot

The board SHALL report, for a configurable trailing window (default 30d): visits, pageviews, visitors, bounces, bounce rate, total/avg visit time, plus derived human-vs-bot split and funnel counts.

#### Scenario: Default 30-day snapshot

WHEN the board is generated for website `mx.com.crowsystems` with default window
THEN it shows visits=pageviews/visitors/bounces from `/stats`, avg duration = totaltime/visits, and labels the reporting window with start/end dates.

#### Scenario: Small-sample honesty

WHEN visits < 100 in the window
THEN the board displays a low-confidence notice and emphasizes event counts over rates.

### Requirement: Human-vs-bot separation

The board SHALL classify visits into suspected-bot vs likely-human using transparent heuristics and show both counts; heuristics MUST be documented on the board.

#### Scenario: Bot-like pattern

WHEN a visit has desktop/laptop device + distant (non-MX/US) country + zero events + ~0s duration
THEN it counts toward suspected-bot.

#### Scenario: Human-like pattern

WHEN a visit fires scroll/engagement events (stats-section-visible, service-tech-pill, whatsapp-open) or has MX/US geography with >0s duration
THEN it counts toward likely-human.

### Requirement: Warm-share funnel

The board SHALL show the funnel: landing (visits) → scroll (stats-section-visible) → pill tap (service-tech-pill) → contact attempt (whatsapp-open, whatsapp-send, hero/CTA events), with drop-off between steps.

#### Scenario: Zero-contact visibility

WHEN no contact events fired in the window
THEN the funnel explicitly shows 0 at the contact step (not omitted).

### Requirement: Source and page split

The board SHALL break down visits and funnel by source (referrer + UTM + wa.me prefilled-text convention) and by landing page (/ vs /consultoria/ vs /en/* vs /folleto/*).

#### Scenario: Unlabeled direct

WHEN referrer is empty and no UTM/text marker is present
THEN the visit counts as unattributed-direct (candidate bot, type-in, or app tap) and is shown separately from attributed warm shares.

### Requirement: Read-only data access

The board SHALL fetch data only via Umami read APIs (stats, pageviews, metrics by url/referrer/device/browser/os/country/event) and MUST NOT write to Umami or the site.

#### Scenario: API failure

WHEN the Umami API is unreachable or key invalid
THEN generation fails with a clear error and no partial board is published as authoritative.
