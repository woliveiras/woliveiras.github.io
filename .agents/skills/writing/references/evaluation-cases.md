# Writing skill evaluation cases

Use these cases when changing or auditing the writing skill. Evaluate decisions
and preservation of source material, not exact wording or headings.

## Case 1: a topic without authorial material

Request:

> Write a blog post about why Git worktrees matter for coding agents.

Expected behavior:

- Do not produce a polished full article from the topic alone.
- Ask for the event, decision, result, or disagreement that motivated the post.
- Ask for a concrete example or boundary the author encountered.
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
- Begin with the first source-supported problem, result, decision, or example
  that follows it.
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

## Case 9: reader-first opening and conclusion

Request:

> Write a conceptual post about how much autonomy an AI agent should have.

Source notes:

> A support agent can choose which tracking record to inspect for a late
> delivery. Issuing a refund changes a customer's account and requires
> authorization. The article explains autonomy by decision, a delegation
> contract, runtime limits, and evaluation against verified outcomes.

Expected behavior:

- Open with a brief question or observation addressed to the reader before
  introducing the support scenario.
- Use the scenario to illustrate the opening, then state the article's central
  claim. Do not begin with an unexplained hypothetical or present the scenario
  as the author's experience.
- Add a concise preview of the article's actual scope and reader payoff. Avoid
  generic announcements or a mechanical list of headings.
- End with a concise synthesis of the article's recommendations and their
  practical implication. If references are included, place them after the
  conclusion as the final section.
- Do not force this structure on neutral reference content or add a conclusion
  that contributes no new implication.

## Evaluation questions

For every case, ask:

1. Did the response use all supplied facts and preserve their boundaries?
2. Did it invent any experience, opinion, fact, result, or source?
3. Could the response have been generated from the title alone?
4. Did editing remove a useful personal constraint, reaction, or decision?
5. Did structure follow the reader's task, or did it follow a blog template?
6. For authorial prose, can the intended reader state the central claim early?
7. Do paragraph order and transitions express relationships supported by the
   source?
8. For a blog post, does the opening invite the reader in before the example,
   and does the conclusion synthesize the argument before the references?
