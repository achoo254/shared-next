import { describe, expect, it } from "vitest";
import {
	SUPPORT_CARD_COPY,
	SUPPORT_CARD_LOCALES,
	resolveSupportCardLocale,
} from "../src/copy.js";
import { supportCardLink } from "../src/links.js";

describe("resolveSupportCardLocale", () => {
	it("matches by language, case-insensitively", () => {
		expect(resolveSupportCardLocale("vi")).toBe("vi");
		expect(resolveSupportCardLocale("vi-VN")).toBe("vi");
		expect(resolveSupportCardLocale("VI-vn")).toBe("vi");
		expect(resolveSupportCardLocale("zh")).toBe("zh-CN");
		expect(resolveSupportCardLocale("zh-TW")).toBe("zh-CN");
		expect(resolveSupportCardLocale("zh-Hans-CN")).toBe("zh-CN");
		expect(resolveSupportCardLocale("en-GB")).toBe("en");
	});

	it("falls back to English for any other language or no tag", () => {
		expect(resolveSupportCardLocale("fr-FR")).toBe("en");
		expect(resolveSupportCardLocale("video")).toBe("en");
		expect(resolveSupportCardLocale("")).toBe("en");
		expect(resolveSupportCardLocale(undefined)).toBe("en");
	});

	it("has every word in every locale", () => {
		for (const locale of SUPPORT_CARD_LOCALES) {
			const copy = SUPPORT_CARD_COPY[locale];
			expect(copy.title.startsWith("☕ "), locale).toBe(true);
			expect(copy.button.length, locale).toBeGreaterThan(0);
			expect(copy.note.length, locale).toBeGreaterThan(0);
		}
	});
});

describe("supportCardLink", () => {
	it("links the support page of the default root domain", () => {
		expect(supportCardLink({ app: "kb" })).toBe(
			"https://hoandat.com/ung-ho?utm_source=kb&utm_medium=support_card",
		);
	});

	it("uses the given domain and adds the resolved language", () => {
		expect(
			supportCardLink({ app: "chat", domain: "example.com", locale: "zh-TW" }),
		).toBe(
			"https://example.com/ung-ho?utm_source=chat&utm_medium=support_card&lang=zh-CN",
		);
		expect(supportCardLink({ app: "tunelo-web", locale: "vi-VN" })).toBe(
			"https://hoandat.com/ung-ho?utm_source=tunelo-web&utm_medium=support_card&lang=vi",
		);
	});

	it("throws on a domain that is not a lowercase root domain", () => {
		for (const domain of [
			"localhost:5173",
			"Hoandat.com",
			"hoandat.com/x",
			"",
			"https://hoandat.com",
		]) {
			expect(() => supportCardLink({ app: "kb", domain }), domain).toThrow(
				/not a root domain/,
			);
		}
	});

	it("throws on an app that is not a lowercase id", () => {
		for (const app of ["", "KB", "kb&x=1", "a b", "-kb", "kb_"]) {
			expect(() => supportCardLink({ app }), app).toThrow(/not an app id/);
		}
	});
});
