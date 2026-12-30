# powered-by-badge Specification

## Purpose

Give any third-party website a consistent, accessible "powered by CROW SYSTEMS" attribution badge that an integrator can copy-paste in under a minute.

## Requirements

### Requirement: Zero-dependency embed snippet
The badge SHALL ship as a single anchor element plus scoped CSS with no JavaScript, webfont, image, or framework requirement.

#### Scenario: Paste into plain HTML page
- **WHEN** an integrator pastes the documented snippet into a static HTML page with no build step
- **THEN** the badge renders legibly with correct spacing, brand text, and link behavior without additional setup.

#### Scenario: No global style pollution
- **WHEN** the snippet CSS loads alongside arbitrary host styles
- **THEN** all badge selectors stay scoped under the badge prefix and host page styles remain visually unchanged.

### Requirement: Visual variants
The badge SHALL provide `light`, `dark`, and `compact` variants selectable via documented class or attribute options.

#### Scenario: Variant switch
- **WHEN** an integrator applies the documented `dark` or `compact` option
- **THEN** the badge switches palette or density while keeping the same markup structure and link target.

#### Scenario: Default variant
- **WHEN** no variant option is specified
- **THEN** the badge renders the `light` variant.

### Requirement: Bilingual label
The badge SHALL render `powered by CROW SYSTEMS` in English contexts and `con tecnología de CROW SYSTEMS` in Spanish contexts based on the documented `lang` option, keeping the brand name unchanged.

#### Scenario: Spanish label
- **WHEN** the integrator sets the documented Spanish option
- **THEN** the visible prefix reads the Spanish text while `CROW SYSTEMS` stays identical.

#### Scenario: English fallback
- **WHEN** no language option is given or the value is unsupported
- **THEN** the badge renders the English label.

### Requirement: Canonical link and attribution tracking
The badge link SHALL point to `https://crowsystems.com.mx/` with `utm_medium=badge` and `utm_campaign=powered-by`, allow a per-site `utm_source` override, open in a new tab with `rel="noopener noreferrer"`, and preserve the analytics event attribute.

#### Scenario: Default link
- **WHEN** the badge renders with no custom source
- **THEN** the href includes the canonical domain plus the default UTM parameters and opens safely in a new tab.

#### Scenario: Custom source
- **WHEN** an integrator sets a custom site source per docs
- **THEN** the href keeps medium and campaign fixed while `utm_source` reflects the custom value.

### Requirement: Accessibility guarantees
The badge SHALL meet WCAG 2.2 AA contrast in both themes, expose a visible focus indicator, offer at least a 44px touch target height in the compact variant, use semantic link text, and introduce no motion.

#### Scenario: Keyboard focus
- **WHEN** a keyboard user tabs to the badge
- **THEN** a clearly visible focus ring appears and Enter activates the link.

#### Scenario: Screen reader name
- **WHEN** a screen reader encounters the badge
- **THEN** it announces the full attribution label plus destination context without redundant or truncated text.

#### Scenario: Reduced motion and contrast
- **WHEN** the user enables reduced-motion or high-contrast settings
- **THEN** the badge remains static, legible, and preserves contrast without animation or hover-only meaning.

### Requirement: Docs preview and copy experience
The site SHALL provide bilingual docs pages with a live preview, variant and language switchers, and a one-click copy control that confirms success and offers a manual-select fallback when the clipboard is unavailable.

#### Scenario: Copy happy path
- **WHEN** an integrator picks options and activates copy
- **THEN** the exact matching snippet is placed on the clipboard and a success confirmation appears within one second.

#### Scenario: Clipboard unavailable
- **WHEN** the clipboard API is blocked or unsupported
- **THEN** the page selects the snippet text and shows manual-copy guidance instead of failing silently.

#### Scenario: Framework examples
- **WHEN** an integrator views the docs
- **THEN** plain HTML, React, and Astro usage examples are available and each copies independently.

### Requirement: Isolation and performance budget
The badge CSS SHALL stay under a documented small size budget, use system fonts only, and avoid network requests beyond the single badge link navigation.

#### Scenario: Offline fonts
- **WHEN** the host page loads without network access to font CDNs
- **THEN** the badge still renders in the system font stack with intended hierarchy.
