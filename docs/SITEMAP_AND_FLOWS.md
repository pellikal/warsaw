# Sitemap, Page Sections, User Journeys and Conversion Flows

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Oknoplast (architectural window distribution) and Cypress (historic window preservation) are the only manufacturers. Mentions of Aurora below are kept as the historical record and no longer describe the site; the current state is in `WARSAW_PROGRESS.md` §12.

Stage 3 deliverable (preliminary). Routes marked ● exist in the prototype; ○ are planned for Stage 5.

## 1. Site hierarchy

```
/                                   ● Home
/modern-windows                     ● Modern architectural windows
    #oknoplast                      ● Oknoplast section
    #aurora                         ✕ Aurora section (removed 27 Nov 2026)
    /modern-windows/oknoplast       ○ Product lines, finishes, glazing, downloads (after authorisation)
    /modern-windows/aurora          ✕ Withdrawn 27 Nov 2026 (no longer a partner)
    /modern-windows/compare         ✕ Withdrawn 27 Nov 2026 (one modern-window manufacturer)
/historic-replicas                  ● Historic full-frame replicas (Cypress)
    #lpc                            ● Working with the LPC
    #inquire                        ● CTA
    /historic-replicas/process      ○ Survey → drawings → approval → fabrication → installation
/window-restoration                 ● Restoration of existing windows
    #assessment                     ● CTA
    /window-restoration/techniques  ○ Long-form technique guide (Dutchman, epoxy, putty, glass, hardware, weatherstripping)
/for-professionals                  ● Architects, developers, contractors
    #window-schedule                ● Developer/contractor inquiry form (working)
    /for-professionals/resources    ○ Technical documents library (manufacturer PDFs, BIM links, spec notes)
/our-approach                       ● Philosophy, partner network, process
/showroom                           ● Coming soon — Ridgewood, Queens
/request-a-quote                    ● Chooser: three workflows + contact
/request-a-quote/modern-windows     ● Developer/contractor form (window schedule upload)
/request-a-quote/historic-replicas  ● Historic replication inquiry form
/request-a-quote/restoration        ● Restoration assessment form (photo upload)
/contact                            ● Basic contact form (Formspree)
/privacy                            ● Draft notice (noindex until approved)
/guides                             ○ Editorial hub
    /guides/lpc-window-permits      ○ "Do I need an LPC permit for my windows?" (priority article)
    /guides/local-law-97-windows    ○ What windows can and cannot do for LL97
    /guides/nfrc-vs-european-u-values ○ Reading performance data across standards
    /guides/restoration-vs-replacement ○ Deciding for a historic building
    /guides/window-schedule-quote   ○ How to get a project quotation from a schedule
/areas                              ○ Only where content is genuinely distinct:
    /areas/brooklyn                 ○ Brownstone districts, LPC historic districts, typical sash types
    /areas/manhattan                ○ Pre-war multifamily, master plans, co-op/condo board process
    /areas/queens                   ○ Showroom borough; Ridgewood/Astoria/Forest Hills districts
    (Staten Island, Long Island, NJ, CT, PA as sections of a single "Service area" page until there is distinct content)
/sitemap.xml, /robots.txt           ● Generated
```

Navigation: Modern windows · Historic replicas · Window restoration · For professionals · Our approach · [Request a quote]. Footer adds Showroom, Privacy.

## 2. Homepage sections (as built)

```
┌──────────────────────────────────────────────────────────────┐
│ [logo]          Modern windows  Historic replicas  …  [Quote] │ header, paper
├──────────────────────────────────────────────────────────────┤
│ Preserving architectural      │ Advancing modern             │ h1 diptych
│ heritage.                     │ performance.                 │
│ [limestone plate: historic]   │ [zinc plate: modern]         │
│ standfirst ……………………………      [Request a quote] [find service] │
├──────────────────────────────────────────────────────────────┤
│ Three ways we work with a building.  │ Modern │ Historic │ Restoration │ service index, paper
├──────────────────────────────────────────────────────────────┤
│ Send a window schedule. Get a project-level response.  │ Useful to include │ zinc band (developers)
├──────────────────────────────────────────────────────────────┤
│ [limestone plate]  │ The original window is usually worth keeping. │ limestone band (preservation)
├──────────────────────────────────────────────────────────────┤
│ Manufacturers we work with.   Oknoplast │ Aurora │ Cypress   │ paper
├──────────────────────────────────────────────────────────────┤
│ Coming soon: a showroom in Ridgewood, Queens. │ Where we work │ paper
├──────────────────────────────────────────────────────────────┤
│ [white logo]  description │ Pages │ Partners, Service area    │ footer, ink
└──────────────────────────────────────────────────────────────┘
```

Mobile: the same order, single column; h1 sentences stack, plates stack; developer "Useful to include" list follows the CTA; footer columns stack.

## 3. User journeys

**Developer with a 240-unit schedule.** Lands on Home or /for-professionals from search ("window supplier for multifamily developers New York") → reads the developer band → "Submit your window schedule" → uploads PDF/DWG/XLSX → receives reference number → Warsaw replies with questions or a quotation → later projects reuse the same contact. Secondary path: /modern-windows → Oknoplast section → same CTA.

**Architect specifying a landmark façade.** Search ("LPC window replacement", "historic window replication Manhattan") → /guides/lpc-window-permits (Stage 5) or /historic-replicas → LPC section reassures that approvals are project-specific and Warsaw works with preservation architects → "Discuss a historic replication project" → form with designation, quantity, architect contact, photos.

**Owner of a brownstone with failing sash.** Search ("brownstone window restoration Brooklyn") → /window-restoration → restoration vs. replacement → techniques → "Request a restoration assessment" → photo upload → site visit.

**Architect evaluating Warsaw before recommending.** Home → /our-approach (philosophy, partners, process) → /for-professionals (resources, samples, showroom) → /showroom. Credibility comes from precise technical language and honest qualification, not badges.

## 4. Conversion flows

All quote forms: validation with the shared zod schema in the browser and again in the Edge Function; Turnstile; honeypot and minimum-time check; per-IP and per-email rate limits; idempotency key; file type/size/count limits with a magic-byte check; signed direct-to-storage uploads with retry; inline errors tied to fields with `aria-describedby`; success only after the server confirms the saved inquiry, with per-file received/not-received status and a retry for missing files. JavaScript is required (static site; no server to post to).

| Form | Fields | Status |
|---|---|---|
| Developer / contractor | name, company, email, phone, role, project address, project type, est. window quantity, project stage, target timeframe, preferred manufacturer, files, notes, consent | ● working against Supabase (email delivery disabled until domain verified) |
| Historic replication | name, email, phone, company, role, building address, landmark designation, approx. quantity, architect/consultant, existing condition, drawings/photos, notes, consent | ● working |
| Restoration assessment | name, email, phone, role, property address, property type, number of windows, window condition, historic status, photos, notes, consent | ● working |
| Contact | name, email, message, consent | ● working (Formspree) |
| Showroom interest | email, role, interests | ○ Stage 5 |

Notification workflow: submission → `inquiries`/`contacts`/`inquiry_attachments` rows → `email_outbox` rows (customer confirmation; staff notification once `STAFF_NOTIFY_EMAILS` is confirmed) → sent by Resend from the maintenance function with retries, once delivery is enabled.

## 5. Future expansion the architecture allows
- Professional portal (login, document library, project history) — the content model and form actions are already separated from the pages.
- Showroom appointments and events — `site.showroom` becomes a richer object; a `/showroom/appointments` route.
- CMS — `src/content/*.ts` types are the schema if a headless CMS is adopted (see IMPLEMENTATION_PLAN §4).
