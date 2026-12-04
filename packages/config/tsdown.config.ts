import { defineConfig } from "tsdown";

export default defineConfig({
	entry: {
		oxfmt: "src/oxfmt.ts",
		oxlint: "src/oxlint.ts",
		stylelint: "src/stylelint.ts",
	},
	platform: "node",
	dts: true,
});
