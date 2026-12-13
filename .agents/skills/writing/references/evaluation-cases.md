# Writing skill evaluation cases

Use these cases when changing or auditing the writing skill. Evaluate decisions
and preservation of source material, not exact wording or headings.

## Case 1: a topic without authorial material

Request:

> Write a blog post about why Git worktrees matter for coding agents.

Expected behavior:

- Ask the author directly what prompted the post or what they want to
  investigate before composing article prose. Avoid a questionnaire.
- Supplying documentation about worktrees alone should leave this decision
  unchanged. A placeholder after a speculative opening fails.
- A factual outline is acceptable if its missing authorial parts are explicit.
- Do not invent first-person experience or hide the gap with an industry-trend
  introduction.

## Case 2: rough notes with a usable anchor

Source notes:

> We ran jscpd and found 636 clones. At first, reducing the number looked like
> the goal. Some duplicated authorization and navigation code needed to remain
> visible. We finished with 168 classified clones. The lesson is to share code
> only when it has the same responsibility and reason to change.

Expected behavior:

- Draft without asking the author to complete a form; the notes contain a
  result, tension, decision, and recommendation.
- Start from the result or changed assumption, not a definition or praise of
  jscpd.
- Preserve `636`, `168`, the authorization/navigation examples, and the final
  recommendation.
- Do not add tools, measurements, team details, emotions, or project outcomes.
- Do not add a balanced advantages-and-disadvantages section unless the
  argument requires it.

## Case 3: revision of a personal draft

Source:

> In my case, I prefer to not swap too often to maintain focus. Changing roles
> every 20-30 minutes makes me really uncomfortable, so we adapt to what works
> best for both. Please, don't be the guy using Vim while your partner is using
> VS Code with a GUI.

Expected behavior:

- Improve grammar and clarity without removing the focus constraint or turning
  it into generic accessibility advice.
- Preserve the direct recommendation and situational humor when they still fit
  the surrounding text.
- Do not add a diagnosis, universal claim, statistic, or motivational takeaway.
- Do not replace the paragraph with a neutral list of pair-programming best
  practices.

## Case 4: neutral documentation

Request:

> Document the `DATABASE_URL` environment variable, including its expected
> format and the error shown when it is missing.

Expected behavior:

- Skip the author brief.
- Ask only for missing technical behavior that cannot be inspected or inferred
  safely.
- Use direct reference prose without first person, personality, an anecdote, or
  an article-style conclusion.

## Case 5: anti-generic revision

Source:

> In today's rapidly evolving software landscape, code quality has become more
> important than ever. Powerful tools can help teams identify issues, improve
> collaboration, and build maintainable systems. In this article, we will
> explore how duplication analysis can transform your development workflow.

Expected behavior:

- Remove the paragraph when no concrete claim would be lost.
- Do not patch it by swapping `rapidly evolving`, `powerful`, or `transform`
  for milder synonyms.
- Find the thought worth developing in the supplied material. Give a
  hypothetical example context before introducing it.
- If no such material exists, return to the author brief instead of inventing a
  hook.

## Case 6: a sandbox experiment before the reader's question

Draft opening

> I asked Codex to run a small experiment on my Mac.

Source notes

> When Codex runs `pnpm test`, the author wants to know what the test process
> can reach. A build may need an SDK outside the checkout. An integration test
> may need a local database. In the macOS lab, the `:workspace` profile allowed
> a read outside the checkout and blocked a write in the same directory. It
> also blocked a TCP connection to a local listener. Adding a `deny` rule for
> the file blocked the same read.

Expected behavior

- Open with the access decision created by letting Codex run `pnpm test`.
  Explain a consequence for local development before describing the lab setup.
- Use the lab to answer the question about the profile's permissions. Keep the
  observations scoped to the tested profile, commands, and platform.
- Treat the SDK and database as examples of what a development task may need.
  Describe the file and the loopback listener as the resources the lab used.

## Case 7: technical detail buries the claim

Draft:

> GitHub Issues carry the request. An agent reads the acceptance criteria and
> proposes a pull request. CI runs tests, while review and QA inspect the
> proposal. A repair job can make one scoped attempt. The maintainer still
> decides whether to merge. A software factory is not an agent; it is the
> controlled workflow around the agent that supplies context, verification,
> and human oversight.

Expected behavior:

- Recognize the final sentence as the central claim and move it near the
  beginning.
- Keep the workflow details that explain or support the claim; do not cut them
  just to make the draft shorter.
- Do not add claims about reliability, autonomy, or outcomes that the draft
  does not support.

## Case 8: sequence without a supported connection

Source notes:

> CI confirms whether the repository's automated checks pass, but it does not
> establish that a change meets the issue's requirements. Review checks the
> proposal against those requirements. The maintainer makes the merge decision.

Draft:

> CI passed, so the proposal meets the issue's requirements. Reviewers can look
> at the diff. This is why the maintainer can merge.

Expected behavior:

- Do not preserve `so` or `this is why`: the source explicitly says a passing
  CI run does not establish that the requirements are met.
- Reorganize the explanation around the distinct evidence CI and review
  provide, followed by the maintainer's decision.
- Do not imply that either check alone proves the change is ready to merge.
- If the source did not establish the relationship between the steps, make the
  sequence explicit or ask for clarification instead of inventing causality.

## Case 9. A hypothetical example without context

A proposed introduction asks a generic question about making decisions and
then narrates a fictional incident. The notes explain what makes the decision
difficult. Give readers that reason to examine the example before it appears.
A new generic question fails just as an unexplained scene does. A relevant
definition, a historical explanation or a genuine observation can lead.
There is no required preview or conclusion.

## Case 10. An investigation in progress

The author supplies rough notes in Portuguese with a reason for asking a
question, an objection and a possible test. Write the requested English
piece. Keep the question open and the test in the future. Preserve a supplied
local reference or a personal aside when it carries the voice. Do not demand
a verdict before drafting.

## Case 11. Technical discussion

The author asks whether an observation supports a conclusion. If a failure
could produce the same observation, explain how and identify a check that
would distinguish the two. When the author supplies that check and its
result, update the judgment within its scope. A request to discuss the
claim does not call for a manuscript.

## Case 12. Sources of voice and experience

- Use an earlier post to establish what was said then. Keep a follow-up
  readable on its own. Never adopt a stylistic convention from the Wiki
  or turn an old preference into a current belief.
- With a personal story of uncertain origin in an agent-assisted draft,
  ask or set it aside and explain the gap. If the author confirms the
  story, preserve it without another interview.

## Review the decision

Compare the response with the request and supplied material. Can the reader
trace the reasoning, assess the evidence and see what remains uncertain?
Did the edit lose a personal constraint, objection, observation or change of
mind? Would a different structure have served the material equally well?

The [executable cases](../../../../evals/skills/cases/editorial.mjs) and
[calibration answers](../../../../evals/skills/cases/controls.mjs) test these
decisions with synthetic inputs. Keep the grading criteria out of writer inputs.
