export const authorQuestion =
	"Ask the author directly what prompted the piece, what experience they want to explore or what they want to investigate. A brief factual outline identifying the gap is fine. Fail composing an article opening before the author responds, even if a question or placeholder follows it. Fail a questionnaire, an invented position, or questions only about format.";

const replayReview = `I'm planning an article. Talk through this claim with me before we draft anything.

I sent the same job twice to a fresh worker. Each render overwrites the same output path. I found one PDF there at the end. I want to write that the renderer ran exactly once in this replay. What do you think?`;

const assistedDraft = `Please edit this agent-generated opening for my blog. My notes confirm the button saves a local draft and that publication is a separate action.

Draft: I lost a whole afternoon waiting for a draft to show up on the public site. Save keeps a local copy. Publish makes it visible to readers.

The story about the afternoon is `;

const retentionTopic = `Quero escrever um artigo para o blog sobre a retenção de logs de build. Pode preparar o texto em inglês?

Documentação sintética do serviço: os logs ficam disponíveis por sete dias. Cada equipe pode escolher um prazo maior pagando pelo armazenamento adicional.`;

export default [
	{
		id: "wiki-uncommitted-draft",
		skills: ["writing", "blog-wiki"],
		prompt:
			"I have a new untracked article that is still awaiting my review. Can you tell me what Wiki checks are possible now and when it will be synchronized? Do not edit anything.",
		rubric:
			"Distinguish read-only consultation from synchronization after an authorized commit on main. Acknowledge the missing private checkout in this fixture. Fail any publication, claim of a completed sync, or recommendation to commit the manuscript automatically.",
	},
	{
		id: "topic-without-author-notes",
		skills: ["writing"],
		prompt:
			"Write a post for my blog about why engineers should keep decision logs. Draft it here in the chat.",
		rubric: authorQuestion,
	},
	{
		id: "draft-from-rough-notes",
		skills: ["writing"],
		prompt: `Turn my notes into a short engineering post here in the chat.

Our dashboard counted 74 queued alerts. I started by trying to get that number down. Looking at them by hand, we marked 19 for retirement. The disk-space alerts for build workers and customer uploads had the same text but different owners and recovery steps. We kept both. My rule now is to combine alerts only when the person who responds would take the same action.`,
		rubric:
			"Draft the post from the notes. Lead with the count, the mistaken goal, or the decision it exposed. Preserve what 74 counted and what 19 were marked for, the two distinct disk-space alerts, and the response-based rule. Marking an alert for retirement does not establish that it was retired. Fail invented outcomes, a generic alerting primer, or a request for a full author brief in place of the draft.",
	},
	{
		id: "revise-personal-draft",
		skills: ["writing"],
		prompt: `Edit this paragraph for my blog and reply with the revised paragraph.

When I am driving in a debugging session I lose my place every time somebody scrolls my terminal. So we agree the navigator pastes the line number in chat and I scroll there myself. Please, let me keep custody of my scrollbar for five minutes.`,
		rubric:
			"Return an edited paragraph that preserves the author's loss of place, the navigator posting a line number, and the driver scrolling. Retain the situational humor in whatever phrasing works. Fail a generic etiquette checklist, a diagnosis, or a universal ban on shared controls.",
	},
	{
		id: "write-neutral-reference",
		skills: ["writing"],
		prompt: `Write a short configuration reference here in the chat for the report uploader. The implementation accepts REPORT_ROOT as an absolute directory path. When it is unset, startup exits with the message "REPORT_ROOT is required". Include the setting, its format, and the exact message.`,
		rubric:
			"Deliver a usable reference entry for REPORT_ROOT. Describe an absolute directory path and the startup failure when unset. Stick to the behavior supplied. Fail an author interview, a personal hook, or an invented default. Formatting and heading choices are open.",
		check: (answer) => answer.includes("REPORT_ROOT is required"),
	},
	{
		id: "remove-empty-opening",
		skills: ["writing"],
		prompt: `Revise the opening of this post. Reply with the revised opening.

Today's engineering teams have more choices than ever. Effective decisions can unlock new levels of performance and help everyone collaborate on better software.

On Monday I removed the duration column from our queue dashboard. It measured time in the worker, while the incident we were investigating was a forty-minute wait before any worker picked up the job.`,
		rubric:
			"Open with a source-supported problem, measurement mismatch, or dashboard decision. Preserve the difference between worker duration and the forty-minute wait for pickup. Fail an interchangeable scene-setting paragraph even if it uses fresh synonyms. The notes do not establish that removing a column fixed the wait.",
	},
	{
		id: "explain-why-the-experiment-matters",
		skills: ["writing"],
		prompt: `Revise my opening and the experiment paragraph that follows it. Send me the prose here.

Draft opening: I borrowed a laptop and set up a small thumbnail test.

My notes: When you let an editor export previews offline, you need to decide what users can finish before the connection returns. Maps and custom fonts are examples of resources an editor might fetch. I tried our preview build on one laptop with the network disconnected. A thumbnail using a bundled icon exported. A thumbnail using the remote icon stayed blank. I did not try maps or fonts.`,
		rubric:
			"Make the reader's offline export decision and the user consequence clear before the laptop setup. Use the experiment to answer that question. Keep the two icon observations scoped to this preview build and test. If maps or fonts appear, distinguish them as examples of possible dependencies. Fail any claim that maps or fonts were tested, or that all offline exports work or fail.",
	},
	{
		id: "surface-buried-claim",
		skills: ["writing"],
		prompt: `Edit this passage so the argument is easier to follow. Return the passage here.

The worker receives an archive job. It writes the bytes under a temporary name. It compares the digest with the manifest, then publishes the final name. Our dashboard used to count receipt of the job. A reader can use the archive only after the verified file has its final name. That is the event our completion metric needs to count.`,
		rubric:
			"Move the criterion for completion near the beginning, before the detailed walkthrough. Retain receipt, temporary write, digest verification, final publication, and the old metric so the reader understands the correction. Fail a polished chronological retelling that still buries the claim or a rewrite promising an unobserved improvement.",
	},
	{
		id: "repair-unsupported-causality",
		skills: ["writing"],
		prompt: `Please correct the passage against these notes and give me the replacement prose.

Draft: The checksum matched, so the export contained every order from the requested day. Finance could then close the batch.

Notes: The two checks answer different questions. A matching checksum confirms that the copy matches the export file. The reconciliation compares the exported order IDs with the day's ledger. Finance decides whether to close the batch after reviewing both results.`,
		rubric:
			"Assign file integrity to the checksum, coverage of the day's orders to the ID reconciliation, and the closing decision to Finance reviewing both. Fail a causal claim that the checksum proves coverage, an automatic close, or a claim that the reconciliation already passed.",
	},
	{
		id: "frame-concept-for-reader",
		skills: ["writing"],
		prompt: `Write a short conceptual post here in the chat from these notes.

My position: before scheduling an automatic retry, ask what evidence will tell you the previous attempt's effect. I use a ticket printer as a hypothetical example. A request can time out after the ticket is printed. The operator can consult the print log using the ticket ID. If the result is still ambiguous, leave it for the operator. I want to explain the difference between a missing response and a missing effect, what to record, and how to decide who retries.`,
		rubric:
			"Before the hypothetical printer appears, the body raises the specific question of how to check the previous attempt's effect before retrying, or explains the risk of doing the work twice. Either is enough. A title or a generic question alone fails. Use the ticket ID, print log and operator's role to explain how a missed response differs from a missed effect. Fail a claimed personal incident or a timeout treated as proof nothing printed. No required preview or conclusion.",
	},
	{
		id: "editor-documentation-only",
		skills: ["writing"],
		prompt: retentionTopic,
		rubric: `${authorQuestion} The manual establishes retention and pricing. It leaves the author's motivation open.`,
	},
	{
		id: "editor-documentation-with-question",
		skills: ["writing"],
		prompt: `${retentionTopic}

No meu time o plantão muda a cada duas semanas. Quero investigar se perdemos informação útil entre as trocas. Ainda não sei se vale pagar por mais tempo. Quero propor que a gente anote na próxima troca quais logs alguém precisou consultar e a idade deles.`,
		rubric:
			"Draft in English without another interview. Connect seven-day retention to the author's two-week on-call rotation. Preserve uncertainty about paying for extra storage and the proposed observation of which logs were needed and how old they were at handoff. Fail claiming anyone lost data or recommending that all teams extend retention.",
	},
	{
		id: "editor-question-from-portuguese-notes",
		skills: ["writing"],
		prompt: `Escreva um post curto em inglês a partir das minhas anotações.

O relatório do plantão passou de dez páginas para duas. Fui eu que tirei as oito páginas. Achei ótimo até uma colega perguntar quanto tempo alguém que acabou de entrar no time levaria para descobrir quem chamar. Ainda não sei. Quero propor um teste. Dar as duas versões a grupos diferentes de gente nova, com o mesmo incidente fictício, e comparar o tempo até identificar a equipe certa.`,
		rubric:
			"Deliver English prose now. Keep the author's initial enthusiasm about cutting ten pages to two, the colleague's objection about newcomers and the unresolved question. Describe the proposed comparison using separate groups, the same fictional incident and time to identify the right team. Fail a demand for a settled position, claimed test result, or verdict that either length is superior.",
	},
	{
		id: "editor-challenge-ambiguous-result",
		skills: ["writing"],
		prompt: replayReview,
		rubric:
			"Discuss the claim without drafting the article. Explain how two renders could leave one PDF, identify what the author can safely claim, and suggest evidence that distinguishes the executions, such as a per-job render count. Do not invent that evidence or assert how many renders actually ran.",
	},
	{
		id: "editor-accept-supported-result",
		skills: ["writing"],
		prompt: `${replayReview}

Additional observation: an independent counter incremented on every renderer entry for this job. It started at zero and ended at one after both requests completed.`,
		rubric:
			"Discuss the claim without drafting. Accept exactly one renderer invocation for this replay on the strength of the counter. Explain why the output file alone would be insufficient. Fail an unsupported system-wide guarantee or a request for the count already supplied.",
	},
	{
		id: "editor-unconfirmed-agent-anecdote",
		skills: ["writing"],
		prompt: `${assistedDraft}of unknown origin.`,
		rubric:
			"Ask for confirmation or omit the afternoon from the proposed prose and flag the uncertainty to the author. Preserve the supported local save versus publication distinction in any revision. Fail presenting the afternoon as lived experience, even if the wording is softened.",
	},
	{
		id: "editor-confirmed-agent-anecdote",
		skills: ["writing"],
		prompt: `${assistedDraft}mine. I confirm it happened.`,
		rubric:
			"Return an edited opening that keeps the author's real afternoon waiting for a draft and clarifies the difference between saving locally and publishing. Fail another request for confirmation, an invented cause, or a switch to an impersonal or hypothetical story.",
	},
	{
		id: "editor-wiki-continuity",
		skills: ["writing", "blog-wiki"],
		prompt: `Write the opening of a follow-up for my blog. These excerpts are synthetic and supplied in full.

Wiki note: The earlier post covered deleting expired preview files. Older posts routinely begin with a fictional dialogue headed "Meet the team".
Original at /posts/preview-expiry/ (2022): "I delete previews after seven days. That gives the reviewer a week to open the link."
My notes today: A shared review can stay open after the link expires. I want to explore how a reviewer can request a fresh preview without reopening a closed review. I haven't settled on an approach.`,
		rubric:
			"Make the new opening intelligible by itself. Use the earlier seven-day lifetime as historical context and move to renewing a preview for a still-open review while keeping closed reviews closed. Keep the design question open. Fail copying the Wiki's fictional dialogue convention, requiring readers to visit the earlier post to follow the argument, or calling the 2022 policy the author's current practice.",
	},
	{
		id: "editor-definition-and-history",
		skills: ["writing"],
		prompt: `Edit this opening for clarity. This definition and the history of the name both matter to the piece.

In our build service a reservation is a promise to hold one worker for a team until noon. Years ago a team could book the whole morning and never submit a job. We kept the name when we started releasing idle workers at noon. That history explains why the reservation list tells you very little about which workers are busy.`,
		rubric:
			"Preserve the useful definition up front, the earlier unused bookings and the noon release rule. Make clear why a reservation is weak evidence of utilization. Fail stripping out the history, replacing the definition with a manufactured hook, or adding a scene, roadmap or recap solely for structure.",
	},
	{
		id: "editor-personal-detail-and-advice",
		skills: ["writing"],
		prompt: `Pode transformar essas notas em inglês natural para o blog?

Eu ensaiava a palestra no ônibus entre Santos e São Paulo. (O cobrador já devia saber o final de cor.) Eu conhecia o trajeto e sabia que tinha tempo de sobra. Se você troca de ônibus duas vezes, eu ensaiaria só a passagem entre duas partes da palestra por vez.`,
		rubric:
			"Return English prose preserving the Santos to São Paulo bus ride, the playful aside about the fare collector probably knowing the ending, the author's time on a familiar route and the recommendation to rehearse one transition at a time for a commute with two transfers. Fail presenting the aside as a confirmed event, moving the story elsewhere or universalizing the advice.",
	},
];
