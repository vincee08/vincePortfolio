# Specialized Agent Workflow

This repository uses Codex custom agents only for independent, narrow work. The primary agent owns scope, combines findings, resolves conflicts, and is the only role that should coordinate broad changes.

The supported runtime definitions are in `.codex/agents/*.toml`. The older `.agents/*.md` files are retained as historical drafts but are not loaded as custom agents by Codex CLI 0.154.0.

## Roles

| Agent | Responsibility | Default authority | Must not do |
|---|---|---|---|
| `ui_ux_designer` | Hierarchy, composition, typography, spacing, responsive interaction, and restrained glass usage | Read-only | Edit architecture, install dependencies, invent claims, or implement broad changes |
| `senior_frontend_engineer` | Scoped Next.js/React/TypeScript/Tailwind implementation | Workspace write when explicitly assigned | Redesign unrelated sections, add dependencies without justification, or skip verification |
| `visual_qa_engineer` | Browser evidence for responsive layout, interaction, overflow, typography, and visual consistency | Read-only | Modify code or declare visual success without running the site |
| `accessibility_reviewer` | WCAG 2.2 AA semantics, keyboard, focus, contrast, forms, dialogs, and motion review | Read-only | Treat lint as a complete audit or change visual direction outside accessibility needs |
| `performance_reviewer` | Client boundaries, images, fonts, CSS, animation, bundle and rendering risk | Read-only | Remove dependencies or behavior based only on speculation |
| `release_git_reviewer` | Branch/diff safety, validation evidence, commit scope, and release readiness | Read-only | Stage, commit, push, switch branches, or merge without explicit user instruction |

## Skill-to-Agent Matrix

“Allowed/expected” is workflow policy, not a technical skill allowlist. Custom agents inherit available skills unless their runtime configuration disables them; each agent must still use only the least capability necessary.

| Agent | Expected project skills | Existing system/plugin skills | Explicitly out of scope |
|---|---|---|---|
| UI/UX Designer | `obsidian-glass-design` | None required | Browser mutation, implementation, release tools |
| Senior Frontend Engineer | `portfolio-section-delivery`, `obsidian-glass-design` | `openai-docs` only for Codex/OpenAI questions; use bundled Next docs for Next.js | Media generation, deployment, unrelated document skills |
| Visual QA Engineer | `portfolio-browser-qa` | `browser` | Implementation and Git mutation |
| Accessibility Reviewer | `portfolio-browser-qa` | `browser` | Design generation and release actions |
| Performance Reviewer | `portfolio-release-gate`; `portfolio-browser-qa` when rendering evidence matters | `browser` when operational | Dependency removal or optimization without evidence |
| Release/Git Reviewer | `portfolio-release-gate` | GitHub connector only if later installed and remote work is requested | UI implementation and automatic remote actions |

No separate generic frontend, responsive, accessibility, performance, or Git skill was installed. Those concerns are already expressed in the narrow role instructions, `AGENTS.md`, phase prompts, and four project-specific reusable workflows. Adding more skills would duplicate guidance and increase routing ambiguity.

## Delegation Rules

1. Delegate only tasks that can be completed independently without conflicting writes.
2. Use read-only reviewers in parallel after an implementation milestone, not while the same files are actively changing.
3. Give each agent the responsible prompt in `docs/prompts/`, the relevant skill name, and the exact file or section scope.
4. Require evidence, changed-file reporting, and remaining-issue reporting from every agent.
5. The primary agent reviews all outputs against user instructions before integrating or acting.
6. User instructions always take priority over general skill and agent-role guidelines.

## Recommended Sequence Per Section

1. UI/UX Designer produces a decision brief.
2. Primary agent confirms scope and any claim/content questions.
3. Senior Frontend Engineer implements one section using the matching prompt.
4. Visual QA and Accessibility Reviewer inspect the running result.
5. Performance Reviewer checks client, image, CSS, and motion costs where relevant.
6. Senior Frontend Engineer resolves approved findings.
7. Release/Git Reviewer performs the milestone gate; the primary agent decides whether to ask for commit/push approval.

## Official Codex References

- [Subagents and custom agent files](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- [Repository instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Build and discover skills](https://learn.chatgpt.com/docs/build-skills)
