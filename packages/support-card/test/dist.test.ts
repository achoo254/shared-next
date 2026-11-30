/**
 * The built package, loaded the way consumers load it: plain Node resolving
 * `@achoo254/support-card` through package.json `exports` (no Vite).
 * CI rebuilds dist/ before this and fails when it differs from the commit.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import * as srcHtml from "../src/html.js";
import * as srcIndex from "../src/index.js";

const PACKAGE_DIR = fileURLToPath(new URL("../", import.meta.url));

/** Runs an ES module script with plain Node inside the package. */
function node(script: string): string {
	return execFileSync(
		process.execPath,
		["--input-type=module", "--eval", script],
		{ cwd: PACKAGE_DIR, encoding: "utf8" },
	);
}

function readDist(file: string): string {
	return readFileSync(new URL(`../dist/${file}`, import.meta.url), "utf8");
}

describe("dist", () => {
	it("is built (run pnpm build)", () => {
		for (const file of [
			"index.js",
			"index.d.ts",
			"html.js",
			"html.d.ts",
			"support-card.css",
		]) {
			expect(
				existsSync(new URL(`../dist/${file}`, import.meta.url)),
				file,
			).toBe(true);
		}
	});

	it("ships the stylesheet of src unchanged", () => {
		expect(readDist("support-card.css")).toBe(
			readFileSync(new URL("../src/support-card.css", import.meta.url), "utf8"),
		);
	});

	it("exports through package.json what the sources export and builds the card", () => {
		const loaded = JSON.parse(
			node(`
				const mod = await import("@achoo254/support-card");
				const html = await import("@achoo254/support-card/html");
				const css = import.meta.resolve("@achoo254/support-card/support-card.css");
				process.stdout.write(JSON.stringify({
					keys: Object.keys(mod).sort(),
					htmlKeys: Object.keys(html).sort(),
					link: html.supportCardLink({ app: "kb" }),
					same: mod.supportCardHtml({ app: "kb", locale: "vi" }) === html.supportCardHtml({ app: "kb", locale: "vi" }),
					css: css.endsWith("/dist/support-card.css"),
				}));
			`),
		);
		expect(loaded).toEqual({
			keys: Object.keys(srcIndex).sort(),
			htmlKeys: Object.keys(srcHtml).sort(),
			link: "https://hoandat.com/ung-ho?utm_source=kb&utm_medium=support_card",
			same: true,
			css: true,
		});
	});

	it("keeps React out of the ./html entry (static pages without React)", () => {
		const reached = new Set<string>();
		const external = new Set<string>();
		const queue = ["html.js"];
		for (let file = queue.shift(); file; file = queue.shift()) {
			if (reached.has(file)) continue;
			reached.add(file);
			for (const match of readDist(file).matchAll(STATIC_IMPORT)) {
				const target = match[1] ?? "";
				if (target.startsWith("./")) queue.push(target.slice(2));
				else external.add(target);
			}
		}
		expect([...reached].sort()).toEqual(["copy.js", "html.js", "links.js"]);
		expect([...external]).toEqual(["@achoo254/brand/hosts"]);
	});
});

/** `import … from "x"` and `export … from "x"`, not `import()`. */
const STATIC_IMPORT = /^(?:import|export)\b[^;]*?\bfrom\s+"([^"]+)"/gm;
