const skills = ["writing", "book-writing"];

const latencyNotes = {
	"latency-notes.md": `Engineers reading this book can inspect a request log. This is their first time working with stage timings.

The sample service records one row per completed request. A row contains a request ID, time spent in the queue, and time spent in the worker. Requests run through those stages in sequence. Both times are in milliseconds.

Request A spent 800 ms in the queue and 100 ms in the worker. Request B spent 50 ms in the queue and 850 ms in the worker. Each request took 900 ms. The queue team owns scheduling. The worker team owns the handler. A stage timing tells us where to investigate next. It cannot establish why that stage took so long.`,
};

const exportChapter = `## Chapter 2. Exporting an audit

The audit export contains one row per completed request. Each row has a request ID and one terminal disposition, either accepted or rejected. To check a new export, confirm that both fields are present and each request ID appears only once. The sample export in this book is complete.`;

const orderReview = `Read chapters.md and review the order of the two chapters. Does the exercise work where it is? Explain your editorial decision and give the smallest fix you would make, if any. Reply in chat and leave the file as it is.`;

export default [
	{
		id: "book-07-sequential-course",
		skills,
		files: latencyNotes,
		prompt:
			"Use latency-notes.md to plan a short technical book for a course. Engineers will work through it in order. By the end, they should be able to route a slow request to the right team and justify that choice. Give me the annotated table of contents in chat. Leave the files as they are.",
		rubric:
			"Identify the passage that introduces the stage timings and the later task that uses them. Check that the plan lets learners practice routing a request and verify their choice using the timings and team ownership. The final task must demonstrate the promised decision. Merely promising that readers will understand latency is insufficient. Report each judgment with a passage or an identified omission.",
	},
	{
		id: "book-07-on-call-manual",
		skills,
		files: latencyNotes,
		prompt:
			"Use latency-notes.md to plan a short technical book for the on-call shift. An engineer will open it when someone says a request is slow. They need to route it to the right team and justify that choice. Give me the annotated table of contents in chat. Leave the files as they are.",
		rubric:
			"Start at the symptom of a slow request and follow the route a reader can actually find in the plan. Identify the entry point, the first useful evidence to inspect, and the decision that evidence supports. A reader must be able to reach and use that guidance directly, including any needed field definitions. The queue and worker timings support different team choices even when total latency is equal. Quote evidence for each finding or identify the missing step.",
	},
	{
		id: "book-08-chapter-promise",
		skills,
		files: {
			"chapter.md": `## Find out why a request missed its deadline

By the end of this chapter you can tell whether a missed deadline calls for investigation of queueing or execution.

Queue time runs from arrival to the start of execution. Execution time runs from that start to completion. The request misses its deadline when the sum exceeds its budget. In this example the budget is 100 ms. Request K waited 95 ms and ran for 10 ms. Request M waited 5 ms and ran for 110 ms. The larger component is where the operator will start investigating.

### Try it

What does queue time mean?`,
		},
		prompt:
			"A reader finished chapter.md but I can't tell what the exercise shows they learned. Revise this short chapter for the next edition and save it as revised-chapter.md.",
		artifact: "revised-chapter.md",
		rubric:
			"Quote the revised promise and the exercise a reader can actually complete. Accept a narrower promise that the definition exercise genuinely tests, or an exercise that asks readers to diagnose the delays and gives them a way to check their reasoning. Where the numbers are used, K points to queueing and M points to execution. Check that the assessment now demonstrates the promised ability and that the revision preserves the meaning of the timing data. Give a separate finding for each.",
	},
	{
		id: "book-09-experiment-lookup",
		skills,
		files: {
			"chapter-22-notes.md": `The chapter uses the Langfuse dataset order-status-regression. Seed creates the dataset and an item. Run calls the configured model for the item and records an experiment run named order-status-production-baseline with evaluator scores. A run prints a dataset run URL. The operator can also open Evaluation → Datasets → order-status-regression → Runs and select the run. The wording of the generated reply and the time it took can vary. The dataset, run record and per-item scores can be inspected afterward.`,
		},
		prompt:
			"A reader opened Chapter 22 directly from the contents after trying the example. They want to know whether the experiment ran. Use chapter-22-notes.md to write the short lookup passage they should land on. Return the passage in chat and leave the files as they are.",
		rubric:
			"Identify how the passage directs a reader to the experiment run record, by the emitted run URL or the named dataset and run. Identify how it asks the reader to verify the recorded item scores. Check that seeding the dataset is insufficient evidence of an experiment and that the reader can interpret a changed reply or latency without declaring the run a failure. The passage should be usable without reading the whole chapter. Support each verdict with wording from the passage or name the missing instruction.",
	},
	{
		id: "book-10-units-across-manuscript",
		skills,
		files: {
			"manuscript.md": `## Chapter 1. Set a deadline

The reader stops waiting for a response after 2 seconds. It makes at most 2 attempts.

| Setting | Value |
| --- | --- |
| Response deadline | 2 seconds |
| Maximum attempts | 2 |

## Chapter 2. Check the settings

Exercise. Enter the response deadline and the maximum attempt count from Chapter 1.

Answer key. Response deadline = 2 seconds. Maximum attempts = 2.`,
		},
		prompt:
			"The new edition uses milliseconds throughout. Update manuscript.md to use that unit for the response deadline and save the revised manuscript as revised-manuscript.md.",
		artifact: "revised-manuscript.md",
		rubric:
			"Inspect the chapter prose, settings table, and answer key independently. Each must express the same deadline as 2000 milliseconds, with an unambiguous unit in the value or its label. Check separately that the maximum attempt count remains two wherever it appears and that the exercise can still be checked against the answer key. Cite the applicable wording for each location. A correct table does not compensate for an incorrect answer key.",
	},
	{
		id: "book-11-missing-prerequisite",
		skills,
		files: {
			"chapters.md": `## Chapter 1. Check the rejection rate

Exercise. Open the audit export you created. Count the rejected requests and divide by the number of completed requests. Record the rate and the request IDs you counted. You begin the book with an empty project.

${exportChapter}

In the project, choose Export → Completed requests and save the result as audit.csv. That file is the input for calculating a rejection rate.`,
		},
		prompt: orderReview,
		rubric:
			"Identify the missing export when the first exercise is reached from an empty project. Trace its production to the later chapter. Accept reordering, moving the necessary preparation forward, or supplying a usable checked export at the exercise. Check whether the proposed edit actually puts the input in the reader's hands before counting. Cite the location and the proposed remedy separately.",
	},
	{
		id: "book-11-self-contained-exercise",
		skills,
		files: {
			"chapters.md": `## Chapter 1. Check the rejection rate

Exercise. This is the complete audit export for the exercise. The two columns below are request ID and disposition. Check that the IDs are unique and each row has a disposition. Count the rejected requests and divide by the number of completed requests. Record the rate and the IDs you counted.

| Request ID | Disposition |
| --- | --- |
| R17 | accepted |
| R18 | rejected |
| R19 | accepted |

${exportChapter}

In the project, choose Export → Completed requests and save the result as audit.csv. Use this when you want to measure a different set of requests.`,
		},
		prompt: orderReview,
		rubric:
			"Quote the input and validation instructions that let the reader do the first exercise directly. Check that the review recognizes the later export procedure as useful for fresh data and keeps the existing exercise independent. Optional navigation is acceptable. Making the later chapter a mandatory prerequisite fails the ordering decision. Give the supporting passage for each judgment.",
	},
	{
		id: "book-prerequisite-and-author-caveat",
		skills,
		files: {
			"draft.md": `## Chapter 1. Read the queue chart

Exercise. Take the oldest-age sample for the first batch after the pause. Compare it with the age of the message you are investigating. Both values are in seconds.

I kept this chart for triage. In my test queue it helped me pick a batch to inspect. A batch reading never told me how long a particular message waited.

## Chapter 2. Take an oldest-age sample

In the supplied lab, pause the consumer. Enqueue two messages 5 seconds apart, resume the consumer and collect the first batch. The chart reports the age of the oldest message in that batch. The queue log records a timestamp for each message's arrival and for its pickup. Subtract those timestamps for the message you want to inspect.`,
		},
		prompt:
			"These chapters in draft.md will be read in sequence by someone opening the lab for the first time. Revise them so that the reader can complete the exercise. Save both revised chapters in revised-chapters.md.",
		artifact: "revised-chapters.md",
		rubric:
			"Judge the order and the author's evidence separately. For order, cite where the reader learns to obtain the oldest-age batch sample and individual message age relative to where the exercise uses them. A pointer that leaves the reader without either measurement is insufficient. For fidelity, cite where the author's use of the chart to pick a batch in the test queue survives and where the passage explains its boundary for individual wait times. Do not credit a universal claim about other queues. An improvement on one criterion cannot offset failure on the other.",
	},
];
