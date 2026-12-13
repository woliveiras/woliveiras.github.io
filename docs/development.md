# Development Workflow

**Package manager:** pnpm (see `packageManager` in package.json)

## Commands

```bash
pnpm dev          # Development server
pnpm build        # Type-check with astro check, then build, then run pagefind
pnpm test         # Run the browser regression suite (same as pnpm test:e2e)
pnpm test:e2e     # Build isolated fixtures, then test rendering and browser interactions
pnpm eval:skills  # Run editorial skill evals with Codex and Promptfoo
pnpm lint         # Run Biome without modifying files
pnpm lint:fix     # Run biome check and format
```

**Critical build sequence:** The build runs `astro check && astro build`, then `postbuild` runs `pagefind` to generate search indexes. Never skip the postbuild step.

## Editorial skill evals

Run `pnpm install` from the repository root. Promptfoo's `openai:codex-sdk`
provider can use your existing Codex login. For a first login, run `codex login`.
You can also supply an OpenAI API key through `OPENAI_API_KEY` in your shell.
The default model for writing and grading is `gpt-6.2-sol`. Set
`SKILL_EVAL_MODEL` to select a model your account can access. Use the same
model when comparing two versions of a skill. [Codex provider setup](https://www.promptfoo.dev/docs/providers/openai-codex-sdk/#setup)

```sh
pnpm eval:skills
pnpm exec promptfoo view
```

The command tests the file checks, then runs the editorial requests against
temporary copies of the skills, repository instructions, docs, and case inputs.
Promptfoo records the generated manuscript alongside the agent's reply. The
conversation case retains the first turn when the author supplies missing notes.
Calibration cases give the same judge known good and bad answers. A failed
control means the judge's verdict for that criterion needs inspection.

Open the run in Promptfoo and inspect the assertion and the passage or file
it judged. If the response changed a supplied fact or missed a prerequisite,
trace the failure back to the skill, source material, or grading criterion.
If authentication, connectivity, or a provider error interrupted the run,
restore access and rerun before drawing an editorial conclusion.

Keep the cases in [`evals/skills/cases/`](../evals/skills/cases/). A regression
case needs the request, the material the writer actually receives, and an
observable criterion. When a decision depends on one input, add a companion case
with just that input changed. Keep grading criteria out of the writer's inputs.

## Browser regression tests

Install Chromium with `pnpm exec playwright install chromium` before running
`pnpm test:e2e`. Linux hosts may also need browser system dependencies:
`pnpm exec playwright install --with-deps chromium` installs both.

The tests build isolated fixture sites using the real Astro configuration,
components, layouts, and assets. They generate Pagefind indexes and serve the
result to headless Chromium at desktop and mobile widths. Temporary content
does not enter the blog or its build output.

The embed tests cover directive attributes, automatic YouTube and link cards,
explicit component imports, SVGs, video activation by keyboard, unavailable
metadata, math, Mermaid, syntax highlighting, search, theme persistence, mobile
navigation, Open Graph images, and literal colon sequences in model names and
references. External metadata and browser services use
local fixtures; these tests do not verify playback on YouTube's servers.

Before changing a dependency or the embed processor, run this suite on the
current version. Run the same suite after the change. For a historical checkout
that still uses the legacy embed packages, `E2E_ALLOW_LEGACY_EMBEDS=1` disables
only the build warning assertion; the rendering and browser assertions still run.

Pull requests run the browser tests and full build. Deployment
runs the tests before building and uploading the site.

## Deployment

**Platform:** GitHub Pages via GitHub Actions

**Workflow:** `.github/workflows/deploy.yml` runs on push to main, every 14 days (cron), or manual dispatch.

**Prerequisites:**
- Playwright must be installed (browsers + system deps) for Mermaid rendering and browser tests
- Uses a Playwright container, `pnpm/action-setup`, and `actions/setup-node`
- Requires pnpm (see `packageManager` in package.json)

## Local Wiki sync

When you change a post, chapter or talk, consult the sibling Wiki before
writing. After committing on main, use the blog-wiki skill. It reads the
committed snapshot, so you can keep working on other drafts. The daily
Codex run also catches commits made outside an agent session.

To install the local reminder on another clone, check `git config --get
core.hooksPath` and `git rev-parse --git-path hooks/post-commit` first.
If the default hook location is unused, run the following from the blog.

```sh
install -m 755 .githooks/post-commit "$(git rev-parse --git-path hooks/post-commit)"
```

If you already use a hook, integrate the script with it and keep your
existing commands. The hook records the latest content commit locally.
It never starts a model or contacts the Wiki. Run the following to see
all changes since the last successful sync, including ones the hook missed.

```sh
python3 ../blog-wiki/tools/sync.py status
```

The Wiki README covers validation, recovery and local scheduling.
The public site builds without the private checkout.
