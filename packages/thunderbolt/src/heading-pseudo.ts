import type { CustomAtRules, SelectorComponent, Visitor } from "lightningcss";

/**
 * Expands `:heading` to `:is(h1, h2, h3, h4, h5, h6)`.
 */
export function headingPseudo<C extends CustomAtRules>(): Visitor<C> {
	return {
		Selector(selector) {
			let changed = false;

			// Return `[selector]`, not a bare selector: `composeVisitors` treats any
			// returned array as a list of replacements, so a bare selector would be
			// split into its components and passed one at a time to the next visitor.
			const result = selector.map((component): SelectorComponent => {
				if (
					component.type === "pseudo-class" &&
					component.kind === "custom" &&
					component.name === "heading"
				) {
					changed = true;

					return {
						type: "pseudo-class",
						kind: "is",
						selectors: ["h1", "h2", "h3", "h4", "h5", "h6"].map((tag) => [
							{
								type: "type",
								name: tag,
							},
						]),
					};
				}

				return component;
			});

			return changed ? [result] : undefined;
		},
	};
}
