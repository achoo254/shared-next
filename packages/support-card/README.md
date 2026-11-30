# @achoo254/support-card

The support card of the *-next products: one small, quiet card on an app's guest intro page (never inside the
app's features) inviting a voluntary coffee. It links to the one support page of the ecosystem,
`https://<domain>/ung-ho`, which shows the payment options; the card itself only holds words and a link.

- **Words** in `vi`, `en` and `zh-CN` (`SUPPORT_CARD_COPY`): the invitation, the link label and a note that the
  support is voluntary and nothing is sold or given in return. `locale` takes any BCP 47 tag, matched by language
  and case-insensitively (`vi-VN` -> `vi`, `zh` or `zh-*` -> `zh-CN`); any other language, or none, falls back to
  English, as in `@achoo254/app-switcher`.
- **`supportCardLink(options)`**: the support page URL.
- **`supportCardHtml(options)`**: the card as an escaped HTML string, for server-rendered and static pages.
- **`<SupportCard/>`**: the same markup in React 19 (a test keeps the two byte for byte equal).
- **`support-card.css`**: the stylesheet, classes prefixed `sn-support-`.

No request of any kind: no network call, no image, no font. No inline style and no inline script, so the card
works under `script-src 'self'` and `style-src 'self'`; the page only bundles or serves the stylesheet.

## Install

Not published to npm: install `@achoo254/support-card` and `@achoo254/brand` as git dependencies on a release tag
of this repository, as the repository README describes ("Cách dùng trong một sản phẩm"). `react` 19 is an optional
peer: only the React component needs it. `@achoo254/brand` (range in `package.json`) checks the domain with the
same rule as the brand config.

## Options

| Option | Meaning |
|---|---|
| `app` | The app showing the card, sent as `utm_source`, e.g. `"kb"`. Lowercase letters and digits, words joined by `-` or `_`. |
| `locale` | The page's BCP 47 tag. Optional; without it the words are English and the link has no `lang`. |
| `domain` | Root domain of the support page, default `"hoandat.com"`, no port or path. |
| `className` | Extra class on the root, for the page's own layout (not used by `supportCardLink`). |

The link is `https://<domain>/ung-ho?utm_source=<app>&utm_medium=support_card`, plus `&lang=<vi|en|zh-CN>` when a
`locale` is given, so the support page opens in the card's language.

## React

```tsx
import "@achoo254/support-card/support-card.css";
import { SupportCard } from "@achoo254/support-card";

<SupportCard app="kb" locale={pageLocale} />;
```

A plain `<a href>` in the same tab. A bad `app` or `domain` (for instance `localhost:5173` in development) renders
nothing and logs the error with `console.error`; the rest of the page keeps working.

## Server-rendered and static pages

The React-free entry `@achoo254/support-card/html` holds everything but the component, so a page without React
does not load it:

```ts
import { supportCardHtml } from "@achoo254/support-card/html";

const html = supportCardHtml({ app: "tunelo", locale: "vi" });
// <aside class="sn-support-card" lang="vi"><div class="sn-support-card__body">
// <p class="sn-support-card__title">☕ Thấy app có ích? Mời mình ly cà phê.</p>
// <p class="sn-support-card__note">…</p></div>
// <a class="sn-support-card__button" href="https://hoandat.com/ung-ho?utm_source=tunelo&amp;utm_medium=support_card&amp;lang=vi">Mời ly cà phê</a></aside>
```

Write the string into the page at build or render time (a template, a server response), and serve
`dist/support-card.css` (`@achoo254/support-card/support-card.css`) as a stylesheet of the page's own origin, or
import it into the page's bundled CSS. Every value is escaped. Unlike the component, `supportCardHtml` and
`supportCardLink` throw on a bad `app` or `domain`, so the build or the server sees the mistake.

## Theming

The stylesheet reads the tokens of `@achoo254/app-shell/tokens.css`, so the card follows the page's light or dark
theme with no extra variable to map. Without those tokens it falls back to system colours (`Canvas`,
`CanvasText`, `GrayText`, `LinkText`, `Highlight`), which follow the page's `color-scheme`.

| Token | Used for |
|---|---|
| `--c-surface`, `--c-text`, `--c-text-muted` | card background, invitation, note |
| `--c-border-subtle`, `--c-border` | card border, link border |
| `--c-primary` | link text, hover border and tint, focus outline |
| `--radius-lg`, `--radius-md` | card and link corners |
| `--space-1`, `--space-3`, `--space-4` | gaps and padding |
| `--font-sans` | card font |
| `--dur-fast`, `--ease-standard` | link hover transition |

The card is at most `36rem` wide and centred. The words and the link sit side by side when there is room and wrap
to two rows on a narrow phone (390 px). `className` adds a class to the root for the page's own spacing or width.

## Changing the words

Edit `src/copy.ts` for every locale together, run the gates in the repository README, commit `src` and `dist`
together and release a new version (repository README, "Phát hành").
