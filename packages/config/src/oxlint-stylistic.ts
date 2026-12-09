import type { OxlintConfig } from "oxlint";

export const stylisticRules: NonNullable<OxlintConfig["rules"]> = {
	"@stylistic/max-len": [
		"warn",
		{
			code: 100,
			comments: 80,
			tabWidth: 4,
			ignoreUrls: true,
			ignoreStrings: true,
			ignoreTemplateLiterals: true,
			ignoreRegExpLiterals: true,
		},
	],
	"@stylistic/no-mixed-spaces-and-tabs": "error",
	"@stylistic/eol-last": ["error", "always"],
	"@stylistic/no-trailing-spaces": "error",
	"@stylistic/no-multiple-empty-lines": [
		"error",
		{
			max: 1,
			maxBOF: 0,
			maxEOF: 0,
		},
	],
	"@stylistic/padded-blocks": ["error", "never"],
	"@stylistic/padding-line-between-statements": [
		"error",
		{
			blankLine: "always",
			prev: "*",
			next: ["if", "for", "while", "do"],
		},
	],
	"@stylistic/brace-style": ["error", "1tbs", { allowSingleLine: true }],
	"@stylistic/block-spacing": ["error", "always"],
	"@stylistic/space-before-blocks": ["error", "always"],
	"@stylistic/comma-dangle": ["error", "always-multiline"],
	"@stylistic/comma-spacing": ["error", { before: false, after: true }],
	"@stylistic/comma-style": ["error", "last"],
	"@stylistic/member-delimiter-style": "error",
	"@stylistic/semi": ["error", "always"],
	"@stylistic/semi-spacing": ["error", { before: false, after: true }],
	"@stylistic/semi-style": ["error", "last"],
	"@stylistic/no-extra-semi": "error",
	"@stylistic/max-statements-per-line": ["error", { max: 1 }],
	"@stylistic/one-var-declaration-per-line": ["error", "always"],
	"@stylistic/operator-linebreak": [
		"error",
		"after",
		{
			overrides: {
				"?": "before",
				":": "before",
			},
		},
	],
	"@stylistic/multiline-ternary": ["error", "always-multiline"],
	"@stylistic/dot-location": ["error", "property"],
	"@stylistic/no-whitespace-before-property": "error",
	"@stylistic/key-spacing": [
		"error",
		{
			beforeColon: false,
			afterColon: true,
			mode: "strict",
		},
	],
	"@stylistic/type-annotation-spacing": "error",
	"@stylistic/switch-colon-spacing": ["error", { before: false, after: true }],
	"@stylistic/no-multi-spaces": "error",
	"@stylistic/space-infix-ops": "error",
	"@stylistic/space-unary-ops": ["error", { words: true, nonwords: false }],
	"@stylistic/keyword-spacing": ["error", { before: true, after: true }],
	"@stylistic/arrow-spacing": ["error", { before: true, after: true }],
	"@stylistic/arrow-parens": ["error", "always"],
	"@stylistic/space-before-function-paren": [
		"error",
		{
			anonymous: "always",
			named: "never",
			asyncArrow: "always",
			catch: "always",
		},
	],
	"@stylistic/function-call-spacing": ["error", "never"],
	"@stylistic/space-in-parens": ["error", "never"],
	"@stylistic/computed-property-spacing": ["error", "never"],
	"@stylistic/type-generic-spacing": "error",
	"@stylistic/type-named-tuple-spacing": "error",
	"@stylistic/rest-spread-spacing": ["error", "never"],
	"@stylistic/template-curly-spacing": ["error", "never"],
	"@stylistic/template-tag-spacing": ["error", "never"],
	"@stylistic/generator-star-spacing": [
		"error",
		{
			before: false,
			after: true,
			method: { before: true, after: false },
		},
	],
	"@stylistic/yield-star-spacing": ["error", "after"],
	"@stylistic/quotes": [
		"error",
		"double",
		{
			avoidEscape: true,
			allowTemplateLiterals: "avoidEscape",
		},
	],
	"@stylistic/no-floating-decimal": "error",
	"@stylistic/new-parens": ["error", "always"],
	"@stylistic/spaced-comment": [
		"error",
		"always",
		{
			line: {
				markers: ["/"],
			},
			block: {
				markers: ["!"],
				exceptions: ["*"],
				balanced: true,
			},
		},
	],
};
