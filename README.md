# Yogesh Sharma · UX Designer · Portfolio

An interactive, motorcycle-themed portfolio in one self-contained HTML file. It has no frameworks, CDNs or external requests, and the resume PDF is embedded in the file.

**Theme:** a rich black, gold and ember-orange palette (tokens in `src/style.css`, `:root`).

## The experience (5 sections, 5 navigation links)

| # | Section | What happens |
|---|---------|--------------|
| 01 | About | A minimal intro ("Hi! I'm Yogesh.") over a dawn mountain road. The Royal Enfield Himalayan illustration rides on it: the road, lane marks and posts stream past, the wheels turn and blur at speed, the suspension soaks up bumps and a little dust kicks up behind the rear tyre. **Start the ride** plays the ignition (headlight and a light, soft synthesised single-cylinder engine at low volume), rides off and cuts to My Journey. **Explore portfolio** goes to Skills & Tools. |
| 02 | Skills & Tools | On the left, a compact instrument-cluster gauge: choose a "gear" and the needle and skills update. On the right, 23 tools with icons, in four groups: Design (Figma, Figma Make, FigJam, Adobe XD, Miro, PowerPoint), AI (Microsoft Copilot, Claude, ChatGPT), Visual & motion, and Delivery & data. |
| – | Recommendations | Between Skills & Tools and Case Studies: four LinkedIn recommendations ("Words from fellow riders") as tabs with auto-advance that pauses on hover or focus. It isn't one of the five top-nav links. |
| 03 | Case Studies | Four stories. Each has one **FROM → TO** rail that walks the interactive visual from before to after; it plays once when the case scrolls into view, and visitors can click either side. Case study 4 is an animated walkthrough to a dashboard: Open → Choose → Data dictionary → Metrics → View. |
| 04 | My Journey | The scroll-driven road from Indore → ETV Bharat → Tech Mahindra → Infor → Novartis, from midnight to sunrise. Infor and Novartis ride through high-rise city streets, each with a named landmark tower. The camera follows the scroll through a spring for smooth motion, with speed streaks and headlight glow. Seen from behind: the rider on the motorcycle, with brake lights that glow as you slow at each stop. |
| 05 | Contact | The final section, kept clean and minimal: "Where should we go next?", Let's connect (yogeshsharma02121997@gmail.com), View resume (downloads the PDF), LinkedIn and Explore again, with the Himalayan cruising along a quiet road band at the bottom. |

## Controls and accessibility

- **Smooth scrolling:** mouse-wheel and trackpad scrolling is eased on desktop. Keyboard, touch and scrollbar scrolling stay native. It is off with reduced motion.
- **View resume:** a gold button in the top bar after Contact (and in the mobile menu) downloads the resume.
- **Sound:** off until the visitor clicks Start the ride or the sound button. If they mute it, that choice is remembered.
- **Explore normally** (grid icon): switches the journey to a calm card overview.
- **Reduced motion:** follows the operating system setting and can be turned on from the menu.
- **Keyboard:** skip link, visible focus, a focus-trapped menu (Esc closes it), and arrow keys on the comparison slider, the skill gears and the recommendation tabs.

## Content notes

- Career facts come from the resume. Contributions come from the 2026 year-end review and the MCI work tracker.
- Recommendations are quoted from the LinkedIn screenshot provided. The only change is the spelling of "Yogesh" in Emmadi Nagaraju's note.
- Figma Make, FigJam, PowerPoint, Microsoft Copilot, Claude and ChatGPT were added at Yogesh's request.
- Tool icons are simplified drawings of each product's mark, used only to identify the tools.
- The motorcycle is an original illustration drawn from the Himalayan reference photo provided. The engine sound is synthesised and is not a recording.
- All case-study visuals use fictional or synthetic data.

## Editing

| What | File |
|------|------|
| Text and sections | `src/body.html` |
| Case studies | `src/cases.html` |
| Tools and icons | `tools/gen_tools.py` (writes `src/tools.html`) |
| Motorcycle artwork | `tools/gen_bikes.py` (writes `src/bike_side.svg`, `src/bike_rear.svg`) |
| Styles and colour tokens | `src/style.css` |
| Smooth scrolling | `src/a1_core.js` |
| Engine sound | `src/a2_sound.js` |
| Hero and summit scenery | `src/a3_land.js` |
| Ignition sequence | `src/a4_hero.js` |
| Journey road | `src/a6_journey.js` |
| Case-study interactions | `src/a7_cases.js` |
| Skill categories | `src/a8_skills.js` |
| Recommendations and contact | `src/body.html`, `src/a9_init.js` |

Rebuild after editing:

```bash
python3 build.py      # writes beyond_the_interface.html (embeds resume.pdf)
```

## Deploying

The site is a single static file, so any static host works.

1. **GitHub Pages:** rename the file to `index.html`, push it to a repository and turn on Pages for the branch.
2. **Netlify or Vercel:** drag the folder that holds `index.html` into Netlify Drop, or run `vercel deploy`.
3. **Local preview:** double-click the file, or run `python3 -m http.server` and open `http://localhost:8000`.
4. **SharePoint or OneDrive:** these often download .html files instead of displaying them, so a static host is the better choice.

Internal product names have been replaced with generic descriptions for public use.
