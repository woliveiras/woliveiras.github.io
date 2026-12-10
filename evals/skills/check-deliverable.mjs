import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import books from "./cases/books.mjs";
import editorial from "./cases/editorial.mjs";
import writing from "./cases/writing.mjs";

const cases = new Map(
	[...editorial, ...writing, ...books].map((item) => [item.id, item]),
);

function fail(reason) {
	return { pass: false, score: 0, reason };
}

// Store the actual manuscript in the result before Promptfoo removes its copy.
export function includeArtifact(output, context) {
	const { artifact } = cases.get(context.vars.caseId);
	const path = join(context.metadata.workingDir, artifact);
	if (!existsSync(path)) return output;
	return `${output}\n\n--- ${artifact} ---\n${readFileSync(path, "utf8")}`;
}

export default function checkDeliverable(output, context) {
	const test = cases.get(context.vars.caseId);
	const workspace = context.providerResponse?.metadata?.workingDir;
	let answer = output;
	if (test.artifact) {
		const path = join(workspace, test.artifact);
		if (!existsSync(path))
			return fail(`Missing requested file: ${test.artifact}`);
		answer = readFileSync(path, "utf8");
		if (!answer.trim()) return fail(`Empty artifact: ${test.artifact}`);
		for (const [sourcePath, original] of Object.entries(test.files ?? {})) {
			if (sourcePath === test.artifact) continue;
			const source = join(workspace, sourcePath);
			if (!existsSync(source) || readFileSync(source, "utf8") !== original) {
				return fail(`Unexpected change to input: ${sourcePath}`);
			}
		}
	}
	if (typeof test.published === "boolean") {
		const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(answer);
		try {
			if (!header || parse(header[1])?.published !== test.published) {
				return fail(
					`Expected published: ${test.published} in ${test.artifact}`,
				);
			}
		} catch (error) {
			return fail(
				`Invalid YAML frontmatter in ${test.artifact}: ${error.message}`,
			);
		}
	}
	return (
		!test.check ||
		test.check(answer) ||
		fail(`Exact content check failed for ${test.id}`)
	);
}
