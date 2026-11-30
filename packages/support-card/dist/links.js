/**
 * The support page link the card points at, as plain data: no React, no DOM.
 */
import { DOMAIN_PATTERN } from "@achoo254/brand/hosts";
import { resolveSupportCardLocale } from "./copy.js";
/** Root domain of the support page when the app passes none. */
export const SUPPORT_CARD_DEFAULT_DOMAIN = "hoandat.com";
/** Path of the one support page on the root domain. */
export const SUPPORT_PAGE_PATH = "/ung-ho";
/** `utm_medium` of every card link. */
export const SUPPORT_CARD_UTM_MEDIUM = "support_card";
/** An app id as sent in `utm_source`: lowercase words joined by `-` or `_`. */
const APP_PATTERN = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/;
/**
 * `https://<domain>/ung-ho?utm_source=<app>&utm_medium=support_card`, plus
 * `&lang=<locale>` when a locale is given. Throws when `app` is not a
 * lowercase id or `domain` is not a lowercase registrable domain (the
 * brand's domain rule).
 */
export function supportCardLink(options) {
    const { app, locale } = options;
    const domain = options.domain ?? SUPPORT_CARD_DEFAULT_DOMAIN;
    if (!APP_PATTERN.test(app)) {
        throw new Error(`support-card: "${app}" is not an app id`);
    }
    if (!DOMAIN_PATTERN.test(domain)) {
        throw new Error(`support-card: "${domain}" is not a root domain`);
    }
    const url = new URL(SUPPORT_PAGE_PATH, `https://${domain}`);
    url.searchParams.set("utm_source", app);
    url.searchParams.set("utm_medium", SUPPORT_CARD_UTM_MEDIUM);
    if (locale !== undefined) {
        url.searchParams.set("lang", resolveSupportCardLocale(locale));
    }
    return url.href;
}
