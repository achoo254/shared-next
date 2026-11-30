// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SUPPORT_CARD_LOCALES } from "../src/copy.js";
import { type SupportCardOptions, supportCardHtml } from "../src/html.js";
import { SupportCard } from "../src/support-card.js";

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
});

describe("supportCardHtml", () => {
	it("renders the card in the page's language", () => {
		expect(supportCardHtml({ app: "kb", locale: "vi-VN" })).toBe(
			'<aside class="sn-support-card" lang="vi">' +
				'<div class="sn-support-card__body">' +
				'<p class="sn-support-card__title">☕ Thấy app có ích? Mời mình ly cà phê.</p>' +
				'<p class="sn-support-card__note">Hoàn toàn tự nguyện, không mua bán gì, không có quà đổi lại.</p>' +
				"</div>" +
				'<a class="sn-support-card__button" href="https://hoandat.com/ung-ho?utm_source=kb&amp;utm_medium=support_card&amp;lang=vi">Mời ly cà phê</a>' +
				"</aside>",
		);
	});

	it("escapes every value it writes", () => {
		const html = supportCardHtml({
			app: "kb",
			className: `x" onclick="alert(1)' <script>&`,
		});
		expect(html).toContain(
			'class="sn-support-card x&quot; onclick=&quot;alert(1)&#x27; &lt;script&gt;&amp;"',
		);
		expect(html).not.toContain("<script>");
		expect(html).not.toContain('" onclick="');
		expect(html).toContain("utm_source=kb&amp;utm_medium=support_card");
	});

	it("writes no inline style or script", () => {
		for (const locale of SUPPORT_CARD_LOCALES) {
			const html = supportCardHtml({ app: "kb", locale });
			expect(html).not.toMatch(/\sstyle=|<script|\son[a-z]+=/i);
		}
	});

	it("throws on a bad app or domain", () => {
		expect(() => supportCardHtml({ app: "kb", domain: "localhost" })).toThrow(
			/not a root domain/,
		);
		expect(() => supportCardHtml({ app: "K B" })).toThrow(/not an app id/);
	});
});

describe("<SupportCard>", () => {
	const cases: SupportCardOptions[] = [
		{ app: "kb" },
		{ app: "chat", locale: "vi" },
		{ app: "localman", locale: "zh-Hans", domain: "example.com" },
		{ app: "scribe", locale: "en-US", className: "  landing-card  " },
		{ app: "kb", className: `a"b'<c>&d` },
	];

	it.each(cases)("renders the same markup as supportCardHtml (%o)", (props) => {
		expect(renderToStaticMarkup(<SupportCard {...props} />)).toBe(
			supportCardHtml(props),
		);
	});

	it("is a plain link to the support page", () => {
		render(<SupportCard app="kb" locale="en" />);
		const link = screen.getByRole("link", { name: "Buy a coffee" });
		expect(link.getAttribute("href")).toBe(
			"https://hoandat.com/ung-ho?utm_source=kb&utm_medium=support_card&lang=en",
		);
		expect(link.getAttribute("target")).toBeNull();
		expect(
			screen.getByText("☕ Find this app useful? Buy me a coffee."),
		).toBeTruthy();
	});

	it("renders nothing and logs the error on a bad domain", () => {
		const error = vi.spyOn(console, "error").mockImplementation(() => {});
		const { container } = render(
			<SupportCard app="kb" domain="localhost:5173" />,
		);
		expect(container.innerHTML).toBe("");
		expect(error).toHaveBeenCalledWith(
			expect.objectContaining({
				message: expect.stringMatching(/not a root domain/),
			}),
		);
	});
});
