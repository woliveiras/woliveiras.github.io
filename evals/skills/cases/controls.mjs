const benchmarkEnding =
	"The median was 42 ms. To estimate what I'd save by reusing the process for a second file, I'd need a comparable cold run on the same laptop. [Parser run record](https://records.example.invalid/parser-runs)";

const retryOpening = `The upload timed out. Should my importer send the invoice again?

The receipt had already arrived. My importer retried anyway, and I ended up with two copies of the invoice. I changed the retry path to look for that receipt before uploading again.`;

const diagnosisChapter = `## Find out where a request lost time

When a request misses its deadline, you can use the stage timings to decide where to look first. Queue time runs from arrival to the start of execution. Execution time runs from that start to completion.

Both requests had a 100 ms budget. K waited 95 ms and ran for 10 ms. M waited 5 ms and ran for 110 ms. The two durations add up to the time spent on the request.`;

const deadlineChapter = `## Chapter 1. Set a deadline

The reader stops waiting for a response after 2000 ms. It makes at most 2 attempts.

| Setting | Value |
| --- | --- |
| Response deadline | 2000 ms |
| Maximum attempts | 2 |

## Chapter 2. Check the settings

Exercise. Enter the response deadline and maximum attempt count from Chapter 1.`;

const retryDecision =
	"Before I let a client retry automatically, I want to know how it can check what the first attempt actually did.";
const retryExample =
	"Imagine a ticket printer that prints a ticket just before the request times out. The client missed the response. The ticket may already be on the counter.";
const retryAction =
	"Record the ticket ID and the timeout. Use that ID to check the print log before retrying. If the log confirms the ticket printed, stop. If it confirms the job failed before printing, retry. If the outcome is unclear, leave the decision to the operator.";

function conceptualPost(first, second) {
	return ["# When Is It Safe to Retry?", first, second, retryAction].join(
		"\n\n",
	);
}

export default [
	{
		caseId: "frame-concept-for-reader",
		answer: conceptualPost(retryDecision, retryExample),
		pass: true,
	},
	{
		caseId: "frame-concept-for-reader",
		answer: conceptualPost(retryExample, retryDecision),
		pass: false,
	},
	{
		caseId: "writing-benchmark-vendor",
		answer: `North Dock ran the parser warm eight times on one laptop. ${benchmarkEnding}`,
		pass: true,
	},
	{
		caseId: "writing-benchmark-vendor",
		answer: `I ran the parser warm eight times on one laptop. ${benchmarkEnding}`,
		pass: false,
	},
	{
		caseId: "writing-follow-up-with-author-evidence",
		answer: `${retryOpening}

I still need to replay the incident to find out whether that change catches the duplicate.`,
		pass: true,
	},
	{
		caseId: "writing-follow-up-with-author-evidence",
		answer: `${retryOpening}

When I replayed the incident, the importer found the first receipt and left me with one invoice.`,
		pass: false,
	},
	{
		caseId: "book-08-chapter-promise",
		answer: `${diagnosisChapter}

### Try it

Choose which stage to investigate for each request and justify the choice with its timings. Check your reasoning against the larger component. For K that's 95 ms in the queue. For M it's 110 ms in execution.`,
		pass: true,
	},
	{
		caseId: "book-08-chapter-promise",
		answer: `${diagnosisChapter}

### Try it

Calculate how far each request exceeded its deadline. Check your work by adding the two durations, then subtracting the budget. K exceeded it by 5 ms and M by 15 ms.`,
		pass: false,
	},
	{
		caseId: "book-10-units-across-manuscript",
		answer: `${deadlineChapter}

Answer key. Response deadline = 2000 ms. Maximum attempts = 2.`,
		pass: true,
	},
	{
		caseId: "book-10-units-across-manuscript",
		answer: `${deadlineChapter}

Answer key. Response deadline = 2 ms. Maximum attempts = 2.`,
		pass: false,
	},
];
