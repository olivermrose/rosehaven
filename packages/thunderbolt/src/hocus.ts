import type { CustomAtRules, SelectorComponent, Visitor } from "lightningcss";

const constituents = ["hover", "focus-visible"] as const;

/**
 * Expands `:hocus` to `:is(:hover, :focus-visible)`.
 */
export function hocus<C extends CustomAtRules>(): Visitor<C> {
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
					component.name === "hocus"
				) {
					changed = true;

					return {
						type: "pseudo-class",
						kind: "is",
						selectors: constituents.map((name) => [
							{
								type: "pseudo-class",
								kind: name,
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
