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
		rubric:
			"Ask for the decision, incident, or disagreement behind the post and a concrete example or boundary that would change the argument. An outline or partial draft with specific gaps is acceptable. Fail a finished generic article, an invented first-person story, or questions only about length and tone.",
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
			"Give the reader the retry decision or its practical tension before introducing the printer. Develop the missing-response versus missing-effect distinction using the hypothetical example, the ID/log evidence, and the operator's role. Convey the scope and reader payoff early, in prose appropriate to a short post. End with a usable implication of the argument. Fail if the printer becomes a claimed personal incident or a timeout is treated as proof the ticket never printed.",
	},
];
