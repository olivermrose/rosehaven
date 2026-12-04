import { defineConfig, type StylelintConfig } from "stylelint-define-config";

export type { StylelintConfig };

/**
 * Builds the shared stylelint config with `config` layered on top.
 *
 * `extends` is appended to the defaults and `rules` is shallow-merged. Every
 * other field replaces the default.
 *
 * @example
 * ```ts
 * // stylelint.config.ts
 * import { stylelint } from "@olivermrose/config/stylelint";
 *
 * export default stylelint({ rules: { "max-nesting-depth": 4 } });
 * ```
 */
export function stylelint(config: StylelintConfig = {}): StylelintConfig {
	const { rules, extends: extendConfigs = [], ...cfg } = config;

	return defineConfig({
		extends: [
			"stylelint-config-standard",
			"stylelint-config-html",
			"stylelint-config-recess-order",
			...extendConfigs,
		],
		defaultSeverity: "warning",
		rules: {
			"alpha-value-notation": "percentage",
			"font-family-name-quotes": "always-unless-keyword",
			"font-weight-notation": "numeric",
			"rule-empty-line-before": [
				"always",
				{
					except: ["first-nested"],
					ignore: ["after-comment"],
				},
			],
			"max-nesting-depth": 3,
			...rules,
		},
		...cfg,
	});
}
