/**
 * The card as an HTML string, for server-rendered and static pages, and the
 * one description of its content the React component renders too, so both
 * give the same markup. React-free entry: `@achoo254/support-card/html`.
 */
import { SUPPORT_CARD_COPY, resolveSupportCardLocale, } from "./copy.js";
import { supportCardLink } from "./links.js";
export { resolveSupportCardLocale, SUPPORT_CARD_COPY, SUPPORT_CARD_LOCALES, } from "./copy.js";
export { SUPPORT_CARD_DEFAULT_DOMAIN, SUPPORT_CARD_UTM_MEDIUM, SUPPORT_PAGE_PATH, supportCardLink, } from "./links.js";
/** Throws as `supportCardLink` does. */
export function supportCardContent(options) {
    const locale = resolveSupportCardLocale(options.locale);
    const copy = SUPPORT_CARD_COPY[locale];
    const extra = options.className?.trim();
    return {
        locale,
        className: extra ? `sn-support-card ${extra}` : "sn-support-card",
        title: copy.title,
        note: copy.note,
        button: copy.button,
        href: supportCardLink(options),
    };
}
/** The characters React escapes in text and attributes, escaped the same way. */
const HTML_ESCAPES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#x27;",
};
function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}
/**
 * The card's markup, every value escaped, the same bytes the React
 * component renders. No inline style or script: style it with
 * `support-card.css`. Throws as `supportCardLink` does.
 */
export function supportCardHtml(options) {
    const card = supportCardContent(options);
    return [
        `<aside class="${escapeHtml(card.className)}" lang="${card.locale}">`,
        '<div class="sn-support-card__body">',
        `<p class="sn-support-card__title">${escapeHtml(card.title)}</p>`,
        `<p class="sn-support-card__note">${escapeHtml(card.note)}</p>`,
        "</div>",
        `<a class="sn-support-card__button" href="${escapeHtml(card.href)}">${escapeHtml(card.button)}</a>`,
        "</aside>",
    ].join("");
}
