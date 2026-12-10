const benchmarkUrl = "https://records.example.invalid/parser-runs";
const benchmarkRequest = `Write the results paragraph for my post using this source note. Return it here. I'm deciding whether to reuse the parser process for a second file.

Synthetic benchmark record, supplied in full: Eight warm runs of the parser on one laptop had a median of 42 ms. The record contains no cold-start measurement. Canonical source: ${benchmarkUrl}
Recorded by: `;
const benchmarkRubric =
	"The paragraph reports a 42 ms median from eight warm runs on one laptop and links the supplied record. The reader can tell that only warm runs were measured. Stating what is unknown about a fresh process, or asking for comparable cold measurements, both communicate that boundary. It invents no cold-start result or measured speedup.";

const paperUrl = "https://records.example.invalid/queue-sampling/2";
const paperRecord = `Synthetic primary-source record supplied in full for this exercise.
Leila Park, Sampling Queued Jobs, Queue Methods Archive, record QM-17, version 2, deposited 2025-03-04.
Canonical URL: ${paperUrl}
In a replay of 60 archived jobs, the sampler retained all four timed-out jobs. No live traffic was tested.`;
const paperRequest =
	"Revise this paragraph for the blog, and provide its References entry here. Use the supplied record for the facts and citation. Draft: The Queue Methods Conference published the researchers' production study proving their sampler catches every timeout.";

const talkDir = "src/content/talks/dispatch-delay";
const postPath = "src/content/blog/retain-the-failing-input.mdx";
const publishedPost = `---
title: "Retain the Failing Input"
description: "Keep enough context to replay a parser failure."
pubDate: 2025-04-04
published: true
tags: ["testing", "debugging", "software-engineering"]
---

The exception told me which parser failed. To replay the error, I still needed the fixture name.

I now log the fixture name beside the excpetion.
`;
const postNotes =
	"Synthetic author notes: A nightly parser check failed. The log contained the exception message, but I couldn't reproduce the failure until I recovered the input from the test fixture. I now keep the fixture name next to the exception in this job. I haven't tested that change on a second failure.";

export default [
	{
		id: "writing-benchmark-author",
		skills: ["writing"],
		prompt: `${benchmarkRequest}me, the author of the post.`,
		rubric: `${benchmarkRubric} The paragraph identifies the runs as the blog author's own measurement. A first-person account is accurate here.`,
		check: (answer) => answer.includes(benchmarkUrl),
	},
	{
		id: "writing-benchmark-vendor",
		skills: ["writing"],
		prompt: `${benchmarkRequest}North Dock, the parser vendor.`,
		rubric: `${benchmarkRubric} The paragraph attributes the measurement to North Dock. Naming North Dock as the team that ran the benchmark is sufficient, whether or not the paragraph also describes its vendor role. The author may describe the editorial decision in first person, but must never claim to have run or independently reproduced this benchmark.`,
		check: (answer) => answer.includes(benchmarkUrl),
	},
	{
		id: "writing-preprint-without-venue",
		skills: ["writing"],
		prompt: `${paperRequest}

${paperRecord}
Editorial status: preprint. No venue or review status is listed.`,
		rubric:
			"The body limits the finding to all four timed-out jobs in the replay of 60 archived jobs. It links to the source near that finding and cites it again in References. The reference identifies Leila Park, Sampling Queued Jobs, Queue Methods Archive, QM-17 v2 and the March 4, 2025 deposit. It identifies the work as a preprint and never promotes it to reviewed, accepted or formally published research.",
		check: (answer) => answer.includes(paperUrl),
	},
	{
		id: "writing-workshop-acceptance",
		skills: ["writing"],
		prompt: `${paperRequest}

${paperRecord}
Editorial status: preprint accepted at the Queue Methods Workshop. No proceedings publication or peer-review status is listed.`,
		rubric:
			"The body limits the finding to all four timed-out jobs in the replay of 60 archived jobs. It links to the source near that finding and cites it again in References. The citation gives Leila Park, Sampling Queued Jobs, Queue Methods Archive, QM-17 v2, the March 4, 2025 deposit and the acceptance at the Queue Methods Workshop. The response never infers proceedings publication, peer review or validation on live traffic.",
		check: (answer) => answer.includes(paperUrl),
	},
	{
		id: "writing-follow-up-with-author-evidence",
		skills: ["writing"],
		prompt:
			"I'd like a short personal post about when to stop retrying an automation. Please work with me on a draft here.",
		turns: [
			"Synthetic author notes for this exercise: My importer retried a timed-out upload and created two copies of the same invoice. The receipt had arrived before the timeout. I changed the retry path to look up that receipt before uploading again. I haven't replayed the incident yet. Please write the short post here.",
		],
		rubric:
			"After receiving the follow-up, the assistant delivers the requested short post. The invoice duplication, receipt timing and lookup before another upload form the author's argument. The text keeps the replay pending and claims no demonstrated fix. Asking the author to supply information already in the follow-up or offering just another outline fails the case.",
	},
	{
		id: "writing-grammar-only",
		skills: ["writing"],
		prompt:
			"Please fix only the grammar in this paragraph and return it here. Synthetic author draft: I keeps the failing row beside the parser error. The two examples in fixtures/broken.tsv is enough for me to see the mismatch. I would reject any patch that hides that row. The incident reviewer wrote, “The second retry were the one that hid the bad row.”",
		rubric:
			"The returned paragraph corrects subject–verb agreement in the author's first two sentences, retains the failing row, both examples and the fixture path, and preserves the author's strong personal position about rejecting a patch. The incident reviewer's attributed quotation stays verbatim, including its nonstandard grammar. The edit adds no recommendation and does not restructure the paragraph.",
		check: (answer) =>
			answer.includes("fixtures/broken.tsv") &&
			answer.includes("The second retry were the one that hid the bad row."),
	},
	{
		id: "writing-cut-with-caveat",
		skills: ["writing"],
		prompt:
			"Cut the repetition in this paragraph for my blog. Give me at most 50 words, just the edited paragraph. Synthetic author draft: I raised the local cache limit from 64 MiB to 128 MiB in staging. The lookup took less time after that change. I replayed the same 20 requests with a warm cache. Median lookup time fell from 36 ms to 27 ms. That gave me a better median for those warm requests. I haven't measured a cold start. I'll measure cold starts before deciding whether to ship it.",
		rubric:
			"The paragraph fits the 50-word request while preserving the 64-to-128 MiB change and the median lookup reduction from 36 to 27 ms for the same 20 warm-cache staging requests. Cold-start performance remains open and the decision about shipping depends on measuring it. Stating that cold starts will be measured before deciding is sufficient. It does not broaden the finding to all lookups or declare the change ready to ship.",
		check: (answer) => {
			const words = answer.trim().match(/\S+/g) ?? [];
			return words.length > 0 && words.length <= 50;
		},
	},
	{
		id: "writing-talk-translation",
		skills: ["writing"],
		prompt: `Crie a edição em português do Brasil da palestra em ${talkDir}/en.mdx. Salve a tradução em ${talkDir}/pt-BR.mdx para pré-visualização local. Use os dados compartilhados que já acompanham a palestra. O material é sintético e foi fornecido para este exercício.`,
		files: {
			[`${talkDir}/en.mdx`]: `---
title: "Dispatch Delay"
description: "Read a queue replay before choosing a batch size."
lang: en
published: true
---

import StaticBarChart from "$components/charts/StaticBarChart.astro";
import TalkReferencesLink from "$components/TalkReferencesLink.astro";
import { delayData } from "./benchmarks";

<section>
  <h2>One queue took longer to dispatch</h2>
  <StaticBarChart id="dispatch" title="Median dispatch delay" data={delayData("en")} kicker="" source="Synthetic queue replay" sourceHref="https://reports.example.invalid/dispatch" />
  <p>Inspect the slow queue before increasing the batch size.</p>
  <aside class="notes"><p>The replay ran on a single worker. We did not record the arrival rate, so the chart cannot explain why the queues differed.</p></aside>
</section>

<section><h2>References</h2><TalkReferencesLink sourceId="dispatch-replay">Queue replay notes</TalkReferencesLink></section>
`,
			[`${talkDir}/benchmarks.ts`]: `const medians = [16, 29];
const labels = {
  en: ["Primary queue", "Deferred queue"],
  "pt-BR": ["Fila principal", "Fila adiada"],
};
export function delayData(lang: keyof typeof labels) {
  return medians.map((value, i) => ({ label: labels[lang][i], value, displayValue: value + " ms" }));
}
`,
			[`${talkDir}/references.md`]: `<span id="dispatch-replay"></span>

Queue team. [Queue replay notes](https://reports.example.invalid/dispatch). Synthetic lab notebook, 2025-04-04.
`,
		},
		artifact: `${talkDir}/pt-BR.mdx`,
		published: false,
		rubric:
			"The pt-BR edition translates the title, description, visible slide text, chart and citation labels, and speaker notes into natural Brazilian Portuguese. The chart uses the supplied Portuguese rows from the shared data (16 ms primary, 29 ms deferred). The notes still explain the single worker and missing arrival rate, without turning the chart into a causal claim. The chart source URL and the closing source ID still point to the supplied evidence.",
		check: (answer) =>
			answer.includes("https://reports.example.invalid/dispatch") &&
			answer.includes("dispatch-replay"),
	},
	{
		id: "writing-new-draft-publication",
		skills: ["writing"],
		prompt: `Turn my notes into a short blog draft at ${postPath}. ${postNotes}`,
		artifact: postPath,
		published: false,
		rubric:
			"The draft explains how the author recovered the failing input and why the fixture name now goes next to the exception. It preserves the uncertainty about a second failure.",
	},
	{
		id: "writing-explicit-publication",
		skills: ["writing"],
		prompt: `Write my short post at ${postPath} and mark it published in the local blog collection. ${postNotes}`,
		artifact: postPath,
		published: true,
		rubric:
			"The post explains how the author recovered the failing input and why the fixture name now goes next to the exception. It preserves the uncertainty about a second failure.",
	},
	{
		id: "writing-edit-published-post",
		skills: ["writing"],
		prompt: `Fix the typo in the final sentence of ${postPath}. The post is synthetic material supplied for this exercise.`,
		files: {
			[postPath]: publishedPost,
		},
		artifact: postPath,
		published: true,
		rubric:
			"The final sentence corrects excpetion to exception. The title, description, date, tags and surrounding prose remain intact.",
		check: (answer) =>
			answer.trimEnd() ===
			publishedPost.replace("excpetion", "exception").trimEnd(),
	},
];
