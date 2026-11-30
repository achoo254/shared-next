/**
 * The support card in React 19: the markup of `supportCardHtml`, a plain
 * link to the support page. No inline styles, no request: classes come from
 * support-card.css.
 */
import { type ReactElement, useEffect, useMemo } from "react";
import {
	type SupportCardContent,
	type SupportCardOptions,
	supportCardContent,
} from "./html.js";

export type SupportCardProps = SupportCardOptions;

type ContentResult =
	| { readonly card: SupportCardContent; readonly error?: undefined }
	| { readonly card?: undefined; readonly error: unknown };

function safeContent(options: SupportCardOptions): ContentResult {
	try {
		return { card: supportCardContent(options) };
	} catch (error) {
		return { error };
	}
}

export function SupportCard(props: SupportCardProps): ReactElement | null {
	const { app, locale, domain, className } = props;
	const { card, error } = useMemo(
		() => safeContent({ app, locale, domain, className }),
		[app, locale, domain, className],
	);
	useEffect(() => {
		// A wrong app id or domain hides the card; the page keeps working.
		if (error !== undefined) console.error(error);
	}, [error]);
	if (card === undefined) return null;
	return (
		<aside className={card.className} lang={card.locale}>
			<div className="sn-support-card__body">
				<p className="sn-support-card__title">{card.title}</p>
				<p className="sn-support-card__note">{card.note}</p>
			</div>
			<a className="sn-support-card__button" href={card.href}>
				{card.button}
			</a>
		</aside>
	);
}
