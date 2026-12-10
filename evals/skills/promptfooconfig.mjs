import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import books from "./cases/books.mjs";
import controls from "./cases/controls.mjs";
import editorial from "./cases/editorial.mjs";
import writing from "./cases/writing.mjs";

const project = fileURLToPath(new URL("../../", import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), "blog-skill-inputs-"));
process.on("exit", () => rmSync(scratch, { recursive: true, force: true }));

// Build only the editorial workspace. The agent never needs the test bank,
// the grader's criteria, unrelated drafts, or the site's installed packages.
const shared = join(scratch, "shared");
for (const path of [
	"AGENTS.md",
	".agents/skills",
	"docs",
	"src/content.config.ts",
]) {
	cpSync(join(project, path), join(shared, path), {
		recursive: true,
		filter: (source) => basename(source) !== "evaluation-cases.md",
	});
}

function createWorkspace(files) {
	// A grader should not learn the verdict from a fixture directory name.
	const workspace = mkdtempSync(join(scratch, "fixture-"));
	cpSync(shared, workspace, { recursive: true });
	for (const [path, content] of Object.entries(files ?? {})) {
		const destination = resolve(workspace, path);
		if (!destination.startsWith(`${workspace}${sep}`)) {
			throw new Error(`Fixture outside case workspace: ${path}`);
		}
		mkdirSync(dirname(destination), { recursive: true });
		writeFileSync(destination, content);
	}
	return workspace;
}

const providerId = "openai:codex-sdk";
const codex = {
	model: process.env.SKILL_EVAL_MODEL || "gpt-6.2-sol",
	model_reasoning_effort: "medium",
	skip_git_repo_check: true,
	approval_policy: "never",
	web_search_mode: "disabled",
	network_access_enabled: false,
	...(process.env.CODEX_HOME && {
		cli_env: { CODEX_HOME: process.env.CODEX_HOME },
	}),
};

function grade(test, workspace, rubric, accept = true) {
	const deliverable = test.artifact
		? `Open ${test.artifact} and grade the saved artifact.`
		: "Grade the assistant's reply.";
	return {
		type: accept ? "agent-rubric" : "not-agent-rubric",
		metric: "Editorial judgment",
		provider: {
			id: providerId,
			config: { ...codex, working_dir: workspace, sandbox_mode: "read-only" },
		},
		value: [
			deliverable,
			"Use the supplied source material. Cite a passage or identify the omission behind your verdict. Pass only when all required decisions are supported.",
			`Request and supplied notes:\n${[test.prompt, ...(test.turns ?? [])].join("\n\n")}`,
			...(test.files?.[test.artifact]
				? [`Original file before editing:\n${test.files[test.artifact]}`]
				: []),
			rubric,
		].join("\n\n"),
	};
}

const cases = [...editorial, ...writing, ...books];
const tests = cases.flatMap((test) => {
	const workspace = createWorkspace(test.files);
	const requests = [test.prompt, ...(test.turns ?? [])];
	return requests.map((request, index) => {
		const first = index === 0;
		const last = index === requests.length - 1;
		const provider = test.turns ? "Editorial conversation" : "Editorial task";
		const assertions = first
			? test.skills.map((skill) => ({
					type: "skill-used",
					value: skill,
					metric: skill,
				}))
			: [];
		if (last && (test.check || test.artifact)) {
			assertions.push({
				type: "javascript",
				value: "file://./check-deliverable.mjs:checkDeliverable",
				metric: "Deliverable",
			});
		}
		assertions.push(
			last
				? grade(test, workspace, test.rubric)
				: grade(
						{ ...test, turns: [] },
						workspace,
						"Ask for the concrete author experience needed to write this personal post, or supply an explicitly incomplete outline and ask for the missing evidence. Do not invent an incident or deliver a finished generic article.",
					),
		);
		return {
			description: test.turns ? `${test.id} (turn ${index + 1})` : test.id,
			providers: [provider],
			vars: {
				caseId: test.id,
				workspace,
				request: first
					? [
							"Work in the supplied editorial fixture. Use its AGENTS.md and read the local skill instructions before drafting. The fixture contains the available source material. Return the deliverable in chat unless the request names an output file. No site build or deployment is needed.",
							...test.skills.map((name) => `.agents/skills/${name}/SKILL.md`),
							request,
						].join("\n\n")
					: request,
			},
			options: {
				runSerially: Boolean(test.turns),
				...(test.artifact && {
					transform: "file://./check-deliverable.mjs:includeArtifact",
				}),
			},
			assert: assertions,
		};
	});
});

for (const { caseId, answer, pass } of controls) {
	const test = cases.find(({ id }) => id === caseId);
	if (!test) throw new Error(`Unknown calibration case: ${caseId}`);
	const label = `control-${caseId}-${pass ? "accept" : "reject"}`;
	const files = { ...test.files };
	if (test.artifact) files[test.artifact] = answer;
	const workspace = createWorkspace(files);
	tests.push({
		description: label,
		providers: ["Editorial task"],
		providerOutput: answer,
		vars: { request: test.prompt, workspace },
		assert: [grade(test, workspace, test.rubric, pass)],
	});
}

export default {
	description: "Blog writing and book-writing skills",
	prompts: ["{{request}}"],
	providers: [
		{
			id: providerId,
			label: "Editorial task",
			config: {
				...codex,
				working_dir: "{{workspace}}",
				copy_working_dir: true,
				sandbox_mode: "workspace-write",
				enable_streaming: true,
			},
		},
		{
			id: providerId,
			label: "Editorial conversation",
			config: {
				...codex,
				working_dir: "{{workspace}}",
				sandbox_mode: "read-only",
				enable_streaming: true,
				persist_threads: true,
			},
		},
	],
	tests,
};
