/**
 * The card as an HTML string, for server-rendered and static pages, and the
 * one description of its content the React component renders too, so both
 * give the same markup. React-free entry: `@achoo254/support-card/html`.
 */
import {
	SUPPORT_CARD_COPY,
	type SupportCardLocale,
	resolveSupportCardLocale,
} from "./copy.js";
import { type SupportCardLinkOptions, supportCardLink } from "./links.js";

export {
	resolveSupportCardLocale,
	SUPPORT_CARD_COPY,
	SUPPORT_CARD_LOCALES,
	type SupportCardCopy,
	type SupportCardLocale,
} from "./copy.js";
export {
	SUPPORT_CARD_DEFAULT_DOMAIN,
	SUPPORT_CARD_UTM_MEDIUM,
	SUPPORT_PAGE_PATH,
	type SupportCardLinkOptions,
	supportCardLink,
} from "./links.js";

export interface SupportCardOptions extends SupportCardLinkOptions {
	/** Extra class on the root, for the page's own layout. */
	readonly className?: string | undefined;
}

/** What the card shows, already resolved; text is not escaped yet. */
export interface SupportCardContent {
	readonly locale: SupportCardLocale;
	/** `sn-support-card`, then the extra class if any. */
	readonly className: string;
	readonly title: string;
	readonly note: string;
	readonly button: string;
	readonly href: string;
}

/** Throws as `supportCardLink` does. */
export function supportCardContent(
	options: SupportCardOptions,
): SupportCardContent {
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
const HTML_ESCAPES: Readonly<Record<string, string>> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#x27;",
};

function escapeHtml(value: string): string {
	return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}

/**
 * The card's markup, every value escaped, the same bytes the React
 * component renders. No inline style or script: style it with
 * `support-card.css`. Throws as `supportCardLink` does.
 */
export function supportCardHtml(options: SupportCardOptions): string {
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
