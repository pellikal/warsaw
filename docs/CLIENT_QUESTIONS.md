# Client questions, approvals and unverified items

Updated 27 November 2026 after the client brief of the same date, and again after the manufacturer update of the same date (Warsaw no longer works with Aurora). The earlier list (3 Nov) is in git history; items it raised that the new brief answers are marked as resolved below.

## Resolved by the 27 Nov brief

| Earlier question | Answer now used on the site |
|---|---|
| Phone, hours | 516-661-0183; 8 AM–6 PM (no days given) |
| Address | Do not display |
| Showroom | Do not advertise or announce; pages parked |
| Service areas | New York City, Manhattan, Queens, Brooklyn, Bronx, Staten Island, Nassau County, Suffolk County, New Jersey, Pennsylvania, Connecticut |
| How to position Oknoplast and Cypress | As in brief §6; no specifications, lead times or pricing |
| The second modern-window manufacturer (Aurora) | No longer a manufacturer partner: removed from the site, the parked code and the inquiry options. Its former offerings (domestic, double-hung and casement modern windows) were not moved to Oknoplast. The earlier "Which Aurora?" question is withdrawn. |
| Document uploads, resources library, quote workflows | Removed from the public site (parked in `src/future/`) |
| Inquiry delivery | Formspree; no Supabase storage at this stage |

## A. Needed before launch

1. **Domain.** The site is configured for **warsawwp.com**, the domain already serving the coming-soon page. Please confirm this is the production domain, and whether `www.warsawwp.com` should redirect to the bare domain or the other way round.
2. **Business email.** "Pending final confirmation" in the brief, so nothing is displayed. Separately, the coming-soon page uses Bart@warsawwp.com. Confirm which address to publish (if any), and which inbox receives Formspree notifications.
3. **Formspree account.** Who owns it, the notification address(es), and the plan (the free plan has a monthly submission limit).
4. **Google accounts.** GA4 property and Search Console access for warsawwp.com; whether analytics is wanted at launch (the cookie banner appears only if it is).
5. **Privacy Policy and Terms of Use.** Drafts to review with counsel. To confirm in the privacy policy:
   - how long inquiry emails are kept;
   - whether inquiry details are shared with manufacturers when quoting;
   - whether any state privacy notices are required.
   For the terms: governing law and liability wording.
6. **Manufacturer relationships in writing.** The site's wording for Oknoplast (premium European; tilt-and-turn and modern architectural window systems; commercial developments, multifamily, high-rise, condominium and hospitality projects; architects, developers, builders and contractors) and Cypress (premium historic wood windows and replicas, including mahogany; works with architects) follows the brief. Please confirm both manufacturers are comfortable with it, including the division name "Architectural window distribution" next to Oknoplast's name.
7. **Where the mockup images came from.** The photographs on the site are crops of the mockup boards you supplied. Please confirm how those images were made or obtained (generated, stock, or taken from a website), so we know they may be shown as representative imagery until real photography replaces them.
8. **Representative imagery at launch.** Since the 27 Nov photography pass the images carry no "Illustrative image" tag; one line in every page's footer says *"Architectural imagery is representative and may not depict completed Warsaw projects or specific manufacturer products."* Please confirm you are comfortable launching on that basis. Where an image could be taken for a manufacturer's product, it also has a short caption underneath: the two Modern Windows hero images (under the Oknoplast heading) and the window frame sample on For Professionals. Authorised Oknoplast photography should replace the Modern Windows images first.
9. **Generated photographs, and the cutaway.** The seven generated images you supplied (`warsaw-photo-assets/`) are on the site with your alt text, marked as representative imagery. One item from your README remains: the meeting-rail cutaway on Window Restoration ("Restoration or replication") is conceptual and needs **a window specialist's check before public use**. It shows double-glazed units and a loose spline between the rails rather than traditional bevelled check rails. Please have it checked, or replace it with a photographed real section sample (save it with `scripts/add-slot-photo.py restoration-choice <file>`). Five of the seven are below their slots' minimum widths. Larger versions would be sharper on high-density screens.

## B. Wanted soon after launch

10. **Photography** per `IMAGE_REQUIREMENTS.md`: Warsaw's own projects with owner permission, and manufacturer photography with written permission.
11. **Opening hours by day**, if you want hours in Google's structured data and a Business Profile.
12. **Company background** for the About page: history, people (with consent), and verifiable credentials or memberships. Nothing is invented until supplied.
13. **Favicon:** candidate A (clock tower from the logo, current default) or B (the "W"). Files for B are in `assets/brand-candidates/`.
14. **Supply only, or supply and install?** The site avoids installation claims. If Warsaw installs or arranges installation, the service pages can say so.
15. **Restoration and lead-paint work:** if Warsaw holds EPA RRP certification (relevant to work on pre-1978 painted surfaces), it could be mentioned; it is not claimed now.
16. **Admin system:** is a Supabase-based content admin wanted, and what should be editable? See `docs/SUPABASE_ADMIN_REVIEW.md`.

## C. Statements on the site that rest on general sources rather than client confirmation

| Statement | Page | Basis |
|---|---|---|
| "Local Law 97 sets carbon emissions limits for most buildings over 25,000 square feet…" | Modern Windows | NYC government sources (checked 3 Nov 2026, `research-notes/03`) |
| "Window work on a designated New York City landmark or in a historic district may need a permit from the Landmarks Preservation Commission… no window is approved in general, and no supplier can guarantee an approval." | Historic Replicas | LPC published guidance; deliberately hedged |
| Warsaw's Old Town was rebuilt after the war from paintings and measured drawings | Homepage | Historical fact; included as the story behind the name. Remove if the client prefers. |
| "Not every window can be restored"; "Windows that appear to be beyond repair can often be restored" | Restoration | Encourages an assessment, per brief §7; makes no guarantee |
