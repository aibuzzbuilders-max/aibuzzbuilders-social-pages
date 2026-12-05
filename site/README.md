# AIBuzzBuilders Content Scheduler — information site

Static website for **https://social.aibuzzbuilders.com**: homepage, Privacy Policy, Terms of Service and Contact. It supports OAuth provider review for the self-hosted Postiz instance at https://postiz.aibuzzbuilders.com. It does not touch that installation. No build step, backend or database.

## 1. Project overview

```
index.html  privacy.html  terms.html  contact.html  404.html
css/theme.css    design tokens
css/styles.css   layout and components
js/main.js       theme toggle and mobile menu
assets/          favicon.svg, og-image.png
CNAME  .nojekyll  robots.txt  sitemap.xml
```

**Local preview:** links are root-relative and extensionless (`/privacy`), so do not open the files directly. Run `npx serve .` in this folder (it resolves `/privacy` to `privacy.html`).

### Before you publish

The legal text is a working draft, not legal advice. Confirm each statement matches how you really operate:

- [ ] `support@`, `privacy@` and `legal@aibuzzbuilders.com` exist and are read.
- [ ] Response times on `contact.html` are ones you can meet.
- [ ] Server logs are removed after 90 days and backups overwritten within 30 days.
- [ ] You can delete data within **7 calendar days** of a request, and after in-app YouTube revocation. Disconnecting a channel in Postiz may not purge stored tokens or data; check your database and have a manual deletion procedure.
- [ ] The provider list matches what you connect. Remove the YouTube statements only if you never connect YouTube.
- [ ] No Google user data is sent to an AI service in a way the policy excludes (check any AI features enabled in Postiz).
- [ ] The service providers you use (host, storage, email, AI) are covered by "How information is shared".
- [ ] The age statement (no accounts under 18) is correct.
- [ ] Add your legal entity name, postal address and governing law if you have them. They are deliberately omitted rather than invented.

## 2. Deploy to GitHub Pages

1. Create a repository, for example `social-site` (public, unless your plan allows Pages from private repositories).
2. Put the **contents** of this folder at the repository root, including the hidden `.nojekyll`.
   ```bash
   git init -b main
   git add -A
   git commit -m "Add information site"
   git remote add origin git@github.com:<USER>/social-site.git
   git push -u origin main
   ```
3. Repository **Settings → Pages**: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Set **Custom domain** to `social.aibuzzbuilders.com` (matches `CNAME`).
5. Configure DNS (section 4), then tick **Enforce HTTPS** once the certificate is issued.
6. Check that `/privacy`, `/terms` and `/contact` load without `.html`.

## 3. Deploy to Cloudflare Pages (alternative)

1. In the Cloudflare dashboard, create a Pages project (under **Workers & Pages**) and connect the repository, or use direct upload of this folder.
2. Framework preset: **None**. Build command: empty. Output directory: `/`.
3. Deploy, then under the project's **Custom domains** add `social.aibuzzbuilders.com`.
4. Cloudflare serves `privacy.html` at `/privacy` automatically. `CNAME` and `.nojekyll` are harmless there.

Dashboard labels change from time to time; follow the current provider documentation if they differ.

## 4. DNS for social.aibuzzbuilders.com

Add only this record. Leave the existing `postiz` record as it is.

| Host | Type | Name | Target |
|---|---|---|---|
| GitHub Pages | CNAME | `social` | `<USER>.github.io` |
| Cloudflare Pages | CNAME | `social` | `<PROJECT>.pages.dev` |

- GitHub Pages with Cloudflare DNS: use **DNS only** (grey cloud), at least until the certificate is issued.
- Cloudflare Pages: add the custom domain in the Pages project first; adding only the CNAME is not enough.
- Verify with `dig social.aibuzzbuilders.com CNAME +short`.

### OAuth console values

| Field | URL |
|---|---|
| Application homepage | `https://social.aibuzzbuilders.com/` |
| Privacy policy | `https://social.aibuzzbuilders.com/privacy` |
| Terms of service | `https://social.aibuzzbuilders.com/terms` |
| Data deletion instructions (Meta) | `https://social.aibuzzbuilders.com/privacy#data-deletion` |

- Use the app name **AIBuzzBuilders Content Scheduler** in each console so it matches this site.
- Verify ownership of `aibuzzbuilders.com` (Google Search Console for Google).
- OAuth redirect URIs stay on `postiz.aibuzzbuilders.com`; do not point them here.
- Reviewers may ask for a demo video or test account.
- Google exempts some personal and internal-organization use from verification. Check whether yours qualifies before submitting.

## 5. How design.md maps to theme.css

| design.md | Token(s) | Used for |
|---|---|---|
| §2 `--primary` `11 100% 64%` | `--primary-color` | CTAs, icons, accents |
| §2 `--secondary` | `--secondary-color` | hover fills |
| §2 `--accent` | `--accent-color` | banner gradient |
| §2 `--background` / `--card` | `--background-color` / `--surface-color` | canvas / cards |
| §2 `--foreground` | `--text-color`, `--heading-color` | text |
| §2 `--border` | `--border-color` | hairlines |
| §2 semantic accents | `--amber`, `--blue`, `--emerald`, `--violet` | pills, badges |
| §2 dark mode | `:root.dark` | dark theme |
| §3 Manrope / Caveat / JetBrains Mono | `--font-primary`, `--font-heading`, `--font-script`, `--font-mono` | type |
| §3 fluid scale | `--text-h1`, `--text-h2`, `--text-prose` | headings, legal prose |
| §4, §5 spacing | `--spacing-xs`…`--spacing-xl`, `--section-*` | rhythm |
| §4 widths | `--content-max` 72rem, `--article-max` 42rem | containers |
| §4 radius | `--radius-sm` 6, `--radius-md` 8, `--radius-lg` 12, `--radius-xl` 16px | controls, cards, banner |
| §4, §5 shadows | `--shadow-sm/md/lg` | cards, buttons, banner |

Breakpoints (640 / 768 / 1024px) are written directly in media queries because CSS variables cannot be used there.

### Deliberate differences

- **Coral text:** `#FF6B4A` on white is about 2.8:1. Small coral text, prose links and the focus ring use a darker coral (`--primary-text`). Coral fills are unchanged.
- **Six feature cards** are laid out 3 × 2 rather than §4's 4 columns.
- **How It Works** has four steps, so the value strip has four columns, not three.
- **No mascot:** no asset was supplied. The hero's right column holds an illustrative queue card.
- **"Login"** replaces "Sign In", as the brief requires.

## 6. Update branding

- **Colours, fonts, radius, shadows:** `css/theme.css` (change both `:root` and `:root.dark`). `assets/favicon.svg`, `og-image.png` and the `theme-color` meta tags hold their own colours.
- **Mascot:** save it in `assets/`, then replace the `<figure class="hero-visual queue">` block in `index.html` with an `<img class="hero-visual">` with width, height and alt text. Add it beside the header wordmark if wanted.
- **Name, header, footer:** these are repeated in every HTML file. Use find-and-replace across all `*.html`, including titles, Open Graph tags and JSON-LD.
- **Domain:** update canonical and OG URLs, JSON-LD, `CNAME`, `robots.txt`, `sitemap.xml`.

The theme choice is stored per origin, so it is not shared with www.aibuzzbuilders.com.

## 7. Update legal pages

1. Edit the text inside `<article class="prose-body">` in `privacy.html` or `terms.html`. Each section is a `<section>` with an `<h2 id="…">`; add new ones to the "On this page" list.
2. Keep the `#data-deletion` id; OAuth consoles may link to it.
3. Update the visible date, `dateModified` in the JSON-LD, and `lastmod` in `sitemap.xml`.
4. Keep the privacy URL unchanged once it is registered with providers.
