import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		name: "@achoo254/support-card",
		include: ["test/**/*.test.{ts,tsx}"],
	},
});
