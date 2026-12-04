import { test } from "node:test";

import { transform } from "lightningcss";

import { hocus } from "../src/index.ts";

test("hocus", (t) => {
	const result = transform({
		filename: "test.css",
		minify: true,
		code: Buffer.from("a:hocus { color: red; }"),
		visitor: hocus(),
	});

	t.assert.equal(result.code.toString(), "a:is(:hover,:focus-visible){color:red}");
});
