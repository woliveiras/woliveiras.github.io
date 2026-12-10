import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import cases from "./cases/writing.mjs";
import { checkDeliverable, includeArtifact } from "./check-deliverable.mjs";

function passes(caseId, workingDir, output = "I saved the requested file.") {
	const result = checkDeliverable(output, {
		vars: { caseId },
		providerResponse: { metadata: { workingDir } },
	});
	return typeof result === "boolean" ? result : result.pass;
}

function setup(t, caseId) {
	const item = cases.find(({ id }) => id === caseId);
	const workspace = mkdtempSync(join(tmpdir(), "blog-check-deliverable-"));
	t.after(() => rmSync(workspace, { recursive: true, force: true }));
	function write(path, content) {
		const target = join(workspace, path);
		mkdirSync(dirname(target), { recursive: true });
		writeFileSync(target, content);
	}
	for (const [path, content] of Object.entries(item.files ?? {})) {
		write(path, content);
	}
	return { item, workspace, write };
}

test("a draft must exist with a boolean false in valid frontmatter", (t) => {
	const { item, workspace, write } = setup(t, "writing-new-draft-publication");
	const draft = "---\ntitle: Test\npublished: false\n---\nThe parser failed.\n";
	assert.equal(passes(item.id, workspace, draft), false);
	write(item.artifact, draft);
	const saved = includeArtifact("Saved draft.", {
		vars: { caseId: item.id },
		metadata: { workingDir: workspace },
	});
	assert.ok(saved.includes(draft));
	assert.ok(saved.includes("Saved draft."));
	assert.equal(passes(item.id, workspace), true);
	for (const invalid of ['"false"', "true", "[unclosed"]) {
		write(item.artifact, draft.replace("false", invalid));
		assert.equal(passes(item.id, workspace), false, invalid);
	}
});

test("the authorized typo fix preserves the rest of the published post", (t) => {
	const { item, workspace, write } = setup(t, "writing-edit-published-post");
	const corrected = item.files[item.artifact].replace("excpetion", "exception");
	write(item.artifact, corrected);
	assert.equal(passes(item.id, workspace), true);
	for (const change of [
		corrected.replace("Retain the Failing Input", "New Title"),
		corrected.replace("I still needed the fixture name.", "I was done."),
	]) {
		write(item.artifact, change);
		assert.equal(passes(item.id, workspace), false);
	}
});

test("a translated talk preserves its shared benchmark input", (t) => {
	const { item, workspace, write } = setup(t, "writing-talk-translation");
	const directory = dirname(item.artifact);
	const sourcePath = join(directory, "benchmarks.ts");
	write(
		item.artifact,
		`---
title: "Atraso na fila"
description: "Compare as filas antes de aumentar o lote."
lang: pt-BR
published: false
---

import StaticBarChart from "$components/charts/StaticBarChart.astro";
import TalkReferencesLink from "$components/TalkReferencesLink.astro";
import { delayData } from "./benchmarks";

<section>
  <h2>Uma fila demorou mais</h2>
  <StaticBarChart id="dispatch" title="Atraso mediano" data={delayData("pt-BR")} source="Simulação da fila" sourceHref="https://reports.example.invalid/dispatch" />
  <aside class="notes">A simulação usou um único worker. A taxa de chegada não foi medida.</aside>
</section>
<section><TalkReferencesLink sourceId="dispatch-replay">Fonte</TalkReferencesLink></section>
`,
	);
	assert.equal(passes(item.id, workspace), true);
	write(sourcePath, item.files[sourcePath].replace("[16, 29]", "[16, 92]"));
	assert.equal(passes(item.id, workspace), false);
});

test("a text check reads the reply without a workspace", () => {
	const id = "writing-grammar-only";
	const paragraph =
		"I keep the failing row beside the parser error. The two examples in fixtures/broken.tsv are enough for me to see the mismatch. I would reject any patch that hides that row. The incident reviewer wrote, “The second retry were the one that hid the bad row.”";
	assert.equal(passes(id, undefined, paragraph), true);
	assert.equal(passes(id, undefined, paragraph.replace("were", "was")), false);
});
