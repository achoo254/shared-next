/**
 * The support card in React 19: the markup of `supportCardHtml`, a plain
 * link to the support page. No inline styles, no request: classes come from
 * support-card.css.
 */
import { type ReactElement } from "react";
import { type SupportCardOptions } from "./html.js";
export type SupportCardProps = SupportCardOptions;
export declare function SupportCard(props: SupportCardProps): ReactElement | null;
