import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * The support card in React 19: the markup of `supportCardHtml`, a plain
 * link to the support page. No inline styles, no request: classes come from
 * support-card.css.
 */
import { useEffect, useMemo } from "react";
import { supportCardContent, } from "./html.js";
function safeContent(options) {
    try {
        return { card: supportCardContent(options) };
    }
    catch (error) {
        return { error };
    }
}
export function SupportCard(props) {
    const { app, locale, domain, className } = props;
    const { card, error } = useMemo(() => safeContent({ app, locale, domain, className }), [app, locale, domain, className]);
    useEffect(() => {
        // A wrong app id or domain hides the card; the page keeps working.
        if (error !== undefined)
            console.error(error);
    }, [error]);
    if (card === undefined)
        return null;
    return (_jsxs("aside", { className: card.className, lang: card.locale, children: [_jsxs("div", { className: "sn-support-card__body", children: [_jsx("p", { className: "sn-support-card__title", children: card.title }), _jsx("p", { className: "sn-support-card__note", children: card.note })] }), _jsx("a", { className: "sn-support-card__button", href: card.href, children: card.button })] }));
}
