# Web Site Studio: Full Reference (version 2.9)

**File:** `web-studio.html`: one file, no install, no internet needed.
**Works in:** Chrome, Edge, Firefox, Safari (recent versions).
**Companion files:** `web-studio-how-to.pdf` (illustrated guide) and `web-studio-feature-tour.mp4` (a 7-minute narrated tour with subtitles that shows every part of the studio and an example of the Site features groups).
**Who it is for:** Kids mode for anyone, including young children. Pro mode for small businesses, clubs and freelancers.

---

## 1. Review notes (what changed from version 1)

| Gap in version 1 | Fix in version 2 |
|---|---|
| No undo: one wrong tap was hard to fix | ↩️ Undo, ↪️ Redo, and Ctrl+Z / Ctrl+Y |
| Only seven kids blocks | Pro mode adds menu bar, picture + words, picture row, price table, customer quote, questions, numbers and contact form |
| No font choice | "Letter style" in My site (five fonts) |
| No search-engine description | "Short description" in My site (Pro); written as the page description |
| No problem check | 🔍 Check my site lists what to fix before publishing |
| No copy button | 📋 Copy on every block |
| No first-visit help | A welcome note that can be closed |
| Zip had no instructions | The zip includes `README.txt` |
| Clicking a text box after an undo could bring back old text | Fixed (undo is protected while the screen redraws) |
| Pro mode looked too soft for business use | Version 2.1: in Pro mode, every control and panel in the studio has square corners (version 2.9: a full professional design, section 2b) |
| Blocks could only be picked with a mouse | Version 2.2: Tab moves between blocks, Enter or Space selects one |
| No way to see how the page looks on a phone | Version 2.2: 📱 Phone view shows the page at phone width |

---

### Independent code review (versions 2.3 to 2.6)

| Finding | Severity | Result |
|---|---|---|
| Colours were placed in `style=""` without checking, so a hand-edited project file could inject code | Medium | Fixed: `safeColor` accepts only hex colours |
| Button and menu links accepted `javascript:` and `data:` addresses | Medium | Fixed: `safeUrl` turns them into `#` |
| Only six built-in pictures | Gap | Fixed: twelve now (added Cloud, Flower, Rocket, Moon, Cat, Car) |
| Phone view only narrowed the page | Gap | Version 2.4: phone rules (smaller title, stacked menu) now apply in Phone view |
| No drag-and-drop | Gap | Version 2.4: drag a block onto another to move it |
| The studio built only ONE page, so a "web site" could not have an About or Contact page of its own | Major gap | Version 2.6: **pages**. Tabs above the page, ➕ Add page, copy, rename, delete; links between pages; zip gets one `.html` per page; the one-file export gets a page switcher |
| Edits to different boxes within one second were merged into one undo step | Bug | Version 2.6: only repeated typing in the same box is grouped |
| New page only erased | Gap | Version 2.4: 🆕 New page offers ready-made pages (Kids: Blank, Birthday party, All about me. Pro: Blank, Small business, Personal portfolio) |
| A hand-edited project file with an unknown block type crashed the editor | Bug | Fixed: bad blocks are dropped when a file is opened |
| Menu links such as `#about` jumped nowhere in exported sites (found by opening an exported zip) | Bug | Version 2.5: Pro blocks have a **Link name** box; the ready-made business and portfolio pages already use it; Check my site warns about menu links with no target |
| A child who cannot read could not use the labels | Gap | Version 2.5: 🔊 Read to me speaks the right-hand panel aloud |
| Contact form uses `mailto:`; it depends on the visitor's email program | Known limit | Documented |
| Prompt gap: "zip for web app" | Interpretation | Zip is a static site (HTML, CSS, images, README); no server code |

### Review for version 2.9

| Finding | Severity | Result |
|---|---|---|
| Request: Pro mode should not look like the Kids version | Major | Pro mode is now its own design: a compact desktop tool with a white header, neutral greys, one blue accent, the system font at 13–14 px, flat buttons with thin borders, an underlined tab bar, a small block toolbar with plain symbols (✎ ↑ ↓ ❐ ✕), smaller picture tiles, a dark preview bar and one dialog style. File and export buttons sit on the right; **Export HTML** is the main action (section 2b) |
| Pro mode used children's wording ("Big words", "Pick a picture", "Yay!") | Major | About 150 labels, hints, tooltips, search hints and messages have professional versions in Pro mode ("Heading", "Image", "Alt text", "Meta description (SEO)", "Block added"...). Decorative emoji are removed from Pro text |
| Kids mode must stay as it was | Check | Every Pro rule is limited to Pro mode; switching back restores every word and emoji exactly (tested) |

Tested: all earlier suites; Pro has no visible emoji in the toolbar, panels or dialogs; Kids text is restored exactly after a round trip; exports are the same in both modes; no empty buttons on a phone in Pro; axe scan clean.

### Review for version 2.8

| Finding | Severity | Result |
|---|---|---|
| Request: 500 more features | Major addition | **✨ Site features** now has **1,000** features in 69 groups: 38 new groups (450 features) and 50 more site languages (section 6b) |
| Request: double the number of templates | Major addition | 20 new website designs: 100 categories × 40 designs = **4,000** website templates. Each new design also switches on a set of Site features (section 5c) |
| Opening Preview straight after closing it could close the new preview at once | Bug | Fixed: the late close event is ignored when a new preview is open |

Tested: all earlier suites; 1,000 features each give valid CSS; all 4,000 templates load with working page links and valid feature CSS; every design's features survive the safety check; all features switched on at once still export; axe scan clean in 27 screen states.

### Review for version 2.7

| Finding | Severity | Result |
|---|---|---|
| Request: purple colour scheme | Change | Now **blue**: the studio, the default site colour (`#1d5fd6`) and every former purple tint |
| Request: 500 more block types (asked twice), then double the categories | Major addition | **📚 More blocks**: a library of **2,000** block types (100 themes × 20 kinds), with theme buttons and a search box (section 4b) |
| Request: options to configure all block types | Addition | **🎛️ More options** on every block type: background, line-up, space, width, word size, corners, frame, show on phone/computer (section 4c) |
| Request: categories and template websites (then doubled) | Major addition | **🌐 Whole websites**: 100 categories × 20 designs = **2,000** website templates (4,000 since 2.8), each 1 to 5 pages, loaded in one tap (section 5c) |
| Request: preview without the editor | Addition | **👀 Preview mode**: the site full screen exactly as exported, with computer/phone width; templates can be looked at before loading (section 9.3) |
| Request: 500 more features; remove "Made with Web Site Studio" | Major addition | **✨ Site features**: 500 switchable features in 31 groups (version 2.7; 1,000 in 69 groups since 2.8, section 6b), including a switch that removes the credit from the page, the page code and the zip README |
| A hostile project file could add code (an id like `b1" onmouseover=...`) and write outside the zip folder (`../../x`) | High | Fixed: opened projects are rebuilt from checked pieces; ids, page ids, fonts, colours, links and pictures are all checked; maximum 50 pages and 500 blocks per page |
| On a tablet or phone the settings panel was about 2,000 pixels down the screen | Major | Fixed: on screens up to 1,000 pixels wide the blocks become a strip at the top and the settings slide up from the bottom (section 3b) |
| Phone photos (3 to 10 MB) were refused as too big | Major | Fixed: big pictures are shrunk automatically (section 5) |
| When the browser was full, autosave stopped silently | Medium | Fixed: one clear warning that stays on screen for 9 seconds |
| White words on the old default colour were hard to read (4.3:1) | Medium | Fixed: words on coloured blocks are automatically white or near-black, whichever reads better; the checker warns about very light text |
| An exported one-file site could not be opened again for editing | Gap | Fixed: the one file and the zip carry the project inside; 📂 Open project accepts them |
| The Kids toolbar had 14 buttons | Ease of use | Kids mode shows 7; the rest are in one **📤 Save & share** box |
| Screen readers heard blocks as buttons containing buttons | Accessibility | Fixed: each block has a ✏️ button to pick it; keyboard focus is kept after every change |
| Short messages at the bottom could block a tap underneath | Bug | Fixed |
| Some functions and event handlers had no comment | Gap | Every function and handler now has a comment |

Tested in headless Chrome at desktop, iPad (820 × 1180) and phone (390 × 844) sizes: both modes, all 2,015 block types draw and edit with every More option, all 2,000 website templates load with working page links, all 500 features produce valid CSS and appear in exports, the credit switch, undo with pictures, photo shrinking and refusals, autosave failure, opening `.json`, one-file and zip `project.json`, both exports, the page switcher, hostile project files, and an axe accessibility scan with no violations (27 screen states: editor, picked block, Pro, library, Save & share, websites, More options, Site features, Preview).

## 2. Easy to use (for everyone)

- **Big buttons.** Every button is at least 44 pixels high.
- **Pictures, not just words.** Pick a drawing by tapping its tile.
- **One place to look.** The left column adds things; the middle shows the page; the right column changes the selected block.
- **Nothing is lost.** Changes save automatically. Undo goes back one step at a time.
- **Kids and Pro.** The switch at the top chooses which blocks the left column shows and the studio's design and words. It does not change your page.
- **Phone view.** 📱 Phone view shows the page at about phone width (390 pixels) so you can check it. It is only a display switch: your project does not change, and the exported site is not affected.
- **Keyboard.** Each block has a ✏️ button: Tab to it and press Enter to pick the block. Its other buttons follow it. The keyboard focus stays where it was after every change.
- **Tablets and phones.** The studio fits small screens: big block buttons in a strip at the top, and the settings slide up from the bottom.
- **Short toolbar in Kids mode.** Saving, opening, checking, phone view and exports are together in **📤 Save & share**.
- **Two designs.** 🧸 Kids mode has big rounded buttons, bright colours, emoji and simple words. 💼 Pro mode is a compact professional tool (section 2b). The site you are building looks the same in both.

### 2b. Pro mode design

| Part | Kids mode | Pro mode |
|---|---|---|
| Header | Blue bar, big buttons with emoji | White bar with a thin line; small flat buttons; Save, Open, Site check, Mobile view, **Export HTML** (blue) and Export ZIP on the right |
| Letters | Trebuchet, 16–20 px | The computer's own font (system-ui), 13–14 px |
| Buttons | Rounded, raised, 44–48 px high | Square, flat, 1 px grey border, 32 px high; chosen items light blue with a blue border |
| Block list | Big buttons with pictures | A plain list under a small "BLOCKS" heading; "Block library" at the end |
| Page tabs | Big buttons | An underlined tab bar with "+ Add page" |
| Block toolbar | ✏️ ⬆️ ⬇️ 📋 🗑️ | ✎ ↑ ↓ ❐ ✕ in one small bar |
| Properties | Big boxes and picture tiles | Compact fields with small labels; 4 picture tiles per row |
| Dialogs, Preview bar, messages | Rounded and colourful | One square dialog style; dark preview bar; dark messages |
| Words | Simple words for children | Professional words (below) |

Some of the Pro words: Big words → Heading · Small words → Subheading · Pick a picture → Image · What is it? (for blind visitors) → Alt text · Where it goes → Link URL · Letter style → Font · Main colour → Brand colour · Short description for search engines → Meta description (SEO) · More options → Advanced styling · Ready-made → Templates · Check my site → Site check · Phone view → Mobile view · One file → Export HTML · Zip folder → Export ZIP · More blocks → Block library · Whole websites → Website templates · Added! → Block added. The full list is `PRO_WORDS` in the script.

How it works: the studio is drawn with the Kids words. In Pro mode, `syncWording` and a `MutationObserver` pass every new piece of studio text through `proText`. A text in `PRO_WORDS` (or `PRO_PATTERNS`) is swapped; otherwise its emoji are removed. An emoji that is the only thing in a button stays, in grey, or is drawn as a plain symbol. Tooltips and search hints use `PRO_ATTRS`. The original is stored on the text node, so Kids mode gets every word back. The site being built (`#page`) and feature choices whose name is an emoji are never changed.

---

## 3. Screen layout

| Area | What it does |
|---|---|
| Top bar | Mode switch (🧸 Kids / 💼 Pro), Read to me, Undo, Redo, Ready-made (pages and 🌐 whole websites), 👀 Preview (full screen). **Kids:** 📤 Save & share (a box with Save my project, Open a project, Make one file, Make a zip folder, Check my site, Phone view). **Pro:** those six as separate buttons: Save project, Open project, Check my site, Phone view, One file, Zip folder |
| Left column | The blocks you can add for the current mode, then **📚 More blocks** (the library) |
| Above the page | **Page tabs**: one big button per page (🏠 first page, 📄 others) and ➕ Add page. The tab with the yellow background is the page you are editing |
| Middle | Your page. Click a block to select it (orange frame). Its buttons: ✏️ pick, ⬆️ up, ⬇️ down, 📋 copy, 🗑️ delete |
| Right | The settings for the selected block, or **My site** and **This page** when nothing is selected |
| Bottom | Short messages such as "Added!" (they never block a tap) |

### 3b. Tablets and phones (screens up to 1,000 pixels wide)

| Area | What changes |
|---|---|
| Blocks | A strip of big icon buttons under the top bar; swipe sideways for more |
| Settings | Slide up from the bottom when you pick a block. **✔️ Done** closes them |
| ⚙️ My site | A top-bar button that opens the site and page settings |
| Top bar | On phones (600 pixels or less) only the icons are shown; screen readers still hear the names |

The picked block scrolls up above the settings, so you see it change while you type.

---

## 4. Blocks

### Kids mode

| Button | Block | Boxes |
|---|---|---|
| 🎉 Big Title | Coloured banner with title, small line and picture | Big words, Small words, Colour, Pick a picture |
| 📝 Words | Paragraph | Words, Colour |
| 🖼️ Picture | One picture with optional caption | Pick a picture, Or use your own, What is it?, Caption |
| 🔘 Button | Round button with a link | Button words, Where it goes, Colour |
| 🃏 3 Cards | Heading and a row of cards (one line per card) | Heading, One line per card |
| ✉️ Say Hi | Heading and an email link | Heading, Email |
| ⬇️ Footer | Dark bar at the bottom | Footer words |

### Pro mode

| Button | Block | Boxes |
|---|---|---|
| 🎉 Banner | Same as Big Title | Same as Big Title |
| 🧭 Menu bar | Business name and links | Business name, Menu links (`Name\|Link` per line), Colour |
| ↔️ Picture + words | Picture and text side by side | Title, Words, Picture position (left or right), Pick a picture, Or use your own, What is it? |
| 🎞️ Picture row | Three pictures in a row | Heading, Pick the first picture (the next two follow it), Or use your own first picture |
| 💲 Price table | Three plans; the middle one is highlighted | Heading, Plans (`Name\|Price\|Short text` per line), Colour |
| 💬 Customer quote | Quote with a name | What the customer said, Who said it |
| ❓ Questions | Questions that open and close (FAQ) | Heading, Questions (`Question\|Answer` per line) |
| 🔢 Numbers | Row of big numbers | Numbers (`Number\|Label` per line) |
| 📨 Contact form | Name, email, message and button | Heading, Send messages to (email), Button words |
| 🖼️ Picture, 🔘 Button, 📝 Words, ⬇️ Footer | Same as Kids | Same as Kids |

### 4b. 📚 More blocks: the library (2,000 block types)

Press **📚 More blocks** at the end of the block list. A box opens with:

- **🔎 Find a block:** type a word such as `space`, `price` or `footer`.
- **Theme buttons:** 🌈 All, or one theme.
- **Block buttons:** tap one to add it after the picked block; the box closes.

There are **100 themes × 20 kinds = 2,000** library block types. The table below lists the first 25 themes.

| Kids themes (both modes) | Business themes (Pro only) |
|---|---|
| 🚀 Space, 🐾 Animals, 🌊 Ocean, 🌻 Garden, 🎂 Birthday, ⚽ Sports, 🎵 Music, 🍕 Yummy food, 🏫 School, 🚗 Cars, 🌙 Night sky, ⛅ Weather, 🌲 Forest | ☕ Café, 🛍️ Online shop, 🏋️ Fitness, 💻 Tech start-up, 📷 Photo studio, 🏡 Real estate, 🩺 Health clinic, ✈️ Travel agency, 🎟️ Events, 🎓 Training, 🤝 Charity, 💇 Beauty salon |

| Kind | Built on | Kind | Built on |
|---|---|---|---|
| 👋 Welcome banner | Banner | 🥇 Top 3 | 3 Cards |
| 📣 Big news | Banner | ✅ Things we do | 3 Cards |
| 🏷️ Special offer | Banner | 👉 Go button | Button |
| 📝 About | Words | 🙋 Join button | Button |
| 💡 Fun facts | Words | ✉️ Say hello | Say Hi |
| 📖 Our story | Picture + words | 🧭 Menu bar | Menu bar |
| 🔦 Spotlight | Picture + words (picture right) | 💲 Prices | Price table |
| 🖼️ Picture | Picture | 💬 What people say | Customer quote |
| 🎞️ Picture row | Picture row | ❓ Questions | Questions |
| 🔢 Numbers | Numbers | ⬇️ Footer | Footer |

Kids mode shows the 51 kids themes (1,020 blocks); Pro mode shows all 100 themes (**2,000 blocks**). The 50 themes added last are: kids — Dinosaurs, Pirates, Fairy tales, Robots, Superheroes, Farm, Trains, Camping, Winter fun, Beach, Art, Books, Bugs, Unicorns, Dragons, Castles, Jungle, Penguins, Bees, Birds, Horses, Magic, Circus, Toys, Building blocks, Volcanoes, Rainbows, Aliens, Knights, Mermaids, Dance, Puzzles, Fruit, Ice cream, Bikes, Halloween, Holidays, My family; business — Restaurant, Bakery, Law firm, Accounting, Dental care, Plumbing, Car repair, Yoga studio, Hotel, Architecture, Florist, Pet care, Barber shop, Martial arts, Music school, Coworking, Marketing agency, Insurance, Financial advice, Cleaning, Moving company, Electrician, Landscaping, Vet clinic, Pharmacy, Bookshop, Food truck, Catering, Wedding planner, Tutoring, Software agency, Podcast, Community centre, Farm shop, Car dealer, Tailor, Spa.

Each library block has its own name, words, colour and picture for its theme, and is changed with the same boxes as the block it is built on. Its type name is `theme-kind`, for example `space-welcome` or `cafe-prices`.

### 4c. 🎛️ More options (every block type)

Pick any block, then open **🎛️ More options** in its settings. Every one of the 2,015 block types has the same eight options:

| Option | Choices |
|---|---|
| 🎨 Background | As designed, White, Light blue, Light yellow, Light pink, Light green, Light grey, Dark (white words) |
| ↔️ Line up the words | As designed, Left, Middle, Right |
| 📏 Space above and below | Normal, Small, Big, Huge |
| 📐 Width | Full width, Wide (1000 pixels), Narrow (700 pixels) |
| 🔠 Word size | Normal, Small, Big, Very big |
| ⬜ Corners | As designed, Round, Square |
| 🖼️ Frame | None, Line in the main colour, Soft shadow |
| 📱 Show on | Phones and computers, Computers only, Phones only |

**🧽 Back to the normal look** clears all eight. In the editor a block hidden on this kind of screen is faded, not hidden, so you can still pick it. Options are stored as `obg`, `oal`, `osp`, `ow`, `ots`, `oc`, `obd`, `oph` in the block's `p`; only listed values are used.

**Line format rule:** in the list boxes, put one item per line and separate its parts with `|`. Empty lines are skipped. Example:

```
Home|#
About|#about
Contact|mailto:hello@example.com
```

---

### Link names (Pro)
Every Pro block has a **Link name** box at the bottom of the right-hand panel. Type a short name such as `about` (letters, numbers, `-` and `_`; other characters are removed). A menu link written as `About|#about` then jumps to that block on the exported site.

## 5. Pictures

- **Built-in pictures (12):** Star, Sun, Heart, Tree, House, Cloud, Flower, Rocket, Moon, Cat, Car, Fish. They are drawn with code, so they are sharp at any size.
- **Your own picture:** tap **📷 Use my own picture**, then choose a file (`.png`, `.jpg`, `.gif`, `.webp` or `.svg`, up to 25 MB).
  - Big photos are **shrunk automatically**: at most 1,400 pixels on the longest side, aiming for 600 KB or less (smaller steps of 1,100 and 800 pixels are tried if needed).
  - Photos become JPEG; pictures with see-through parts stay PNG.
  - GIF and SVG are kept exactly as they are (up to 1.5 MB), so moving GIFs keep moving.
  - Small pictures are kept exactly as they are.
  - Other files get a friendly message, and the old picture stays.
- **Back to drawings:** tap **↩️ Use the drawings again**.
- **Picture row:** the three pictures are the chosen one plus the next two drawings in the list. Your own picture, if any, is used for the first one.

---

## 5b. Pages

A site can have as many pages as you like (Home, About, Contact, ...).

| Action | How |
|---|---|
| Go to a page | Click its tab above the page |
| Add a page | ➕ Add page (an empty page called "Page 2", "Page 3", ...) |
| Rename a page | Tap an empty part of the page, then change **Page name** under **This page** |
| Copy a page | 📑 Copy page (every block is copied; the copy is called "<name> copy") |
| Delete a page | 🗑️ Delete page (not possible when only one page is left; Undo brings it back) |
| Link to a page | In a **Button**, pick the page from **Or pick one of my pages**. In a **Menu bar**, write `Name|page:About` on a line |

- The first page is the home page (`index.html` in the zip).
- Page names become file names in the zip: `About Us` becomes `about-us.html`. Two pages with the same name get `-2`, `-3`, and the checker warns you.
- A page link matches the page name, ignoring capital letters. If you rename a page, update links that use its name (🔍 Check my site finds the ones that no longer match).
- **Link names** (Pro) belong to one page: a menu link `#about` jumps to the block with that Link name on the same page.
- Add **Menu bar** to every page that should have a menu: use 📑 Copy page to start a new page with the same menu.

## 5c. 🌐 Whole websites (4,000 templates)

Press **🎁 Ready-made**, then **🌐 Whole websites**. A box opens with a search box, **100 category** buttons (the 100 themes) and the websites.

- Tap a website's name to load it. It **replaces your whole website** (all pages); **Undo** brings your old website back.
- Tap **👀** next to a website to look at it first in Preview mode, then **✅ Use this website** or **✖️ Back**.
- Kids mode shows the 51 kids categories (2,040 websites); Pro mode shows all 100 (**4,000 websites**).

Each category has the same 40 designs. The first 20:

| Design | Pages | Design | Pages |
|---|---|---|---|
| 🌱 Starter page | 1 | 🎟️ Event page | 1 |
| 🛬 Landing page | 1 | 💼 Portfolio | 3 (Home, Work, Contact) |
| 📑 Three pages | 3 (Home, About, Contact) | 🏷️ Special offer | 1 |
| 🏪 Shop front | 2 (Home, Prices) | 🧭 Guide | 3 (Home, Tips, Questions) |
| 📖 Story site | 1 | ⭐ Reviews page | 1 |
| 🖼️ Picture site | 2 (Home, Pictures) | 🏛️ Big site | 5 (Home, About, *things*, Prices, Contact) |
| 📣 News page | 1 | ⬜ Simple page | 1 |
| 🙋 Club site | 2 (Home, Join) | 🔦 Spotlight | 1 |
| 💡 Fact file | 1 | ❓ Help centre | 1 |
| 🔢 In numbers | 1 | 🎁 Welcome pack | 2 (Home, *things*) |

The 20 designs added in version 2.8 each also switch on some Site features (you can change them afterwards in ✨ Site features):

| Design | Pages | Features it switches on |
|---|---|---|
| 🎉 Party time | 1 | Confetti background, 🎉 strip, bouncing buttons, 🎉 corner sticker |
| 🌙 Night mode | 2 (Home, About) | Always dark, falling stars, glowing headings |
| ◻️ Minimal | 2 (Home, Contact) | No shadows, square corners, thin lines between blocks, large words |
| 📰 Magazine | 3 (Home, Stories, Contact) | Capital headings, wide letters, big first letter, medium word width |
| 📜 Long one-pager | 1 (11 blocks) | Sticky menu, smooth scrolling, Back to top, blocks slide up |
| 📘 Brochure | 4 (Home, About, *things*, Contact) | Medium page width, light grey background |
| 🧸 Kids club | 2 (Home, Join) | Dots on yellow, ⭐ pointer, ⭐ before titles, pill buttons |
| 🛒 Mini shop | 4 (Home, *things*, Prices, Contact) | Very round corners, orange "Most popular" plan, cards lift up |
| ❄️ Snowy | 1 | Falling snow, morning-sky gradient, sky banner gradient |
| 🌿 Fresh and green | 1 | Meadow gradient, rounded pictures, green footer, forest banner |
| 💥 Bold | 1 | Impact headings, huge titles, red buttons, fire banner |
| 🕊️ Elegant | 2 (Home, Contact) | Spaced headings, blue page frame, Georgia letters, narrow words |
| 📻 Retro | 1 | Old-photo pictures, heading shadow, stripes on sand |
| 📷 Photo journal | 3 (Home, Photos, Stories) | Photo frames, 4:3 pictures, two pictures per line |
| 🙋 Questions site | 3 (Home, Questions, Contact) | Questions in boxes, underlined links |
| 📚 Story in chapters | 4 (Home, Chapter 1–3) | Fancy first letter, page fades in |
| 💲 Prices and reviews | 3 (Home, Prices, Reviews) | Blue "Most popular" plan, speech-bubble quotes |
| 📢 Big announcement | 1 | Amber announcement bar with words, dotted banner, pulsing picture |
| 🗂️ Card wall | 1 | Three cards per line, paper notes, cards tilt |
| 🏢 Complete site | 6 (Home, About, *things*, Prices, Reviews, Contact) | Sticky menu, Back to top, © line, social media cards |

Menus link to the template's own pages (`page:Name`), and Go and Join buttons open the second page. The site name, colour, letter style and description come from the category.

## 6. My site (site settings)

Tap an empty part of the page to see these:

| Box | Used for | Mode |
|---|---|---|
| Site name | Page title, zip and file names | Both |
| Main colour | Colour of buttons, borders, prices and the menu | Both |
| Letter style | Arial, Georgia, Verdana, Trebuchet, or Courier | Both |
| Short description | Search-engine description (`<meta name="description">`) | Pro (shown only in Pro) |
| ✨ Site features | Opens the Site features box (section 6b) | Both |

## 6b. ✨ Site features (1,000)

Tap an empty part of the page, then **✨ Site features**. Each group folds open; tap a feature to switch it on (it turns yellow). In a "pick one" group, tapping the chosen feature again, or **🚫 None**, switches it off. **🔎 Find a feature** searches every name. **👀 Preview** shows the result; **🧽 All off** clears everything (Undo brings it back). Features change the **exported site and Preview**, not the editor (except the credit switch, which also hides the credit in the editor).

| Group | Kind | Count | What it does |
|---|---|---|---|
| 🎨 Page background | pick one | 82 | 10 plain tints, 6 patterns (dots, stripes, grid, checks, diagonal lines, confetti) × 10 tints, 12 gradients |
| 🖱️ Fun mouse pointer | pick one | 60 | An emoji as the mouse pointer (computers only) |
| 🎬 Blocks appear with a move | pick one | 18 | Fade, slide up, slide from the side, zoom, flip, drop × quick, normal, slow |
| 🔘 Buttons when the mouse is over them | pick one | 10 | Grow, shrink, lift, glow, tilt, darken, brighten, outline, wiggle, bounce |
| 🔤 Heading style | pick one | 12 | Underlined, thick underline, highlighter, shadow, glow, capitals, spaced, slanted, double, wavy, boxed, thin |
| 🅰️ Heading letters | pick one | 10 | Ten heading fonts |
| 🔠 Word size | pick one | 5 | 14 to 22 pixels |
| ↕️ Space between lines | pick one | 4 | Tight to extra wide |
| 🖍️ Colour of selected words | pick one | 16 | 16 colours |
| 📜 Scroll bar colour | pick one | 16 | 16 colours |
| 🔗 Colour of links in words | pick one | 16 | 16 colours (made dark enough to read) |
| 📣 Announcement bar at the top | pick one | 16 | A coloured bar; its words are typed in "Words for the announcement bar" |
| 🎀 Emoji strip at the top | pick one | 50 | A row of one emoji |
| 🎀 Emoji strip at the bottom | pick one | 50 | A row of one emoji |
| ❄️ Falling emoji | pick one | 20 | Emoji falling like snow |
| 🌙 Dark mode | pick one | 2 | Dark when the visitor's device is dark, or always dark (colours are flipped, so dark blocks become light; pictures keep their colours) |
| 🌍 Language of the site | pick one | 100 | Sets `<html lang="…">` (50 more in version 2.8, from Catalan to Chinese (Traditional)) |
| 📐 Page width on big screens | pick one | 4 | 800 to 1400 pixels, centred |
| ⬜ Corners | pick one | 3 | Square, soft, very round |
| 🌫️ Shadows | pick one | 3 | None, soft, deep |
| 🖼️ Picture style | pick one | 6 | Rounded, circles, photo frame, black and white, old photo, shadow |
| 🖼️ Frame around the page | pick one | 10 | A coloured border around the page |
| ➖ Lines between blocks | pick one | 10 | Thin, dotted, dashed, double, thick, fading, rainbow, sunny, sea, zigzag |
| ↔️ Line up all words | pick one | 3 | Left, middle, both edges |
| 🔡 Space between letters | pick one | 3 | Tight, wide, extra wide |
| 💊 Button shape | pick one | 2 | Pill, box |
| 🧰 Helpful extras | on/off | 5 | Back to top button, tidy printing, smooth scrolling, sticky menu bar, pictures grow on hover |
| ♿ Easier for everyone | on/off | 6 | Underline links, big keyboard outline, no moving things, stronger contrast, bigger tap targets, easier reading spacing |
| 🔎 Sharing and search engines | on/off | 4 | Open Graph link cards, X/Twitter cards, browser bar colour, hide from search engines |
| ✍️ Words for sharing and search | words | 2 | Author, the site's real web address (canonical link; must start with http:// or https://) |
| ©️ Footer and credit | on/off | 2 | **🚫 Remove "Made with Web Site Studio" everywhere**, and a © copyright line with the year |
| *Version 2.8 groups* | | | |
| 🖋️ Colour of block titles | pick one | 16 | Titles in blocks (made dark enough to read) |
| ⬇️ Footer colour | pick one | 16 | Footer background, with readable words |
| 🧭 Menu bar colour | pick one | 16 | Menu bar background |
| 👉 Button colour | pick one | 16 | Every button |
| 🃏 Card colour | pick one | 10 | Cards and price plans |
| 📝 Words block background | pick one | 10 | Behind Words blocks |
| ✒️ Colour of all words | pick one | 8 | Black, charcoal, navy, dark blue, dark green, dark red, brown, dark teal |
| 🏁 Banner pattern | pick one | 6 | Dots, stripes, grid, checks, diagonal lines, confetti on the banner |
| 📏 Banner height | pick one | 4 | Short, tall, very tall, whole screen |
| 🌅 Banner gradient | pick one | 12 | Sunset, ocean, forest, fire, night, candy, lime, sky, peach, berry, steel, main colour fade |
| 🌈 Picture colour effect | pick one | 16 | Vivid, soft, brighter, darker, more contrast, faded, warm, cool, negative, dreamy, half colour, 5 colour swaps |
| 🏷️ Corner sticker | pick one | 60 | A swaying emoji in the bottom-left corner |
| 🎭 Whole page appears | pick one | 6 | Fade in (3 speeds), wipe, curtain, circle |
| 🎠 Banner picture moves | pick one | 18 | Floats, spins, pulses, wobbles, bounces, swings × quick, normal, slow |
| 🌊 Moving background | pick one | 12 | A slowly sliding gradient |
| 😀 Emoji before block titles | pick one | 50 | An emoji in front of every block title |
| 🔗 Look of links in words | pick one | 6 | No underline, dotted, wavy, thick, double, highlighter |
| 💬 Customer quote style | pick one | 6 | Big quote marks, bar on the left, speech bubble, fancy letters, in a card, very big |
| ❓ Questions block style | pick one | 4 | Boxes, lines between, plus and minus signs, coloured questions |
| ⭐ "Most popular" price plan | pick one | 16 | Colour of the middle plan, with a "Most popular" badge |
| 📮 Contact form style | pick one | 6 | Underline only, filled grey, round, main colour border, big, dark |
| 🔢 Colour of big numbers | pick one | 16 | The Numbers block |
| 🎞️ Picture row layout | pick one | 6 | One, two or three per line, first picture big, no gaps, one long strip |
| 🃏 Cards per line | pick one | 4 | 1 to 4 (always one per line on phones) |
| 📃 Width of words | pick one | 4 | Narrow, medium, wide, full |
| 🔡 Big first letter | pick one | 6 | Plain, main colour, in a box, outlined, fancy, in a circle |
| 🔠 Size of block titles | pick one | 5 | Small to giant |
| ↔️ Line up block titles | pick one | 3 | Left, middle, right |
| 🧭 Menu link style | pick one | 6 | Pills, underlined, boxes, capitals, big, far apart |
| ⬇️ Footer style | pick one | 6 | Big, small, words on the left, line on top, light, round top |
| 🔤 Letters for all words | pick one | 10 | Ten letter styles for every word |
| 🪟 Card look | pick one | 4 | Glass, dark glass, outline only, paper notes |
| 🖱️ Cards when the mouse is over them | pick one | 8 | Lift, grow, tilt, glow, main colour, shadow, border, others fade |
| ⌨️ Typing line colour in forms | pick one | 16 | The blinking typing line in form boxes |
| 🎯 Keyboard outline colour | pick one | 16 | The outline that shows where the keyboard is |
| 🔲 Picture shape | pick one | 5 | Square, photo (4:3), wide (16:9), tall (3:4), banner (21:9) |
| ↕️ Space between blocks | pick one | 4 | Small, medium, large, huge |
| 🧱 Emoji wallpaper | pick one | 17 | A soft repeating emoji pattern behind the page |
| **Total** | | **1,000** | |

When two features change the same thing (for example a page background and an emoji wallpaper, or Picture style and Picture colour effect), the one lower in the list wins.

**Removing the credit.** Switch on **🚫 Remove "Made with Web Site Studio" everywhere** (search for "credit"). The words are then taken out of every block (editor, Preview, one file, zip), the `<meta name="generator">` line is left out, and the zip `README.txt` does not mention the studio. Your own footer words stay. You can also simply change the words of any Footer block.

Visitors whose device asks for less motion never see moving features. Features are stored in `site.fx`; only known feature ids are kept when a project is opened, and typed words are cut to 200 characters and escaped.

---

## 7. Check my site

Press **🔍 Check my site**. You get a list with ✅ (good) and ⚠️ (fix this). It checks:

- The site has a name.
- The page has at least one block.
- Every picture has a description ("What is it?"), for blind visitors and search engines.
- No button still says `#` (goes nowhere).
- The contact form has a real email address (contains `@`).
- Pages have names, and no two pages share a name.
- Buttons and menu links written as `page:Name` point to a page that exists.
- Every page has at least one block (each page is named in the message when there is more than one page).
- Pro: every menu link that starts with `#` has a block with that Link name.
- Pro: the site has a short description.

Checking does not change anything.

---

## 8. Undo, redo and saving

- **Undo / Redo:** the ↩️ and ↪️ buttons, or **Ctrl+Z** and **Ctrl+Y** (or Ctrl+Shift+Z). Shortcuts are ignored while typing in a box, so normal text undo still works there. Up to 60 steps are remembered.
- **Typing groups:** letters typed in the same box within one second count as one step. A different box always starts a new step.
- **Autosave:** every change is saved in this browser. If the browser is full, a warning stays on screen for 9 seconds and tells you to save a project file. It shows again only after saving has worked once more.
- **Pictures in undo:** the undo list stores each picture once, so 60 steps with big photos stay small.
- **💾 Save project:** downloads `<site-name>-project.json`. Keep it to move your work.
- **📂 Open project:** loads a project file (`.json`), a **one-file export** (`.html`) or the `project.json` from a **zip export**. Everything in the file is checked first. Files that are not projects are refused and nothing changes.
- **🎁 Ready-made:** fills the page you are on with a ready-made page (see section 4). Undo brings the old page back.

Autosave lives only in this browser on this device.

---

## 9. Exports

### 9.1 One file (`<site-name>.html`)
- Every page, the styles and the pictures are all inside one file.
- With **one page**, the file is a plain page with no script. With **several pages**, each page sits in its own section and a 20-line page switcher shows one at a time: a page link opens that page, and the browser's Back button returns to the previous one.
- Works offline. Upload it to any web host, or send it.
- Pro sites include the search-engine description.
- The file also carries the project (`<script type="application/json" id="web-studio-project">`), so 📂 Open project can edit it again. This block is data only; browsers never run it.
- A small icon (the first letter of the site name on the main colour) and `<meta name="generator" content="Web Site Studio 2.9">` are included.

### 9.2 Zip folder (`<site-name>.zip`)

```
my-site.zip
├── index.html        the home page (the first page; links to css/style.css)
├── about-us.html     one file for every other page
├── css/
│   └── style.css     all styles (shared by every page)
├── images/           only the pictures that are used
│   ├── sun.svg
│   └── b3.png        your own uploaded picture (named after its block)
├── project.json      the project, to open it again in the studio
└── README.txt        lists every page and how to publish
```

- The zip is "stored" (not compressed): simple and always valid, a little larger.
- To publish, upload the whole folder with its folders unchanged to a web host. The home page must be `index.html`.

### 9.3 👀 Preview mode
Shows your site full screen, **without any editor buttons**, exactly as the one-file export will look, starting on the page you are editing. Menus and page links work. **💻 Computer** and **📱 Phone** switch the width; **↗️ New tab** opens the same page in a browser tab; **✖️ Back** (or Esc) returns to editing. The site runs in a sealed frame, so it cannot change the studio. Nothing is downloaded.

---

## 10. Keyboard and mouse

| Action | How |
|---|---|
| Select a block | Click it, or Tab to its ✏️ button and press Enter |
| Stop selecting | Click the empty background |
| Add a block | Click it in the left column, or 📚 More blocks for the library |
| Switch page | Click its tab (Tab key to reach it, Enter to open) |
| Move, copy, delete | Use the buttons on the block or in the right column |
| Move by dragging | Drag a block onto the block it should go before (an orange bar shows where) |
| Hear the labels | 🔊 Read to me (needs a browser with speech; most have it) |
| Start a ready-made page | 🎁 Ready-made, then choose one (Undo brings the old page back) |
| Change words or colours | Type or pick (the page updates as you go) |
| Change a picture | Tap a picture tile |
| Undo / Redo | Ctrl+Z / Ctrl+Y |
| Phone view on or off | Click 📱 Phone view (not saved in the project) |
| Move between controls | Tab key (the focus outline is orange) |
| Pick a block from the keyboard | Tab to its ✏️ button, then press Enter. Its ⬆️ ⬇️ 📋 🗑️ buttons come next |
| Close the settings (tablet, phone) | ✔️ Done |

---

## 11. Technical notes

### 11.1 Code layout (inside the `<script>` tag)

| Section | Purpose |
|---|---|
| 1. Helpers | `$`, `esc`, `asText`, `safeColor`, `safeUrl`, `safeUpload`, `resolveLink`, `clone`, `rows`, `toast`, `download`, `slugName`, `base64ToBytes`; colour maths `hexToRgb`, `luminance`, `contrastRatio`, `readableOn`, `textSafe` |
| 2. Presets | `PRESETS`: every block, its modes, labels and defaults. `LIBRARY_THEMES`, `LIBRARY_KINDS`, `makeLibrary` add the 2,000 library types; `baseOf` gives a type's built-in shape. `BLOCK_OPTIONS`, `optionClasses` (More options). `FEATURE_GROUPS`, `makeFeatures`, `featureCount`, `cleanFeatures`, `fxChoice`, `fxOn`, `featureCSS`, `featureHead`, `featureTop`, `featureBottom`, `stripCredit` (Site features) |
| 3. Fields | `FIELDS`, `SITE_FIELDS`, `FONT_OPTIONS` |
| 4. Pictures | `ASSETS`, `svgDoc`, `svgURI`, `pictureChoice`, `previewSrc` |
| 5. Site CSS | `SITE_BASE`, `SITE_CSS` |
| 6. State | `state`, `load`, `save`, `ensureIds` (also builds the hidden `state.blocks` shortcut), `newBlock`, `commit`, `curPage`, `pageFiles`, `switchPage`, `addPage`, `copyPage`, `deletePage` |
| 7. Undo / Redo | `snapshot`, `unsnapshot` (pictures stored once, as `@@n` tokens), `pushHistory`, `change`, `restore`, `undo`, `redo` |
| 8. Block actions | `addBlock`, `moveBlock`, `duplicateBlock`, `deleteBlock` |
| 9. Rendering | `renderBlock`, `fontStack`, `applySiteLook`, `blockShell`, `renderCanvas`, `renderOneBlock`, `renderEditor`, `fieldHTML`, `renderAll`, `focusKey`, `renderTabs`, `renderPalette`, `libraryTypes`, `renderLibrary`, `isNarrow`, `scrollToSelected`; Pro wording `PRO_WORDS`, `PRO_PATTERNS`, `PRO_ATTRS`, `proText`, `applyWording`, `wordText`, `wordAttrs`, `syncWording`, `isStudioText` |
| 10. Checker | `checkSite`, `showChecker` |
| 11. Export | `showPreview`, `closePreview`, `setPreviewWidth`, `previewTemplate`, `buildSite`, `PAGE_SWITCHER`, `exportSingleFile`, `exportZip`, `readmeText`, `makeZip`, `crc32`, `previewSite`, `projectData`, `projectFromText`, `saveProjectFile` |
| 12. Events & startup | `SITE_DESIGNS`, `siteTemplates`, `templateProject`, `loadSiteTemplate`, `renderSiteTemplates`; `openFeatures`, `renderFeatures`, `setFeature`; clicks, typing, `pickBlock`, Save & share box, library box, pictures (`preparePicture`, `readAsDataURL`, `loadImage`, `hasTransparency`), file open, keyboard, `start()` |

### 11.2 Data model

```json
{
  "studio": "2.9",
  "mode": "kids",
  "site": { "name": "My Fun Site", "color": "#1d5fd6", "font": "Trebuchet", "description": "",
            "fx": { "bg": "dots-sky", "nocredit": "1", "lang": "fr" } },
  "nextId": 8,
  "welcome": false,
  "cur": 0,
  "pages": [
    { "id": "p1", "name": "Home", "blocks": [
      { "id": "b1", "type": "hero", "p": { "title": "Hello!", "subtitle": "...", "color": "#1d5fd6", "asset": "star" } },
      { "id": "b7", "type": "image", "p": { "asset": "sun", "alt": "...", "caption": "", "upload": "data:image/png;base64,..." } }
    ] },
    { "id": "p2", "name": "About Us", "blocks": [] }
  ]
}
```

- `cur` is the number of the page being edited (0 is the first page).
- In the code, `state.blocks` is a hidden shortcut for "the blocks of the current page". It is not saved in files.
- Projects saved by versions 2.0 to 2.5 had one flat `blocks` list. They open fine: the list becomes the page called Home.
- `type` is one of the keys of `PRESETS`: a built-in block (`hero`, `pricing`, ...) or a library block (`space-welcome`, `cafe-prices`, ...).
- `studio` is the version that saved the file (written by Save project and exports).
- `p` holds the words and settings (keys come from `FIELDS`).
- `upload`, when present, replaces the built-in `asset`.

### 11.3 Safety
- Everything typed is escaped (`esc`) before it goes into the page.
- Opened and autosaved projects are rebuilt by `ensureIds` from checked pieces only: known block types, simple setting names, words and numbers, ids of the form `b1`, page ids of letters and numbers, known fonts. At most 50 pages and 500 blocks per page.
- Colours must be `#rgb` or `#rrggbb` (`safeColor`). Pictures must be base64 png, jpeg, gif, webp or svg (`safeUpload`), and are only ever used in `<img>`, where SVG scripts never run.
- Zip file names come from checked ids and page names, so nothing can be written outside the zip's folder.
- Links and email addresses are escaped; `javascript:`, `data:` and `vbscript:` links are replaced by `#`.
- An exported site runs no scripts, with one exception: a one-file export with several pages contains the page switcher described in 9.1. The embedded project is a JSON data block, not a script that runs. Pro FAQs use native `<details>`, and the contact form opens the visitor's email program.

### 11.4 Storage
- The project lives in `localStorage` under `webStudio.project.v2`. Browsers allow about 5 MB; several large pictures can fill it. A failed save shows a warning (section 8). Big photos are shrunk to help. Use **Save project** for a copy.
- Version 1 projects (`webStudio.project.v1`) are not loaded automatically. Open an old project file with 📂 Open project.

### 11.5 Extending
- **New block shape:** add an entry to `PRESETS` (with `modes`), a list to `FIELDS`, a `case` in `renderBlockCore`, and styles in `SITE_CSS`.
- **New library blocks and website categories:** add a theme line to `LIBRARY_THEMES` (20 new blocks and 20 new websites) or a kind to `LIBRARY_KINDS` (100 new blocks).
- **New website design:** add a line to `SITE_DESIGNS` (100 new websites). An optional 6th item lists Site features to switch on, for example `{ bg: 'dots-sun', totop: '1' }`.
- **New site feature:** add an option (with `id`, `name` and a `css()` maker) to a group in `makeFeatures`.
- **New picture:** add an entry to `ASSETS` with `name` and `shapes` (SVG inside a 200 × 200 box).
- **New font:** add to `FONT_OPTIONS` and `fontStack`.

---

## 12. Troubleshooting

| Problem | What to do |
|---|---|
| Picture will not upload | Use png, jpg, gif, webp or svg, under 25 MB (GIF and SVG under 1.5 MB). Big photos are shrunk for you. |
| "That file is not a project" | Open a file made with Save project, a one-file export made by version 2.7 or later, or `project.json` from a zip. |
| Preview tab blocked | Allow pop-ups for this file, then press Preview again. |
| My work is gone | Use the same browser and device, or open your saved project file. |
| Undo did nothing | Nothing was changed yet, or the step was the last one saved before a reload. |
| Nothing happens when I click a block | Click the block itself, not the empty margin. |
| Pro blocks are missing from the list | Switch to 💼 Pro. |
| I cannot find Save or Zip in Kids mode | They are in 📤 Save & share. |
| The settings cover the page on a tablet | Tap ✔️ Done, or scroll the page above them. |
| A library theme or website category is missing | Business themes are shown in 💼 Pro mode only. |
| I switched on a feature but see no change | Features show in 👀 Preview and exports, not in the editor. |
| I want to remove "Made with Web Site Studio" | ✨ Site features → ©️ Footer and credit → 🚫 Remove. |
| Preview of a loaded template replaced my site | Press Undo. To look without loading, use the 👀 button next to a website. |
| Pro looks and words differ from Kids | That is intended. The switch changes the studio's design and words, never your site. |
| Export looks different from the editor | Export again after your last change. The editor is a close preview, not a pixel copy. |

---

## 13. Limits
- A page link in the **editor** is shown as `#` (it works in Preview and in exports). The page switcher in a one-file export uses the address hash, so a one-file site with several pages is best viewed from a file or a web host (not inside an email preview).
- Blocks have fixed layouts. You can change words, colours, pictures and order, but not drag blocks to any position.
- Pictures over 25 MB, and GIF or SVG over 1.5 MB, are refused. Others are shrunk.
- The library and the website chooser show at most 120 items at once; pick a theme or category, or type a word, to see the rest.
- Site features are not drawn in the editor; use 👀 Preview to see them.
- Library blocks and website templates use the 12 built-in drawings; add your own photos after loading.
- Phone view imitates phone layout rules; check the exported file on a real phone too.
- One project per browser (plus any project files you save).
- No hosting, domain, or form-message storage: the contact form uses the visitor's email program, and the host you choose must serve the files.

---

*Web Site Studio · single-file reference · version 2.9*
