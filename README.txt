OPUS ONE — CHRISTMAS GIFTING, THOUGHTFULLY CURATED
Standalone HTML package
Copywriting revision: 30 November 2026

QUICK START
-----------
1. Extract the ZIP file.
2. Open index.html in a modern browser.
3. For the most reliable local preview, run a simple local web server in this
   folder (for example: python3 -m http.server 8000) and open
   http://localhost:8000.

No build step, database, backend, framework, or Lovable account is required.
The experience uses only HTML, CSS, JavaScript, and local media assets.



TYPOGRAPHY
----------
The landing page follows the supplied Opus One type guideline:
- Headlines and subheadlines: Helvetica Now
- Optional highlighted headline lines: Brightwall
- Body text and interface labels: Poppins

All three supplied font files are converted to WOFF2 and served locally from
assets/fonts. The page does not depend on Google Fonts or fonts installed on the
visitor's device. Desktop and mobile reference the same local font files.

Supplied font styles: Helvetica Now Text Bold, Poppins Light, and Brightwall
Personal Use Only. Please confirm the applicable commercial/web-embedding
permissions for Helvetica Now and Brightwall before publishing the site for
commercial use. The files are included here at the user's request.

WHAT IS INCLUDED
----------------
- Responsive one-page Christmas gifting experience
- Five-question accessible gifting quiz
- JavaScript recommendation engine with one primary and two alternatives
- Quiz-aware WhatsApp inquiry messages
- Complete catalogue navigation with four category panels
- Corporate gifting section
- Centralized catalogue/PDF configuration
- Locally stored Opus One imagery and supplied corporate-client logos
- User-initiated, looped Christmas music with mute control
- No forced autoplay and no personal-data collection


CONFIGURATION
-------------
Open js/script.js and edit the CONFIG object at the top of the file.

WhatsApp number:
  CONFIG.whatsappNumber

Use international format without +, spaces, or punctuation.
The verified number included in this build is 628112340951.

Catalogue/PDF destinations:
  CONFIG.catalogues.general.url
  CONFIG.catalogues.giftSet.url
  CONFIG.catalogues.hampersBox.url
  CONFIG.catalogues.hampersTinggi.url
  CONFIG.catalogues.collaborations.url

The general destination is the official Opus One Christmas 2026 catalogue
folder published on opusone.id/link-in-bio/.

Category-specific catalogue links were not publicly verified when this package
was prepared. Those values are intentionally null. A null value changes the
button into a WhatsApp request for the latest catalogue. Do not replace null
with an invented URL. When Opus One supplies a verified PDF, put the full URL
inside quotation marks, for example:

  giftSet: {
    label: "Gift Set Catalogue",
    url: "https://verified.example/catalogue.pdf"
  }

A local PDF may also be placed in assets/documents/ and referenced with a
relative path such as:

  url: "assets/documents/gift-set-catalogue.pdf"


UPDATING PRODUCT INFORMATION
----------------------------
Verified Gift Box Set product cards are in index.html inside the element with
class "product-grid". Update the product name, official product-page link,
image path, and alt text together.

Recommendation categories and packaging directions are stored in the
RECOMMENDATIONS object near the top of js/script.js. Scoring rules are in the
scoreRecommendations() function.

Do not add product names, contents, prices, dimensions, availability claims, or
specifications unless they have been confirmed by Opus One.


UPDATING IMAGES
---------------
1. Save a verified Opus One image in assets/images/.
2. Replace the relevant src path in index.html or js/script.js.
3. Update the alt text so it accurately describes the image.
4. Keep a record of the official source URL.

All product and lifestyle images included in this package were downloaded from
opusone.id. The current package does not use generic stock photography.


MUSIC
-----
The local file is:
  assets/audio/jingle-bells-instrumental.wav

It is an original, computer-rendered bell-and-piano arrangement prepared for
this package from the public-domain composition "Jingle Bells". It does not use
or copy a third-party sound recording. The player starts only after the visitor
presses the Music control, loops at low volume, and can be muted at any time.

To replace it, save a legally usable WAV file at the same path, or update the
<source> element near the end of index.html. Confirm the correct MIME type.


VERIFIED SOURCE NOTES
---------------------
Reviewed against official pages on 30 November 2026:

Official website:
  https://opusone.id/

Official Instagram destination:
  https://www.instagram.com/opusone.id/

Note: the Instagram profile URL was confirmed, but Instagram post content could
not be fetched by the browsing environment during the V28 copy review. The
accessible official website and link-in-bio page were used as the primary
written brand references.

Official link-in-bio page and current catalogue destination:
  https://opusone.id/link-in-bio/
  https://drive.google.com/drive/folders/1VM7Fjpm_-Q8R0I4zUT91P7_mW1ZiOiAh?usp=sharing

Official WhatsApp destination:
  https://wa.me/628112340951

Verified product pages:
  https://opusone.id/product/opus-one-gift-box-set-frida-luzia-a-25567/
  https://opusone.id/product/opus-one-gift-box-set-frida-luzia-b-blue-25826/
  https://opusone.id/product/opus-one-gift-box-set-frida-luzia-b-green-25827/
  https://opusone.id/product/opus-one-gift-box-set-frida-luzia-c-blue-25569/

Collaboration names (Opus One x Sucre, Little Puff, and Amora) came from the
supplied campaign brief. Public product details were not independently verified,
so the website shows names only and marks availability for confirmation.


TESTING CHECKLIST
-----------------
- Open index.html or serve the folder locally.
- Start and complete the five-step quiz.
- Use Back and Continue, then retake the quiz.
- Confirm that a primary and two alternative recommendations appear.
- Confirm that the recommendation WhatsApp message includes every quiz answer.
- Switch all catalogue tabs.
- Confirm the general catalogue opens in a new tab.
- Confirm unavailable category catalogues create a WhatsApp request.
- Test corporate and general WhatsApp buttons.
- Turn music on and off after a user interaction.
- Test desktop and mobile widths.


FILE MAP
--------
index.html                         Main website
css/style.css                      Visual design and responsive styles
js/script.js                       Configuration, quiz, recommendations, links
assets/images/                     Local Opus One imagery and supplied client logos
assets/audio/                      Local instrumental audio
assets/documents/                  Optional local PDF catalogues
assets/icons/                      Optional local icon assets
README.txt                         This guide


REVISION NOTE — 26 NOVEMBER 2026 (QUIZ RECOMMENDATION VISUALS)
--------------------------------------------------------------
- Updated the four recommendation image assets to the latest supplied Opus One
  visual references: Floral Eid Gift Box (Gift Set), clear acrylic hamper box,
  woven basket hamper (Hampers Tinggi), and Opus One x Sucre Pâtissier
  collaboration gift box (the current custom/corporate recommendation slot).
- The Hampers Box landscape image uses a contain treatment so the acrylic box
  remains fully visible in the taller recommendation panel.
- Reworded the Gift Set visual note to remove its previous Frida Luzia product
  reference, which no longer matched the selected recommendation photograph.
- Recommendation scoring, quiz steps, WhatsApp summary, and catalogue actions
  remain unchanged.


COLOR DIRECTION (V11)
---------------------
The landing page uses an Opus One navy-first palette. Deep navy is the dominant
background across the experience, catalogue, recommendation, ordering, FAQ,
and footer sections. The former cream/beige surfaces have been shifted to
layered navy-blue card tones. Warm gold remains the principal accent, while
white backgrounds are retained selectively behind product photography and
corporate logos for image clarity.


SNOWFALL INTERACTION (V12)
-------------------------
- Snow particles are larger and more varied, using several snowflake glyphs.
- Desktop snowfall has a denser particle field; mobile uses a lighter particle count.
- On devices with a precise pointer, nearby flakes gently drift away from the cursor
  like a soft breeze.
- Taps and clicks trigger a short sparkle burst at the interaction point.
- The snowfall remains decorative and never intercepts page interactions.
- The existing prefers-reduced-motion setting continues to disable the effect.

MOBILE REFINEMENT (V14)
----------------------
- Added a dedicated phone/tablet styling pass without changing desktop layout rules.
- Adjusted hero type scale, image overlap, button layout, section spacing, and
  touch-friendly interaction targets for narrow screens.
- Tuned the four category feature images to their supplied aspect ratios so the
  hampers box and tall hampers photographs retain their full compositions.
- Matched quiz recommendation image frames to each recommendation category and
  kept the landscape Hampers Box recommendation photograph fully visible.
- Made the Cara Order steps more compact with a horizontal icon-and-copy layout.
- Refined the client-logo marquee sizing and speed, FAQ controls, floating music
  control, footer spacing, and quiz dialog scrolling for mobile browsers.
- Added safe-area spacing for devices with display cutouts and home indicators.
- All additions are scoped to tablet/phone media queries; desktop composition
  and quiz scoring are unchanged.

MOBILE HERO IMAGE UPDATE (V15)
------------------------------
- On tablet and phone widths, the main hero image is displayed as a rounded
  editorial photo card instead of the tall arched shape used on desktop.
- The second wooden-box photograph is shown as a small rounded inset near the
  upper-right corner of the main photograph, making the composition less busy.
- The mobile hero image spacing and proportions are tuned for common and narrow
  phone screens.
- The desktop hero composition is unchanged.


V16 — MOBILE ART DIRECTION (26 NOVEMBER 2026)
--------------------------------------------
- Reworked the mobile visual language to feel like a responsive adaptation of
  the approved desktop design, rather than a separate app-like interface.
- Restored the desktop hero's arched main photograph and overlapping circular
  secondary image on phones, with a tighter asymmetrical composition.
- Kept editorial typography, navy/gold surfaces, hairline borders, and squared
  feature panels across mobile sections.
- Turned the gifting journey into a swipeable horizontal set of desktop-style
  cards; recommendation remains a single premium image-and-copy panel.
- Refined catalogue feature framing, What's Inside packaging cards, corporate
  gifting cards, partner marquee, two-by-two order steps, FAQ, closing CTA, and
  footer for touch screens.
- Added smaller-phone fallbacks for narrow widths; all V16 rules are scoped to
  max-width media queries so desktop styling is unchanged.

CARA ORDER VISUAL REWORK (V21)
------------------------------
- Replaced the four equal-width bordered cards with an editorial split layout:
  an independent Cara Order introduction on the left and a connected four-step
  timeline on the right.
- Removed the corner sequence numbers and card-style surfaces so the section
  no longer follows the generic four-card ordering template.
- Kept the original four ordering steps, descriptions, and line icons.
- Added a fine vertical connector behind the icon medallions, gold hairline
  separators, and a subtle navy/gold background treatment aligned with Opus One.
- On mobile, the split composition naturally stacks into a vertical timeline
  while keeping the same visual language and readable touch-sized icons.
- Other sections, quiz scoring, images, fonts, music, snowfall, and desktop/mobile
  rules outside Cara Order remain unchanged.


COPYWRITING & BRAND VOICE (V28)
--------------------------------
- Reworked visible landing-page copy, buttons, quiz prompts, result messages,
  WhatsApp messages, catalogue labels, and accessibility labels.
- English is used for headlines, section titles, and action buttons; Indonesian
  is used for explanatory copy, quiz choices, and customer guidance.
- The writing direction follows Opus One's official themes: warm and colorful
  homes, curated tableware and home living, and the values Chic, Caring, Classy.
- Instagram profile posts could not be fetched by the browsing environment;
  the official website and official link-in-bio page were used as the accessible
  brand references.
