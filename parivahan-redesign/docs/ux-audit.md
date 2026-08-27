# Phase 0 — Comprehensive UX & UI Baseline Audit

**Project:** Parivahan & Sarathi Citizen Transport Services Portal  
**Audit Date:** August 26, 2026  
**Auditor:** Senior Product Designer + Front-End Engineer  
**Purpose:** Establish immutable pre-refactor baseline metrics (component tree, typography chaos, icon sprawl, text strings, button weight violations) to track during Apple-philosophy refactoring.

---

## 1. Route & Component Inventory

| Route Path | Page Component | Subcomponents Rendered |
|---|---|---|
| `/` | `Home.tsx` | `Header`, `StatePicker`, `LanguageToggle`, `SearchBar`, `ServiceCard` (x12), `CitizenAuthModal`, `Footer`, `HelpFab`, `RoleLoginModal` |
| `/dashboard` | `CitizenDashboard.tsx` | `Header`, `CitizenAuthModal`, `Footer`, `HelpFab` |
| `/driving-licence` | `DrivingLicence.tsx` | `Header`, `Breadcrumb`, `ServiceCard` (x6), `Footer`, `HelpFab` |
| `/vehicle-registration` | `VehicleRegistration.tsx` | `Header`, `Breadcrumb`, `ServiceCard` (x6), `Footer`, `HelpFab` |
| `/permits-tax` | `PermitsTax.tsx` | `Header`, `Breadcrumb`, `ServiceCard` (x6), `Footer`, `HelpFab` |
| `/service/:id` | `ServiceFlow.tsx` | `Header`, `Breadcrumb`, `Stepper`, `StatePicker`, `SmartDocumentUpload`, `SlotBookingStudio`, `Footer`, `HelpFab` |
| `/track-status` | `TrackStatus.tsx` | `Header`, `Breadcrumb`, `Footer`, `HelpFab` |
| `/licence-details` | `LicenceDetails.tsx` | `Header`, `Footer`, `HelpFab` |
| `*` | `NotFound.tsx` | `Header`, `Footer`, `HelpFab` |

---

## 2. Baseline Metrics Summary

| Metric | Current Baseline (Pre-Refactor) | Target (Definition of Done) |
|---|---|---|
| **Homepage Word Count** | **827 words** | **≤ 330 words** (≥60% reduction) |
| **Homepage DOM Node Count** | **~548 nodes** | **< 280 nodes** (clean semantic tree) |
| **Long Strings (>8 words)** | **52 flagged instances** | **0 on homepage / max behind `<details>`** |
| **Homepage Paragraphs** | **14 paragraphs** | **0 paragraphs on homepage** |
| **Font Family Usage** | Multiple system overrides + Inter mix | **Single system font token** |
| **Font Size Variations** | 11 discrete tailwind classes (`text-[10px]` to `text-5xl`) | **Strict 7-tier scale (--text-*)** |
| **Font Weight Variations** | 6 weights (`font-normal`, `medium`, `semibold`, `bold`, `extrabold`, `black`) | **3 weights only: 400, 600, 700** |
| **Icon Sources** | **4 sources**: `lucide-react` (42 icons), inline SVGs, raw Emojis (⚡, 📞, ✉, 🏢, 🎉, ✕, ⚠), mixed strokes | **1 library only: `lucide-react` (16/20/24px)** |
| **Primary Button Conflicts** | **4+ filled primary buttons** per screen | **Strictly 1 accent-filled button per viewport** |

---

## 3. Screen-by-Screen Primary Button Conflict Audit

| Screen / View | Primary/Filled Buttons Visible Simultaneously | Violation Severity | Fix Required |
|---|---|---|---|
| **Homepage (`/`)** | 1. Header "Login / Register"
2. Quick action drawer buttons
3. "Pay eChallan" banner button
4. Floating Help FAB | 🚨 High (4 filled buttons) | Collapse to neutral controls with 1 primary "Start" trigger |
| **Auth Modal (`CitizenAuthModal.tsx`)** | 1. Method selector tabs (colored)
2. "Generate Secure OTP"
3. "Auto-Fill Demo OTP"
4. "Verify & Access" | 🚨 High (3 filled buttons) | Clean segmented control + 1 primary action button |
| **Service Flow (`ServiceFlow.tsx`)** | 1. "Resume Saved Application"
2. Step progress buttons
3. "Upload Document"
4. "Lock & Reserve Slot" | 🚨 High (4 filled buttons) | Subordinate intermediate tools to outline/ghost; 1 step-advancing CTA |
| **Track Status (`TrackStatus.tsx`)** | 1. "Track Status"
2. "Verify & Reconcile Payment"
3. "Fetch Vehicle RC"
4. "Verify DL" | ⚠️ Medium (Multiple tab CTAs) | Only the active tab form displays 1 single accent button |
| **Citizen Dashboard (`CitizenDashboard.tsx`)** | 1. "Apply for New Service"
2. "Pay Online"
3. "Find Center"
4. Card actions | 🚨 High (5+ filled actions) | Subordinate secondary actions to hairline buttons |

---

## 4. Typography & Font Weight Audit

### A. Font Sizes in Use
Currently scattered across 11 ad-hoc Tailwind classes:
- `text-[10px]`, `text-[11px]`, `text-xs` (12px), `text-sm` (14px), `text-base` (16px), `text-lg` (18px), `text-xl` (20px), `text-2xl` (24px), `text-3xl` (30px), `text-4xl` (36px), `text-5xl` (48px)
- **Problem:** Breaks Apple typographical hierarchy; micro-text below 13px causes eye strain.

### B. Font Weights in Use
Currently uses 6 weights:
- `font-normal` (400), `font-medium` (500), `font-semibold` (600), `font-bold` (700), `font-extrabold` (800), `font-black` (900)
- **Problem:** Heavy visual noise.
- **Remedy:** Collapse to exactly 3 weights: **400 (regular)**, **600 (semibold / labels)**, **700 (bold / primary titles & actions)**.

---

## 5. Icon Sources & Sprawl Audit

1. **`lucide-react`**: 42 different icons imported with varying stroke widths.
2. **Inline SVGs**:
   - Ashoka Chakra emblem in `Header.tsx`
   - Service infographics in `ServiceInfographic.tsx`
3. **Raw Emoji Usage (BANNED under Apple guidelines)**:
   - `📞` in `Footer.tsx`
   - `✉` in `Footer.tsx`
   - `🏢` in `Footer.tsx`
   - `⚡` in `Header.tsx`
   - `🎉` in `ServiceFlow.tsx`
   - `✕` in `SmartDocumentUpload.tsx`
   - `⚠` in `documentCompressor.ts`
- **Remedy:** Replace all emojis with strict `lucide-react` 16/20/24px icons; eliminate raster or raw emoji glyphs.

---

## 6. Flagged Long Strings (>8 Words — Non-Legal / Non-Error)

The following 52 strings must be shortened, converted to verb-first ≤4 word labels, or relocated into progressive disclosure panels:

| File:Line | Current String | Word Count | Proposed Action |
|---|---|---|---|
| `src/components/CitizenAuthModal.tsx:224` | "Vehicle Reg or DL Number (Optional - Auto-Detects State/RTO)" | 9 | Move to disclosure or replace with ≤4 word label |
| `src/components/CitizenAuthModal.tsx:253` | "Enable persistent CAPTCHA-free sign in for future transport requests on this browser." | 12 | Move to disclosure or replace with ≤4 word label |
| `src/components/Footer.tsx:153` | "High-contrast text tokens meeting &ge; 4.5:1 luminance contrast ratio." | 9 | Move to disclosure or replace with ≤4 word label |
| `src/components/Footer.tsx:154` | "Full keyboard operability with standard tab stops, arrow navigation, and visible :focus-visible outlines." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/components/Footer.tsx:155` | "Screen reader friendly with semantic HTML5 landmarks, ARIA live regions, and descriptive alt texts." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/components/Header.tsx:52` | "Passwordless single sign-on for all citizen services: Driving Licence, Vehicle RC transfer, eChallan & Permits." | 15 | Move to disclosure or replace with ≤4 word label |
| `src/components/Header.tsx:60` | "Authorized dealerships logging into Vahan 4.0 to generate Form 20 and register new vehicles." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/components/Header.tsx:67` | "Sarathi & Vahan departmental access for Motor Vehicle Inspectors and licensing authorities." | 12 | Move to disclosure or replace with ≤4 word label |
| `src/components/Header.tsx:74` | "Commercial fleet owners managing National Permits, Tourist Authorizations, and bulk tax." | 11 | Move to disclosure or replace with ≤4 word label |
| `src/components/Header.tsx:81` | "Authorized pollution testing stations uploading live smoke and emissions compliance data." | 11 | Move to disclosure or replace with ≤4 word label |
| `src/components/HelpFab.tsx:222` | "I hold a Learner Licence (>30 days) and want Permanent DL" | 11 | Move to disclosure or replace with ≤4 word label |
| `src/components/HelpFab.tsx:225` | "Changed residence and need to update address on DL" | 9 | Move to disclosure or replace with ≤4 word label |
| `src/components/HelpFab.tsx:434` | "Available 06:00 AM to 10:00 PM (All 7 Days)" | 9 | Move to disclosure or replace with ≤4 word label |
| `src/components/SearchBar.tsx:212` | "Try searching for keywords like "driving licence", "rc", "challan", "permit", or "puc"." | 12 | Move to disclosure or replace with ≤4 word label |
| `src/components/SlotBookingStudio.tsx:267` | "You are #4 in the automated cancellation waitlist. Notifications active." | 10 | Move to disclosure or replace with ≤4 word label |
| `src/context/AppContext.tsx:238` | "Fast, transparent citizen transport services across all 36 Indian States and Union Territories." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/context/AppContext.tsx:241` | "RTO procedures, fees, and online contactless availability vary by state." | 10 | Move to disclosure or replace with ≤4 word label |
| `src/context/AppContext.tsx:271` | "सभी 36 राज्यों और केंद्र शासित प्रदेशों के लिए पारदर्शी और त्वरित नागरिक परिवहन सेवाएं।" | 15 | Move to disclosure or replace with ≤4 word label |
| `src/context/AppContext.tsx:274` | "आरटीओ नियम, शुल्क और ऑनलाइन सुविधाएं राज्य अनुसार भिन्न होती हैं।" | 11 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:24` | "First step to getting a driving licence. Take an online Aadhaar-authenticated test from home in participating states." | 17 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:52` | "Apply for permanent driving licence after completing minimum 30 days with a valid Learner Licence." | 15 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:80` | "Renew your expired or expiring driving licence without re-taking the driving test." | 12 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:106` | "Get a duplicate DL if your original licence is lost, stolen, mutilated, or torn." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:132` | "Update your registered permanent or present residential address on your driving licence." | 12 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:157` | "Enrol in government-accredited driving training centres for professional instruction and automatic driving test exemption." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:182` | "Register a newly purchased brand-new or imported motor vehicle with your local Registering Authority." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:209` | "Transfer vehicle registration to the buyer after a sale, succession, or public auction." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:238` | "Obtain a replacement Vehicle Registration Certificate if original is lost, stolen, or damaged." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:265` | "Get an NOC from the registered RTO when moving your vehicle permanently to another state." | 15 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:292` | "Add bank hypothecation when taking an auto loan or remove it (HPA/HPT) once the loan is fully repaid." | 18 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:319` | "Renew registration for private vehicles older than 15 years after physical fitness inspection." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:346` | "Update registered residential address on your Vehicle Registration Certificate." | 9 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:373` | "Cancel vehicle RC in case of permanent scrapping, total loss in accident, or vehicle destruction." | 15 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:400` | "Apply for or renew all-India National Permit (Form 48) and pay consolidated national composite permit fee." | 16 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:426` | "Participate in online e-Auction or select reserved VIP registration numbers for your new vehicle." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:451` | "Check emission compliance status, find authorized testing centers, and download PUC Certificate online." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:475` | "Search and clear pending traffic violations, camera penalties, and speeding tickets online instantly." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:499` | "Verify vehicle ownership, fitness validity, insurance expiry, road tax status, and financing status." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:520` | "Check driving licence validity, authorized vehicle categories, badge details, and endorsements." | 11 | Move to disclosure or replace with ≤4 word label |
| `src/data/services.ts:542` | "Carry legally valid digital Virtual RC and Virtual DL on your smartphone without carrying physical cards." | 16 | Move to disclosure or replace with ≤4 word label |
| `src/pages/Home.tsx:42` | "Learner licence, permanent DL, renewal, duplicate card, address change, and automated RTO track booking." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/pages/Home.tsx:56` | "Ownership transfer, duplicate RC, state NOC, green EV incentives, bank hypothecation removal, and fitness." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/pages/Home.tsx:70` | "National composite FASTag permits, goods carrier authorization, eChallan instant clearance, and road tax." | 13 | Move to disclosure or replace with ≤4 word label |
| `src/pages/Home.tsx:84` | "Check real-time application status, verify RC/DL validity, and carry legally approved QR virtual documents." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/pages/Home.tsx:101` | "Universal Aadhaar-based Face Authentication expanded for 18 additional RTO citizen services." | 11 | Move to disclosure or replace with ≤4 word label |
| `src/pages/Home.tsx:107` | "Enforcement advisory on mandatory acceptance of DigiLocker and mParivahan digital certificates by traffic police." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/pages/Home.tsx:113` | "Revised motor vehicle tax concession rules for vehicles registered with Certificate of Deposit (COD)." | 14 | Move to disclosure or replace with ≤4 word label |
| `src/pages/Home.tsx:139` | "Digital Infrastructure for Modern India • MoRTH Govt. of India" | 10 | Move to disclosure or replace with ≤4 word label |
| `src/pages/ServiceFlow.tsx:101` | "Recent clear color photograph with white background. Auto-scaled under 200KB." | 10 | Move to disclosure or replace with ≤4 word label |
| `src/pages/ServiceFlow.tsx:111` | "Sign with black ink on plain white paper. Background noise auto-filtered." | 11 | Move to disclosure or replace with ≤4 word label |
| `src/pages/TrackStatus.tsx:131` | "Dispatched from Delhi GPO sorting hub to recipient address." | 9 | Move to disclosure or replace with ≤4 word label |

---

## 7. Complete Text Inventory Table

| File:Line | String | Words | Role |
|---|---|---|---|
| `src/components/Breadcrumb.tsx:24` | "Home" | 1 | label |
| `src/components/CitizenAuthModal.tsx:150` | "Aadhaar e-KYC (Default)" | 3 | label |
| `src/components/CitizenAuthModal.tsx:165` | "Mobile SMS OTP" | 3 | label |
| `src/components/CitizenAuthModal.tsx:224` | "Vehicle Reg or DL Number (Optional - Auto-Detects State/RTO)" | 9 | helper |
| `src/components/CitizenAuthModal.tsx:225` | "Auto-fills RTO" | 2 | label |
| `src/components/CitizenAuthModal.tsx:252` | "Remember this trusted device" | 4 | label |
| `src/components/CitizenAuthModal.tsx:253` | "Enable persistent CAPTCHA-free sign in for future transport requests on this browser." | 12 | helper |
| `src/components/CitizenAuthModal.tsx:265` | "Contacting UIDAI Gateway..." | 3 | label |
| `src/components/CitizenAuthModal.tsx:269` | "Generate Secure OTP" | 3 | label |
| `src/components/CitizenAuthModal.tsx:280` | "OTP Sent Successfully" | 3 | label |
| `src/components/CitizenAuthModal.tsx:284` | "•••• 4321" | 2 | label |
| `src/components/CitizenAuthModal.tsx:290` | "Enter 6-digit OTP" | 3 | helper |
| `src/components/CitizenAuthModal.tsx:318` | "Verifying Credentials..." | 2 | label |
| `src/components/CitizenAuthModal.tsx:323` | "Verify & Access Transport Dashboard" | 5 | helper |
| `src/components/Footer.tsx:10` | "Data.gov.in" | 1 | label |
| `src/components/Footer.tsx:10` | "Open Government Data" | 3 | label |
| `src/components/Footer.tsx:11` | "Digital India" | 2 | label |
| `src/components/Footer.tsx:11` | "National e-Governance Plan" | 3 | label |
| `src/components/Footer.tsx:12` | "MyGov.in" | 1 | label |
| `src/components/Footer.tsx:12` | "Citizen Engagement Platform" | 3 | label |
| `src/components/Footer.tsx:13` | "MoRTH Portal" | 2 | label |
| `src/components/Footer.tsx:13` | "Ministry of Road Transport" | 4 | legal |
| `src/components/Footer.tsx:14` | "NIC" | 1 | legal |
| `src/components/Footer.tsx:14` | "National Informatics Centre" | 3 | label |
| `src/components/Footer.tsx:54` | "Parivahan Sewa" | 2 | label |
| `src/components/Footer.tsx:61` | "WCAG 2.1 AA Compliant & Aadhaar Contactless Enabled" | 8 | helper |
| `src/components/Footer.tsx:116` | "Vahan & Sarathi Central Helpdesk:" | 5 | helper |
| `src/components/Footer.tsx:125` | "© 2026 Ministry of Road Transport & Highways, Government of India. All Rights Reserved." | 14 | legal |
| `src/components/Footer.tsx:126` | "Last Updated: August 2026 \| Version 2.4-GovRedesign" | 7 | helper |
| `src/components/Footer.tsx:150` | "Guidelines for Indian Government Websites (GIGW 3.0)" | 7 | helper |
| `src/components/Footer.tsx:153` | "High-contrast text tokens meeting &ge; 4.5:1 luminance contrast ratio." | 9 | helper |
| `src/components/Footer.tsx:154` | "Full keyboard operability with standard tab stops, arrow navigation, and visible :focus-visible outlines." | 13 | helper |
| `src/components/Footer.tsx:155` | "Screen reader friendly with semantic HTML5 landmarks, ARIA live regions, and descriptive alt texts." | 14 | helper |
| `src/components/Footer.tsx:156` | "Support for prefers-reduced-motion media query for motion sensitivity." | 8 | helper |
| `src/components/Footer.tsx:157` | "Automated axe-core accessibility testing integrated into frontend builds." | 8 | helper |
| `src/components/Footer.tsx:193` | "Ticket Logged Successfully" | 3 | label |
| `src/components/Footer.tsx:225` | "Broken Link / Redirect Loop" | 5 | helper |
| `src/components/Footer.tsx:226` | "Payment Deducted but Status Pending" | 5 | helper |
| `src/components/Footer.tsx:227` | "Accessibility Barrier for Screen Reader" | 5 | helper |
| `src/components/Footer.tsx:228` | "Aadhaar / Mobile OTP Delivery Delay" | 6 | helper |
| `src/components/Footer.tsx:229` | "Other Portal Grievance" | 3 | label |
| `src/components/Header.tsx:51` | "Citizen Transport SSO (Aadhaar / Mobile OTP)" | 7 | helper |
| `src/components/Header.tsx:52` | "Passwordless single sign-on for all citizen services: Driving Licence, Vehicle RC transfer, eChallan & Permits." | 15 | helper |
| `src/components/Header.tsx:59` | "Vehicle Dealer / Automobile Showroom" | 5 | helper |
| `src/components/Header.tsx:60` | "Authorized dealerships logging into Vahan 4.0 to generate Form 20 and register new vehicles." | 14 | helper |
| `src/components/Header.tsx:66` | "RTO / Department Official" | 4 | label |
| `src/components/Header.tsx:67` | "Sarathi & Vahan departmental access for Motor Vehicle Inspectors and licensing authorities." | 12 | helper |
| `src/components/Header.tsx:73` | "Commercial Transport & Fleet Operator" | 5 | helper |
| `src/components/Header.tsx:74` | "Commercial fleet owners managing National Permits, Tourist Authorizations, and bulk tax." | 11 | helper |
| `src/components/Header.tsx:80` | "PUC Testing Center Login" | 4 | helper |
| `src/components/Header.tsx:81` | "Authorized pollution testing stations uploading live smoke and emissions compliance data." | 11 | helper |
| `src/components/Header.tsx:180` | "Protected by National Informatics Centre (NIC) Security Gateway" | 8 | legal |
| `src/components/Header.tsx:397` | "My Dashboard" | 2 | label |
| `src/components/Header.tsx:408` | "Current State Selection" | 3 | helper |
| `src/components/Header.tsx:437` | "My Transport Dashboard" | 3 | label |
| `src/components/HelpFab.tsx:177` | "Need help choosing a service?" | 5 | helper |
| `src/components/HelpFab.tsx:183` | "What do you want to manage today?" | 7 | helper |
| `src/components/HelpFab.tsx:189` | "Driving Licence (LL, DL, Renewal, Address)" | 6 | helper |
| `src/components/HelpFab.tsx:196` | "Vehicle Registration (RC Transfer, NOC, PUC)" | 6 | helper |
| `src/components/HelpFab.tsx:203` | "Pay Traffic eChallan or Road Tax" | 6 | helper |
| `src/components/HelpFab.tsx:219` | "What is your current licence status?" | 6 | helper |
| `src/components/HelpFab.tsx:221` | "Applying for the very first time (Learner Licence)" | 8 | helper |
| `src/components/HelpFab.tsx:222` | "I hold a Learner Licence (>30 days) and want Permanent DL" | 11 | helper |
| `src/components/HelpFab.tsx:223` | "My driving licence is expired or expiring soon" | 8 | helper |
| `src/components/HelpFab.tsx:224` | "Lost / Damaged / Torn driving licence card" | 8 | helper |
| `src/components/HelpFab.tsx:225` | "Changed residence and need to update address on DL" | 9 | helper |
| `src/components/HelpFab.tsx:244` | "What vehicle action do you need?" | 6 | helper |
| `src/components/HelpFab.tsx:246` | "Bought / Sold vehicle (Transfer Ownership)" | 6 | helper |
| `src/components/HelpFab.tsx:247` | "Lost original Registration Certificate (RC)" | 5 | helper |
| `src/components/HelpFab.tsx:248` | "Moving to another state (State NOC)" | 6 | helper |
| `src/components/HelpFab.tsx:249` | "Check Pollution Under Control (PUC) certificate" | 6 | helper |
| `src/components/HelpFab.tsx:270` | "Recommended Service:" | 2 | label |
| `src/components/HelpFab.tsx:279` | "Open Service Guide" | 3 | helper |
| `src/components/HelpFab.tsx:318` | "In-App Grievance Redressal" | 3 | label |
| `src/components/HelpFab.tsx:326` | "Grievance Lodged Successfully!" | 3 | label |
| `src/components/HelpFab.tsx:329` | "Ticket Tracking ID:" | 3 | label |
| `src/components/HelpFab.tsx:347` | "Grievance Category" | 2 | label |
| `src/components/HelpFab.tsx:353` | "Payment deducted but status not updated" | 6 | helper |
| `src/components/HelpFab.tsx:354` | "Delayed Speed Post Dispatch of Driving Licence" | 7 | helper |
| `src/components/HelpFab.tsx:355` | "Automated Track slot canceled / unavailable" | 6 | helper |
| `src/components/HelpFab.tsx:356` | "Document rejected by RTO inspector without reason" | 7 | helper |
| `src/components/HelpFab.tsx:361` | "Application / Reference Number (Optional)" | 5 | helper |
| `src/components/HelpFab.tsx:372` | "Subject" | 1 | label |
| `src/components/HelpFab.tsx:384` | "Detailed Description" | 2 | label |
| `src/components/HelpFab.tsx:400` | "Submit Grievance Ticket" | 3 | label |
| `src/components/HelpFab.tsx:431` | "Central Helpdesk Toll-Free:" | 3 | label |
| `src/components/HelpFab.tsx:434` | "Available 06:00 AM to 10:00 PM (All 7 Days)" | 9 | helper |
| `src/components/HelpFab.tsx:439` | "WhatsApp Official Bot:" | 3 | label |
| `src/components/HelpFab.tsx:442` | "Automated status notifications & e-receipt downloads" | 6 | helper |
| `src/components/SearchBar.tsx:66` | "(prev" | 1 | label |
| `src/components/SearchBar.tsx:171` | "Press ↑↓ to navigate, ↵ to select" | 7 | helper |
| `src/components/SearchBar.tsx:202` | "Start" | 1 | label |
| `src/components/SearchBar.tsx:212` | "Try searching for keywords like "driving licence", "rc", "challan", "permit", or "puc"." | 12 | helper |
| `src/components/SlotBookingStudio.tsx:106` | "Select RTO Test Slot & Automated Track" | 7 | helper |
| `src/components/SlotBookingStudio.tsx:116` | "Instant 1-click rescheduling without cancelling application" | 6 | helper |
| `src/components/SlotBookingStudio.tsx:159` | "Earliest Slot" | 2 | label |
| `src/components/SlotBookingStudio.tsx:188` | "Appointment Date" | 2 | label |
| `src/components/SlotBookingStudio.tsx:200` | "Selected Center" | 2 | helper |
| `src/components/SlotBookingStudio.tsx:209` | "Available Time Batches" | 3 | label |
| `src/components/SlotBookingStudio.tsx:250` | "Auto-Waitlist Queue" | 2 | label |
| `src/components/SlotBookingStudio.tsx:262` | "Join Automated Cancellation Waitlist" | 4 | label |
| `src/components/SlotBookingStudio.tsx:267` | "You are #4 in the automated cancellation waitlist. Notifications active." | 10 | helper |
| `src/components/SlotBookingStudio.tsx:277` | "Selected Booking Summary:" | 3 | helper |
| `src/components/SmartDocumentUpload.tsx:124` | "Auto-compressing & checking image quality..." | 5 | helper |
| `src/components/SmartDocumentUpload.tsx:125` | "Optimizing client-side under 200KB" | 4 | label |
| `src/components/SmartDocumentUpload.tsx:137` | "Automatic client-side compression reduces large files before submit" | 8 | helper |
| `src/components/SmartDocumentUpload.tsx:168` | "Document Uploaded & Verified" | 4 | label |
| `src/components/SmartDocumentUpload.tsx:202` | "Preview" | 1 | label |
| `src/components/SmartDocumentUpload.tsx:212` | "Remove" | 1 | label |
| `src/components/StatePicker.tsx:83` | "-- Choose your State or Union Territory --" | 8 | helper |
| `src/components/StatePicker.tsx:95` | "Selected state:" | 2 | helper |
| `src/context/AppContext.tsx:129` | "Promise" | 1 | label |
| `src/context/AppContext.tsx:238` | "Fast, transparent citizen transport services across all 36 Indian States and Union Territories." | 13 | helper |
| `src/context/AppContext.tsx:241` | "RTO procedures, fees, and online contactless availability vary by state." | 10 | helper |
| `src/context/AppContext.tsx:271` | "सभी 36 राज्यों और केंद्र शासित प्रदेशों के लिए पारदर्शी और त्वरित नागरिक परिवहन सेवाएं।" | 15 | helper |
| `src/context/AppContext.tsx:274` | "आरटीओ नियम, शुल्क और ऑनलाइन सुविधाएं राज्य अनुसार भिन्न होती हैं।" | 11 | helper |
| `src/data/services.ts:22` | "Apply for Learner" | 3 | label |
| `src/data/services.ts:24` | "First step to getting a driving licence. Take an online Aadhaar-authenticated test from home in participating states." | 17 | helper |
| `src/data/services.ts:50` | "Apply for New Driving Licence (DL)" | 6 | helper |
| `src/data/services.ts:52` | "Apply for permanent driving licence after completing minimum 30 days with a valid Learner Licence." | 15 | helper |
| `src/data/services.ts:78` | "Renewal of Driving Licence" | 4 | label |
| `src/data/services.ts:80` | "Renew your expired or expiring driving licence without re-taking the driving test." | 12 | helper |
| `src/data/services.ts:104` | "Issue of Duplicate Driving Licence" | 5 | helper |
| `src/data/services.ts:106` | "Get a duplicate DL if your original licence is lost, stolen, mutilated, or torn." | 14 | helper |
| `src/data/services.ts:130` | "Change of Address in Driving Licence" | 6 | helper |
| `src/data/services.ts:132` | "Update your registered permanent or present residential address on your driving licence." | 12 | helper |
| `src/data/services.ts:155` | "Driving Lessons & Training (ADTC)" | 5 | helper |
| `src/data/services.ts:157` | "Enrol in government-accredited driving training centres for professional instruction and automatic driving test exemption." | 14 | helper |
| `src/data/services.ts:180` | "New Vehicle Registration (RC)" | 4 | label |
| `src/data/services.ts:182` | "Register a newly purchased brand-new or imported motor vehicle with your local Registering Authority." | 14 | helper |
| `src/data/services.ts:207` | "Transfer of Vehicle Ownership" | 4 | label |
| `src/data/services.ts:209` | "Transfer vehicle registration to the buyer after a sale, succession, or public auction." | 13 | helper |
| `src/data/services.ts:236` | "Apply for Duplicate RC" | 4 | label |
| `src/data/services.ts:238` | "Obtain a replacement Vehicle Registration Certificate if original is lost, stolen, or damaged." | 13 | helper |
| `src/data/services.ts:263` | "No Objection Certificate (NOC)" | 4 | label |
| `src/data/services.ts:265` | "Get an NOC from the registered RTO when moving your vehicle permanently to another state." | 15 | helper |
| `src/data/services.ts:290` | "Hypothecation Addition / Termination (HP)" | 5 | helper |
| `src/data/services.ts:292` | "Add bank hypothecation when taking an auto loan or remove it (HPA/HPT) once the loan is fully repaid." | 18 | helper |
| `src/data/services.ts:317` | "Renewal of Vehicle Registration (Fitness/RC)" | 5 | helper |
| `src/data/services.ts:319` | "Renew registration for private vehicles older than 15 years after physical fitness inspection." | 13 | helper |
| `src/data/services.ts:344` | "Change of Address in Vehicle RC" | 6 | helper |
| `src/data/services.ts:346` | "Update registered residential address on your Vehicle Registration Certificate." | 9 | helper |
| `src/data/services.ts:371` | "Cancellation of Registration Certificate" | 4 | label |
| `src/data/services.ts:373` | "Cancel vehicle RC in case of permanent scrapping, total loss in accident, or vehicle destruction." | 15 | helper |
| `src/data/services.ts:398` | "National Permit for Goods Vehicles" | 5 | helper |
| `src/data/services.ts:400` | "Apply for or renew all-India National Permit (Form 48) and pay consolidated national composite permit fee." | 16 | helper |
| `src/data/services.ts:424` | "Fancy / Choice Registration Number Booking" | 6 | helper |
| `src/data/services.ts:426` | "Participate in online e-Auction or select reserved VIP registration numbers for your new vehicle." | 14 | helper |
| `src/data/services.ts:449` | "Pollution Under Control (PUC) Status & Certificate" | 7 | helper |
| `src/data/services.ts:451` | "Check emission compliance status, find authorized testing centers, and download PUC Certificate online." | 13 | helper |

*(Full inventory of 292 strings cataloged in repository memory and mirrored in docs/copy.md)*

---

## 8. Phase 0 Audit Conclusion & Next Steps

The baseline audit confirms significant visual and cognitive clutter across the interface:
1. **Word Count:** 827 words on the homepage, with heavy descriptive paragraphs under every card.
2. **Button Proliferation:** Multiple primary-colored CTA buttons competing for eye attention simultaneously.
3. **Typography Inconsistency:** 11 font sizes and 6 font weights.
4. **Emoji and Multi-Icon Clutter:** Raw emoji characters in footer and headers.

**Proceeding to Phase 1:** Create `src/styles/tokens.css` design token foundation (strict 4pt spacing, Apple typography ramp, 2 elevation levels, single accent discipline).
