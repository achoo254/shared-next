/** Root domain of the support page when the app passes none. */
export declare const SUPPORT_CARD_DEFAULT_DOMAIN = "hoandat.com";
/** Path of the one support page on the root domain. */
export declare const SUPPORT_PAGE_PATH = "/ung-ho";
/** `utm_medium` of every card link. */
export declare const SUPPORT_CARD_UTM_MEDIUM = "support_card";
export interface SupportCardLinkOptions {
    /** The app showing the card, sent as `utm_source`, e.g. `kb`. */
    readonly app: string;
    /**
     * The page's BCP 47 tag (see `resolveSupportCardLocale`). When given, the
     * link carries `lang=<vi|en|zh-CN>` so the support page opens in the
     * card's language.
     */
    readonly locale?: string | undefined;
    /** Root domain of the support page, default `hoandat.com` (no port, no path). */
    readonly domain?: string | undefined;
}
/**
 * `https://<domain>/ung-ho?utm_source=<app>&utm_medium=support_card`, plus
 * `&lang=<locale>` when a locale is given. Throws when `app` is not a
 * lowercase id or `domain` is not a lowercase registrable domain (the
 * brand's domain rule).
 */
export declare function supportCardLink(options: SupportCardLinkOptions): string;
