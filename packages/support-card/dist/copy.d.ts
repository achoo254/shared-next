/**
 * The card's words in every language it speaks. Plain data: no React, no DOM.
 */
/** Every language of the card: Vietnamese, English, Simplified Chinese. */
export declare const SUPPORT_CARD_LOCALES: readonly ["vi", "en", "zh-CN"];
export type SupportCardLocale = (typeof SUPPORT_CARD_LOCALES)[number];
export interface SupportCardCopy {
    /** The invitation, first line of the card. */
    readonly title: string;
    /** Label of the link to the support page. */
    readonly button: string;
    /** The small print under the invitation. */
    readonly note: string;
}
export declare const SUPPORT_CARD_COPY: Readonly<Record<SupportCardLocale, SupportCardCopy>>;
/**
 * The card locale for a BCP 47 tag, by its language, case-insensitively:
 * `vi`, `vi-*` -> `vi`; `zh`, `zh-*` -> `zh-CN`; anything else, or no tag,
 * -> English (the words never go missing).
 */
export declare function resolveSupportCardLocale(locale: string | undefined): SupportCardLocale;
