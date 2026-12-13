---
name: writing
description: "Plan, draft, revise, humanize, or review any prose for this repository in its established authorial voice. Use for blog posts, series, documentation, pages, UI copy, descriptions, announcements, and other written text. Apply the house voice by default unless the user explicitly requests a different voice. Do not use for code-only changes or text attributed to another author."
---

# Writing

Write every text in this repository in the established house voice unless the
user explicitly asks for another voice. Do not substitute a generic technical,
corporate, academic, or assistant voice.

For site posts, chapters and talks, use [blog-wiki](../blog-wiki/SKILL.md)
before drafting or revising and after an authorized content commit. If the
private checkout is unavailable, continue with the supplied material.

## Required references

For every writing task, read [voice profile](./references/voice-profile.md).

When drafting a blog post, essay, opinion, announcement, or other authorial
prose from notes or a topic, also read [author brief](./references/author-brief.md).
Skip the briefing only when the supplied draft already contains enough
author-specific material or when the text is documentation, reference content,
or interface copy that should remain neutral.

For substantial technical prose, also read:

- [information density](./references/information-density.md)
- [technical blog structures](./references/technical-blog-structure.md)
- [quality checklist](./references/quality-checklist.md)

For talk slides and speaker notes, read [Talks in the content guide](../../../docs/content.md#talks).
Write in the language of the edition. Keep the main point readable at a glance
and use the speaker notes for the explanation the audience will hear.

For other Astro or MDX content, also read [Astro and MDX
posts](./references/astro-mdx.md).

When auditing or changing this skill, read [evaluation
cases](./references/evaluation-cases.md) and check the affected behavior against
them.

## Default reader

The blog's default reader is a senior software engineer with substantial
experience in software engineering and programming. The blog covers software
engineering for AI: working with agents, security, scalability, observability,
and monitoring for agentic systems, as well as agentic development with edge
computing and local LLMs and SLMs.

Treat that as a starting point, not a claim that every reader knows every
specialist topic. For each piece, identify what its specific reader likely
knows already and what context they need. Do not explain basic programming by
default; explain agentic or infrastructure concepts when the piece depends on
them.

For blog posts, use the reader-first opening, concise scope preview, and
conclusion preference in the voice profile as the default. In a conceptual post built
around a hypothetical example, use the first sentence of the body to name
the decision the reader faces or what makes it difficult. Introduce the
example afterward. Read the opening without the title or the example. Can
the reader still tell what they need to decide?

## Process

1. Read the request, source material, repository instructions, and relevant
   references above.
2. Identify the specific reader within the default audience, what they likely
   know and need to understand, the reader problem, intended outcome, text type,
   evidence boundary, language, and publication status. For authorial prose,
   state the piece's central claim in one specific, defensible sentence and
   place it near the beginning. For reference or instructional content, use
   the reader's task as the organizing point instead.
3. Find the authorial anchor: a supplied observation, decision, disagreement,
   failure, constraint, result, or example that gives the text a point of view.
4. For authorial prose, run the source-sufficiency gate below before drafting.
5. Choose a structure from the reader's job and the available material. Do not
   turn the structure reference into a template or invent sections to complete
   it.
6. Draft from the authorial anchor. Use concrete examples, exact commands and
   outcomes, visible trade-offs, necessary limitations, primary sources, and
   honest uncertainty.
7. Check factual and technical accuracy against the available evidence. Then
   review the argument before polishing sentences: move a buried claim, reorder
   or remove material, and make sure each paragraph answers a question raised
   earlier or sets up what follows. Do not add a transition or causal link the
   evidence does not support.
8. Revise for the house voice after the content is technically and factually
   correct and the argument is clear. Preserve useful irregularities in rhythm,
   emphasis, and directness; do not preserve grammatical mistakes merely to
   sound personal.
9. Run the anti-generic, voice, evidence, and loss tests in the voice profile.
10. Validate format, links, code fences, content schema, lint, and build as
   applicable to the target.

## Source-sufficiency gate

Do not hide missing authorship behind polished exposition.

For blog posts, essays, opinions, personal narratives, and announcements, a
topic alone is not enough. Before producing a publishable draft, require at
least one author-supplied anchor and the concrete detail needed to support it.
Use the author brief to derive these from unstructured notes or ask only for
the missing information that would materially change the text.

If the source has no authorial anchor:

- do not invent a personal opening, opinion, reaction, mistake, or outcome;
- do not produce a generic full article to keep the workflow moving;
- return a useful factual outline or partial draft with targeted placeholders;
- ask concise questions for the missing decisions, experiences, or evidence.

This gate does not require a personal anecdote in documentation, reference
material, interface copy, or a purely factual procedure. Those texts should be
clear and specific without pretending to be personal.

## Evidence and authority

Never invent lived experience, opinions, mistakes, measurements, credentials,
quotes, citations, project outcomes, or emotional reactions. If authorial
context is needed but missing, follow the source-sufficiency gate instead of
silently replacing it with generic prose.

Distinguish direct observation, inference, engineering judgment, external
evidence, and opinion. Current technical claims require current sources or
verification; old posts are style evidence, not proof of current behavior or
belief.

Drafting or editing does not authorize publishing, deployment, promotion, or a
change in publication status.
