import type { OxlintConfig } from "oxlint";

import { sortClasses } from "./oxlint-sort-classes";

export type { OxlintConfig };

const defaults = {
	categories: {
		correctness: "error",
		nursery: "allow",
		pedantic: "allow",
		perf: "warn",
		restriction: "allow",
		style: "allow",
		suspicious: "warn",
	},
	env: {
		node: true,
		es2024: true,
	},
	ignorePatterns: ["dist"],
	rules: {
		curly: ["error", "all"],
		eqeqeq: ["error", "always", { null: "ignore" }],
		"grouped-accessor-pairs": ["error", "getBeforeSet", { enforceForTSTypes: true }],
		"no-labels": "error",
		"no-var": "error",
		"prefer-const": "error",
		"no-unused-vars": "warn",
		"import/no-duplicates": "error",
		"typescript/adjacent-overload-signatures": "error",
		"typescript/consistent-type-imports": "error",
		"typescript/consistent-type-definitions": ["error", "interface"],
		"typescript/explicit-member-accessibility": "error",
		"typescript/no-non-null-asserted-optional-chain": "error",
		"unicorn/prefer-node-protocol": "error",
	},
} satisfies OxlintConfig;

const perfectionist = {
	jsPlugins: ["eslint-plugin-perfectionist"],
	rules: {
		"perfectionist/sort-classes": ["error", sortClasses],
	},
} satisfies OxlintConfig;

export interface OxlintOptions {
	perfectionist?: boolean;
}

export function oxlint(options: OxlintOptions = {}, config: OxlintConfig = {}): OxlintConfig {
	const {
		plugins = [],
		jsPlugins,
		categories,
		env,
		ignorePatterns = [],
		rules,
		...rest
	} = config;

	return {
		...rest,
		plugins,
		jsPlugins: [
			...(options.perfectionist ? perfectionist.jsPlugins : []),
			...(jsPlugins ?? []),
		],
		categories: {
			...defaults.categories,
			...categories,
		},
		env: {
			...defaults.env,
			...env,
		},
		ignorePatterns: [...defaults.ignorePatterns, ...ignorePatterns],
		rules: {
			...defaults.rules,
			...(options.perfectionist && perfectionist.rules),
			...rules,
		},
	};
}
