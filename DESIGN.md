# Portfolio design notes

The original red-cap mascot welcomes visitors to a cream desk with a grass-green cutting mat. The portfolio passport is optional. Projects, résumé and contact remain directly accessible from the introduction and the header.

## Visual system

- Instrument Serif sets the name, Caveat adds handwritten notes, DM Sans carries body text and IBM Plex Mono labels the passport and game. Fontsource serves the files locally.
- The project uses the generated passport and vine cutouts in `public`. The mat, computer, ticket, coffee and envelope use CSS and SVG. Paper grain, leaf shadows and leather textures come from Priyanshu’s earlier passport prototype.
- Below 761 pixels, the workspace moves under the introduction. The passport uses ten spreads inspired by the supplied screen recording. Each of the six project spreads draws on the same data as its case study. The final postcard opens the demo. On narrow screens, the passport pages stack inside the cover with chapter controls always available.
- Radix manages focus and Escape for the desk overlays. Touch and keyboard users can navigate the book. The game is an original offline solo puzzle that demonstrates WordBlitz’s last-letter rule. Its three rounds run locally.
- Motion animates the active section. GSAP handles short entrances and Lenis smooths wheel scrolling. The site respects reduced motion. The contact control uses shadcn/ui and Lucide supplies the icons. Static pages, links and FAQ disclosures work without JavaScript.

## References and checks

The review drew on Unslop, UI UX Pro Max and Anthropic’s frontend-design guidance. The project has a local Impeccable installation with automatic hooks disabled. A separate 0design scan flagged hardcoded illustration colors and several typography and spacing rules. The case studies and social previews now use the same paper illustrations as the folder.

[DesignPrompts](https://designprompts.dev/), [SheCodes](https://www.shecodes.io/design-gallery/feature/portfolio), [21st](https://21st.dev/), [Awwwards](https://www.awwwards.com/) and [Godly](https://godly.website/) informed the image-led project index and the choice to give each project its own page. The [Futurepedia library](https://www.futurepedia.io/resources/claude-website-library) has a sign-in gate. Only its public overview was used.

[Skiper](https://skiper-ui.com/), [Magic UI](https://magicui.design/), [Aceternity](https://ui.aceternity.com/) and [Motion Primitives](https://motion-primitives.com/) were interaction references. Fontshare and tweakcn informed font and theme comparisons. Coolors’ generator was unavailable, so the review used local contrast and browser checks.

## Project studio

- The [Details tabs](https://www.details.so/inspo/category/tabs) and [carousel](https://www.details.so/inspo/category/carousel) examples informed the project folder and flip-through activity notes. A narrow phone shows a scrollable strip of tabs. The artwork can be swiped, and keyboard users can press the arrow, Home and End keys in the tab list.
- [Smooothy](https://smooothy.federic.ooo/) handles the draggable activity notes. Its animation loop runs only while the notes are visible. Reduced motion keeps the buttons and skips the slider. [Osmo](https://www.osmo.supply/) and [Annnimate](https://annnimate.com/) informed the easing, button movement and paper stack entrances. The interactions use original CSS and GSAP.
- The AgriShield folder uses the green and mint pair #265039 and #ECFCE2 from [Maxi Best Of](https://maxibestof.one/colors/palettes/green) with the existing paper and grass tones.
- The crop demo follows [AgriShield's risk calculation](https://github.com/priyanshuuzz/agrishield/blob/main/src/logic.ts). The example search illustrates the [Synapse memory explorer](https://github.com/priyanshuuzz/synapse/blob/main/src/components/MemoryExplorer.tsx) using three example records. Neither example calls a remote service. The postcard prepares a mail draft locally.
- The new red-cap mascot and six miniature WebP scenes are original generated illustrations. The header keeps the original logo. Printed résumés list a short description and stack for each project to fit a single page.

## Search

Each page has a distinct title, summary, canonical link and preview. Profile identity, source links and visible copy share one data source. The project pages explain a technical decision in plain language and link to the corresponding public repository. The question section uses visible, expandable answers. The text index is a convenience for readers and tools, with no ranking guarantee.
