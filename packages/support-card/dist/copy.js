/**
 * The card's words in every language it speaks. Plain data: no React, no DOM.
 */
/** Every language of the card: Vietnamese, English, Simplified Chinese. */
export const SUPPORT_CARD_LOCALES = ["vi", "en", "zh-CN"];
export const SUPPORT_CARD_COPY = {
    vi: {
        title: "☕ Thấy app có ích? Mời mình ly cà phê.",
        button: "Mời ly cà phê",
        note: "Hoàn toàn tự nguyện, không mua bán gì, không có quà đổi lại.",
    },
    en: {
        title: "☕ Find this app useful? Buy me a coffee.",
        button: "Buy a coffee",
        note: "Entirely voluntary: nothing is sold and nothing is given in return.",
    },
    "zh-CN": {
        title: "☕ 觉得这个应用有用？请我喝杯咖啡吧。",
        button: "请喝咖啡",
        note: "完全自愿：不买卖任何东西，也没有回报。",
    },
};
/**
 * The card locale for a BCP 47 tag, by its language, case-insensitively:
 * `vi`, `vi-*` -> `vi`; `zh`, `zh-*` -> `zh-CN`; anything else, or no tag,
 * -> English (the words never go missing).
 */
export function resolveSupportCardLocale(locale) {
    const tag = (locale ?? "").toLowerCase();
    const isLanguage = (language) => tag === language || tag.startsWith(`${language}-`);
    if (isLanguage("vi"))
        return "vi";
    if (isLanguage("zh"))
        return "zh-CN";
    return "en";
}
