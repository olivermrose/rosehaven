import type { CustomAtRules, MediaFeatureComparison, Visitor } from "lightningcss";

export type Breakpoints = Record<string, number>;

export const breakpointsTailwind: Breakpoints = {
	sm: 640,
	md: 768,
	lg: 1024,
	xl: 1280,
	"2xl": 1536,
};

export const breakpointsBootstrap5: Breakpoints = {
	sm: 576,
	md: 768,
	lg: 992,
	xl: 1200,
	xxl: 1400,
};

/**
 * Rewrites `@media <name>` to `@media (width >= <px>)` and `@media max-<name>`
 * to `@media (width < <px>)` using the given breakpoints.
 */
export function mediaQueryBreakpoints<C extends CustomAtRules>(
	breakpoints: Breakpoints = breakpointsTailwind,
): Visitor<C> {
	return {
		MediaQuery(query) {
			let operator: MediaFeatureComparison = "greater-than-equal";
			let mediaType = query.mediaType;

			if (mediaType.startsWith("max-")) {
				operator = "less-than";
				mediaType = mediaType.replace("max-", "");
			}

			const width = breakpoints[mediaType];
			if (!width) return;

			return {
				mediaType: "all",
				condition: {
					type: "feature",
					value: {
						type: "range",
						name: "width",
						operator,
						value: {
							type: "length",
							value: {
								type: "value",
								value: {
									value: width,
									unit: "px",
								},
							},
						},
					},
				},
			};
		},
	};
}
