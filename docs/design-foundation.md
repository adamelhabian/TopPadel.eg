# TopPadel Customer Web App — Design Foundation

> Analysis and documentation generated from the connected Google Stitch project (`TopPadel`, `projects/6809826064820876563`). No Stitch files, frontend source files, or packages were modified.

---

## 1. Project Scope

### 1.1 Inspected Customer Screens (9 / 9)

| ID | Stitch Title | Canvas Node ID | Source File | Canvas Size (px) | Visual Render Status (`file_render`) |
| --- | --- | --- | --- | --- | --- |
| **Splash** | Splash — شاشة البداية | `node_17282963885426693453` | `screens/c0-0-splash/SplashScreen.html` | `390 × 884` | Source inspected completely; WebP (`390 × 884`) rendered pure white (CSS animation starts at `opacity: 0`) |
| **C1** | الصفحة الرئيسية | `node_9070242540899202704` | `screens/c1-customer-home/CustomerHome.html` | `390 × 3226` | Rendered cleanly (`390 × 3230` WebP) |
| **C2** | استكمال البيانات السريع | `node_4509639447546320612` | `screens/c2-quick-registration/QuickRegistration.html` | `390 × 884` | Source inspected completely; WebP clipped on right edge at `390px` and `500px` |
| **C2.1** | تأكيد رقم الموبايل (بعد البيانات) | `node_10318464198036340842` | `screens/c2-1-customer-otp/CustomerDetailsOtp.html` | `390 × 884` | Rendered cleanly (`390 × 884` WebP) |
| **C3** | حجز ملعب | `node_4222858384677038536` | `screens/c3-booking-flow/BookingFlow.html` | `390 × 1632` | Rendered cleanly (`390 × 1638` WebP) |
| **C4** | الدفع | `node_17233936945542880243` | `screens/c4-payment/PaymentPage.html` | `390 × 1006` | Rendered cleanly (`390 × 1009` WebP) |
| **C5** | رفع إثبات الدفع | `node_8923335244447406295` | `screens/c5-upload-proof/UploadPaymentProof.html` | `390 × 884` | Source inspected completely; WebP clipped on right edge at `390px` and `500px` |
| **C6** | تأكيد ومتابعة الحجز | `node_15859260187267873193` | `screens/c6-booking-tracking/BookingTracking.html` | `390 × 946` | Rendered cleanly (`390 × 949` WebP) |
| **C7** | حساب العميل | `node_13985746645667759003` | `screens/c7-customer-account/CustomerAccount.html` | `390 × 884` | Source inspected completely; WebP clipped on right edge at `390px` and `500px` |

### 1.2 Supporting Design-System Artifacts Inspected

- `DESIGN.md` — TopPadel Design System documentation
- `tailwind.config.js` — Tailwind token configuration referenced by all 8 screens
- `components/alert.html` — canonical alert variants (`alert-info`, `alert-success`, `alert-warning`, `alert-error`)
- `components/button.html` — canonical button variants (`button-primary`, `button-primary-disabled`, `button-secondary`, `button-tertiary`, `button-icon`, `button-with-icon`)
- `components/card.html` — canonical card variants (`card-elevated`, `card-outlined`)
- `components/input-field.html` — canonical input variants (`input-field-text`, `input-field-error`, `input-field-icon`)
- `components/typography.html` — canonical typography examples (`typography-display`, `typography-body`, `typography-label`)

### 1.3 Excluded From Scope (Not Inspected)

- All Management / Admin screens (`A0` through `A12`, desktop and mobile)
- `C0` and `C0.1`

### 1.4 Unavailable / Unfetched Raw Assets

The following raster assets are referenced by the HTML screens and are visible inside rendered screenshots (`C1`, `C2.1`, `C3`, `C4`, `C6`), but their raw binary files were not fetched into this workspace:

- `uploads/screenshot-2026-12-16-210500-8a66ed.png` — TopPadel brand logo
- `images/padel_court_hero.jpg` — C1 hero padel court photograph

---

## 2. Design Tokens

All tokens below are copied verbatim from Stitch `DESIGN.md` and `tailwind.config.js`, and cross-checked against the 8 inspected customer HTML screens.

### 2.1 General Style & Directionality

- **Visual style:** Clean, high-trust corporate/modern sports-tech with generous whitespace, crisp `1px` borders, subtle `shadow-sm` elevation, and no decorative gradients or glassmorphism.
- **Default language & direction:** Arabic (`lang="ar"`, Egyptian Arabic `ar-EG` copy) with `dir="rtl"` on `<html>`.
- **Language switcher:** Every screen supports switching to English (`lang="en"`, `dir="ltr"`).
- **Numeric / code directionality:** Phone numbers, OTP digits, countdown timers, dates, times, booking references, transaction references, and EGP amounts use `dir="ltr"` with `Source Code Pro` and `tabular-nums`.
- **Color mode:** Light mode tokens only (`tailwind.config.js` sets `darkMode: 'class'`, but no dark palette tokens are defined).
- **Brand color check:** Primary brand color is `#1A53D4`, matching `AGENTS.md`.

### 2.2 Colors (`light` palette)

| Token | Hex | Usage Observed in C1–C7 |
| --- | --- | --- |
| `light-primary` | `#1A53D4` | Primary CTA background, active selection fills/borders, active step badges, links, globe/info/location icons, OTP active borders, deposit/price highlight text |
| `light-on-primary` | `#FFFFFF` | Text/icons on `light-primary` |
| `light-primary-dark` | `#1441A8` | Primary CTA hover/active/loading state |
| `light-on-primary-dark` | `#FFFFFF` | Text on `light-primary-dark` |
| `light-primary-container` | `#DBE1FF` | Badge pills (hero, peak hours, court tag), icon wells, selected 2nd-hour slot (`C3`), deposit highlight box (`C3` at `/50`), payment tab active bg (`C4` at `/30`), review status banner (`C6` at `/60`), copy button bg (`C4`), uploading alert (`C5` at `/50`), profile avatar circle (`C7`), loyalty balance box (`C7` at `/40`) |
| `light-on-primary-container` | `#00297B` | Text/icons on `light-primary-container` |
| `light-secondary` | `#131B2E` | Dark footer background (`C1`) |
| `light-on-secondary` | `#FFFFFF` | Footer headings/text on `C1` (body links/copy use `/80` opacity) |
| `light-secondary-container` | `#EAEDFF` | Defined in token set |
| `light-on-secondary-container` | `#131B2E` | Defined in token set |
| `light-background` | `#FAF8FF` | Defined page canvas token |
| `light-on-background` | `#131B2E` | Defined base text token |
| `light-surface` | `#FAF8FF` | `<body>` page canvas background on all 8 screens |
| `light-surface-container-lowest` | `#FFFFFF` | Sticky headers, main elevated cards, buttons (secondary, language pill), text inputs, OTP boxes, footer logo container, timer pill |
| `light-surface-container-low` | `#F2F3FF` | Pricing section band (`C1`), nested summary/breakdown/panel blocks (`C3`, `C4`, `C5`, `C6`), dropzone (`C5`), disabled/past date & slot tiles (`C3`), state preview bars (`C2`, `C2.1`, `C5`, `C6`, `C7`) |
| `light-surface-container` | `#EAEDFF` | Off-peak time pill (`C1`), completed status banner (`C6`) & completed badge (`C7`) |
| `light-surface-container-high` | `#E2E7FF` | Booked time slot (`C3`), expired status banner (`C6`), disabled primary button (`components/button.html`) |
| `light-on-surface` | `#131B2E` | Primary headings, labels, input values, booking reference numbers |
| `light-on-surface-variant` | `#434654` | Subtitles, helper text, metadata labels, inactive nav links, placeholders (`/50` or `/60`) |
| `light-outline` | `#737686` | Defined in token set |
| `light-outline-variant` | `#C3C5D7` | Standard `1px` borders on headers, cards, inputs, secondary buttons, dividers (often `/60` for inner dividers or disabled borders) |
| `light-error` | `#BA1A1A` | Validation error text/icons/borders (`C2`, `C2.1`), remove image button (`C5`), Vodafone Cash icon (`C4`), sign-out button border/text (`C7`) |
| `light-on-error` | `#FFFFFF` | Defined in token set |
| `light-error-container` | `#FFDAD6` | Error alert banners (`C2.1`, `C3` overlap, `C5` upload error), cancelled & no-show banners (`C6`) |
| `light-on-error-container` | `#93000A` | Text/icons inside `light-error-container` |
| `light-success` | `#0F766E` | Available date/slot status text (`C3`), verified OTP border (`C2.1`), deposit paid value (`C6`) |
| `light-on-success` | `#FFFFFF` | Defined in token set |
| `light-success-container` | `#CCFBF1` | OTP sent banner (`C2`), resent/verified banners (`C2.1`), copy toast (`C4`), submitted banner (`C5`), confirmed banner (`C6`), verified phone & approved/confirmed badges (`C7`) |
| `light-on-success-container` | `#115E59` | Text/icons inside `light-success-container` |
| `light-warning` | `#B45309` | Used at `/20`, `/30`, `/40` opacity for warning borders |
| `light-on-warning` | `#FFFFFF` | Defined in token set |
| `light-warning-container` | `#FEF3C7` | Temporary hold banners (`C3`, `C4`), held time slot (`C3` at `/60`), pending payment banner (`C6`) |
| `light-on-warning-container` | `#92400E` | Text/icons/timer digits inside `light-warning-container` |

**Opacity modifiers observed in HTML screens:** `/20`, `/30`, `/40`, `/50`, `/60`, `/80` (for container tints, soft borders, secondary footer copy, placeholders, and focus rings).

### 2.3 Typography

**Font families loaded via Google Fonts in every screen:**
- **Arabic & English UI (`display`, `headline`, `title`, `body`, `label`):** `Cairo` (weights requested in `<link>`: `400;500;600;700;800`, fallback `sans-serif`)
- **Numbers / Codes (`mono`):** `Source Code Pro` (weights requested: `500;600`, fallback `monospace`)

| Token | Font Family | Size | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- |
| `display-lg` | Cairo | `40px` | `700` | `48px` | `-0.25px` |
| `display-lg-mobile` | Cairo | `30px` | `700` | `38px` | `0px` |
| `headline-lg` | Cairo | `32px` | `700` | `40px` | `0px` |
| `headline-lg-mobile` | Cairo | `24px` | `700` | `32px` | `0px` |
| `headline-md` | Cairo | `24px` | `700` | `32px` | `0px` |
| `headline-sm` | Cairo | `20px` | `700` | `28px` | `0px` |
| `title-lg` | Cairo | `18px` | `600` | `26px` | `0px` |
| `title-md` | Cairo | `16px` | `600` | `24px` | `0px` |
| `body-lg` | Cairo | `16px` | `400` | `24px` | `0px` |
| `body-md` | Cairo | `14px` | `400` | `22px` | `0px` |
| `body-sm` | Cairo | `12px` | `400` | `18px` | `0px` |
| `label-lg` | Cairo | `14px` | `600` | `20px` | `0px` |
| `label-md` | Cairo | `12px` | `600` | `16px` | `0px` |
| `label-sm` | Cairo | `11px` | `600` | `16px` | `0px` |
| `mono-lg` | Source Code Pro | `22px` | `600` | `28px` | `0px` |
| `mono-md` | Source Code Pro | `14px` | `500` | `20px` | `0px` |

**Notable implementation details in the screens:**
- Several numeric `mono` values override weight with `font-bold` or `font-semibold` (e.g., date numbers, hold timers, totals, booking references).
- `display-lg` is paired with `display-lg-mobile` responsively on `C1` (`text-display-lg-mobile md:text-display-lg`); `headline-lg` pairs with `headline-lg-mobile`.
- Form-focused screens (`C2`, `C2.1`, `C4`, `C5`, `C6`) use `headline-lg-mobile` for `<h1>` at all viewport sizes.
- Typography scale tokens (`text-body-md`, `text-title-md`, `text-title-lg`, `text-headline-md`, `text-display-lg`) are also applied to size Material Symbols icons.

### 2.4 Spacing & Layout Grid

| Token | Value | Common Usage |
| --- | --- | --- |
| `xs` | `4px` | Tight icon-text gaps, heading-subtitle stack, inner padding of small chips/badges |
| `sm` | `8px` | Inline action gaps, label-to-input gap, OTP box grid gap, date/slot grid gap |
| `md` | `12px` | Header vertical padding, alert padding, nested panel padding, button horizontal padding |
| `lg` | `16px` | Mobile horizontal page padding, card/grid gaps, input horizontal padding, form field stack |
| `xl` | `24px` | Card internal padding (`p-xl`), desktop page padding (`sm:px-xl`), vertical section spacing |
| `2xl` | `32px` | Section vertical padding on `C1`, hero desktop gap, primary hero CTA horizontal padding |
| `3xl` | `48px` | Hero vertical padding on desktop (`lg:py-3xl`) |

**Standard layout/sizing values used alongside tokens:**
- Touch targets: `min-h-12` (`48px`) on primary CTAs, secondary hero CTA, text inputs, OTP boxes (`h-12`).
- Compact actions: `min-h-10` / `h-10 w-10` (`40px`) on C1 header CTA, mobile menu button, C5 file picker button, C1 step circles & icon boxes.
- Page container max-widths per screen:
  - `C1`: `max-w-6xl` (`1152px`)
  - `C2`, `C2.1`: `max-w-md` (`448px`)
  - `C3`: `max-w-5xl` (`1024px`), two-column on desktop (`lg:grid-cols-[1fr_360px]`, sticky aside `lg:top-24`)
  - `C4`: `max-w-3xl` (`768px`)
  - `C5`, `C6`: `max-w-2xl` (`672px`)
  - `C7`: `max-w-4xl` (`896px`)

### 2.5 Border Radius

| Token | Value | Observed Usage |
| --- | --- | --- |
| `sm` | `6px` | Duration segmented buttons (`C3`), slot legend swatches (`C3`) |
| `DEFAULT` | `8px` | Defined in token set |
| `md` | `12px` | Buttons, links styled as buttons, text inputs, OTP boxes, alerts, nested info/summary boxes, copy button, payment method tabs, date/time/court tiles, logo wrapper, state preview bar |
| `lg` | `16px` | Main elevated cards, hero image frame, hold countdown banner (`C3`, `C4`), status banner (`C6`), upload dropzone & preview box (`C5`) |
| `xl` | `24px` | Defined in token set (not used in C1–C7) |
| `full` | `9999px` | Language toggle pill, badges (hero, peak/off-peak, court, booking/payment status, verified phone), timer pill, step number circles, avatar circle, dropzone icon well, state preview chips |

### 2.6 Elevation & Borders

- **Canvas-to-card stepping:** `#FAF8FF` → `#FFFFFF` with `1px solid #C3C5D7` (`border-light-outline-variant`) and `shadow-sm` on primary cards and hero image wrapper.
- **Selected / active emphasis:** `border-2 border-light-primary` on selected time slots (`C3`), selected court card (`C3`), and active payment method tab (`C4`).
- **Validation / state borders:** `border-2 border-light-error` (`C2`, `C2.1` invalid OTP), `border-2 border-light-success` (`C2.1` verified OTP), `border border-light-warning/30` (hold banners), `border-2 border-dashed border-light-outline-variant` (`C5` upload dropzone).

### 2.7 Motion & Micro-interactions

| Token | Duration | Delay | Timing Function | Notes |
| --- | --- | --- | --- | --- |
| `state-change` | `120ms` | `0ms` | `ease-out` | Hover/focus/color transitions on buttons, links, inputs |
| `surface-enter` | `200ms` | `0ms` | `cubic-bezier(0.2, 0, 0, 1)` | Defined for banner/panel entries (not applied directly via class in C1–C7) |

- Loading indicators (`progress_activity` in `C2`, `C2.1`) use Tailwind `animate-spin`.

### 2.8 Buttons & Form Elements

#### Buttons
| Variant | Canonical Classes / Appearance | Where Used |
| --- | --- | --- |
| **Primary (`button-primary`)** | `min-h-12 px-xl` (or `px-2xl` on C1 hero) `py-md rounded-md bg-light-primary hover:bg-light-primary-dark text-light-on-primary font-label text-label-lg`, focus ring `ring-2 ring-light-primary ring-offset-2` | C1 (hero & bottom CTAs; header uses compact `min-h-10 px-lg py-sm label-md`), C2, C2.1, C3, C4, C5, C7 (header CTA uses compact `px-md py-sm label-md`; loyalty redeem button) |
| **Primary Disabled** | `bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed` (canonical `button.html`) | Defined in design system; screens use `bg-light-primary-dark cursor-wait` during loading (`C2`, `C2.1`) |
| **Secondary (`button-secondary`)** | `min-h-12 px-xl py-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low text-light-on-surface font-label text-label-lg` | C1 hero secondary link, C5 post-submit tracking link (`w-full`), C7 booking card details link (`px-lg py-sm label-md`) |
| **Tertiary (`button-tertiary`)** | `px-md py-xs rounded-md text-light-primary hover:bg-light-primary-container/40 font-label text-label-md` | C2.1 "تغيير رقم الموبايل" |
| **Language Switch Pill (`button-with-icon`)** | `inline-flex items-center gap-xs px-md py-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low` + `language` icon (`light-primary`) + `English`/`عربي` (`label-md`) | All 8 screens (C1–C7) |
| **Copy Button** | `inline-flex items-center gap-xs px-md py-sm rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md` + `content_copy` icon | C4 (InstaPay & Vodafone Cash panels) |
| **Destructive Outlined** | `px-md py-sm rounded-md border border-light-error/40 text-light-error font-label text-label-md` | C7 Sign Out button |
| **Segmented Option Pill** | Container: `p-xs rounded-md border border-light-outline-variant bg-light-surface-container-low`; items: `px-md py-xs rounded-sm text-label-md` (active `bg-light-primary text-light-on-primary`, inactive `bg-light-surface-container-lowest`) | C3 duration selector (`1 ساعة`, `2 ساعة`, `3 ساعات`) |
| **Tab Button** | `px-md py-sm rounded-md font-label text-label-lg` (active primary fill, inactive white + outline-variant border) | C7 account navigation tabs |
| **Selectable Tile** | Date tiles (`p-md rounded-md`), court tiles (`p-md rounded-md`), time slot tiles (`p-md rounded-md`), payment method tabs (`p-lg rounded-md`) — active uses `border-2 border-light-primary` | C3, C4 |
| **Icon Button** | `w-10 h-10 rounded-md border border-light-outline-variant text-light-on-surface` (`menu`/`close`) | C1 mobile menu toggle |

#### Form Elements
| Element | Styling & Behavior | Where Used |
| --- | --- | --- |
| **Text / Email / Tel Input** | `w-full min-h-12 px-lg py-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20` | C2 (name, 11-digit Egyptian mobile, optional email), C4 (optional txn ref), C5 (optional txn ref) |
| **Input Error State** | `border-2 border-light-error`, `aria-invalid="true"`, paired with `role="alert"` helper (`text-body-sm text-light-error` + `error` icon) | C2 (`name`, `phone`, `email`) |
| **6-Digit OTP Box Array** | `dir="ltr" grid grid-cols-6 gap-sm`, each box `min-w-0 w-full h-12 px-0 text-center rounded-md font-mono text-mono-lg tabular-nums`; supports auto-advance, backspace, paste | C2.1 |
| **File Upload Dropzone** | `border-2 border-dashed border-light-outline-variant rounded-lg p-xl bg-light-surface-container-low` with icon circle, helper hint, and styled `<label>` wrapping `<input type="file" accept="image/*" capture="environment" class="sr-only">` | C5 |

### 2.9 Icon Set Observed in Stitch

Stitch screens load **Google Material Symbols Outlined**. Icons referenced across C1–C7:
`language`, `menu`, `close`, `sports_tennis`, `calendar_month`, `location_on`, `open_in_new`, `schedule`, `stadium`, `arrow_forward`, `error`, `progress_activity`, `mark_email_read`, `block`, `timer`, `payments`, `account_balance`, `smartphone`, `content_copy`, `check_circle`, `upload_file`, `hourglass_top`, `add_a_photo`, `photo_library`, `receipt_long`, `info`, `timer_off`, `cancel`, `person_off`, `verified`.

*(Note: `frontend/package.json` uses `lucide-react` rather than Material Symbols — see Section 6.)*

---

## 3. Shared Components

| Component | C1 | C2 | C2.1 | C3 | C4 | C5 | C6 | C7 | Notes / Variations |
| --- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | --- |
| **BrandLogo** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | White-backed image; `h-10 sm:h-12` (C1 header), `h-10` (C1 footer, C3), `h-9` (C4–C7), `h-20` (C2/C2.1 card center) |
| **LanguageToggle Pill** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Identical `English` / `عربي` pill with `language` icon |
| **StickyTopHeader** | ✓ | — | — | ✓ | ✓ | ✓ | ✓ | ✓ | Full site nav + mobile drawer on C1; compact app header on C3–C7 (`max-w` varies per screen) |
| **CompactUtilityBar** | — | ✓ | ✓ | — | — | — | — | — | Non-sticky top row with back link + language toggle |
| **BackLink (`arrow_forward`)** | — | ✓ | ✓ | — | ✓ | ✓ | — | — | Text link in `light-primary` leading to previous step |
| **ElevatedCard** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | White `#FFFFFF`, `1px` `outline-variant`, `rounded-lg`, `p-xl`, `shadow-sm` (some C3/C4/C7 cards omit `shadow-sm`) |
| **SubtleInfoPanel (`surface-container-low`)** | ✓ | — | — | ✓ | ✓ | ✓ | ✓ | — | Nested panels for price breakdown (C3), payment instructions (C4), expected deposit (C5), booking detail grid (C6) |
| **PrimaryButton** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ | Standard `min-h-12` CTA (compact header variant on C1, C7) |
| **SecondaryButton** | ✓ | — | — | — | — | ✓ | — | ✓ | Outlined white button |
| **TertiaryButton** | — | — | ✓ | — | — | — | — | — | Blue text button with subtle hover tint |
| **StatusAlertBanner (`alert-*`)** | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | Icon + message; semantic `info`/primary, `success`, `warning`, `error`, plus neutral surface banners on C6 |
| **HoldCountdownBanner** | — | — | — | ✓ | ✓ | — | — | — | Warning-container countdown banner; full card with explanation on C3, compact strip on C4 |
| **FormInput (labeled)** | — | ✓ | — | — | ✓ | ✓ | — | — | Labeled `min-h-12` input; optional tag + error message support on C2 |
| **Badge / Pill** | ✓ | — | — | ✓ | — | — | ✓ | ✓ | Rounded-full label chips (`hero`, `Off-Peak`/`Peak` times, `Court 1`, verified phone, booking/payment statuses) |
| **CopyableAccountRow** | — | — | — | — | ✓ | — | — | — | Monospace account/wallet number + one-tap copy button + toast feedback |
| **BookingReferenceCode** | — | — | — | — | — | — | ✓ | ✓ | `#TP-YYYY-NNNN` in `Source Code Pro`, `dir="ltr"`, `tabular-nums` |
| **StepNumberBadge** | ✓ | — | — | ✓ | — | — | — | — | Circular blue number (`w-10 h-10` on C1; `w-7 h-7` on C3) |
| **Footer** | ✓ | ✓ | ✓ | — | — | — | — | — | Full dark `#131B2E` 3-column footer on C1; single-line muted footer on C2/C2.1; absent on C3–C7 |
| **PrototypeStatePreviewBar*** | — | ✓ | ✓ | ✓ | — | ✓ | ✓ | ✓ | *Review-only prototype scaffolding (state chips, multi-court preview button, loyalty toggle) — not production customer UI* |

---

## 4. Screen-by-Screen Analysis

### Splash Screen (`SplashScreen.html`)
- **Canvas:** `node_17282963885426693453` · `390 × 884` · Title: `Splash — شاشة البداية`
- **Purpose:** Minimal brand-intro screen displayed when the customer first opens the website, before transitioning automatically to the C1 Home Page.
- **Layout & Visual Appearance:**
  - Full-viewport pure white background (`#FFFFFF` / `bg-light-surface-container-lowest`, `min-h-screen w-full`, `overflow-hidden`).
  - No header, footer, navigation links, text copy, or language switcher.
  - Centered `<main>` container (`flex items-center justify-center px-xl`) holding the original TopPadel logo (`../../uploads/screenshot-2026-12-16-210500-8a66ed.png`, `alt="TopPadel"`).
  - Logo sizing & proportions: `block mx-auto w-56 sm:w-64 md:w-72 h-auto max-w-full object-contain select-none` (`224px` mobile, `256px` `sm`, `288px` `md`), preserving original aspect ratio and visual appearance without recoloring or overlays.
- **Animation Behavior & Duration (`splashLogoSequence`):**
  - Total duration: **`2.3s`** (`2300ms`) with easing **`cubic-bezier(0.22, 1, 0.36, 1)`** and `forwards` fill mode.
  - Keyframes:
    - `0%` (`0ms`): `opacity: 0; transform: scale(0.95);`
    - `14%` (`~322ms`): `opacity: 1; transform: scale(1);` (gentle fade-in)
    - `78%` (`~1794ms`): `opacity: 1; transform: scale(1);` (holds visible for `~1.47s`)
    - `100%` (`2300ms`): `opacity: 0; transform: scale(1.015);` (gentle fade-out)
  - Reduced motion (`@media (prefers-reduced-motion: reduce)`): disables animation and keeps the logo statically visible (`opacity: 1; transform: scale(1)`).
- **Transition to C1:**
  - Hidden anchor (`#homeRedirectLink`) pointing to `../c1-customer-home/CustomerHome.html`.
  - After `2300ms` (`setTimeout`), when running top-level over `http:`/`https:`, navigates automatically to **C1**.
  - In headless (`navigator.webdriver === true`) or sandboxed iframe previews, animation is cleared and the logo remains visible at `opacity: 1; transform: scale(1)`.

### C1 — الصفحة الرئيسية (`CustomerHome.html`)
- **Canvas:** `node_9070242540899202704` · `390 × 3226` · Container `max-w-6xl`
- **Purpose:** Public marketing & venue overview landing page guiding visitors into booking.
- **Sections & Main UI Elements:**
  1. **Sticky Header:** TopPadel logo, desktop nav (`الملعب والموقع`, `الأسعار`, `طريقة الحجز`, `حجوزاتي`), `LanguageToggle`, header CTA `احجز ملعب` (`sm:inline-flex`), mobile hamburger button (`md:hidden`) opening a vertical drawer menu.
  2. **Hero Section:** White background, 2-column grid on desktop (`lg:grid-cols-2`). Pill badge (`ملعب بادل احترافي • حجز أونلاين`), `display-lg` heading (`احجز ملعب البادل بتاعك في ثواني`), subtitle, primary CTA (`احجز ملعب دلوقتي` with `calendar_month` icon), secondary CTA (`إزاي الحجز بيتم؟` → `#how-it-works`), and `aspect-video` rounded hero court image (`padel_court_hero.jpg`).
  3. **Venue & Court Details (`#court-info`):** Heading + subtitle, 3-column card grid (`md:grid-cols-3`) of `card-elevated` cards with `w-10 h-10` blue-tinted icon squares:
     - **الموقع (`location_on`):** Placeholder address + `[فتح الموقع على الخريطة]` link (`#contact`).
     - **مواعيد العمل (`schedule`):** Placeholder days/hours + note (`الحجز متاح أونلاين على مدار الساعة`).
     - **مواصفات الملعب (`stadium`):** Placeholder court specs (`Court 1` panoramic outdoor, LED floodlights, rental) + player capacity note.
  4. **Pricing & Deposit Guidance (`#pricing`):** Full-width `#F2F3FF` band with `border-y`. 2-column grid (`md:grid-cols-2`):
     - **أوقات النهار (Off-Peak):** neutral time pill `[من XX إلى XX]`, `[XXX EGP / hr]`, deposit explanation.
     - **أوقات الذروة والمساء (Peak):** primary-container time pill `[من XX إلى XX]`, `[XXX EGP / hr]`, `[قيمة أو نسبة العربون: XX% أو XXX ج.م]`.
  5. **How It Works (`#how-it-works`):** 3-column grid (`md:grid-cols-3`) of numbered step cards (`1` اختار اليوم والمعاد, `2` ادفع العربون وارفع الإيصال, `3` اتأكد حجزك وابدأ اللعب), followed by centered primary CTA (`احجز ملعب دلوقتي`).
  6. **Footer (`#contact`):** Dark `#131B2E` 3-column footer: logo on white chip + tagline; contact phone/WhatsApp `[+20 10 XXXX XXXX]` & email `[contact@toppadel.placeholder]`; quick links (`احجز ملعب`, `سياسة الخصوصية والشروط` → `#privacy`).
- **Interactive behavior:** Mobile menu drawer toggle; AR/EN language toggle.
- **Navigation targets:** Header/Hero/Bottom/Footer booking CTAs and `حجوزاتي` all link to `../c0-customer-phone/CustomerPhoneEntry.html` (`C0`).

### C2 — استكمال البيانات السريع (`QuickRegistration.html`)
- **Canvas:** `node_4509639447546320612` · `390 × 884` · Container `max-w-md` centered
- **Purpose:** Fast customer details capture before sending SMS OTP verification.
- **Sections & Main UI Elements:**
  1. **Compact Utility Bar:** Back link (`الرجوع للرئيسية` → `C1`) and `LanguageToggle`.
  2. **Main Elevated Card:** Centered TopPadel logo (`h-20`), heading (`ابدأ حجزك في ثواني`), reassurance subtitle, form (`#profileForm`, `novalidate`) with:
     - **الاسم بالكامل** (`required`, text, placeholder `مثال: أحمد محمد`)
     - **رقم الموبايل** (`required`, tel, `dir="ltr"`, `maxlength="11"`, `inputmode="numeric"`, regex `/^01[0125][0-9]{8}$/`, placeholder `مثال: 01015678901`)
     - **البريد الإلكتروني** (`اختياري` badge, email, `dir="ltr"`, placeholder `name@example.com`)
     - **Primary CTA:** `إرسال كود التحقق والمتابعة` (shows spinner `progress_activity` and `جاري إرسال الكود...` during loading)
     - **Success Banner (`#otpSentBanner`, hidden by default):** `تم إرسال كود التحقق إلى رقمك.` + inline link `إدخال الكود` → `C2.1`.
  3. **Prototype State Preview Bar:** `الافتراضي`, `أخطاء التحقق`, `جاري إرسال الكود`.
  4. **Minimal Footer:** `TopPadel Court • Zifta, El Gharbia`.
- **Interactive / Client-side logic:** Validates name, 11-digit Egyptian mobile (`010`/`011`/`012`/`015`), and optional email; converts local number to `+20...` and creates masked string `+20 10****1234`, saving both to `sessionStorage` (`toppadel_otp_phone`, `toppadel_masked_phone`).
- **Source defect noted:** Contains injected Grammarly extension `<style>` block and `<grammarly-desktop-integration>` element; rendered WebP clips right side.

### C2.1 — تأكيد رقم الموبايل (بعد البيانات) (`CustomerDetailsOtp.html`)
- **Canvas:** `node_10318464198036340842` · `390 × 884` · Container `max-w-md` centered
- **Purpose:** Verify customer's mobile number via a 6-digit one-time SMS code immediately after entering details in `C2`.
- **Sections & Main UI Elements:**
  1. **Compact Utility Bar:** Back link (`تغيير رقم الموبايل` → `C2`) and `LanguageToggle`.
  2. **Main Elevated Card:** Centered TopPadel logo (`h-20`), heading (`اكتب كود التحقق`), subtitle (`أرسلنا لك كود التحقق على رقم الموبايل`) + phone display (`#maskedPhoneText`, `dir="ltr"`, default `01015678901`), dynamic alert banner (`#statusAlert`), form (`#otpForm`):
     - Label `كود التحقق (6 أرقام)`
     - 6 individual numeric boxes (`dir="ltr"`, `grid-cols-6 gap-sm`, `h-12`, `Source Code Pro` `mono-lg`)
     - Expiry hint (`الكود صالح لمدة 5 دقايق ويستخدم مرة واحدة فقط`)
     - Primary CTA (`تأكيد الرقم والمتابعة`, spinner during loading)
     - Verified banner (`#verifiedBanner`, hidden by default): `تم تأكيد رقمك بنجاح!` + link `المتابعة للحجز` → `C3`
     - Divider + resend row (`موصلكش الكود؟` + countdown `00:45` turning into `ابعت كود جديد`) + tertiary link `تغيير رقم الموبايل` → `C2`
  3. **Prototype State Preview Bar:** `جاهز للتأكيد`, `جاري التحقق`, `كود غلط / منتهي`, `تم إعادة الإرسال`, `تم التأكيد`.
  4. **Minimal Footer:** `TopPadel Court • Zifta, El Gharbia`.
- **Interactive states:** Default `ready` (prefilled `482915` in prototype, blue borders), `loading`, `invalid` (error border + error alert), `resent` (cleared boxes + success alert), `verified` (success borders + verified banner).
- **Navigation targets:** Back / change phone → `C2`; verified link → `C3`.

### C3 — حجز ملعب (`BookingFlow.html`)
- **Canvas:** `node_4222858384677038536` · `390 × 1632` · Container `max-w-5xl` (`lg:grid-cols-[1fr_360px]`)
- **Purpose:** Core booking selection screen for date, optional court (multi-court venues), time slot & duration, pricing breakdown crossing Off-Peak/Peak boundaries, and temporary 10-minute hold notice.
- **Sections & Main UI Elements:**
  1. **Sticky Header:** Logo → `C1`, page title `حجز ملعب` (hidden on xs, `sm:inline`), link `حسابي` → `C7`, `LanguageToggle`.
  2. **Main Column (Steps):**
     - **Step 1 — اختار اليوم:** Month label (`ديسمبر 2026`), 6-tile grid (`grid-cols-3 sm:grid-cols-6`) showing Past/Disabled (`ثلاثاء 15 ماضي`), Selected Today (`اليوم 16 متاح`, primary blue), Available (`خميس 17`, `جمعة 18`, `أحد 20`, green `متاح`), Unavailable/Closed (`سبت 19 غير متاح`).
     - **Step 2 (Hidden by default) — اختار الملعب:** Shown only when venue has >1 court. 2-column cards (`Court 1 — بانورامي`, `Court 2 — داخلي`).
     - **Step 3 (labeled `2` in single-court mode) — اختار المعاد والمدة:**
       - Segmented duration selector (`1 ساعة`, `2 ساعة` active, `3 ساعات`). Selecting `3 ساعات` triggers overlap error alert in prototype.
       - 4-state slot legend: `مختار` (primary blue), `متاح` (white bordered), `محجوز مؤقتاً` (warning container), `محجوز` (surface-container-high).
       - Overlap prevention alert (`#overlapAlert`, hidden): `مينفعش تختار المدة دي من هنا عشان هتتعارض مع معاد محجوز بالفعل.`
       - Time slot grid (`grid-cols-2 sm:grid-cols-3`): `16:00` (available Off-Peak), `17:00` (selected start, solid primary), `18:00` (selected 2nd hour, primary-container + `border-2`), `19:00` (held, disabled warning), `20:00` (booked, disabled), `21:00` (unavailable, disabled).
       - Single-court mode note + prototype button `معاينة تعدد الملاعب`.
  3. **Sticky Sidebar (`lg:sticky lg:top-24`):**
     - **Temporary Hold Countdown Banner:** Warning-container card with `timer` icon, `حجز مؤقت للمعاد`, white pill timer `09:42`, and explanatory copy about 10-minute expiration and payment review requirement.
     - **Price Summary Card (`card-elevated`):** Header `ملخص الحجز والسعر` + `Court 1` pill; definition list (`التاريخ 2026-12-16`, `الملعب Court 1`, `الوقت 17:00 – 19:00`, `المدة 2 ساعة`); nested breakdown panel (`تفصيل السعر حسب الفترة`: `17:00 – 18:00 (Off-Peak) [XXX EGP]`, `18:00 – 19:00 (Peak) [YYY EGP]`); totals (`إجمالي الحجز [TOTAL EGP]`, highlighted `العربون المطلوب دلوقتي` with `نسبة العربون: [XX%]` and `[DEPOSIT EGP]`, `المتبقي عند الحضور في النادي [REMAINING EGP]`); primary CTA `المتابعة للدفع` (`payments` icon) → `C4`.
- **Navigation targets:** Logo → `C1`; `حسابي` → `C7`; `المتابعة للدفع` → `C4`.

### C4 — الدفع (`PaymentPage.html`)
- **Canvas:** `node_17233936945542880243` · `390 × 1006` · Container `max-w-3xl`
- **Purpose:** Deposit transfer instructions with method selection (InstaPay / Vodafone Cash), copyable account details, optional reference input, and handoff to receipt upload.
- **Sections & Main UI Elements:**
  1. **Sticky Header:** Back link (`رجوع` → `C3`), TopPadel logo (`h-9`), `LanguageToggle`.
  2. **Hold Countdown Strip:** Compact warning-container row: `timer` icon + `باقي على انتهاء الحجز المؤقت:` + white pill `08:15`.
  3. **Amount Due Banner:** White bordered card showing `مبلغ العربون المطلوب تحويله` / `[DEPOSIT EGP]` alongside `Court 1 • 2026-12-16` and `17:00 – 19:00`.
  4. **Payment Method Card:** Heading (`اختار طريقة الدفع`), subtitle, 2-column method selector tabs:
     - **InstaPay** (`account_balance` icon, active by default)
     - **فودافون كاش** (`smartphone` icon in error red)
  5. **InstaPay Panel:** Account name `[TopPadel Club Placeholder]`, copyable row showing `رقم الموبايل المسجل على InstaPay` with value `01119432342` (see Section 6 uncertainty) + `نسخ` button, 3-step transfer instructions.
  6. **Vodafone Cash Panel (hidden by default):** Wallet name `[TopPadel Wallet Placeholder]`, copyable row showing `[010 XXXX XXXX]` + `نسخ` button, 3-step transfer instructions.
  7. **Copy Toast (`#copyToast`, hidden):** Success-container confirmation `تم النسخ بنجاح!` (auto-hides after `2s`).
  8. **Optional Reference Input:** `رقم المرجع / العملية (لو متاح)`, `dir="ltr"`, placeholder `e.g. IPN-948271`.
  9. **Primary CTA:** `تم التحويل — ارفع إثبات الدفع` (`upload_file` icon) → `C5`.
- **Source defects noted:** Contains injected Grammarly CSS/DOM; broken `<p>...</div><p></p>` tag nesting in InstaPay instructions; JS copy text differs from static HTML label (`عنوان InstaPay` vs `رقم الموبايل المسجل على InstaPay`); leading non-breaking space in `01119432342`.
- **Navigation targets:** Back → `C3`; CTA → `C5`.

### C5 — رفع إثبات الدفع (`UploadPaymentProof.html`)
- **Canvas:** `node_8923335244447406295` · `390 × 884` · Container `max-w-2xl`
- **Purpose:** Upload payment receipt screenshot/photo for manual verification and submit for review.
- **Sections & Main UI Elements:**
  1. **Sticky Header:** Back link (`رجوع` → `C4`), TopPadel logo (`h-9`), `LanguageToggle`.
  2. **Main Elevated Card:** Heading (`رفع إثبات الدفع`), subtitle, expected deposit bar (`قيمة العربون المطلوبة` / `[DEPOSIT EGP]`), dynamic status alert (`#statusAlert`, hidden by default).
  3. **Upload Dropzone (`#uploadDropzone`):** Dashed border, circular blue-tinted icon well (`add_a_photo`), title (`اختار صورة الإيصال أو صوّرها بالكاميرا`), hint (`PNG, JPG حتى 10 ميجا`), gallery/camera button (`photo_library` icon + hidden `<input type="file" accept="image/*" capture="environment">`).
  4. **Image Preview Box (`#previewBox`, hidden by default):** Header (`معاينة الإيصال`) with `تغيير الصورة` and `حذف` (red) actions; placeholder preview displaying `receipt_long` icon and filename `instapay_receipt_20261216.jpg`.
  5. **Optional Transaction Reference Input:** `رقم المرجع (اختياري)`, `dir="ltr"`, placeholder `IPN-948271`.
  6. **Primary CTA:** `إرسال إثبات الدفع للمراجعة` (hidden in `submitted` state).
  7. **Post-Submit Secondary Link (`#trackLink`, hidden until `submitted`):** `متابعة حالة الحجز` → `C6`.
  8. **Prototype State Preview Bar:** `بدون صورة`, `معاينة الصورة`, `جاري الرفع`, `خطأ في الرفع`, `تم الإرسال للمراجعة`.
- **Interactive states:** `empty`, `preview`, `uploading` (shows static 65% text message, no progress bar), `error`, `submitted`.
- **Navigation targets:** Back → `C4`; post-submit link → `C6`. *(Note: no automatic confirmation of payment — copy explicitly says management must review first.)*

### C6 — تأكيد ومتابعة الحجز (`BookingTracking.html`)
- **Canvas:** `node_15859260187267873193` · `390 × 946` · Container `max-w-2xl`
- **Purpose:** Displays booking reference, live booking status banner across all 7 lifecycle states, financial summary, and arrival instructions.
- **Sections & Main UI Elements:**
  1. **Sticky Header:** Logo → `C1`, link `حسابي` → `C7`, `LanguageToggle`.
  2. **Large Status Banner (`#statusBanner`):** Default state is `confirmed` (green success container). Supports 7 states:
     - `pending` — **في انتظار الدفع** (`schedule`, warning container)
     - `review` — **الدفع تحت المراجعة** (`hourglass_top`, primary container `/60`)
     - `confirmed` — **مؤكد** (`check_circle`, success container)
     - `expired` — **منتهي الصلاحية** (`timer_off`, surface-container-high)
     - `cancelled` — **ملغي** (`cancel`, error container)
     - `completed` — **مكتمل** (`sports_tennis`, surface-container)
     - `noshow` — **عدم حضور** (`person_off`, error container)
  3. **Booking Details Card (`card-elevated`):**
     - Header: `رقم مرجع الحجز` / `#TP-2026-1048` + `Court 1` pill badge.
     - 2×2 info grid (`grid-cols-1 sm:grid-cols-2 gap-md`): Date & time (`2026-12-16 • 17:00 – 19:00`), Duration (`2 ساعة`), Deposit paid (`[DEPOSIT EGP]` in green), Remaining at venue (`[REMAINING EGP]`).
     - Divider + Venue location (`location_on`, placeholder address) & Arrival instructions (`info`, arrive 10 min early with booking ref).
  4. **Prototype State Preview Bar:** Chips to switch between all 7 booking states.
- **Navigation targets:** Logo → `C1`; `حسابي` → `C7`.

### C7 — حساب العميل (`CustomerAccount.html`)
- **Canvas:** `node_13985746645667759003` · `390 × 884` · Container `max-w-4xl`
- **Purpose:** Customer profile hub for viewing upcoming bookings, past bookings, payment records, account/session security, and optional (disabled-by-default) loyalty points.
- **Sections & Main UI Elements:**
  1. **Sticky Header:** Logo → `C1`, page title `حسابي`, compact primary button `احجز ملعب` → `C3`, `LanguageToggle`.
  2. **Profile Summary Card:** Circular initial avatar (`أ`), customer name (`أحمد محمود`), masked phone (`+20 10****1234`, `dir="ltr"`), green verified badge (`verified` icon + `رقم مؤكد`).
  3. **Navigation Tabs:** `الحجوزات القادمة` (default active), `سجل الحجوزات`, `سجل المدفوعات`, `الأمان والحساب`, plus hidden optional tab `نقاط الولاء`.
  4. **Tab Panels:**
     - **Upcoming Bookings:** Sample card `#TP-2026-1048` (`مؤكد`), `Court 1 • 2026-12-16 • 17:00 – 19:00`, `المتبقي عند الحضور: [REMAINING EGP]`, `عرض التفاصيل` → `C6`.
     - **Booking History:** Sample card `#TP-2026-0982` (`مكتمل`), `Court 1 • 2026-12-09 • 20:00 – 21:00`, `عرض التفاصيل` → `C6`.
     - **Payment History:** Sample card `InstaPay • #TP-2026-1048`, `2026-12-16 • Ref: IPN-948271`, `[DEPOSIT EGP]`, green badge `مقبول`.
     - **Security & Account Settings:** Active session description (`الجهاز ده مسجل دخول بأمان بدون الحاجة لتأكيد SMS في كل زيارة.`) + outlined red link `تسجيل الخروج` → `C0`.
     - **Optional Loyalty Panel (hidden by default):** Points balance `[XXX pts]` + `استبدال النقاط` button.
  5. **Prototype Feature Toggle Bar:** Notice that loyalty is disabled by default + toggle button `تفعيل/إخفاء الولاء`.
- **Navigation targets:** Logo → `C1`; `احجز ملعب` → `C3`; `عرض التفاصيل` → `C6`; `تسجيل الخروج` → `../c0-customer-phone/CustomerPhoneEntry.html` (`C0`).

---

## 5. Customer Navigation Flow

The diagram below reflects the **exact links encoded inside the 9 inspected HTML files**. Dashed nodes represent targets referenced by links but excluded from today's inspection scope.

```mermaid
flowchart LR
    Splash["Splash: Splash Screen"]
    C1["C1: Home"]
    C0["C0: Phone Entry (out of scope)"]
    C2["C2: Quick Registration"]
    C21["C2.1: OTP Verification"]
    C3["C3: Booking Flow"]
    C4["C4: Payment"]
    C5["C5: Upload Proof"]
    C6["C6: Booking Tracking"]
    C7["C7: Customer Account"]

    Splash -- "Auto after 2.3s" --> C1

    C1 -. "Book CTAs / My Bookings" .-> C0
    C2 -- "Back to Home" --> C1
    C2 -- "OTP sent: Enter Code" --> C21
    C21 -- "Back / Change phone" --> C2
    C21 -- "Verified: Continue" --> C3
    C3 -- "Logo" --> C1
    C3 -- "My Account" --> C7
    C3 -- "Continue to Payment" --> C4
    C4 -- "Back" --> C3
    C4 -- "I Have Paid — Upload Proof" --> C5
    C5 -- "Back" --> C4
    C5 -- "Submitted: Track Status" --> C6
    C6 -- "Logo" --> C1
    C6 -- "My Account" --> C7
    C7 -- "Logo" --> C1
    C7 -- "Book a Court" --> C3
    C7 -- "View Details (Upcoming/History)" --> C6
    C7 -. "Sign Out" .-> C0
```

**Flow note:** `C1` currently routes all booking CTAs and `حجوزاتي` to `C0` (excluded/ignored), not to `C2`. `C2` → `C2.1` → `C3` is linked cleanly on its own branch, and `C3` → `C4` → `C5` → `C6` forms the booking/payment confirmation flow.

---

## 6. Uncertainties Requiring Confirmation

1. **Entry route from C1 (`C0` vs `C2`):** All booking/account links on `C1` (and Sign Out on `C7`) point to `C0` (`CustomerPhoneEntry.html`), which is excluded from scope, whereas `C2` links back to `C1` and forward to `C2.1` → `C3`. Confirm which screen is the intended entry route after `C1` and after Sign Out.
2. **Phone masking discrepancy in `C2.1`:** `DESIGN.md` explicitly requires masking phone numbers after sending OTP (`+20 10****1234`), `C2` saves `toppadel_masked_phone` to `sessionStorage`, and `C7` renders `+20 10****1234`, but `C2.1` displays the full unmasked local number `01015678901` inside `#maskedPhoneText`. Confirm that `C2.1` should display the masked format.
3. **InstaPay account value & label (`C4`):** `C4` hardcodes `01119432342` (with a leading non-breaking space) for InstaPay, while all other account/wallet fields use placeholders (`[TopPadel Club Placeholder]`, `[TopPadel Wallet Placeholder]`, `[010 XXXX XXXX]`). Also, static HTML reads `رقم الموبايل المسجل على InstaPay`, while the JS `data-i18n` map replaces it with `عنوان InstaPay` / `InstaPay address` upon language toggle. Confirm the real InstaPay number/IPA label and Vodafone Cash number.
4. **Placeholder venue, contact, and pricing data:** Confirm production/mock values for:
   - Full venue address & Google Maps URL (`C1` links to `#contact`, while `C2`/`C2.1` footers show `TopPadel Court • Zifta, El Gharbia`)
   - Operating days and hours (`C1`)
   - Court name(s), specs, and whether single-court or multi-court mode is active (`C1`, `C3`)
   - Off-Peak and Peak time ranges, hourly rates, deposit percentage or fixed amount (`C1`, `C3`–`C7`)
   - Contact phone/WhatsApp, email, and Privacy/Terms route (`C1` `#privacy`)
5. **Duplicated optional transaction reference (`C4` & `C5`):** Both screens render an optional transaction reference input (`IPN-948271`) with no state passed between them. Confirm whether it should appear only once or carry over from `C4` to `C5`.
6. **Hold countdown timer behavior (`C3`, `C4`, `C5`):** `C3` displays static `09:42`, `C4` displays static `08:15`, and `C5` omits the timer entirely even though the hold expires if proof is not submitted in time. Confirm whether the timer should appear on `C5` and exactly when the 10-minute hold starts.
7. **Receipt upload constraints & preview (`C5`):** Copy states `PNG, JPG حتى 10 ميجا`, while the `<input>` uses `accept="image/*"` and the replace input omits `capture="environment"`. Preview shows a static icon and filename rather than an actual image thumbnail. Confirm allowed MIME types, max file size, and whether camera capture should also apply to replace.
8. **Missing actions & empty states (`C6`, `C7`):**
   - `C6` has no CTA to resume payment (`pending`), rebook (`expired`/`cancelled`/`completed`), or return to booking/home beyond header links; also the label `العربون المدفوع` ("Deposit paid") stays static even for `pending` or `expired` states.
   - `C7` has no empty states for upcoming bookings, history, or payment records, and no profile edit flow. Confirm which booking statuses belong under Upcoming vs History.
   - Confirm whether the Loyalty module (`C7`, hidden by default) is out of scope for Phase 1.
9. **Prototype scaffolding exclusion:** Confirm that the review-only state preview bars (`C2`, `C2.1`, `C5`, `C6`), multi-court toggle (`C3`), and loyalty toggle (`C7`) must **not** be rendered in the production Customer Web App.
10. **Source HTML defects & visual rendering notes:**
    - `C2` and `C4` contain leaked Grammarly browser-extension CSS and `<grammarly-desktop-integration>` DOM nodes that must not be replicated.
    - `C4` has malformed HTML nesting around InstaPay step 2–3 (`<p>...</p><div>...</div><p></p>`).
    - `C3`'s single-court Step 3 badge renders `2` and does not dynamically update to `3` when multi-court preview is toggled.
    - `C2`, `C5`, and `C7` clipped/shifted right inside Stitch's `file_render` WebP preview (`390px` and `500px`). Visual alignment on narrow mobile screens should be verified in a browser during implementation (`C2.1` had `overflow-x-hidden` on `<html>` and rendered cleanly).
    - Language toggle (`AR`/`EN`) leaves several hardcoded strings untranslated in `C3`–`C7` (date/weekday labels, `Court 1 • 2026-12-16`, sample user name, prototype bar labels, `C2`/`C2.1` footer).
11. **Design system vs repository stack alignment:**
    - **Icons:** Stitch uses `Material Symbols Outlined`, while `frontend/package.json` uses `lucide-react` (per `AGENTS.md`). Confirm mapping all Stitch icons to `lucide-react` equivalents.
    - **Tailwind CSS v4:** Stitch defines tokens in a v3-style `tailwind.config.js`, while `frontend/package.json` uses `tailwindcss` `^4.3.5` with `@tailwindcss/vite` (`@import "tailwindcss";` in `frontend/src/index.css`). Tokens will need to be mapped to Tailwind v4 `@theme` definitions.
    - **Missing image assets:** Confirm source files/URLs for the TopPadel logo and hero court photo.
    - **Minor sizing & RTL consistency:** Header logo heights vary (`h-9`, `h-10`, `h-12`, `h-20`); `C7` header CTA lacks `min-h-12`; `arrow_forward` back icons do not flip to `arrow_back` in LTR mode; some text alignments use physical `text-right` instead of logical `text-start`/`text-end`.
    - **Accessibility attributes:** Localize `aria-label` values (e.g., `C2.1` OTP digits, `C1` menu button), add `role="tablist"`/`role="tab"`/`aria-selected` on `C7` tabs, `aria-pressed` on `C3` selectable tiles, and explicit `id`/`name` attributes on inputs in `C4`/`C5`.
    - **Dark mode:** `tailwind.config.js` includes `darkMode: 'class'`, but no dark palette exists. Confirm light mode only for Phase 1.
