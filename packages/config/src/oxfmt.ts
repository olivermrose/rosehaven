import type {
	CustomGroupItemConfig,
	OxfmtConfig,
	SortGroupItemConfig,
	SortImportsConfig,
} from "oxfmt";

export type { OxfmtConfig };

export interface OxfmtOptions {
	svelte?: boolean;
}

const defaults = {
	endOfLine: "lf",
	tabWidth: 4,
	useTabs: true,
	ignorePatterns: [".claude/**"],
	jsdoc: {
		commentLineStrategy: "multiline",
		preferCodeFences: true,
		separateReturnsFromParam: true,
		separateTagGroups: true,
	},
	overrides: [
		{
			files: ["*.md", "*.yml", "*.yaml"],
			options: {
				tabWidth: 2,
				useTabs: false,
			},
		},
	],
} satisfies OxfmtConfig;

const sveltekitGroup: CustomGroupItemConfig = {
	groupName: "sveltekit",
	elementNamePattern: ["$*/**"],
};

function sortImports(svelte: boolean): SortImportsConfig {
	const groups: SortGroupItemConfig[] = [
		"type-builtin",
		{ newlinesBetween: false },
		"value-builtin",
		"type-external",
		{ newlinesBetween: false },
		"value-external",
		...(svelte ? ["sveltekit"] : []),
		"type-internal",
		{ newlinesBetween: false },
		"value-internal",
		["type-parent", "type-sibling", "type-index"],
		{ newlinesBetween: false },
		["value-parent", "value-sibling", "value-index"],
		"unknown",
	];

	return {
		groups,
		customGroups: svelte ? [sveltekitGroup] : [],
	};
}

export function oxfmt(options: OxfmtOptions = {}, config: OxfmtConfig = {}): OxfmtConfig {
	const { ignorePatterns = [], overrides = [], sortImports: sortImportsConfig, ...rest } = config;
	const svelte = options.svelte ?? false;

	return {
		...defaults,
		...(svelte && { svelte: true }),
		...rest,
		ignorePatterns: [...defaults.ignorePatterns, ...ignorePatterns],
		overrides: [...defaults.overrides, ...overrides],
		sortImports:
			sortImportsConfig === false
				? false
				: {
						...sortImports(svelte),
						...(typeof sortImportsConfig === "object" && sortImportsConfig),
					},
	};
}
