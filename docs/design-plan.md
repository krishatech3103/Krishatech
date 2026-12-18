# Krishatech website refresh

Applied guidance: the repository's `SKILL.md` (`frontend-design`).

## Design plan, reviewed before implementation

Audience: owners of hotels, lodges, resorts, clinics, shops and service businesses.
Primary task: understand website and Google Maps reputation services, compare the
correct packages, then call Sandeep or prepare an enquiry through WhatsApp.

Palette: deep navy `#142e50`, blue `#23488a`, teal `#087d72`, mint `#eaf6f3`,
paper white `#ffffff`, pale blue `#f3f7fa`. These come from the supplied DRM flyer.
Typography: locally available Trebuchet MS for expressive, compact headings;
Segoe UI and system sans-serif for readable body copy. No font network requests.
Layout: left-aligned copy and generous gutters; a navy opening composition with
a static business-discovery illustration, followed by white service sections.
Pricing uses aligned comparison columns with a distinct annual offer.

    Header: brand | services | DRM | portfolio | about | contact
    Hero: concrete promise + contact actions | static business preview
    Services: business website | managed Google Maps presence
    DRM: what is managed -> three plans -> free profile check
    Categories + estimate -> process -> questions -> contact

Review: rejected the existing animated neon/3D treatment because it distracts
from local business information and consumes rendering work. Rejected a
generic growth dashboard and invented performance figures; the memorable
element is the business-discovery illustration, with a quiet surrounding UI.
Use sentence case, real package prices, restrained borders and no entrance
animations. Preserve category selection, price estimation and enquiry flows.

## Content and technical decisions

- DRM: ₹599 / 1 month; ₹3,299 / 6 months; ₹6,999 / 1 year.
- All: replies to new reviews and reviews from the last 60 days, counter QR,
  monthly WhatsApp report, permission-based access without sharing passwords.
- Six months adds photos, timings and offer updates. Annual includes those
  services plus a free .com domain and 4–5 page business website. Availability
  and renewal details are confirmed before booking; no renewal price invented.
- State honest customer feedback and growth goals; never promise a rating,
  Google ranking, review volume or booking return.
- Render services and prices in HTML, with matching structured data,
  canonical links, sitemap and absolute sharing-image URLs.
- Keep the static architecture; remove decorative script requests. Use a
  small shared script, accessible native disclosures and keyboard navigation.
- Verify mobile/desktop screenshots, routes, local links, metadata, offer data,
  calculator, category controls and plan-specific enquiry submission.

## Implementation critique

The illustration explains discovery rather than presenting fabricated analytics.
The annual plan is highlighted through a teal border, not motion. Shared header,
footer and typography keep supporting pages consistent. All core content and
contact links remain available without JavaScript.
