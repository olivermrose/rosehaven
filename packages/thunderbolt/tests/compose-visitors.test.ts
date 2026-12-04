import { test } from "node:test";

import { composeVisitors, transform } from "lightningcss";

import { headingPseudo, hocus, mediaQueryBreakpoints } from "../src/index.ts";

function run(css: string): string {
	const result = transform({
		filename: "test.css",
		minify: true,
		code: Buffer.from(css),
		visitor: composeVisitors([hocus(), headingPseudo(), mediaQueryBreakpoints()]),
	});

	return result.code.toString();
}

test("composed visitors do not split selectors", (t) => {
	t.assert.equal(run("a:hocus { color: red; }"), "a:is(:hover,:focus-visible){color:red}");
	t.assert.equal(
		run(":heading:hocus, .plain { color: red; }"),
		":is(h1,h2,h3,h4,h5,h6):is(:hover,:focus-visible),.plain{color:red}",
	);
});

test("composed visitors still transform media queries", (t) => {
	t.assert.equal(run("@media md { p { color: red; } }"), "@media (width>=768px){p{color:red}}");
	t.assert.equal(
		run("@media max-lg { p { color: red; } }"),
		"@media (width<1024px){p{color:red}}",
	);
	t.assert.equal(run("@media print { p { color: red; } }"), "@media print{p{color:red}}");
});
