# A&T Cabinet Makers — content captured from the existing website

Source: https://www.atcabinetmakers.com.au/ (captured 2026-11-30).
Pages read: home, 5 service pages, contact/quote, terms and privacy.
Platform: **Duda** website builder (images on `irp.cdn-website.com/fc435b42/`).

Headings and list items are verbatim. Long paragraphs are close paraphrases. Treat this as the
client's own source material for the rebuild.

---

## 1. Business facts (verified, consistent across all pages)

| Field        | Value                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------ |
| Name         | A&T Cabinet Makers (body copy also uses "A & T Cabinet Makers")                                              |
| Phone        | 07 3801 2230 (`tel:+61738012230`)                                                                            |
| Email        | info@atcabinetmakers.com.au                                                                                  |
| Second email | design@atcabinetmakers.com.au (named only on the terms/privacy page)                                         |
| Address      | 1 Josephine St, Loganholme, QLD 4129                                                                         |
| ABN          | 82 010 560 433                                                                                               |
| Licence      | **QBSA Lic: 061 786** (shown as QBSA, the old name of QBCC — see issues)                                     |
| Hours        | Mon–Fri 7:00 am – 3:00 pm; Sat–Sun closed                                                                    |
| Established  | 1985, family owned and operated ("over 40 years")                                                            |
| Facebook     | https://facebook.com/atcabinetmakers                                                                         |
| Instagram    | https://instagram.com/kitchens_atcabinetmakers/                                                              |
| Houzz        | https://www.houzz.com.au/professionals/joinery-and-cabinet-makers/a-and-t-cabinet-makers-pfvwau-pf~345531925 |
| Google Maps  | Place listing "A & T Cabinet Makers" (CID 0x4ba703128c130aaf)                                                |

**Suppliers / brand partners** (logo strip on every page; not named in body copy):
Polytec, Allegra, LI Surfaces, YDL Stone, Momo Handles, plus one unidentified `logo.svg`.
_Not_ mentioned anywhere: Caesarstone, Laminex, Blum, Hettich.

**Key claims used across the site:** est. 1985 · over 40 years · family owned · free in-home
consultation · no pushy salespeople / no hard sell · honest advice and transparent pricing ·
one-to-one service, one team and one point of contact · custom manufactured in-house (own
workshop, never flat-pack) · hundreds of happy customers · lots of referral and repeat business ·
"award-winning" (no award is named anywhere).

---

## 2. Brand (from the live site's CSS)

| Token     | Value                              | Use on current site          |
| --------- | ---------------------------------- | ---------------------------- |
| `color_1` | `#0E5654` rgb(14 86 84), deep teal | H1s, buttons (primary brand) |
| `color_2` | `#15726F` rgb(21 114 111), teal    | secondary / hover            |
| accent    | `#24BFBA` bright teal              | minor highlights             |
| `color_3` | `#FFFFFF`                          | backgrounds, button text     |
| `color_4` | `#000000`                          | H2s, body text               |
| overlay   | `rgb(14 86 84 / 0.35)`             | image overlays               |

- Fonts: headings **Outfit**; body **Muli** (now called Mulish), with some Poppins.
- Max content width 1200 px (the same as our build).
- Motif: a teal diagonal stripe used as a section divider.
- Logo: header `aANDtLOGO2-1920w.png` (raster PNG, no alt). The footer logo is a **screenshot PNG**
  (`Screenshot+2026-07-14+115104`). **No vector logo is on the site**, so we still need the
  original artwork from the client.

> **Decided 2026-11-30:** the build's accent is now the brand teal `#0E5654` (it replaced the brief's
> `#203F4D`). The client's established brand teal is
> `#0E5654`. Decide whether the accent should match the existing brand. See issues below.

---

## 3. Navigation and URL map (current → new build)

| Current URL                          | Page             | New build route                 |
| ------------------------------------ | ---------------- | ------------------------------- |
| `/`                                  | Home             | `/`                             |
| `/new-kitchen-installations`         | Kitchens         | `/services/kitchen-renovations` |
| `/new-bathroom-installations`        | Bathrooms        | `/services/bathroom-cabinetry`  |
| `/new-laundry-installations`         | Laundries        | `/services/laundry-cabinetry`   |
| `/new-custom-cabinet-installations`  | Custom Cabinetry | `/services/custom-cabinetry`    |
| `/new-outdoor-kitchen-installations` | Outdoor Kitchens | `/services/outdoor-kitchens`    |
| `/new-cabinet-quotes`                | Contact / quote  | `/contact`                      |
| `/t/tou-and-privacy`                 | Terms + privacy  | (not built yet)                 |

**At launch, 301-redirect every old URL to its new route** to keep search rankings.
The current site has no projects or gallery pages, no about page and no blog.

---

## 4. Home page

- **Title:** "Custom Kitchen Designs, Renovation Services & Cabinetry Logan Village, Brisbane & St,
  Loganholme QLD - A & T Cabinet Makers" (garbled)
- **Meta description:** "A & T Cabinet Makers creates custom kitchen designs, cabinetry, and
  renovation solutions tailored to your home in Logan Village, Brisbane, and Loganholme, QLD."
- **H1:** "Kitchen Cabinetry Renovations & Designs Service in Loganholme, Brisbane & Logan Village QLD"

Sections, in order:

1. **Hero.** H1 with buttons "Call Now" and "Book Your Design Appointment" (→ `/new-cabinet-quotes#Form`).
2. **"Beautiful Custom Kitchens & Cabinetry in Brisbane".** Has helped homeowners across Brisbane
   Southside, Logan and Redlands for 40+ years. Established 1985, family owned. One-to-one service,
   expert advice, and an enjoyable renovation from start to finish. Manages design, manufacturing,
   installation and completion.
   Bullets: Free In-Home Consultation · Award-Winning Kitchen Designs · Over 40 Years of Experience ·
   Hundreds of Happy Customers · Family Owned & Operated Since 1985.
   CTA: "Request Your Free In-Home Consultation".
3. **"Cabinetry Solutions".** Cards for Kitchen Renovations, Bathroom Renovations, Laundry
   Renovations, Custom Cabinetry and Outdoor Kitchens.
4. **"Brisbane's Kitchen Renovators Who Put You First".** Positions itself against high-pressure
   sales and cookie-cutter designs. Each kitchen is designed around the family's needs and budget.
   Much of the work comes from referrals and repeat clients.
5. **"Kitchen Renovations Brisbane Southside, Northside, Logan & Redlands".** Suburb list (§9).
6. **"From Design to Completion – One Team, One Point of Contact".** Five steps:
   1 Free In-Home Consultation (no obligation, no hard sell) · 2 Custom Design · 3 In-House
   Manufacturing (by their own tradespeople) · 4 Professional Installation · 5 Enjoy Your New Kitchen.
7. **"Award-Winning Custom Kitchens Designed for Real Life".** Smart storage, functional layouts,
   premium hardware and materials, craftsmanship, timeless design.
   Styles: Modern · Hamptons · Shaker · Luxury · Family · Small Space Kitchens.
8. **"Why Brisbane Southside Families Choose A&T Cabinet Makers".** Established Since 1985 ·
   Personalised One-to-One Service · No Pushy Salespeople (honest advice, transparent pricing) ·
   Custom Manufactured In-House · Hundreds of Happy Customers · Proven Attention to Detail.
9. **"Real Reviews From Happy Clients".** 10 five-star reviews (§8).
10. **"Ready to Start Your Kitchen Renovation?"** Closing CTA: Call Now / Book Your Design Appointment.
11. Supplier logo strip, then the footer.

---

## 5. Service pages

All five follow the same pattern: intro (40+ years, est. 1985, family owned, custom, in-house) →
"Design Inspiration" photo carousel → several feature sections with bullet lists → suburb list →
5-step process → (sometimes) Why Choose Us + FAQs → closing CTA. Every page has the buttons
"Call Now" and "Book Your Design Appointment". No page has testimonials.

### 5.1 Kitchens — `/new-kitchen-installations`

- Title: "Kitchen Renovations Brisbane Southside | A & T Cabinet Makers" · H1: "Kitchen Renovations Brisbane"
- **Intro:** 40+ years of kitchen renovations across Brisbane, Logan and Redlands. No generic
  layouts or mass-produced solutions. Fully managed from concept to completion, for upgrades, new
  homes and full renovations.
- **Houzz:** "Browse Our Houzz Kitchen Portfolio" links to the Houzz profile.
- **"Custom Kitchen Renovations Designed Around You":** How your family cooks and moves through the
  kitchen · Your storage and organisation needs · Entertaining and lifestyle requirements · Design
  preferences and aesthetic style · Budget and project expectations.
- **"Brisbane Kitchen Designers You Can Trust":** Practical, functional kitchen layouts · Smart use
  of available space · High-quality cabinetry and finishes · Clear communication throughout the
  process · Designs tailored to your home, not templates. No pushy sales or off-the-shelf designs.
- **"Established Kitchen Renovation Experts Since 1985":** Consistent workmanship · Reliable project
  delivery · Personal customer service · High-quality custom cabinetry · Strong referral and repeat business.
- **"Walk-In & Butler Pantries":** Adjustable shelving · Pull-out pantry drawers · Appliance storage ·
  Stone or laminate benchtops · Custom cupboards and organisers.
- **"Award-Winning Custom Kitchens":** Modern kitchens · Hamptons kitchens · Contemporary designs ·
  Shaker-style kitchens · Family-friendly layouts · Luxury custom kitchens.
- **"Complete Kitchen Renovation Service":** Kitchen design and planning · Custom cabinetry
  manufacturing · Benchtop selection guidance · Appliance integration · Installation coordination ·
  Project management from start to finish.
- **"In-House Cabinet Manufacturing for Quality Control":** Material quality · Build precision ·
  Finishing standards · Project timelines. Built for your home, not assembled from pre-made parts.
- **Process:** 1 Free In-Home Consultation · 2 Custom Kitchen Design · 3 Design Presentation (refine
  the layout, visualise finishes, colours and materials) · 4 In-House Manufacturing · 5 Professional Installation.
- **Closing CTA:** "Ready to Transform Your Kitchen?"

### 5.2 Bathrooms — `/new-bathroom-installations`

- Title: "Custom Bathrooms | South-East Queensland" · H1: "Bathroom Cabinetry Brisbane Southside"
- **Intro:** Bathroom cabinetry for outdated bathrooms, ensuites and new builds, from concept to completion.
- **"Custom Bathroom Cabinetry Designed Around You":** Your daily routine and household needs ·
  Storage and organisation requirements · Accessibility and functionality preferences · Design
  style and finish selections · Budget and renovation goals.
- **"Brisbane Southside Bathroom Renovators You Can Trust":** Practical and functional bathroom
  layouts · Clever use of available space · High-quality cabinetry and finishes · Clear
  communication throughout the renovation · Custom solutions tailored to your home.
- **"Established Bathroom Cabinet Experts Since 1985":** the same five bullets as the kitchen page.
- **"Stylish Custom Bathrooms":** Modern · Contemporary · Hamptons-inspired · Luxury · Family
  bathrooms · Ensuite renovations.
- **"Complete Bathroom Cabinetry Service":** Custom vanity manufacturing · Cabinetry and storage
  solutions · Installation coordination · Complete project management.
- **"In-House Cabinet Manufacturing for Superior Quality":** Material quality · Precision
  craftsmanship · Finishing standards · Project timelines.
- **Process:** 1 Free In-Home Consultation (assess the existing bathroom) · 2 Custom Bathroom Design ·
  3 Design Presentation (layouts, colours, cabinetry, fixtures, finishes) · 4 In-House Manufacturing
  (custom vanity) · 5 Professional Installation.
- **Closing CTA:** "Ready to Transform Your Bathroom?"

### 5.3 Laundries — `/new-laundry-installations`

- Title: "Custom Laundries | South-East Queensland" · H1: "Laundry Cabinetry Brisbane Southside"
- **Intro:** Laundries shouldn't be an afterthought. Good design improves storage, workflow and
  usability. Fully custom, made in-house.
- **"Custom Laundry Cabinetry Designed Around Your Home":** Maximum storage in limited space ·
  Easy-access cabinetry and shelving · Durable, moisture-resistant materials · Practical workflow
  for washing, drying and folding · Clean, modern finishes that match your home. Covers small
  European-style laundries through to full utility rooms.
- **"Brisbane Southside Laundry Renovators You Can Rely On":** How you use your laundry · Storage
  requirements · Appliance layout · Space limitations · Design preferences.
- **"Custom Laundry Design Features":** Built-in cabinetry and overhead storage · Integrated washing
  machine and dryer solutions · Fold-out ironing stations · Pull-out hampers and sorting systems ·
  Benchtop folding areas · Smart shelving for detergents and cleaning supplies.
- **"Built for Everyday Functionality & Durability":** Moisture-resistant cabinetry materials ·
  Durable hardware and fittings · Practical layouts designed for workflow · High-quality finishes
  for long-term performance.
- **Why choose us:** Established Since 1985 · Family-Owned Business · One-to-One Design Approach ·
  No Pressure Sales · In-House Manufacturing · Custom Designed for Your Home (no flat-pack).
- **"Laundry Design Styles":** Modern minimalist · Family-focused functional · Compact
  European-style · Contemporary integrated · High-storage utility laundries.
- **Process:** 1 Free In-Home Consultation · 2 Custom Laundry Design · 3 Material Selection ·
  4 In-House Manufacturing · 5 Professional Installation.
- **FAQs:**
  - _How much does a laundry renovation cost in Brisbane Southside?_ It depends on size, materials
    and how custom the job is; you get a tailored quote.
  - _Can you work with small laundry spaces?_ Yes. They specialise in compact and European-style laundries.
  - _Do you offer free laundry cabinetry quotes?_ Yes. Free in-home consultations across Brisbane
    Southside, Logan and Redlands.
  - _Can you match my laundry design to my kitchen or bathroom?_ Yes. Finishes, colours and styles
    can be matched across the home.
- **Closing CTA:** "Start Your Custom Laundry Cabinetry Project Today"

### 5.4 Custom Cabinetry — `/new-custom-cabinet-installations`

- Title: "High-Quality Cabinets | South-East Queensland" · H1: "Custom Cabinetry Brisbane Southside"
- **Intro:** Made-to-measure cabinetry for storage, organisation and function, including wardrobes,
  home offices and living-room storage. No flat-pack or one-size-fits-all systems.
- **"Custom Built-In Cabinets Designed for Your Home":** Home office cabinetry · Study desks and
  shelving · Living room storage units · TV entertainment units · Mudrooms · Linen storage ·
  Hallway cabinetry · Built-in wardrobes · Walk-in robes.
- **"Brisbane Southside Custom Cabinetry Specialists":** Smart storage optimisation · Seamless
  integration with your home design · High-quality materials and finishes · Functional layouts
  tailored to your needs · Long-lasting durability and craftsmanship.
- **"Mudrooms":** built-in bench seating · Shoe storage · Overhead cupboards · Coat hooks and hanging
  rails · Custom shelving and storage compartments.
- **"Living Room & Entertainment Unit Cabinetry":** Hide cables and clutter · Integrate TVs
  seamlessly · Provide smart storage for electronics · Match your home's interior design ·
  Maximise space efficiency.
- **"Home Office & Study Cabinetry":** Built-in desks · Storage cupboards · Floating shelves ·
  Filing systems · Cable management solutions.
- **"Custom Wardrobes Brisbane Southside":** Built-in wardrobes · Sliding door wardrobes · Walk-in
  robes · Kids' storage solutions · Master bedroom wardrobe systems. Features: Adjustable shelving ·
  Hanging systems · Drawer units · Shoe storage · Hidden compartments.
- **Process:** 1 Free In-Home Consultation · 2 Custom Design · 3 Material Selection ·
  4 In-House Manufacturing · 5 Professional Installation.
- **Why choose us:** Established Since 1985 · Family-Owned Business · Custom Made — Never Flat-Pack ·
  One-to-One Service · In-House Manufacturing.
- **FAQs:** cost (depends on size, materials and complexity; tailored quote) · _Can you match
  cabinetry across my home?_ Yes · _Do you offer free cabinetry quotes?_ Yes, free in-home consultations.
- **Closing CTA:** "Start Your Custom Cabinetry Project Today"

### 5.5 Outdoor Kitchens — `/new-outdoor-kitchen-installations`

- Title: "Custom Outdoor Kitchens | South-East Queensland" · H1: "Outdoor Kitchens Brisbane Southside"
- **Intro:** Outdoor living is a popular Queensland upgrade that adds lifestyle and property value.
  Cabinetry designed to handle Queensland conditions.
- **"Custom Outdoor Kitchens Designed for Queensland Living":** Your backyard layout · BBQ and cooking
  requirements · Entertaining style · Storage needs · Exposure to weather conditions.
- **"Brisbane Southside Outdoor Kitchen Specialists":** Weather-resistant cabinetry solutions ·
  Functional outdoor cooking layouts · Integrated BBQ and appliance spaces · Smart storage for
  outdoor entertaining · Seamless indoor–outdoor design flow.
- **"Built for Australian Conditions":** Moisture-resistant board options · High-quality
  external-grade finishes · Stainless steel integration options · UV-resistant surfaces · Durable
  hardware and fittings.
- **"Outdoor Kitchen Design Options":** Built-in BBQ kitchens · Alfresco cooking areas · Full outdoor
  entertaining kitchens · Poolside kitchen cabinetry · Compact outdoor BBQ stations · Luxury outdoor
  kitchen spaces.
- **Process:** 1 Free In-Home Consultation · 2 Custom Design Planning · 3 Material & Appliance
  Selection · 4 In-House Manufacturing · 5 Professional Installation.
- **Why choose us:** Established Since 1985 · Family-Owned & Operated · Custom Designed for Your Home
  (no prefabricated outdoor kitchens) · One-to-One Service · In-House Manufacturing.
- **FAQs:** cost (depends on size, materials, appliances and layout) · _Can outdoor kitchens withstand
  Brisbane weather?_ Yes, materials suit Queensland heat, rain and humidity · _Do you design small
  outdoor kitchens?_ Yes · _Do you offer free outdoor kitchen quotes?_ Yes.
- **Closing CTA:** "Start Your Outdoor Kitchen Project Today"

---

## 6. Contact / quote page — `/new-cabinet-quotes`

- Title: "Contact A & T Cabinet Makers - Logan Village, Brisbane & St, Loganholme QLD" · H1: "Contact A&T Cabinet Makers"
- **Intro:** Free in-home consultation and no-obligation quote. 40+ years, est. 1985, family owned.
  They come to you, measure up and give design advice with no pressure.
- **"Book Your Design Appointment":** "Tell us about your project and we'll get back to you quickly."
- **Current form fields:** First Name · Last Name · Email · Phone · Address · Attach Photos
  (optional, file upload) · Message · "Were you referred to us by a friend or family member?" (Yes).
  - Success message: "Thank you for contacting us. We will get back to you as soon as possible."
  - Error message: "Oops, there was an error sending your message. Please try again later."
- No embedded map; links to Google Maps. No FAQs.

> **Compared with our QuoteForm:** the current form has **photo upload**, a **referral question**,
> separate first and last names, and a full address. Ours has suburb, budget, timeframe and the
> hidden design field. Consider adding photo upload and "How did you hear about us?".

---

## 7. Terms and privacy — `/t/tou-and-privacy`

Heading: "Terms and Conditions of Use (TOU) and Privacy Policy". Questions go to
design@atcabinetmakers.com.au. **The actual policy text did not load** (it's probably injected by a
script or embedded), so it needs to come from the client, or be newly written, before launch.

---

## 8. Reviews (all 5 stars; from the homepage review widget, probably Google reviews)

| Reviewer   | Job                                 | Gist                                                                                                          |
| ---------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Kirsty R   | Laundry                             | Praised Brigitte, Sky-Lee, Alex and Katelyn. Loves the cabinetry, stone and detail; will return for a kitchen |
| Dennis M.  | Laundry benchtop, cupboards, hamper | Great communication, very happy with the job                                                                  |
| Rachael B  | Kitchen quote                       | Brigette was knowledgeable and went above and beyond                                                          |
| Melissa J  | —                                   | "Professional, reliable, and great to deal with"; would use again                                             |
| Ray H      | Kitchen                             | Their **fourth** kitchen from A&T; helpful and professional from design to install                            |
| Paul M.    | Bathroom vanities                   | Worked around his schedule; "Great local business!"                                                           |
| Mitchell H | Kitchen                             | "Best in the business", reasonably priced, expertly installed                                                 |
| Debbie K   | Laundry cupboards                   | A local business that took time over a small job                                                              |
| Liv B      | Kitchen                             | Sky understood their vision                                                                                   |
| Abilio H   | Kitchen                             | Brigitte and Sky-Lee. Cheaper than expected without compromising quality                                      |

Staff named in reviews: **Brigitte** (spelt "Brigette" once), **Sky-Lee** (also "Sky"),
**Alex**, **Katelyn**. Use for the team section, but confirm names, roles and photo permission first.
Before publishing these reviews on the new site, get the client's OK and the full original wording
(Google reviews should be quoted exactly and attributed).

---

## 9. Service areas

The headline areas are **Brisbane Southside, Brisbane Northside, Logan and Redlands**. The
brief's three areas (Logan, Brisbane Southside, Redlands) leave out Northside.

**Core list (service pages):** Logan, Loganholme, Springwood, Shailer Park, Daisy Hill, Cornubia,
Rochedale, Sunnybank, Mount Gravatt, Eight Mile Plains, Carindale, Capalaba, Cleveland, Victoria
Point, Redland Bay, Thornlands.

**Homepage list:** Logan, Hamilton, Springwood, Bulimba, Shailer Park, Clayfield, Daisy Hill,
Cannon Hill, Rochedale, Sunnybank, Camp Hill, Carindale, Norman Park, Cleveland, Victoria Point,
Redlands, Capalaba, Nundah.

**Contact-page long list (includes inner-city, north and west suburbs):** Chandler, New Farm,
Ascot, Hawthorne, Bulimba, Hamilton, Paddington, Teneriffe, West End, Toowong, Indooroopilly,
St Lucia, Highgate Hill, Bardon, Kenmore Hills, Wilston, Grange, Ashgrove, Auchenflower, Wooloowin,
Clayfield, Nundah, Windsor, Albion, Lutwyche, Brookfield, Pullenvale, Kenmore, Chapel Hill,
Fig Tree Pocket, Bellbowrie, The Gap, Manly, Manly West, Wynnum, Wynnum West, Lota, Cleveland,
Raby Bay, Thornlands, Victoria Point, Redland Bay, Carindale, Mount Gravatt East, Holland Park,
Camp Hill, Coorparoo, Norman Park.

---

## 10. Images on the current site (`https://irp.cdn-website.com/fc435b42/dms3rep/multi/opt/`)

These are the client's real project photos. **Don't hotlink or copy them into the build without
the client's OK.** Ask for the originals at full resolution instead (the CDN versions are resized).

- **Home:** `Ruiz_063` (light timber kitchen, stone top, tall pantry; hero) · `Ruiz_057` (white
  cabinets, black island, pendants) · `MomoHandles-00339` (dark cabinets, white island, garden
  view) · `721803963_…_n` (black marble, timber, double black taps) · `WEB_IMG_8972` (home office / white kitchen)
- **Kitchens:** `Sphinx-2`, `85Agnew_-82`, `40976399-e7e9dy`, `20250528_100116-scaled`,
  `20150217_DSC4214-940919c9`, `20250904_101532-scaled`, `20241121_093827-scaled`,
  `3-A-T-Cabinets-kitchen-1`
- **Bathrooms:** `20250520_103418-scaled` (double vanity, arched mirrors), `Flanagan2`, `6`,
  `IMG_7778-002`, `10-A-T-Cabinets-bathroom`, `Vanity-unit-scaled`, `20150217_DSC4154`, `image3`
- **Laundries:** `IMG_20170825_122920`, `IMG_0015-1`, `20181213_113238`, `20160812_RRP7163`
  (plus kitchen photos misused on this page: `Ruiz_075-3`, `20220407_100322-scaled`,
  `20230919_102508-scaled`, `IMG_6871`)
- **Custom cabinetry:** `IMG_8098` (office), `FOSTER2` (walk-in robe), `pro-I3ovtnRs-scaled` (TV
  unit), `IMG_7025` (TV unit with fireplace), `IMG_4786` and `Ruiz_097` (home office),
  `20190212_102333` (robe shelving), `ryder` (built-in shelves), `Thorsby-Study` (L-shaped study)
- **Outdoor:** `489092494_…_n` (outdoor counter with grill), `Outdoor-area-5-Large` (covered patio
  kitchen), `IMG_0169` (deck with built-in grill), `20180907_092316` (built-in grill)
  (`Ruiz_038` is a restaurant interior, and two others are indoor kitchens)
- Project or client names hinted by file names: Ruiz, Sphinx, 85 Agnew, Flanagan, Foster, Ryder,
  Thorsby. These could become case studies in our `projects.json` once the client confirms them.

---

## 11. Issues found on the current site (and decisions for the rebuild)

1. **Licence label.** Shown as "QBSA Lic: 061 786". QBSA became QBCC in 2013. Confirm the current
   QBCC licence number and display it as "QBCC Licence No."
2. **Brand colour mismatch.** The existing brand teal is `#0E5654`; our brief's accent is
   `#203F4D`. Decide whether to keep the brief's colour or match the brand.
3. **No vector logo.** The site uses a raster PNG and a screenshot. Request the original artwork.
4. **Unsupported "award-winning" claim.** No award is named. Ask which award (name and year) or
   drop the claim (Australian Consumer Law risk).
5. **Garbled page titles** ("Logan Village, Brisbane & St, Loganholme"). Titles are inconsistent
   from page to page.
6. **Service-area sprawl.** Three different suburb lists, Indooroopilly listed twice, and informal
   entries ("Ashgrove Heights pockets", "Brisbane Northside-Logan"). Agree one clean list.
7. **Wrong images on service pages.** Kitchen photos on the laundry page, a restaurant interior on
   the outdoor page, an office photo in the mudroom section.
8. **Two emails.** info@ (contact) vs design@ (privacy). Confirm which addresses should go where.
9. **Missing terms and privacy text.** It doesn't render, so get or write new policies.
10. **Hours.** The site says Mon–Fri 7 am–3 pm; our placeholder says 7 am–4 pm and mentions a
    showroom. Use 7 am–3 pm, and confirm whether showroom visits exist.
11. **No project gallery** beyond carousels and Houzz. Our `/projects` section is new and needs
    real case studies.
12. **No meta descriptions** found on the service pages.
