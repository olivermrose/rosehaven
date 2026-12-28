import { fileURLToPath } from "node:url";

import type { OxlintConfig } from "oxlint";

import { sortClasses } from "./oxlint-sort-classes";
import { stylisticRules } from "./oxlint-stylistic";

export type { OxlintConfig };

const defaults = {
	plugins: ["typescript", "unicorn", "oxc", "import"],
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
		"func-style": [
			"error",
			"declaration",
			{
				allowTypeAnnotation: true,
				overrides: {
					namedExports: "declaration",
				},
			},
		],
		"grouped-accessor-pairs": ["error", "getBeforeSet", { enforceForTSTypes: true }],
		"no-labels": "error",
		"no-nested-ternary": "error",
		"no-var": "error",
		"no-unused-vars": "warn",
		"prefer-const": "error",
		"import/consistent-type-specifier-style": ["error", "prefer-top-level"],
		"import/no-duplicates": "error",
		"import/no-unassigned-import": "off",
		"typescript/adjacent-overload-signatures": "error",
		"typescript/consistent-return": "off",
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

const eslint = {
	jsPlugins: [
		{
			name: "eslint-js",
			specifier: fileURLToPath(import.meta.resolve("oxlint-plugin-eslint")),
		},
	],
	rules: {
		"eslint-js/no-restricted-syntax": [
			"error",
			{
				selector:
					':matches(PropertyDefinition, AccessorProperty, MethodDefinition[kind!="constructor"])[accessibility="private"]',
				message: "Use a `#` private member instead of the `private` modifier.",
			},
			{
				selector: 'TSParameterProperty[accessibility="private"]',
				message: "Declare a `#` private field instead of a `private` parameter property.",
			},
		],
	},
} satisfies OxlintConfig;

const stylistic = {
	jsPlugins: ["@stylistic/eslint-plugin"],
	rules: stylisticRules,
} satisfies OxlintConfig;

export interface OxlintOptions {
	/**
	 * Enables `eslint-plugin-perfectionist`.
	 *
	 * @default false
	 */
	perfectionist?: boolean;

	/**
	 * Enables `@stylistic/eslint-plugin`.
	 *
	 * @default false
	 */
	stylistic?: boolean;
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
	const useStylistic = options.stylistic ?? true;

	return {
		...rest,
		plugins: [...new Set([...defaults.plugins, ...plugins])],
		jsPlugins: [
			...eslint.jsPlugins,
			...(options.perfectionist ? perfectionist.jsPlugins : []),
			...(useStylistic ? stylistic.jsPlugins : []),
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
			...eslint.rules,
			...(options.perfectionist && perfectionist.rules),
			...(useStylistic && stylistic.rules),
			...rules,
		},
	};
}
