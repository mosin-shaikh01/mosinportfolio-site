# MosinPortfolio

Mosin Shaikh's one-page portfolio. Plain HTML, CSS and JavaScript: no framework, no build step.
Colours are option B (teal `#2DD4BF` + amber `#F5A524` on `#0C1114`). Fonts are Bricolage Grotesque and Figtree.

## Run it
- **VS Code:** install the **Live Server** extension, right-click `index.html`, then choose **Open with Live Server**.
- **XAMPP:** while Apache is running, open http://localhost/mosinportfolio/MosinPortfolio/index.html

## Files
| File | What's in it |
|---|---|
| `index.html` | Page structure and all the text: hero, about statement, stats, contact |
| `css/style.css` | Colour tokens (top of the file), layout, animations |
| `js/main.js` | **CONTENT** section at the top: `tickerWords`, `work` (projects), `skills`. Interactions below it. |
| `img/` | `logo-mark.svg` (header logo), `favicon.svg` |
| `fonts/` | `bricolage-grotesque-800-outline.woff2`: a static ExtraBold with the overlapping contours merged, used only for outlined text (the "SHAIKH" outline, outlined ticker words, the skill numbers). The Google Fonts variable file shows lines inside outlined letters. SIL OFL, licence in `fonts/OFL-Bricolage.txt`. |

## How to edit content
- **Projects:** edit the `work` array in `js/main.js`. Fields: `title`, `year`, `category`, `description`, `image` (e.g. `'img/work/shop.jpg'`; `''` shows the teal/amber placeholder) and `url` (link to the case study).
- **Skills:** edit the `skills` array (`title` + `chips`). The `[1/4]` counter follows the number of cards.
- **Ticker words:** edit `tickerWords`.
- **Stats:** in `index.html`, change each `data-to="…"` and the number inside the same span.
- **Highlighted words** in the About statement: the `data-hl="websites,remember"` attribute on `#state` (words that start with these turn amber).

## Content to replace (to-do)
- [ ] **Bio:** the hero intro line and the About statement in `index.html`. Both are sample copy.
- [ ] **Role line:** "Designer and front-end developer", if it should say something else.
- [ ] **Numbers:** the three stats are PLACEHOLDERS (5+, 40+, 25+). Put in real figures, then delete the "Placeholder" labels and the note under them.
- [ ] **Projects:** replace the 4 sample entries in `work` with real projects and add real screenshots under `img/work/`.
- [ ] **Case-study links:** each project's `url`, and the "All projects" button (both point to `#work` now).
- [ ] **Skills:** check that the 4 cards and their chips match what you offer. "Framer" in the ticker is a sample too.
- [ ] **Email:** `your@email.com` in the Contact button. Change both the text and the `href` (use `mailto:you@example.com`).
- [ ] **Social links:** LinkedIn, GitHub and Instagram all point to `#contact` now.
- [ ] **Availability:** remove the "Available for work" badge when you're not taking work.
- [ ] **Logo:** `img/logo-mark.svg` is a hand-drawn redraw of the MS monogram. Swap in the original vector if you have it, and update `img/favicon.svg` to match.
- [ ] **Share image (optional):** add `og:image` / `og:title` meta tags once there's a real screenshot.

## Built-in behaviour (for reference)
- **Header:** turns solid after 40px of scroll. On phones the text links hide and the logo and "Hire me" stay.
- **Work cards:** stick at 96px (84px on phones). The next card slides over the current one, which darkens to about 55% brightness.
- **Reduced motion:** no animation. The name shows at once, every statement word is lit, the numbers show their final values and the custom cursor is off.
- **No JavaScript:** all content still shows (fade-in reveals only apply when JS runs).
- **Custom cursor and magnetic buttons:** only on desktops with a fine pointer.
