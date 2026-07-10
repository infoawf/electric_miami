# Miami Current Electric — Website Plan

A modern, premium electrician site for Miami-Dade, inspired by the reference images (Precise Building Services layout language, without copying its brand).

## Pages (4 routes only)

- `/` Home
- `/services` Services
- `/about` About Us
- `/contact` Contact Us

## Global shell

- **Desktop navbar**: rounded translucent pill — Home, Services, About Us, Contact Us. Separate pill container on the right with "Call Now 305-xxx-xxxx" + yellow "Schedule Service" CTA.
- **Mobile**: hamburger opens side drawer with **nav links only** (no CTAs). A separate **fixed bottom action bar** with two buttons: Call Now, Schedule Service.
- **Footer**: brand, service list, service areas, contact info, license #, hours, social.

## Design system (tokens in `src/styles.css`)

- Navy `#0B2340`, Electric Blue `#1E63E9`, Signal Yellow `#F5C518`, Off-white `#F7F8FA`, Ink `#0A0F1C`.
- Type: display **Space Grotesk**, body **Inter** (loaded via `<link>` in `__root.tsx`).
- Rounded 2xl cards, soft shadows, thin white line icons on navy panels.
- All colors as semantic tokens; no hardcoded hex in components.

## Home `/`

1. Photo-led hero: van/electrician image, headline "Safe Power. Clear Service.", subhead, yellow "Schedule Service" + outline "Call Now", Google-rating badge.
2. Trust strip (client/partner logos or "Licensed • Insured • 24/7 • 5★ Google").
3. "Your Trusted Local Electrician" — horizontal **mixed-width numbered service slider** (01–06) with large image cards.
4. Blue value banner: "Do It Right The First Time" with circular technician photos + CTA pair.
5. Split "Why Choose Us" — checklist + kitchen/interior photo.
6. Reverse split "No Power? No Problem." — emergency messaging.
7. Tabs: Residential / Commercial / EV Chargers — copy + image.
8. Testimonials — dark navy "Client Says" card + two white review cards.
9. Full-bleed dark CTA: "Have a project in Miami?" → Contact.

## Services `/services`

- Intro band.
- **Numbered service modules** (large mixed layout, not another 3-card grid): Panel Upgrades, Rewiring, Lighting Design, EV Charger Install, Generator/Backup, Surge Protection, Troubleshooting/Repair, Commercial Fit-outs, Emergency 24/7.
- Process strip (4 steps: Call → Assess → Quote → Complete).
- CTA banner.

## About `/about`

- Story split (founder + Miami skyline/van).
- Values grid (Licensed, Local, On-time, Transparent pricing).
- Credentials row (license #, insurance, certifications).
- Service areas list (Miami-Dade neighborhoods).
- Team highlight + CTA.

## Contact `/contact`

- Two-column: contact form (name, phone, email, service type, message) + info card (phone, email, hours, address, emergency line, embedded map placeholder).
- FAQ accordion (5 items).
- Bottom emergency CTA band.

## Technical notes

- TanStack Start file-based routes: `src/routes/{index,services,about,contact}.tsx`, each with unique `head()` (title, description, og:title/description, twitter:card).
- Shared `SiteHeader`, `SiteFooter`, `MobileActionBar` components in `src/components/site/`.
- Form is presentational (no backend) — submit shows a toast; no Lovable Cloud needed unless you want lead capture.
- Images: use high-quality stock via Unsplash URLs (electrician, panels, EV chargers, Miami homes) — no binary uploads.
- Motion: framer-motion for hero fade/slide and section reveals only.

## Out of scope (per brief)

- No extra full pages beyond the 4 above.
- No CTAs inside the mobile drawer.
- No dark-industrial/red-button aesthetic.

Confirm and I'll build it. Want lead-capture (Lovable Cloud) wired to the contact form, or keep it presentational for now?  
  
Create a complete, polished, responsive electrician-service website for:

BUSINESS NAME:

Miami Current Electric

TAGLINE:

Safe Power. Clear Service.

PRIMARY MARKET:

Miami-Dade County and nearby South Florida communities

BUSINESS TYPE:

Residential and commercial electrical contractor

WEBSITE ROUTES:

1. Home: /

2. Services: /services

3. About Us: /about

4. Contact Us: /contact

Do not create additional full pages.

The desktop navbar must contain only:

- Home

- Services

- About Us

- Contact Us

The logo links to Home.

The mobile side drawer must contain navigation links only.

Do not place CTA buttons inside the mobile side drawer.

On mobile, place the two main CTA actions inside a fixed bottom action bar:

- Call Now

- Schedule Service

The bottom action bar must remain separate from the hamburger drawer.

==================================================

1. CORE CREATIVE DIRECTION

==================================================

Create a modern, premium, trustworthy electrician website inspired by the supplied reference images.

The design should feel like:

“High-precision electrical service presented with the polish of a modern engineering company.”

The website should be:

- Professional

- Technically capable

- Local and approachable

- Visually clean

- Bright and confident

- Easy to navigate

- Conversion-focused

- Suitable for both residential and commercial customers

- Strong enough for emergency repair messaging

- Refined enough for high-value panel, lighting, EV charger, and commercial projects

The site should not feel like:

- A generic WordPress contractor template

- A dark industrial website with red buttons

- A plumbing website with electrical icons substituted

- A SaaS product website

- A hardware-store advertisement

- A cluttered local-service directory

- A neon cyberpunk design

- A construction-company template with too much yellow

- A site where every section uses the same three-card grid

Use the references for:

- Rounded, transparent navigation

- Separate navigation and CTA containers

- Large photo-led hero

- Bold yellow conversion buttons

- Navy and electric-blue brand sections

- Mixed-width service cards

- Numbered service modules

- Strong residential photography

- Circular image crops in CTA banners

- Clean light content sections

- Large dark-blue value panels

- Technical line icons

- Horizontal service sliders

- Controlled use of commercial and residential imagery

Do not copy:

- Precise Building Services branding

- Their logo

- Their phone number

- Their van graphics

- Their written content

- Their layout section for section

- Any certification or customer count

- Any exact image

- Any electrical business name from the references

==================================================

2. BRAND IDENTITY

==================================================

BUSINESS NAME:

Miami Current Electric

SHORT FORM:

Miami Current

TAGLINE:

Safe Power. Clear Service.

ALTERNATE SUPPORTING LINE:

Residential and commercial electrical solutions across Miami-Dade.

BRAND PERSONALITY:

- Accurate

- Responsive

- Organized

- Safety-conscious

- Clear

- Modern

- Calm during urgent situations

- Technically knowledgeable

- Respectful inside homes and businesses

LOGO DIRECTION:

Create an original compact logo.

Concept:

- A circular current or circuit symbol

- A subtle “M” made from two electrical paths

- A small lightning or current-flow detail

- Clean wordmark reading “Miami Current”

- Smaller line reading “Electric”

The icon should look like an electrical schematic mark, not a cartoon lightning bolt.

Do not use:

- A plug as the entire logo

- A light bulb mascot

- An oversized lightning bolt

- A shield copied from another contractor

- A house roof with a lightning bolt

- Tiny unreadable text

- Detailed badges

- Fake certification seals

LOGO VERSIONS:

- Horizontal desktop logo

- Compact mobile logo

- White version

- Navy version

- Single-color icon

- Favicon

DESKTOP LOGO WIDTH:

Approximately 150px to 180px

MOBILE LOGO WIDTH:

Approximately 132px to 150px

==================================================

3. COLOR SYSTEM

==================================================

Use this palette throughout the website.

MIDNIGHT NAVY:

#06263A

ROLE:

- Main headings

- Footer

- Dark content bands

- Navigation text

- Image overlays

- Icon outlines

- Form labels

- Commercial sections

ELECTRIC BLUE:

#0877D1

ROLE:

- Active states

- Links

- Section labels

- Service-card bottom bars

- Diagram lines

- Secondary highlights

- Mobile navigation details

BRIGHT CURRENT BLUE:

#21A7E8

ROLE:

- Technical illustrations

- Focus states

- Small visual accents

- Map markers

- Decorative current paths

SIGNAL YELLOW:

#FFD52A

ROLE:

- Primary CTA buttons

- Active slider controls

- Number badges

- Important labels

- Small conversion highlights

WARM AMBER:

#F5A623

ROLE:

- Star ratings

- Secondary safety accents

- Limited icon details

- Small highlights

CLOUD WHITE:

#F6F8FA

ROLE:

- Page background

- Alternating sections

- Form background

- Light cards

PURE WHITE:

#FFFFFF

ROLE:

- Primary content surfaces

- Text over dark sections

- Navbar containers

- Form fields

CHARCOAL:

#17232C

ROLE:

- Body text

- Dark UI text

- Input content

STEEL:

#6C7A86

ROLE:

- Secondary copy

- Metadata

- Helper text

- Placeholder text

BORDER GRAY:

#D9E2E8

ROLE:

- Dividers

- Form outlines

- Card borders

- Table separators

SUCCESS:

#2E7D5B

ERROR:

#B8423A

COLOR RULES:

- Midnight Navy anchors the brand.

- Signal Yellow is the primary conversion color.

- Electric Blue communicates technology, reliability, and electrical systems.

- White and Cloud White provide calm breathing room.

- Warm Amber should be used sparingly.

- Do not use yellow as the background of every section.

- Do not use black as the main background.

- Do not introduce purple, bright green, red, or teal as decorative brand colors.

- Avoid heavy gradients.

A subtle navy-to-blue overlay may be used over photography for text legibility.

Do not use rainbow gradients or glowing neon effects.

==================================================

4. TYPOGRAPHY

==================================================

Use a strong modern typography system.

HEADING FONT:

Sora

Weights:

- 500

- 600

- 700

Use for:

- Hero headline

- Page titles

- Section headings

- Service titles

- Statistics

- CTA headlines

- Large navigation labels where appropriate

BODY AND UI FONT:

Manrope

Weights:

- 400

- 500

- 600

- 700

Use for:

- Body text

- Navigation

- Buttons

- Forms

- Reviews

- Metadata

- Helper copy

- Footer

TYPOGRAPHIC CHARACTER:

Headings should feel:

- Geometric

- Technical

- Modern

- Strong

- Open and readable

- Never overly condensed

Body text should feel:

- Clear

- Calm

- Practical

- Easy to scan

- Professional

TYPE SCALE:

Desktop hero headline:

64px to 78px

Sora 600 or 700

Line height 1.02 to 1.08

Letter spacing approximately -0.035em

Tablet hero:

52px to 62px

Mobile hero:

38px to 48px

Page title:

56px to 68px desktop

38px to 48px mobile

Major section heading:

44px to 58px desktop

32px to 40px mobile

Card heading:

22px to 28px

Body:

16px to 18px

Line height 1.55 to 1.7

Navigation:

14px to 15px

Manrope 600

Eyebrow labels:

12px to 13px

Manrope 700

Uppercase

Letter spacing 1.6px to 2px

BUTTON LABELS:

14px to 15px

Manrope 700

Do not use all uppercase for major headings.

Reserve uppercase for:

- Eyebrows

- Small badges

- Safety labels

- Technical metadata

==================================================

5. GLOBAL LAYOUT SYSTEM

==================================================

MAXIMUM CONTENT WIDTH:

1280px

WIDE HERO WIDTH:

Up to 1480px

DESKTOP SIDE PADDING:

48px to 64px

TABLET SIDE PADDING:

28px to 36px

MOBILE SIDE PADDING:

18px to 22px

BASE SPACING:

8px

MAJOR SECTION SPACING:

Desktop:

96px to 128px

Tablet:

72px to 96px

Mobile:

56px to 76px

Use a 12-column desktop grid.

Use varied layouts:

- Full-width rounded hero

- 7/5 text-image split

- 5/7 image-text split

- Horizontal service slider

- Offset image cards

- Four-column trust rail

- Alternating editorial sections

- Full-width CTA panels

- Two-column review layout

- Real Google Map with service information

- Structured contact form

Do not make every section a centered heading followed by three identical cards.

==================================================

6. SHAPE AND COMPONENT LANGUAGE

==================================================

The design should use clean engineering-oriented shapes.

STANDARD CARD:

- 14px to 18px radius

- White or Cloud White background

- Thin Border Gray outline or subtle shadow

- No exaggerated floating effect

PHOTO SERVICE CARD:

- 18px radius

- Full-bleed image

- Dark gradient at bottom

- Number badge at top-left

- Service title at bottom-left

- Optional CTA inside the featured card only

- Blue information strip along the bottom

TECHNICAL INFORMATION CARD:

- 10px to 12px radius

- Fine 1px outline

- Square icon frame

- Small heading

- Short text

- No large image

FEATURE IMAGE PANEL:

- 18px to 24px radius

- Clean photo crop

- Small yellow assurance tag

- Optional offset navy backing shape

CTA PANEL:

- 20px to 28px radius

- Strong navy or electric-blue background

- Circular photo cutouts

- Signal-yellow buttons

- Large white heading

Do not use:

- Giant 50px card radii

- Organic blobs

- Hexagon buttons

- Arch cards

- Ticket-style cards

- Split-segment CTA buttons

- Coastal wave shapes

- Excessive floating badges

==================================================

7. CTA BUTTON SYSTEM

==================================================

PRIMARY CTA:

Background:

Signal Yellow

Text:

Midnight Navy

Shape:

Rounded rectangle or compact pill

Approximately 999px radius for smaller buttons

18px to 24px radius for larger buttons

Height:

48px to 52px

Padding:

13px 20px to 14px 24px

Icon:

Small arrow facing upper-right or right

Hover:

- Yellow shifts slightly warmer

- Button moves upward by 1px

- Icon moves 2px right or diagonally

- Subtle navy shadow

Focus:

- 3px Bright Current Blue outline

- 3px offset

SECONDARY CTA:

Background:

White

Text:

Midnight Navy

Border:

1px Border Gray

Shape:

Rounded pill

Hover:

- Light blue background

- Electric Blue border

- Electric Blue text

NAVY CTA:

Background:

Midnight Navy

Text:

White

Use on:

- White sections

- Yellow sections

- Light map panels

TEXT LINK:

- Electric Blue

- Manrope 700

- Small directional arrow

- Underline animates from left to right

PHONE CTA:

- White pill

- Small yellow phone icon container

- Number in navy

- Supporting micro-label may read “Call 24/7”

Do not show:

- “Call Now”

- The phone number

- “Emergency Line”

as three separate actions next to one another.

Use one combined phone action.

==================================================

8. DESKTOP NAVBAR

==================================================

Create a distinctive segmented navbar inspired by the supplied transparent-navigation reference.

The header should sit over or just inside the top of the hero on the Home page.

On internal pages, use the same layout on a light background.

DESKTOP HEADER STRUCTURE:

The navbar contains four separate visual containers:

1. Logo container

2. Navigation pill

3. Phone CTA pill

4. Schedule CTA pill

These containers should share the same vertical alignment but remain visually separate.

FULL HEADER WIDTH:

Approximately 1360px to 1480px

HEADER TOP OFFSET:

16px to 24px

HEADER SIDE OFFSET:

20px to 32px

LOGO CONTAINER:

- Transparent or lightly frosted dark background over Home hero

- White background on internal pages

- Approximately 64px to 72px high

- 18px radius

- Padding 12px 18px

- Logo vertically centered

NAVIGATION PILL:

- Centered between logo and CTAs

- Rounded full pill

- Background over Home hero:

  rgba(6, 38, 58, 0.68)

- Backdrop blur:

  14px to 18px

- Thin white border at 16% opacity

- Internal page background:

  White

- Internal page border:

  Border Gray

Navigation items:

- Home

- Services

- About Us

- Contact Us

Text over Home hero:

White

Text on internal pages:

Midnight Navy

Padding:

8px 10px outer

12px to 18px per navigation item

Active page:

- Signal Yellow text or Signal Yellow dot

- Slightly darker inner background

- No large block behind active link

Hover:

- Signal Yellow text over the hero

- Electric Blue text on internal pages

PHONE CTA CONTAINER:

Separate pill.

Content:

Small label:

“Call Day or Night”

Phone:

305-555-0186

Style over Home hero:

- White pill

- Navy text

- Small Signal Yellow circular icon

- Height approximately 52px to 56px

SCHEDULE CTA CONTAINER:

Separate pill.

Label:

“Schedule Service”

Style:

- Signal Yellow background

- Midnight Navy text

- Arrow icon

- Height approximately 52px to 56px

Do not combine the two CTA buttons in one shared container.

Do not repeat “Schedule Service” inside the navigation pill.

STICKY BEHAVIOR:

When the user scrolls:

- Header becomes fixed

- Reduce top offset

- Logo, nav, and CTA pills remain separate

- Apply white or navy-backed sticky state depending on contrast

- Reduce height slightly

- Add restrained shadow

- Maintain all links and CTAs

SERVICES DROPDOWN:

The Services nav item opens a compact mega menu.

Mega menu width:

Approximately 760px to 880px

Columns:

Residential:

- Electrical Repairs

- Panel Upgrades

- Lighting

- Rewiring

- EV Chargers

Commercial:

- Commercial Repairs

- Tenant Improvements

- Lighting Systems

- Dedicated Circuits

- Maintenance

Backup and Safety:

- Generators

- Surge Protection

- Safety Inspections

- Smoke Detectors

- Emergency Service

Each item includes:

- Small line icon

- Title

- One short helper phrase

Menu style:

- White

- 18px radius

- Thin border

- Subtle shadow

- Electric-blue top rule

- No huge promotional panel

Bottom link:

“View All Electrical Services”

Accessibility:

- Click and hover support

- Keyboard navigation

- Escape closes

- Outside click closes

- Correct aria-expanded

- No hover gap

==================================================

9. MOBILE HEADER AND NAVIGATION

==================================================

Below 900px, replace the desktop header with:

Left:

Compact logo

Right:

Hamburger button

Do not show desktop CTA pills beside the hamburger.

MOBILE HEADER:

- Sticky

- White or dark navy depending on scroll state

- 68px to 74px high

- Thin bottom border

- Logo approximately 140px wide

- Hamburger touch target at least 48px

MOBILE DRAWER:

Open from the right.

Width:

- 88% on small phones

- 82% on larger phones

- Maximum 400px

Background:

White

Overlay:

Midnight Navy at approximately 62% opacity

Animation:

300ms to 380ms

DRAWER CONTENT:

- Logo

- Close button

- Home

- Services

- About Us

- Contact Us

The mobile drawer must contain navigation only.

Do not place:

- Call CTA

- Schedule CTA

- Phone number

- Emergency CTA

- Contact cards

inside the mobile drawer.

SERVICES ACCORDION:

Residential:

- Repairs and Troubleshooting

- Panel Upgrades

- Lighting

- EV Chargers

Commercial:

- Commercial Service

- Tenant Improvements

- Lighting Systems

- Maintenance

Safety and Backup:

- Generators

- Surge Protection

- Inspections

==================================================

10. FIXED MOBILE BOTTOM ACTION BAR

==================================================

On mobile viewports below 900px, create a fixed bottom action bar.

This bar replaces the desktop CTA pills.

It must remain separate from the mobile navigation drawer.

BAR POSITION:

Fixed to bottom of viewport

HEIGHT:

Approximately 68px to 76px

BACKGROUND:

White

TOP BORDER:

1px Border Gray

SHADOW:

Subtle upward shadow

SAFE AREA:

Respect env(safe-area-inset-bottom)

CONTENT:

Two equal actions

LEFT ACTION:

Call Now

- White or Cloud White background

- Midnight Navy text

- Phone icon

- Smaller number beneath or beside:

  305-555-0186

RIGHT ACTION:

Schedule Service

- Signal Yellow background

- Midnight Navy text

- Calendar or arrow icon

BAR RULES:

- Both actions must be at least 48px high.

- Keep labels readable at 320px width.

- Do not add a third action.

- Do not cover form submit buttons or footer content.

- Add bottom padding to the page so content remains visible above the bar.

- Hide the bottom action bar when an input is focused if it obstructs the mobile keyboard.

- Hide or reduce the bar while the drawer is open.

- Make both actions keyboard accessible.

- Use tel: for Call Now.

- Schedule Service should link to /contact or open the Contact form section.

==================================================

11. HOME PAGE

==================================================

--------------------------------------------------

SECTION 1 — PHOTO-LED HERO

--------------------------------------------------

Create a large, rounded hero container.

Do not make the hero edge-to-edge against the browser window.

OUTER MARGIN:

12px to 24px

RADIUS:

22px to 28px

MINIMUM HEIGHT:

720px to 820px desktop

BACKGROUND IMAGE:

Use a high-quality photorealistic image showing:

- Miami Current Electric service van

- Professional electrician

- South Florida residential or mixed-use setting

- Clean daylight

- Realistic van ladder rack

- Proper electrician tools

- Branded uniform

- No fake unreadable text

- No copied company branding

The image should feel authentic and local.

COMPOSITION:

- Van occupies center and right

- Electrician near van or property entrance

- Clear dark area on the left for text

- Avoid placing the person directly behind text

OVERLAY:

Use a navy gradient:

Left:

rgba(6, 38, 58, 0.88)

Middle:

rgba(6, 38, 58, 0.42)

Right:

rgba(6, 38, 58, 0.08)

HERO CONTENT:

Eyebrow:

“MIAMI’S RESIDENTIAL & COMMERCIAL ELECTRICIANS”

Headline:

“Power problems solved safely, clearly, and on schedule.”

Supporting text:

“From troubleshooting and panel upgrades to lighting, EV chargers, and commercial electrical work, Miami Current Electric keeps South Florida properties powered and protected.”

Primary CTA:

Request Service

Secondary text link:

Explore Services

Do not repeat the phone number in the hero because it is already visible in the desktop header.

TRUST DETAILS:

Place a compact row beneath the main CTAs:

- Licensed and insured

- 24/7 emergency response

- Residential and commercial

GOOGLE RATING PANEL:

Place one compact rating card in the bottom-right corner of the hero.

Content:

- Google icon

- 4.9 rating placeholder

- Five stars

- “Trusted by Miami-area customers”

Do not claim a specific review count unless supplied.

The rating panel should not cover the electrician or key van branding.

MOBILE HERO:

- Remove desktop transparent header

- Use mobile header above hero

- Hero image remains inside rounded container

- Height approximately 630px to 720px

- Keep headline near bottom-left

- Use stronger overlay

- Hide Google rating card or move below headline

- Primary page CTA remains in hero

- Persistent call and schedule actions remain in bottom bar

- No horizontal overflow

--------------------------------------------------

SECTION 2 — TRUSTED CLIENTS OR PROPERTY TYPES

--------------------------------------------------

Background:

White

Heading:

“Trusted across South Florida properties”

Do not claim “30,000 customers” unless real data is supplied.

Display either:

- Real client logos supplied later

- Or neutral property-type labels

Recommended placeholder labels:

- Homeowners

- Property Managers

- Retail

- Restaurants

- Offices

- Multifamily

Use monochrome logo-style text marks.

Do not invent logos for famous brands.

--------------------------------------------------

SECTION 3 — SERVICES SLIDER

--------------------------------------------------

Eyebrow:

“WHAT WE DO”

Heading:

“Your trusted local electrician.”

Create a horizontally scrollable service slider inspired by the reference.

The slider should feel editorial and image-led.

DESKTOP LAYOUT:

Featured first card:

Approximately 44% width

Remaining cards:

Approximately 21% to 24% width each

Show:

- One large featured card

- Two narrow cards

- Partial preview of the next card

SERVICE CARDS:

1. Electrical Troubleshooting

2. Panel Upgrades

3. Electrical Safety

4. Lighting Installation

5. EV Charger Installation

6. Generator Solutions

7. Commercial Electrical Service

FEATURED CARD:

- Large photo

- Number 01

- Title

- Short description

- Signal-yellow CTA

- Electric-blue bottom strip

- Dropdown-like label reading “Other Services”

SMALL CARDS:

- Full-height photo

- Dark bottom gradient

- Number badge

- Service title

- No large CTA button

- Clicking card opens Services page at matching section

SLIDER NAVIGATION:

Bottom-right:

- Previous circular button

- Next Signal Yellow circular button

Below cards:

- Thin progress line

- Current progress in Midnight Navy

- Remaining line in Border Gray

DESKTOP INTERACTION:

- Arrow controls

- Drag support

- Mouse wheel horizontal support when focused

- Keyboard arrow controls

MOBILE:

- One card at a time

- Partial preview of next card

- Swipe enabled

- Navigation controls remain visible

- Do not place Call or Schedule CTAs inside the slider

- Fixed bottom mobile action bar remains the only persistent mobile CTA system

--------------------------------------------------

SECTION 4 — BLUE PERFORMANCE BANNER

--------------------------------------------------

Create a full-width electric-blue banner with circular image cutouts.

Background:

Electric Blue

RADIUS:

18px to 22px

Desktop layout:

Left:

Headline and CTA

Right:

Three circular photo cutouts overlapping the panel edges

Eyebrow:

“MIAMI CURRENT STANDARD”

Headline:

“Do it safely. Do it right the first time.”

Text:

“Careful diagnostics, code-aware installation, and clear communication on every visit.”

Primary CTA:

Schedule Service

Secondary:

Small phone pill displaying 305-555-0186

This is a separate section, so the phone may appear once here.

Circular photos:

- Electrician inspecting panel

- Technician installing fixture

- Commercial electrician at switchgear

Do not use more than three circles.

On mobile:

- Text first

- One large circle and one small circle

- CTA buttons stack

- Keep bottom action bar unobstructed

--------------------------------------------------

SECTION 5 — WHY CHOOSE US

--------------------------------------------------

Background:

White

Layout:

7/5 split

LEFT:

Eyebrow:

“PRECISE, SAFE, AND RESPONSIVE”

Heading:

“Why Miami properties choose us.”

Benefits:

1. Local Response

“We schedule work across Miami-Dade with clear arrival windows and appointment updates.”

2. Licensed Electrical Work

“Electrical repairs and installations are completed by qualified professionals following applicable codes.”

3. Clear Recommendations

“We explain what we found, why it matters, and the available options before work begins.”

4. Respect for the Property

“Work areas are protected, organized, tested, and cleaned before the final walkthrough.”

Each benefit includes:

- Small Electric Blue outlined icon

- Short heading

- One concise paragraph

CTA:

Request Service

RIGHT:

Use a large bright residential interior photograph showing:

- Modern Miami kitchen or living area

- Professional lighting

- Clean outlets and fixtures

- No electrician required in this image

Photo treatment:

- 20px radius

- Small Signal Yellow assurance tag:

  “Tested before completion”

- Subtle shadow

--------------------------------------------------

SECTION 6 — RESIDENTIAL FEATURE

--------------------------------------------------

Background:

Cloud White

Layout:

Image left

Content right

IMAGE:

Show a modern South Florida home interior with:

- Recessed lighting

- Pendant lighting

- Modern electrical fixtures

- Clean completed work

CONTENT:

Eyebrow:

“RESIDENTIAL ELECTRICAL”

Heading:

“No power, no problem.”

Body:

“Whether one outlet has stopped working or an older panel needs attention, our team diagnoses the cause and explains the safest path forward.”

Supporting paragraph:

“We help with everyday repairs, larger upgrades, lighting improvements, EV charging, generators, and electrical safety concerns.”

Service bullets:

- Outlets and switches

- Electrical panels

- Indoor and outdoor lighting

- Dedicated circuits

- EV chargers

- Whole-home surge protection

CTA:

Explore Residential Services

--------------------------------------------------

SECTION 7 — COMMERCIAL FEATURE

--------------------------------------------------

Background:

White

Layout:

Content left

Image right

EYEBROW:

“COMMERCIAL ELECTRICAL”

HEADING:

“Electrical support that keeps business moving.”

BODY:

“Miami Current Electric supports offices, retail spaces, restaurants, multifamily properties, and managed buildings with dependable electrical repairs, upgrades, and maintenance.”

SERVICES:

- Troubleshooting and repair

- Tenant improvements

- Lighting upgrades

- Dedicated circuits

- Panel and service work

- Preventive maintenance

CTA:

View Commercial Services

IMAGE:

Show an electrician working in:

- Clean commercial electrical room

- Retail installation

- Office lighting environment

Do not show unsafe exposed energized components.

--------------------------------------------------

SECTION 8 — SAFETY AND AVAILABILITY RAIL

--------------------------------------------------

Background:

Midnight Navy

Create four equal columns.

1. 24/7 Emergency Availability

2. Fast Local Response

3. Licensed and Insured

4. Code-Aware Installation

Each column contains:

- White technical line icon

- White heading

- Short light-gray text

- Vertical divider

Mobile:

- Two columns

- Then one column below 390px

- Remove unnecessary dividers

Do not place CTA buttons in this rail.

--------------------------------------------------

SECTION 9 — PROCESS

--------------------------------------------------

Background:

White

Eyebrow:

“HOW SERVICE WORKS”

Heading:

“From service request to final safety check.”

Create a horizontal five-step process.

1. Request Service

“Tell us what is happening and where.”

2. Confirm the Appointment

“Receive a service window and preparation details.”

3. Diagnose the Issue

“Your electrician inspects the system and identifies the cause.”

4. Review the Options

“Understand recommended work before authorizing it.”

5. Complete and Test

“The work is completed, tested, and reviewed with you.”

VISUAL STYLE:

- Thin Electric Blue current line

- Small Signal Yellow square markers

- Large background numbers

- Compact technical labels

- No circles

- No plumbing-style route line

MOBILE:

- Vertical layout

- Current line on left

- Content aligned right

--------------------------------------------------

SECTION 10 — TESTIMONIAL SLIDER

--------------------------------------------------

Background:

Cloud White with a faint electrical plan or schematic texture.

Do not use a busy blueprint.

LAYOUT:

Left intro panel:

Midnight Navy

Right:

Review slider

LEFT PANEL:

Eyebrow:

“CUSTOMER FEEDBACK”

Heading:

“What clients say after the power is back on.”

Text:

“Clear communication and safe workmanship matter just as much as solving the electrical problem.”

Add slider progress:

01 / 05

RIGHT REVIEW CARDS:

Show two cards on desktop.

Each card:

- White background

- 14px radius

- Five Warm Amber stars

- Review text

- Customer initials or photo placeholder

- Customer first name and last initial

- City

- Service category

- Large outline quotation mark

Sample review 1:

“The electrician traced the problem to a damaged breaker, explained the repair clearly, and tested everything before leaving.”

— Carlos M., Coral Gables

Electrical Troubleshooting

Sample review 2:

“Our panel upgrade was organized from the estimate through inspection. The team kept us updated throughout the project.”

— Andrea T., Miami

Panel Upgrade

Sample review 3:

“They installed our EV charger neatly and helped us understand the required circuit and charging settings.”

— Daniel R., Doral

EV Charger Installation

Sample review 4:

“Our restaurant lost power to part of the kitchen. The response was fast and the repair was handled professionally.”

— Sofia L., Miami Beach

Commercial Electrical Repair

SLIDER:

- Previous and next controls

- Swipe

- Drag

- Keyboard

- Pagination

- Pause on hover and focus

- No faster than seven-second auto-advance

- Disable auto-advance for reduced motion

Never display technical review API errors.

Use static fallback reviews when live data is unavailable.

--------------------------------------------------

SECTION 11 — SERVICE AREA AND REAL GOOGLE MAP

--------------------------------------------------

Background:

White

Layout:

5/7 split

LEFT:

Eyebrow:

“SERVICE AREA”

Heading:

“Serving Miami-Dade and nearby communities.”

Body:

“Availability varies by day and project type. Contact our team to confirm scheduling for your property.”

Locations:

- Miami

- Coral Gables

- Doral

- Miami Beach

- Kendall

- Hialeah

- Homestead

- Aventura

- North Miami

- Cutler Bay

CTA:

Check Availability

RIGHT:

Embed a real Google Map.

Use:

- Official Google Maps Embed API

- Responsive iframe or approved map component

- Real Miami-Dade map coverage

- Business location marker when a real address is supplied

- Service-area markers only when accurate

- Zoom level suitable for the county

- Rounded 18px container

- Lazy loading

- Descriptive title attribute

Do not use:

- A fake illustrated map in place of Google Maps

- A screenshot of Google Maps

- A fabricated address

- Incorrect service-area polygons

- A map that extends beyond the layout on mobile

Until a real address is provided:

- Center the map on Miami, Florida

- Label the section as a general service-area map

- Do not display a fake office pin

Provide an external text link:

“Open service area in Google Maps”

==================================================

SECTION 12 — FAQ

==================================================

Background:

Cloud White

Eyebrow:

“ELECTRICAL QUESTIONS”

Heading:

“Answers before your appointment.”

Questions:

1. Do you offer emergency electrical service?

2. What should I do if I smell burning near an outlet or panel?

3. Can you repair only one outlet or switch?

4. How do I know whether my electrical panel needs an upgrade?

5. Do you install EV chargers?

6. Can you work in commercial properties?

7. Will I receive an estimate before work begins?

8. Which Miami areas do you serve?

ACCORDION STYLE:

- White rows

- 12px radius for open item only

- Thin Border Gray divider

- Question number in Electric Blue

- Square plus/minus control

- Navy heading

- No large card around every closed item

==================================================

SECTION 13 — FINAL CTA

==================================================

Create a strong final CTA inspired by the blue reference banner with circular team images.

BACKGROUND:

Electric Blue

RADIUS:

24px

DECORATIVE ELEMENTS:

- Fine electrical schematic lines

- Three circular image windows

- One Signal Yellow current path

- No background photo

CONTENT:

Eyebrow:

“NEED AN ELECTRICIAN?”

Heading:

“Let’s get your property safely powered.”

Text:

“Tell us what is happening and Miami Current Electric will help determine the right next step.”

Primary CTA:

Schedule Service

Secondary CTA:

Call 305-555-0186

RIGHT IMAGERY:

- Electrician checking panel

- Electrician installing lighting

- Commercial technician

On mobile:

- Use one main image circle

- Stack content

- Keep CTA area above fixed bottom mobile bar

- Do not repeat another call button immediately below this section

==================================================

12. SERVICES PAGE

==================================================

ROUTE:

/services

PAGE HERO:

Background:

Midnight Navy

Create a split hero.

LEFT:

Eyebrow:

“ELECTRICAL SERVICES”

Heading:

“Safe solutions for homes, businesses, and growing power needs.”

Body:

“Explore electrical troubleshooting, installations, safety improvements, panel work, lighting, EV charging, generators, and commercial service.”

Primary CTA:

Schedule Service

Secondary:

Call 305-555-0186

RIGHT:

Use a contained photograph of an electrician inspecting a modern electrical panel.

Photo:

- 22px radius

- No full-background image

- Signal Yellow technical label:

  “Residential + Commercial”

STICKY CATEGORY NAV:

- Emergency

- Repairs

- Panels

- Lighting

- EV Charging

- Backup Power

- Commercial

Desktop:

Sticky horizontal bar

Mobile:

Horizontally scrollable navigation

Active:

Midnight Navy text with Signal Yellow underline

--------------------------------------------------

EMERGENCY ELECTRICAL

--------------------------------------------------

Services:

- Partial Power Loss

- Burning Odor Investigation

- Sparking Outlets

- Tripping Breakers

- Damaged Electrical Components

- Emergency Shutoff Guidance

Emergency guidance panel:

- Turn off the affected circuit when safe.

- Avoid touching damaged electrical equipment.

- Keep people away from heat, smoke, or exposed wiring.

- Call emergency services for fire or immediate danger.

- Contact a licensed electrician.

Do not suggest unsafe DIY work.

--------------------------------------------------

REPAIRS AND TROUBLESHOOTING

--------------------------------------------------

Services:

- Electrical Troubleshooting

- Outlet Repair

- Switch Repair

- Circuit Repair

- Breaker Replacement

- GFCI and AFCI Issues

- Flickering Lights

- Electrical Noise Investigation

Add a symptom comparison:

- One device affected

- One room affected

- Multiple rooms affected

- Entire property affected

Clarify that final diagnosis requires inspection.

--------------------------------------------------

PANEL AND SERVICE UPGRADES

--------------------------------------------------

Services:

- Electrical Panel Replacement

- Breaker Panel Upgrades

- Service Capacity Evaluation

- Subpanel Installation

- Dedicated Circuits

- Code-Correction Work

Add a comparison panel:

“Repair may be appropriate”

versus

“Upgrade may be recommended”

Do not make absolute recommendations without inspection.

--------------------------------------------------

LIGHTING AND INSTALLATIONS

--------------------------------------------------

Services:

- Interior Lighting

- Exterior Lighting

- Recessed Lighting

- Pendant Lighting

- Landscape Lighting

- Security Lighting

- Ceiling Fans

- Smart Controls

Use photo-led alternating content blocks.

--------------------------------------------------

EV CHARGERS

--------------------------------------------------

Services:

- Home EV Charger Installation

- Level 2 Charging

- Dedicated Charging Circuits

- Charger Replacement

- Load Evaluation

- Commercial Charging Consultation

Include:

“Vehicle charger hardware may be customer-supplied or contractor-specified depending on project requirements.”

Do not claim compatibility with every vehicle without verification.

--------------------------------------------------

BACKUP POWER AND PROTECTION

--------------------------------------------------

Services:

- Standby Generator Connections

- Portable Generator Inlets

- Transfer Equipment

- Surge Protection

- Critical Circuit Planning

- Smoke and Carbon Monoxide Detectors

Avoid presenting generator work as DIY-friendly.

--------------------------------------------------

COMMERCIAL ELECTRICAL

--------------------------------------------------

Services:

- Commercial Troubleshooting

- Lighting Systems

- Tenant Improvements

- Dedicated Equipment Circuits

- Electrical Maintenance

- Retail and Restaurant Work

- Multifamily Electrical Support

- Property-Management Service

Use a structured service table or horizontal rows.

SERVICE COMPONENT STYLE:

Use “Technical Service Panels.”

Each panel includes:

- Service number

- Service title

- One-paragraph description

- Common use cases

- What the visit may include

- Request Service link

- Thin Electric Blue top line

Do not reuse the Home page’s photo slider cards for all service details.

SERVICES FAQ:

Include seven service-related questions.

Finish with the standard final CTA.

==================================================

13. ABOUT US PAGE

==================================================

ROUTE:

/about

PAGE HERO:

Background:

Cloud White

Layout:

6/6

LEFT:

Eyebrow:

“ABOUT MIAMI CURRENT”

Heading:

“Electrical work built around safety, clarity, and follow-through.”

Body:

“Miami Current Electric serves residential and commercial properties with organized scheduling, careful diagnostics, and professional electrical workmanship.”

CTA:

Contact Our Team

RIGHT:

Create a layered image composition:

- Large team image

- Smaller panel inspection photo

- Compact vehicle detail

- Yellow number badge

- Thin Electric Blue connecting line

Do not use circular tropical images or plumbing imagery.

OUR APPROACH:

Heading:

“Technical work should still feel easy to understand.”

Explain:

- Clear appointment communication

- Diagnosis before recommendation

- Respect for the property

- Safety-conscious installation

- Testing and walkthrough

- Documentation when appropriate

OPERATING PRINCIPLES:

1. Safety Before Speed

2. Diagnose Before Replacing

3. Explain the Options

4. Protect the Property

5. Test the Completed Work

6. Communicate Changes Early

Use horizontal rows with square icons.

RESIDENTIAL AND COMMERCIAL:

Create two large contrasting panels.

Residential:

- White background

- Home interior image

- Household-service summary

Commercial:

- Midnight Navy background

- Commercial image

- Business-service summary

TEAM SECTION:

Heading:

“Qualified people, organized service.”

Use role-based cards:

- Customer Care

- Service Electricians

- Installation Team

- Commercial Project Team

Do not invent employee names or biographies.

SAFETY AND TRAINING:

Discuss:

- Electrical safety procedures

- Applicable code awareness

- Manufacturer requirements

- Testing equipment

- Jobsite communication

- Continuing technical education

Do not display fake certification logos.

LOCAL COVERAGE:

Use a real Google Map showing general Miami-Dade coverage.

Do not duplicate the full Contact page map section.

Use a compact map with an external Google Maps link.

SAFE REPLACEABLE STATISTICS:

- 24/7 Emergency Response

- Residential and Commercial

- Miami-Dade Coverage

- Licensed and Insured

Do not invent:

- Number of customers

- Number of completed jobs

- Review total

- Years in business

unless supplied.

Finish with final CTA.

==================================================

14. CONTACT US PAGE

==================================================

ROUTE:

/contact

PAGE HERO:

Background:

Midnight Navy

Content:

Eyebrow:

“CONTACT MIAMI CURRENT”

Heading:

“Tell us what is happening.”

Body:

“Share the issue, location, and urgency. Our team will help determine the appropriate next step.”

Primary CTA:

Start Service Request

Secondary:

Call 305-555-0186

Do not repeat these buttons immediately below the hero.

CONTACT LAYOUT:

Desktop:

7-column form

5-column contact panel

Mobile:

Form first

Contact details second

FORM HEADING:

“Request electrical service”

FIELDS:

- Full Name

- Phone Number

- Email Address

- Service Address

- City

- ZIP Code

- Property Type

- Service Needed

- What Are You Experiencing?

- Is There Smoke, Heat, or Sparking? Yes / No

- Is Power Currently Off? Yes / No

- Preferred Appointment Date

- Preferred Time Window

- Upload Photos

- Additional Details

PROPERTY TYPE OPTIONS:

- House

- Condominium

- Apartment

- Multifamily Property

- Office

- Retail

- Restaurant

- Other Commercial Property

SERVICE OPTIONS:

- Emergency Electrical

- Electrical Troubleshooting

- Outlet or Switch

- Panel or Breaker

- Lighting

- EV Charger

- Generator or Surge Protection

- Commercial Electrical

- Not Sure

PHOTO UPLOAD:

Allow:

- JPG

- PNG

- HEIC

- Maximum 10 MB per file

- Up to five images

Safety helper message:

“Photos are optional. Do not remove panel covers, touch exposed wiring, or enter an unsafe area to take a picture.”

CONSENT:

“I agree to receive calls or messages regarding this service request.”

SUBMIT:

Send Service Request

FORM STATES:

Loading:

“Sending Request…”

Success:

“Your service request has been received.”

Include:

- Confirmation reference

- Submitted phone number

- Expected response guidance

- Emergency safety note

- Call option for urgent changes

Error:

- Clear inline messages

- Preserve entered data

- Focus first invalid field

CONTACT PANEL:

Background:

White

Border:

1px Border Gray

Content:

Phone:

305-555-0186

Email:

[service@miamicurrentelectric.com](mailto:service@miamicurrentelectric.com)

Service Area:

Miami-Dade County and nearby communities

Hours:

Monday–Friday: 7:00 AM–7:00 PM

Saturday: 8:00 AM–5:00 PM

Emergency Response: 24/7

Add:

- Click-to-call

- Click-to-email

- Licensed and insured note

- Residential and commercial service

- Appointment confirmation by phone or text

All details are placeholders and must be easy to replace.

SAFETY PANEL:

Background:

Signal Yellow

Heading:

“Smoke, fire, or immediate danger?”

Text:

“Leave the area and call emergency services. Do not use an online form for a fire or life-safety emergency.”

Secondary note:

“For urgent electrical service without immediate fire danger, call our emergency line.”

Button:

Call 305-555-0186

REAL GOOGLE MAP:

Embed a real Google Map beneath the contact layout.

Requirements:

- Official Google Maps Embed API

- Responsive

- Lazy loaded

- 400px to 480px high desktop

- 300px to 360px mobile

- 18px radius

- Accurate business pin only after real address is provided

- General Miami map center until then

- Descriptive iframe title

- External “Open in Google Maps” link

Do not fabricate a street address.

CONTACT FAQ:

- How soon will someone respond?

- What should I do during an electrical emergency?

- Can I upload a photo of the issue?

- Do you service commercial properties?

- Will I receive an arrival window?

- Do you provide estimates before work begins?

- Which areas do you serve?

Finish with a compact CTA section.

==================================================

15. FOOTER

==================================================

BACKGROUND:

Midnight Navy

TOP BORDER:

4px Signal Yellow line

FOOTER STRUCTURE:

Column 1 — Brand

- Logo in white

- Tagline

- Short company description

- Licensed and insured note

- Social icons

Column 2 — Services

- Electrical Repairs

- Panel Upgrades

- Lighting

- EV Chargers

- Generators

- Commercial Electrical

Column 3 — Navigation

- Home

- Services

- About Us

- Contact Us

- Privacy Policy

- Accessibility

- Terms

Column 4 — Contact

- Phone

- Email

- Miami-Dade County

- Business hours

- License placeholder

Do not add:

- Careers

- Blog

- Financing

- Specials

- Customer login

unless those pages are later created.

BOTTOM BAR:

- Copyright

- Privacy

- Accessibility

- License placeholder

- Template-content disclaimer

MOBILE FOOTER:

- Add enough bottom padding for fixed mobile action bar

- Logo and contact details first

- Navigation groups may use accordions

- Phone remains visible

- Do not hide all contact information inside collapsed panels

==================================================

16. IMAGE AND AI-GENERATION DIRECTION

==================================================

Use AI-generated images when real business photography is unavailable.

All imagery must follow one consistent visual system.

UNIFORMS:

- Navy or medium-blue work shirt

- Small yellow accent

- Neutral work trousers

- Safety glasses when appropriate

- Proper footwear

- No giant generated logo text

SERVICE VANS:

- White base

- Midnight Navy lower panel

- Electric Blue line graphic

- Signal Yellow detail

- Compact Miami Current icon

- Minimal text

Avoid generating phone numbers inside the van image.

Add real text through HTML or SVG overlays when necessary.

PHOTOGRAPHY STYLE:

- Photorealistic

- Bright South Florida daylight

- Clean residential and commercial properties

- Professional expressions

- Realistic tools

- Proper electrical equipment

- Safe body positions

- Correct PPE for the task

- Accurate panels, breakers, conduit, outlets, fixtures, and testers

- Clean work areas

IMAGE SUBJECTS:

- Electrician beside service van

- Troubleshooting outlet

- Panel inspection

- Breaker or panel upgrade

- Lighting installation

- EV charger installation

- Commercial electrical room

- Generator connection

- Surge protection

- Team meeting or training

- Completed home lighting

AVOID:

- Exposed energized conductors being touched

- Bare hands near live equipment

- Sparks used as decoration

- Incorrect multimeter use

- Floating tools

- Distorted hands

- Random hard hats inside homes

- Unsafe ladder positioning

- Fake badges

- Fake license numbers

- Generated text inside photographs

- Copying reference vehicle wraps

- Generic stock-photo handshake scenes

Use SVG or CSS for:

- Circuit paths

- Current lines

- Lightning details

- Technical icons

- Number badges

- Schematic textures

==================================================

17. RESPONSIVE DESIGN

==================================================

BREAKPOINTS:

Large desktop:

1440px and above

Desktop:

1100px to 1439px

Tablet:

768px to 1099px

Mobile:

420px to 767px

Small mobile:

Below 420px

LARGE DESKTOP:

- Segmented four-part navbar

- Wide hero

- Featured service slider card

- Two review cards

- Full Google Map

- 4-column trust sections

TABLET:

- Desktop navbar may remain until 900px

- Reduce CTA pill widths

- Hero headline scales down

- Service slider shows fewer cards

