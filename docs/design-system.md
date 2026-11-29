# IssueForge Frontend Design System

This document defines the visual language, UI patterns, interaction principles, and design rules for the IssueForge frontend.

The **Matte Charcoal & Sky-Blue Accent** aesthetic is the primary visual direction across the entire product, including navigation, workspaces, projects, settings, and issue views.

The overall aesthetic is **deep matte charcoal, minimal, crisp, calm, and high-precision**.

The design should feel like a quiet, exact instrument for developers and engineering teams rather than a generic SaaS dashboard.

---

# 1. Design Philosophy

IssueForge should feel:

* Deep matte charcoal (`#101010` / `#151515`) and calm
* Minimal and architectural
* Technical and uncluttered
* Structured through `1px` `#262626` borders and dividers
* Information-dense yet readable
* Consistent across every surface

The interface should prioritize **clarity, contrast, and structural precision over decoration**.

The application uses a restrained charcoal visual language where subtle matte surface steps (`#101010` -> `#111111` -> `#151515` -> `#202020`), crisp `1px` `#262626` borders, clean typography, and focused `#299DE6` accents establish hierarchy.

### Prefer

* Deep charcoal app canvas (`#101010`)
* Sidebar surface (`#111111`)
* Card and panel surface (`#151515`)
* Hover and active control surface (`#202020`)
* Crisp `1px` borders and internal dividers (`#262626`)
* Restrained `font-medium` typography with tight negative tracking
* Crisp primary text (`#EDEDED`) and balanced secondary text (`#929292`)
* Muted non-text boundaries / icons (`#666666`)
* Flat, zero-shadow containers
* Moderate corner radii (`rounded-xl` cards, `rounded-lg` controls)
* Restrained, intentional use of `#299DE6` accent

### Avoid

* Gradients of any color in the real system (public landing pages may only use subtle neutral dark photographic vignettes, never purple or indigo)
* Any purple or indigo colors
* Glassmorphism / backdrop blur across cards or panels
* Drop shadows on resting cards or inputs
* Glowing borders, glowing dots, or neon accents
* Bright colorful backgrounds or decorative left stripes
* Excessively rounded pill shapes on buttons, inputs, or cards
* Oversized display headings (`text-4xl`+) on operational or auth screens
* Generic "SaaS dashboard" aesthetics or decorative illustrations

The application should feel **intentional, quiet, and razor-sharp**.

---

# 2. Core Color Palette

IssueForge uses a unified matte charcoal color system with `#299DE6` as the sole brand accent across the entire application.

The following 9 tokens form the **primary IssueForge design palette** and are the source of truth across all UI:

| Role               | Color     | Usage                                                                        |
| ------------------ | --------- | ---------------------------------------------------------------------------- |
| App background     | `#101010` | Main application canvas (`<main>`, page backgrounds)                         |
| Sidebar background | `#111111` | Left navigation rail and top shell surfaces                                  |
| Card background    | `#151515` | Primary cards, panels, dialogs, settings sections, and form containers       |
| Hover background   | `#202020` | Hovered rows, active nav pills, secondary buttons, and elevated control fills|
| Border             | `#262626` | `1px` card frames, header/footer dividers, table row hairlines               |
| Primary text       | `#EDEDED` | Page titles, card headings, form labels, and primary content (`15.60:1` on `#151515`) |
| Secondary text     | `#929292` | Subtitles, descriptions, metadata, timestamps, helper copy (`5.87:1` on `#151515`) |
| Muted text / edge  | `#666666` | Subtle icon strokes, non-text boundaries (`3.18:1` on `#151515`)             |
| Accent             | `#299DE6` | Active indicators, toggles, focus rings, and primary actions (`#101010` text = `6.40:1`) |

These colors should be reused consistently rather than replaced with arbitrary Tailwind slate/zinc shades.

---

## 2.1 Primary Accent

```text
#299DE6
```

Sky Blue (`#299DE6`) is the primary IssueForge accent color.

Use it sparingly for:

* Active toggles, active tabs/markers, and key primary CTAs
* Keyboard `:focus-visible` outlines and focus rings
* Intentional interactive emphasis

**Important Contrast Rule:** On `#299DE6` solid fills (such as primary buttons), `#101010` dark text achieves `6.40:1` WCAG AA contrast, whereas `#FFFFFF` measures `2.97:1` and fails AA. Always pair `#299DE6` button fills with `#101010` text (or restrict `#299DE6` to accents/toggles/borders/focus rings where `#299DE6` on `#151515` is `6.14:1`).

**Strict Prohibition of Purple and Indigo:** There is strictly **no use of purple or indigo color** anywhere in the application (including buttons, borders, highlights, or icons).

---

## 2.2 App Background

```text
#101010
```

This is the primary application canvas: a deep matte charcoal background.

Use it for:

* Main application backgrounds
* Page backgrounds
* Empty surrounding space

The background `#101010` ensures `#151515` cards and `1px` `#262626` borders separate cleanly without harsh contrast jumps or drop shadows.

---

## 2.3 Surface Background

```text
#111111 (Sidebar & Header) / #151515 (Card) / #202020 (Hover & Secondary Control)
```

`#151515` is the signature matte card surface sitting on `#101010`, bordered by a crisp `1px` `#262626` hairline.

Use `#111111` for:

* Left navigation sidebar and top header bar

Use `#151515` for:

* Structured settings, workspace, and project cards
* Authentication cards
* Kanban columns and dialogs

Use `#202020` for:

* Secondary and outline button fills
* Active sidebar item pills
* Nested interactive list rows on hover

Avoid creating many different surface colors.

The primary visual hierarchy is always:

```text
#101010 (App Canvas)
     ↓
#151515 (Card Surface) + 1px #262626 Border
     ↓
1px #262626 Internal Header, Column, & Row Dividers
     ↓
#EDEDED / #929292 Typography + #299DE6 Accent
```

rather than relying on heavy shadows or translucent blurs.

---

## 2.4 Primary Text

```text
#EDEDED
```

This is the primary text color (`#EDEDED`, `15.60:1` on `#151515`).

Use it for:

* Page titles
* Card headings
* Form field `<label>` elements
* Issue titles and row headings
* Primary navigation active labels

---

## 2.5 Secondary Text

```text
#929292
```

This is the secondary text color (`#929292`, `5.87:1` on `#151515`, `5.24:1` on `#202020`, passing WCAG AA `4.5:1`).

Use it for:

* Page and card subtitles
* Metadata, timestamps, breadcrumbs
* Form helper descriptions and input placeholders
* Inactive navigation labels
* Supporting row descriptions

Reserve `#666666` (`3.18:1` on `#151515`) strictly for subtle icons, muted non-text indicators, and resting control borders (`>= 3:1` non-text contrast).

---

## 2.6 Color Hierarchy

The general color hierarchy follows:

```text
                    #EDEDED
                  Primary Text
                       ↑
                       |
#299DE6 ←──── Accent / Focus Ring / Active Toggles (#101010 text on fills)
                       |
                       ↓
                    #929292
                 Secondary Text

#202020 ←──── Hover Row / Active Nav / Secondary Control
#151515 ←──── Card Surface (1px #262626 border)
#111111 ←──── Sidebar & Header Surface
#101010 ←──── Application Canvas
```

---

## 2.7 Navbar and Sidebar Colors

The top navbar and left sidebar share the `#111111` matte rail background and use crisp `1px` `#262626` borders to separate shell regions cleanly.

| Element                     | Color     | Usage / Visual Detail                                                          |
| --------------------------- | --------- | ------------------------------------------------------------------------------ |
| Top Navbar                  | `#111111` | Separated from main canvas by a `1px` `#262626` bottom border.                 |
| Left Sidebar                | `#111111` | Separated from main canvas by a `1px` `#262626` right border.                  |
| Active Nav Item (BG)        | `#202020` | Subtle rounded (`rounded-lg`) dark charcoal fill for the active nav item.      |
| Active Nav Item (Text/Icon) | `#EDEDED` | High-contrast crisp label and icon on the active item.                         |
| Inactive Nav Icons          | `#666666` | Subtle icon strokes transitioning to `#EDEDED` on hover.                       |
| Hover Nav Item (BG)         | `#202020` | Quiet hover fill for inactive nav items.                                       |
| Dividers & Borders          | `#262626` | `1px` solid hairline border separating rails, sidebars, and nav groups.        |

Usage notes:

* Hover states (`#141417`) apply only to inactive items; the active item keeps its `#18181B` fill.
* Do not add shadows or backdrop blur to the sidebar or navbar.

---

# 3. Neutral and Opacity System

IssueForge prefers explicit matte hex tokens (`#000000`, `#0C0C0E`, `#141417`, `#18181B`, `#1F1F23`, `#5E5E68`, `#FAFAFA`, `#A1A1AA`) over arbitrary white-alpha overlays so surfaces remain consistent and contrast-verified.

White opacity values (`white/5` to `white/20`) may still be used sparingly for transient overlays (e.g., modal backdrops or subtle hover highlights), never as a replacement for defined text or card surface tokens.

---

# 4. Accent and Semantic Colors

`#DDE1E5` is the primary IssueForge accent, used rarely and intentionally for `:focus-visible` rings, active selection markers, and intentional highlights.

**Text Contrast Rule:** Whenever `#DDE1E5` is used as a background or hover state, the foreground text **must be black** (`text-black` / `#000000`).

**Strict Prohibition of Purple and Indigo:** There is strictly **no use of purple or indigo color** anywhere in the system.

---

## 4.1 Semantic Colors

Additional colors may be introduced strictly when they communicate semantic meaning:

```text
Success → emerald (#34D399 / emerald-400)
Warning → amber (#FBBF24 / amber-400)
Error   → red (#FCA5A5 / red-300 on bg-red-950/30 + border-red-500/40)
Info    → zinc / platinum (#DDE1E5)
```

Semantic feedback must never rely on color alone: always pair status colors with explicit text labels and/or a clear icon (`AlertCircle`, `CheckCircle2`, etc.).

---

## 4.2 Legacy Color Deprecation and No-Purple Rule

Legacy purple, indigo, or blue-slate dark tokens (`#04020E`, `#0F1115`, `#1A1D24`, `#222631`, `#5E6AD2`, `#6366F1`, `#818CF8`, `#8D6FE8`, `#9A7EF0`) are **deprecated and forbidden** on new and redesigned screens.

---

# 5. Primary Actions

Primary action styling depends on the surface's single focal point:

### Primary Submit / Key Accent CTAs

Inside cards and primary headers, the single primary focal action uses a matte sky-tinted obsidian surface (`bg-[#299DE6]/15`, `border-[#299DE6]/50`) paired with `#EDEDED` primary text (`12.76:1` WCAG AAA contrast resting, `11.05:1` on hover) so buttons integrate smoothly into dark matte surfaces without harsh inverted color blocks:

```text
border border-[#299DE6]/50
bg-[#299DE6]/15
text-[#EDEDED]
font-medium
hover:border-[#299DE6]
hover:bg-[#299DE6]/25
focus-visible:ring-2 focus-visible:ring-[#299DE6]
```

### Secondary & Neutral Operational Buttons

Supporting actions use matte `#202020` with `#262626` borders (hovering to `#666666`):

```text
bg-[#202020]
text-[#EDEDED]
border border-[#262626]
hover:border-[#666666]
```

Examples:

```text
+ New
Manage Workspace Members
Add Member
Create issue
Create project
Save changes
```

Primary button characteristics:

* `h-10` (`40px`) standard height (`min-h-[44px]` where mobile tap-target spacing calls for it)
* `rounded-lg` (`8px`) corner radius
* `text-[13px]` or `text-sm`, `font-medium`
* Distinct `:hover`, `:active`, `:focus-visible` (`ring-2 ring-[#DDE1E5]`), and `:disabled` states
* No gradients, no glow, no decorative arrows

---

# 6. Secondary Actions

Secondary actions sit quietly on `#141417` or transparent surfaces with a `1px` accessible border:

Examples:

```text
Cancel
Back
Filter
Manage
View details
```

Preferred treatment:

```text
bg-[#141417]
border border-[#5E5E68]
text-[#FAFAFA]
hover:bg-[#1C1C20]
hover:border-[#787882]
```

Secondary actions must not compete visually with the primary action.

---

# 7. Outline Buttons

Outline buttons (such as Google OAuth sign-in/sign-up or secondary toolbar actions) use:

```text
border border-[#5E5E68]
bg-[#141417]
text-[#FAFAFA]
hover:bg-[#1C1C20]
hover:border-[#787882]
```

This guarantees `>= 3:1` non-text boundary contrast against `#0C0C0E` cards while keeping the dark matte monochrome character.

---

# 8. Ghost Buttons

Ghost buttons should be visually quiet.

Use them primarily for:

* Inline input actions (e.g., show/hide password toggle)
* Close controls (`aria-label` required)
* Toolbar actions
* Low-emphasis interactions

They should become more visible on hover and carry a visible `:focus-visible` ring.

Avoid giving every button a visible border.

---

# 9. Destructive Actions

Destructive actions should use red only when the action is genuinely destructive.

Examples:

```text
Delete issue
Delete project
Delete workspace
Remove member
```

Use the established subtle error treatment:

```text
border-red-500/40
bg-red-950/30
text-red-200
```

Avoid bright red buttons unless the action requires strong emphasis.

---

# 10. Inputs

Inputs sit cleanly inside `#0B0B0D` cards using a soft dark charcoal surface (`#141418`) paired with an accessible `1px` boundary (`#5E5E68`, `>= 3:1` non-text contrast):

Preferred base style:

```text
bg-[#141418]
border-[#5E5E68]
text-[#F4F4F5]
placeholder:text-[#8E8E98]
```

Focused state:

```text
focus-visible:border-[#DDE1E5]
focus-visible:ring-2
focus-visible:ring-[#DDE1E5]/25
focus-visible:outline-none
```

Error state:

```text
aria-invalid="true"
border-red-500/70
```

Inputs should:

* Always be paired with a visible `<label htmlFor="...">` (`text-[13px] font-medium text-[#FAFAFA]`)
* Have consistent height (`h-10`) and padding
* Use subtle accessible borders (`#5E5E68`)
* Have clear focus states (`#DDE1E5`)
* Use contrast-verified placeholders (`#8A8A93`)
* Clearly communicate validation errors with text + icon (`role="alert"`)

Do not introduce a completely different input style on individual pages.

---

# 11. Input Height

Standard inputs and form buttons use:

```text
h-10 (40px)
rounded-lg (8px)
```

as the default for normal application and authentication controls (`h-11` where extra touch comfort is needed).

Keep control heights uniform within any given form or card.

---

# 12. Border System

Borders carry the structural clarity of the pure-black obsidian UI:

* **Structural containers & internal dividers:** `1px solid #1F1F23` (`border-[#1F1F23]`, `divide-[#1F1F23]`) for card outer edges, card header bottom borders, and horizontal row separators.
* **Interactive control boundaries:** `1px solid #5E5E68` (`border-[#5E5E68]`) for inputs, outline buttons, and checkboxes so interactive edges maintain `>= 3:1` contrast (WCAG 1.4.11).
* **Focus indicators:** `#DDE1E5` border + subtle ring (`ring-2 ring-[#DDE1E5]/25`).

Borders should establish crisp architectural structure without becoming visually loud.

---

# 13. Surfaces

Surfaces rely on crisp matte layering rather than translucent white washes:

```text
#000000  → App & page canvas
#08080A  → Recessed card footer band
#0C0C0E  → Obsidian card & panel surface
#141417  → Secondary control / hover surface
#18181B  → Active navigation item / elevated popover surface
```

Avoid introducing many different surface colors.

Most UI hierarchy comes from:

```text
#000000 canvas
+
#0C0C0E card surface
+
1px #1F1F23 structural & row borders
+
#FAFAFA / #A1A1AA typography
```

rather than heavy shadows or blur.

---

# 14. Shadows

**The Flat-By-Default Rule.** Cards, inputs, sidebars, and panels sit completely flat (`shadow-none`) against `#000000`, using `#0C0C0E` surface contrast and `1px` `#1F1F23` borders instead of drop shadows.

Shadows are permitted strictly for floating overlays that sit above the page plane:

* Modal dialogs
* Floating menus and popovers
* Toast notifications

Avoid glow effects.

---

## 14.1 Gradients Policy

* **Real System & Auth Screens: Strictly No Gradients.** All real system screens and authentication screens (including `/login`, `/register`, `/auth/callback`, dashboard, workspaces, projects, issues, archive, profile, settings, navigation bars, sidebars, cards, and dialogs) must strictly use solid, flat colors (`#000000`, `#0C0C0E`, `#141417`, `#18181B`, `#1F1F23`, `#FAFAFA`, `#DDE1E5`). **No gradient of any color is permitted.**
* **Landing / Marketing Pages Exception:** Subtle gradients are permissible exclusively on public landing or marketing pages (e.g., subtle dark neutral photographic overlays or vignette fades for depth). However, **even on landing pages, gradients in purple or indigo colors are strictly forbidden.**

---

# 15. Border Radius

IssueForge uses a restrained, purposeful radius hierarchy:

```text
rounded-xl (12px) → Structured cards, panels, dialogs
rounded-lg (8px)  → Inputs, buttons, active nav pills, inline alert boxes
rounded-md (6px)  → Compact badges, keycap hints, small icon buttons
rounded-full      → Avatars, toggle thumbs, compact status dots
```

Buttons, inputs, and cards should never be turned into full pills (`rounded-full`).

---

# 16. Typography

Typography establishes calm, unmistakable hierarchy using `Inter` (`--font-inter` / `--font-sans`) for UI & headings, and `Geist Mono` (`--font-geist-mono`) strictly for issue keys, code, or tabular identifiers.

### Hierarchy

* **Page Title (`<h1>`):** `text-xl sm:text-2xl` (`20px–24px`), `font-medium` (500), `tracking-[-0.02em]`, `text-[#FAFAFA]`.
* **Card Section Title (`<h2>`):** `text-[15px]`–`text-base` (`15px–16px`), `font-medium` (500), `tracking-[-0.01em]`, `text-[#FAFAFA]`.
* **Field Labels / Row Titles:** `text-[13px]`–`text-sm`, `font-medium` (500), `text-[#FAFAFA]`.
* **Body / Card Subtitles:** `text-[13px]`–`text-sm`, `font-normal` (400), `text-[#A1A1AA]`, `leading-relaxed`.
* **Helper Text / Metadata:** `text-xs` (`12px`), `font-normal`, `text-[#A1A1AA]`.

### Rules

* Prefer `font-medium` (500) and `font-semibold` (600) over heavy `font-bold` blocks.
* Keep headings restrained (`text-2xl` max inside app and auth views; only public landing heroes use larger display sizes).
* Do not use decorative uppercase tracked eyebrows (`HOW IT WORKS`, `ACCOUNT`) above headings.
* Do not use monospace fonts as decoration for headings or labels.

---

# 17. Spacing

Spacing should be consistent and intentional.

Prefer the existing Tailwind spacing scale.

Common spacing patterns should remain consistent across pages.

For example:

```text
gap-2
gap-3
gap-4
gap-6
gap-8
```

Avoid arbitrary spacing values unless they are required for a specific layout.

Whitespace should create hierarchy rather than unnecessarily making the application sparse.

---

# 18. Layout

IssueForge should favor layouts that maximize usable workspace.

Application screens should generally use:

```text
┌───────────────────────────────────────────────────┐
│ Navigation / Header                               │
├──────────────┬────────────────────────────────────┤
│              │                                    │
│ Sidebar      │          Main Content              │
│              │                                    │
│              │                                    │
└──────────────┴────────────────────────────────────┘
```

The application shell should remain consistent between pages.

Do not invent a new navigation structure for individual features.

---

# 19. Information Density

IssueForge is an issue/project management application.

Information should be easy to scan.

Prefer:

* Compact rows
* Tables
* Lists
* Grouped sections
* Clear metadata
* Strong alignment

Avoid turning every piece of information into a large card.

For example, issues should generally be represented as compact rows rather than large dashboard cards.

---

# 20. Cards

Cards are structured obsidian containers (`#0C0C0E`) sitting directly on the `#000000` canvas, framed by a crisp `1px` hairline border (`#1F1F23`) and `rounded-xl` (`12px`) corners with zero drop shadow.

### Structured Obsidian Card Anatomy

```text
┌──────────────────────────────────────────────────────────┐  rounded-xl, bg-[#0C0C0E]
│  Card Title (font-medium, #FAFAFA)               [icon]  │  border-[#1F1F23]
│  Supporting 1-line subtitle (#A1A1AA)                    │
├──────────────────────────────────────────────────────────┤  1px #1F1F23 divider
│  Row / Control Group 1                                   │
├──────────────────────────────────────────────────────────┤  1px #1F1F23 divider
│  Row / Control Group 2                                   │
├──────────────────────────────────────────────────────────┤  1px #1F1F23 divider
│  Optional recessed footer band (bg-[#08080A])            │
└──────────────────────────────────────────────────────────┘
```

### Good uses

* Authentication panels (`/login`, `/register`)
* Settings and workspace configuration groups
* Project and dashboard summaries
* Notification or member preference matrices

### Rules

* Keep card padding consistent (`px-5 py-4` header/footer bands, `px-5 py-4` or `px-5 py-5` content rows).
* Use `1px` `#1F1F23` horizontal dividers inside a card rather than nesting cards inside cards.
* Avoid creating a separate large card for every small piece of information; compact lists and tables remain preferred for high-density issue feeds.

---

# 21. Issue Representation

Issues are one of the most important entities in IssueForge.

Issue UI should prioritize:

```text
Issue key
Title
Status
Priority
Assignee
Labels
Updated date
```

The interface should allow users to quickly scan many issues.

Prefer compact rows/list/table layouts.

The issue title should generally receive the strongest visual emphasis.

Metadata should use smaller and more muted text.

---

# 22. Statuses

Statuses should be visually distinguishable but restrained.

Examples:

```text
Open
In Progress
Resolved
Closed
```

Use subtle semantic colors.

Statuses should generally be represented through:

* Badge
* Small indicator
* Text + subtle color

Do not use large colored backgrounds for status.

---

# 23. Priority

Priority should be immediately scannable.

Use consistent semantic visual hierarchy.

Higher priorities may use stronger emphasis, but priority should never visually overpower the issue title.

---

# 24. Labels

Labels may use color because color is part of their meaning.

However:

* Label colors should remain readable
* Text must maintain sufficient contrast
* Labels should remain compact
* Do not use excessive saturation throughout the UI

Labels should feel like small pieces of metadata, not large UI elements.

---

# 25. Icons

Use the existing icon library consistently.

The current implementation uses Lucide icons.

Prefer Lucide icons for application controls.

Typical sizes:

```text
h-4 w-4
h-5 w-5
```

Use icons to improve recognition and interaction.

Do not add icons purely for decoration.

Icon-only controls must have accessible labels.

---

# 26. Authentication Screens

Authentication screens (`/login`, `/register`) combine the **Pure-Black Obsidian Card** visual language with the left-hand dark studio workspace photograph (`/Issueforgeimg.png`) inside a unified split container sized to fit comfortably within a single desktop viewport without vertical scrolling.

The authentication visual grammar uses:

```text
#000000 (Pure Black Canvas)
+
Unified Split Frame (max-w-[1040px], rounded-2xl, 1px #24242A border, bg-[#0B0B0D])
+
Left Hero Pane (lg+): /Issueforgeimg.png + neutral dark vignette + IssueForge wordmark & calm headline
+
Right Obsidian Form Pane (#0B0B0D, 1px #1E1E24 header/footer hairline dividers)
+
Labeled #141418 Inputs (1px #5E5E68 border, #DDE1E5 focus ring; 2-2-1 compact grid on registration)
+
Single Satin Platinum Submit CTA (#DDE1E5, text #09090B) + quiet "or" divider + Google OAuth (#141418)
```

The desktop split authentication layout consists of:

```text
┌───────────────────────────┬────────────────────────────────────────┐
│                           │ Welcome back / Create an account       │
│  IssueForge (→ /)         │ 1-line subtitle (#A1A1AA)              │
│                           ├────────────────────────────────────────┤
│  Dark Studio Photograph   │ [Inline alert banner when error set]   │
│  (/Issueforgeimg.png)     │ Labeled Inputs (#141418, #5E5E68)      │
│  with neutral black scrim │   (Register: 2x2 grid + password row)  │
│                           │ Primary Submit CTA (#DDE1E5 / #09090B) │
│  Work without the noise.  │ ─────────────── or ─────────────────── │
│  Supporting copy          │ Continue with Google (#141418)         │
│                           ├────────────────────────────────────────┤
│                           │ Account switch link (#08080A footer)   │
└───────────────────────────┴────────────────────────────────────────┘
```

Authentication screen rules:

* **Single-viewport desktop fit:** Keep registration compact (`First name` + `Last name`, `Username` + `Email address`, full-width `Password`, primary CTA, `or` divider, Google OAuth, and footer band) so the entire form fits within a standard desktop/laptop viewport (`~524px` height) without requiring scrolling.
* **Eye-soothing monochrome contrast:** Use soft `#F4F4F5` headings, `#D4D4D8` labels, `#141418` input surfaces, and `#DDE1E5` satin platinum primary CTAs rather than stark `#FFFFFF` glare; avoid non-functional carousel dots over the photo.
* **Visible `<label htmlFor>` on every field:** Never rely on placeholders alone.
* **Inline accessible error feedback:** Always render `errorMessage` inside the card (`role="alert"`) paired with an icon, in addition to any toast notification.
* **Mobile behavior (`< lg`):** Left photographic pane collapses cleanly so mobile displays a compact single-column `#0B0B0D` card with a top `IssueForge` link (`/`), full `44px` (`h-11`) touch targets, and no horizontal overflow.

---

## 26.1 OAuth Handoff and Callback Screen (`/auth/callback`)

The authentication callback screen acts as the handoff exchange canvas while exchanging the one-time Redis handoff code for session tokens.

Visual & interaction rules:

* **Canvas:** Pitch black background (`#000000` / `bg-black`), centered layout.
* **Loading Spinner:** `Loader2` from `lucide-react` with `text-[#A1A1AA]` and `animate-spin` (never use purple, indigo, or oversized spinners).
* **Typography Hierarchy:**
  * Title: `#F4F4F5` (primary text), `text-xl font-medium tracking-[-0.02em]`
  * Description: `#A1A1AA` (secondary text), `text-sm`
  * Status/Redirect subtext: `#8E8E98` (muted text), `text-xs`
* **Error Presentation:**
  * Header: `text-red-300`, `text-xl font-medium tracking-[-0.02em]`
  * Error description: `text-[#A1A1AA]`, `text-sm`
  * Auto-redirect to `/login` with an accompanying error toast via `toast.error()`.
* **Execution Idempotency:** The handoff code is strictly single-use in Redis. The callback component must guard execution via a React `useRef` to guarantee that React 18 Strict Mode or double-mounting does not dispatch duplicate exchange requests.
* **Strict Avoidance:** No gradients, no purple or indigo accents, no heavy shadows.

---

# 27. Hero Images

Hero imagery is reserved for public marketing/landing pages (`/`) and the left-hand preview panel of desktop authentication screens (`/login`, `/register`).

When using a hero image:

* Use a subtle dark neutral black overlay (`rgba(5,5,7,...)`) to preserve WCAG AA text readability across the entire area
* Avoid overly bright imagery and never use purple or indigo overlays
* Omit decorative pagination dots or non-functional chrome over the image

Do not add hero imagery to normal CRUD/application screens simply for decoration.

---

# 28. Navigation

Navigation should be predictable and compact.

The active navigation item should be distinguishable using subtle emphasis.

Preferred active-state techniques:

* Slight gray background (`#27272A`)
* Increased text contrast
* Rare `#DDE1E5` accent (paired with black text on fills)
* Small indicator

Avoid extremely bright active states.

Navigation should not visually compete with the main content.

---

# 29. Modals and Dialogs

Use dialogs for focused actions.

Examples:

* Create issue
* Edit project
* Add member
* Delete confirmation
* Create label

Use the existing shadcn/ui dialog primitives.

Do not manually create another dialog system if the existing component is sufficient.

Dialogs should have:

* Clear title
* Clear purpose
* Primary action
* Secondary/cancel action
* Appropriate loading state
* Appropriate error state

---

# 30. Loading States

Every asynchronous operation should communicate its state.

Examples:

```text
Create account
      ↓
Creating account...

Create issue
      ↓
Creating...

Save changes
      ↓
Saving...
```

Buttons should become appropriately disabled while the operation is in progress.

Do not allow repeated submissions of the same action.

For data loading, prefer contextual skeletons or loading indicators instead of displaying `"Loading..."` everywhere.

---

# 31. Empty States

Empty states should tell the user:

1. What is empty
2. Why it matters
3. What they can do next

Example:

```text
No issues yet

Create an issue to start tracking work.

[ Create issue ]
```

Keep empty states visually minimal.

---

# 32. Error States

Errors should be clear and visually consistent.

Use subtle red treatment:

```text
border-red-500/30
bg-red-500/10
text-red-200
```

Error messages should be:

* Understandable
* Close to the relevant action/field
* Concise
* Actionable when possible

Do not expose raw technical backend errors when they are not meaningful to users.

---

# 33. Success Feedback

Successful actions should provide clear but restrained feedback.

Examples:

* Toast
* Inline confirmation
* Updated UI state
* Button state change

Avoid excessive success animations.

The user should understand that the operation succeeded without being interrupted by unnecessary visual effects.

---

# 34. Responsive Design

The design must work across:

* Desktop
* Tablet
* Mobile

### Desktop

Use:

* Sidebar navigation
* Multi-column layouts where useful
* Information-dense content
* Wider content areas

### Tablet

Use:

* Flexible layouts
* Reduced navigation width
* Responsive grids

### Mobile

Use:

* Collapsible navigation
* Single-column layouts
* Full-width primary actions
* Compact controls
* Horizontally scrollable dense data where appropriate

The interface must remain functional rather than simply shrinking the desktop layout.

---

# 35. Accessibility

Accessibility is part of the design system.

All interactive elements must:

* Have accessible names
* Be keyboard accessible
* Have visible focus states
* Maintain sufficient contrast

Inputs should have accessible labels.

Icon-only buttons must have `aria-label`.

Do not rely solely on color to communicate meaning.

Do not remove focus indicators.

---

# 36. shadcn/ui

IssueForge uses shadcn/ui as the foundation for base UI primitives.

`components/ui/` is **reserved exclusively for shadcn/ui components**.

Do not place manually created application-specific components inside:

```text
components/ui/
```

Examples of components that belong in `components/ui/`:

```text
button.tsx
input.tsx
dialog.tsx
separator.tsx
dropdown-menu.tsx
popover.tsx
tabs.tsx
```

Application-specific components belong inside their respective features.

Examples:

```text
features/issues/components/IssueCard/
features/issues/components/IssueList/
features/projects/components/ProjectHeader/
features/profile/components/ProfileHeader/
```

---

# 37. Visual Consistency

When implementing a new feature, match the existing IssueForge visual language.

Before introducing a new:

* Color
* Radius
* Border
* Shadow
* Button style
* Input style
* Spacing
* Typography style

check whether an existing pattern already solves the problem.

Do not create a new visual style simply because it looks attractive in isolation.

The goal is for every screen to feel like it belongs to **the same application**.

---

# 38. Design Rules for Agents

When implementing a new screen or component:

1. Inspect existing screens before designing.
2. Purple and indigo shades are strictly forbidden across the entire product.
3. Use `#101010` as the primary application canvas and `#111111` for the sidebar and top bar.
4. Use structured cards (`#151515`, `rounded-xl`, `1px` `#262626` borders and internal row/column dividers, flat matte) for grouped settings, matrices, forms, and summaries.
5. Use `#202020` for hover fills, active sidebar items, and secondary buttons; use subtle sky-tinted primary buttons (`border-[#299DE6]/50 bg-[#299DE6]/15 text-[#EDEDED]`, hover `border-[#299DE6] bg-[#299DE6]/25`) and `#299DE6` for active toggles, active tab markers, subtle status indicators, and focus rings. Avoid loud multi-color pill clusters or harsh inverted neon CTAs; keep resting borders unified at `#262626` (hovering to `#666666`).
6. Use `#EDEDED` (primary text), `#929292` (secondary text & placeholders, `5.87:1` on `#151515`), and `#666666` (subtle icons & non-text borders, `3.18:1` on `#151515`).
7. Strictly no gradients, glassmorphism, drop shadows on resting cards, or glowing accents in the real system.
8. Use `font-medium` (500) restrained typography with tight negative tracking (`-0.02em` on page titles, `-0.01em` on card titles); avoid oversized display headings or decorative uppercase eyebrows.
9. Reuse existing shadcn/ui primitives; never place application components in `components/ui/`.
10. Keep information-dense screens compact and scannable.
11. Always consider loading, empty, error, and success states with non-color-only feedback.
12. Ensure responsive behavior, keyboard navigation, visible focus states, and `<label htmlFor>` associations.
13. Do not redesign unrelated parts of the application.
14. Do not introduce arbitrary colors or visual patterns.
15. Prefer consistency with the existing product over personal design preference.

---

# 39. Design Decision Priority

When making a design decision, use this priority:

1. Accessibility
2. Usability
3. Existing IssueForge design system
4. Existing component patterns
5. Visual consistency
6. Aesthetic preference

A visually attractive solution should never sacrifice usability or consistency.

The goal is not to make every page unique.

The goal is to make **IssueForge feel like one coherent product**.