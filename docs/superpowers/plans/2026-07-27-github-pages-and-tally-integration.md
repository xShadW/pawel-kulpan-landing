# GitHub Pages and Tally Integration Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Publication also requires `github:yeet`, authenticated Tally editing requires `browser:control-in-app-browser` or `chrome:control-chrome`, and every completion claim requires `superpowers:verification-before-completion`.

**Goal:** Publish the verified local landing as a public, noindex GitHub Pages technical preview and add the approved privacy notice to the live Tally form.

**Architecture:** Publish the root of `main` from a new public repository, `xShadW/pawel-kulpan-landing`. Keep the static relative asset paths and `privacy.html` link. Use the absolute GitHub Pages privacy URL only inside Tally. Treat GitHub Pages as a technical preview and keep the privacy TODO gate explicit.

**Tech Stack:** Git, GitHub CLI, GitHub Pages, GitHub API, Playwright/browser inspection, Tally editor.

**Dependency:** Complete and verify:

`docs/superpowers/plans/2026-07-27-landing-copy-mobile-privacy-counter-implementation.md`

before executing this plan.

---

## Global Constraints

- GitHub owner: `xShadW`
- Repository: `pawel-kulpan-landing`
- Visibility: public
- Branch: `main`
- Pages source: repository root `/`
- Site URL: `https://xshadw.github.io/pawel-kulpan-landing/`
- Privacy URL: `https://xshadw.github.io/pawel-kulpan-landing/privacy.html`
- Tally public form: `https://tally.so/r/obv7zX`
- Landing footer link remains relative: `privacy.html`
- Both HTML pages retain `noindex, nofollow`

The public repository and Pages deployment are authorized by the user. Do not create a differently named repository and do not remove the noindex tags.

---

### Task 1: Verify the local release candidate and repair GitHub authentication

**Files:**

- Read: local Git worktree
- No source changes

**Interfaces:**

- Consumes: the clean, tested local `main` branch produced by the local implementation plan.
- Produces: authenticated GitHub CLI and SSH access verified as user `xShadW`, plus a confirmed unused repository target.

- [ ] **Step 1: Verify local readiness**

Run:

```bash
git status --short
git branch --show-current
git log --oneline --decorate -8
npm test
node --check assets/app.js
```

Expected:

- clean worktree;
- branch is `main`;
- all tests pass;
- JavaScript syntax passes.

If the worktree is dirty, inspect every change. Do not publish unrelated or unverified changes.

- [ ] **Step 2: Inspect authentication**

Run:

```bash
gh auth status
```

The previously observed token was invalid, so failure is expected on the first check.

Run the official interactive flow:

```bash
gh auth login --hostname github.com --git-protocol ssh --web
```

Allow the user to complete the browser/device approval. Then run:

```bash
gh auth status
gh api user --jq '.login'
ssh -T git@github.com
```

Expected:

- authenticated GitHub user is exactly `xShadW`;
- SSH reports successful authentication.

If the authenticated account is not `xShadW`, stop. Do not create the repository under another account.

- [ ] **Step 3: Confirm the target does not already exist**

Run:

```bash
gh repo view xShadW/pawel-kulpan-landing --json nameWithOwner,visibility,url
```

Expected for a new repository: “not found”.

If the repository already exists, inspect it and ask before overwriting or repointing the local remote. Never force-push an unknown existing repository.

---

### Task 2: Create the public repository and push the verified commit history

**Files:**

- Remote mutation: create `xShadW/pawel-kulpan-landing`
- Local mutation: add `origin`

**Interfaces:**

- Consumes: authenticated `xShadW` access, clean local `main`, `.gitignore` and the verified commit history.
- Produces: public repository `xShadW/pawel-kulpan-landing`, `origin`, and remote `main` equal to local HEAD.

- [ ] **Step 1: Reconfirm publication scope**

Use the `github:yeet` skill. Confirm that:

- only the current `main` history is being published;
- `archive/`, `node_modules/`, lighthouse reports and screenshots are ignored;
- the working tree is clean;
- the repository is intentionally public.

Run:

```bash
git status --short
git check-ignore archive/pre-copy-counter-2026-07-27/index.html node_modules reports/screenshots/mobile-390.png
```

Expected: the sensitive/heavy local folders are ignored.

- [ ] **Step 2: Create and push**

Run:

```bash
gh repo create xShadW/pawel-kulpan-landing --public --source=. --remote=origin --push
```

Do not open a pull request for this initial static-site publication unless the skill or GitHub state requires one; the user selected direct `main` Pages publication.

- [ ] **Step 3: Verify repository metadata and remote state**

Run:

```bash
git remote -v
git status --short
git rev-parse HEAD
git ls-remote origin refs/heads/main
gh repo view xShadW/pawel-kulpan-landing --json nameWithOwner,visibility,url,defaultBranchRef
```

Expected:

- `origin` targets the new repository;
- the local HEAD equals remote `main`;
- visibility is public;
- default branch is `main`;
- worktree remains clean.

---

### Task 3: Enable GitHub Pages from `main` root and verify the live preview

**Files:**

- Remote mutation: GitHub Pages settings
- No local source change

**Interfaces:**

- Consumes: public repository with remote `main` matching the local release commit.
- Produces: successful GitHub Pages deployment from `main` root and verified HTTP/browser behavior at the landing and privacy URLs.

- [ ] **Step 1: Inspect current Pages state**

Run:

```bash
gh api repos/xShadW/pawel-kulpan-landing/pages
```

If the endpoint returns 404 because Pages is not configured, create it:

```bash
gh api --method POST repos/xShadW/pawel-kulpan-landing/pages \
  -f build_type=legacy \
  -f 'source[branch]=main' \
  -f 'source[path]=/'
```

If Pages already exists with a different source, update it:

```bash
gh api --method PUT repos/xShadW/pawel-kulpan-landing/pages \
  -f build_type=legacy \
  -f 'source[branch]=main' \
  -f 'source[path]=/'
```

- [ ] **Step 2: Monitor the actual Pages build**

Poll with bounded waits:

```bash
gh api repos/xShadW/pawel-kulpan-landing/pages/builds/latest
```

Continue until the latest build reports a terminal state. Do not call the deployment successful while the build is queued or building.

If the API reports failure, inspect the returned error and relevant Actions/Pages logs using `gh`; use `github:gh-fix-ci` if the failure is in GitHub Actions.

- [ ] **Step 3: Verify both public URLs**

Run:

```bash
curl -I -L https://xshadw.github.io/pawel-kulpan-landing/
curl -I -L https://xshadw.github.io/pawel-kulpan-landing/privacy.html
```

Expected: final HTTP 200 for both.

Open both URLs in the in-app browser and verify:

- landing CSS, JavaScript, images and video load;
- footer `Polityka prywatności` resolves to the repository subpath, not the domain root;
- `privacy.html` back link returns to the repository landing;
- both documents contain `meta[name="robots"][content="noindex, nofollow"]`;
- the Kamil certificate modal opens and returns focus;
- normal-motion payout values animate on entry and replay after leaving/re-entering;
- there are no console errors;
- the visible status remains “working privacy information”, not production-ready.

Take one live landing screenshot and one live privacy screenshot only if needed for remote evidence. Do not commit generated screenshots.

---

### Task 4: Add the approved processing notice to the authenticated Tally form

**Files:**

- External mutation: Tally form `https://tally.so/r/obv7zX`
- No local source change unless documentation records the outcome

**Interfaces:**

- Consumes: live privacy URL `https://xshadw.github.io/pawel-kulpan-landing/privacy.html` and authenticated edit access to Tally form ID `obv7zX`.
- Produces: an exact visible processing-purpose notice before the form submit control, with an absolute working privacy link.

- [ ] **Step 1: Open the Tally editor through an authenticated browser session**

Read and use either:

- `browser:control-in-app-browser`, when the in-app browser has the authenticated Tally session; or
- `chrome:control-chrome`, when Chrome has the authenticated session.

Navigate through the Tally dashboard and locate the form whose public URL is exactly:

`https://tally.so/r/obv7zX`

Do not edit a form based only on a similar title. Confirm the public form ID.

- [ ] **Step 2: Insert the exact notice before submission**

Add a clearly readable text block before the submit button:

```text
Administratorem danych przekazanych przez ankietę jest Paweł Kulpan. Dane wykorzystam do zapoznania się z Twoją sytuacją, oceny dopasowania do rozmowy lub pilotażu oraz kontaktu w sprawie kolejnych kroków. Robocza informacja o prywatności: https://xshadw.github.io/pawel-kulpan-landing/privacy.html
```

Make `Robocza informacja o prywatności` a link to:

`https://xshadw.github.io/pawel-kulpan-landing/privacy.html`

The Tally link must be absolute. Do not use `privacy.html` inside Tally.

- [ ] **Step 3: Save/publish and verify the public form**

Save or publish the form using Tally’s current controls. Then open:

`https://tally.so/r/obv7zX`

Verify:

- the exact purpose text is visible before the submit control;
- the privacy link is clickable;
- the link resolves to the live GitHub Pages privacy page;
- the existing form questions and submission behavior were not otherwise changed.

If there is no authenticated editor session or the user lacks edit access, do not attempt a workaround. Record this exact external blocker in `WORKLOG.md` and `FINAL_REPORT.md`, and do not claim the Tally integration complete.

---

### Task 5: Record remote evidence, push the final documentation update, and hand off

**Files:**

- Modify: `WORKLOG.md`
- Modify: `FINAL_REPORT.md`
- Modify: `CODEX_START_HERE.md`
- Modify: `CODEX_HANDOFF_FULL.md`
- Remote mutation: final documentation commit on `main`

**Interfaces:**

- Consumes: repository, Pages and Tally outcomes from Tasks 2 through 4, including any explicit Tally access blocker.
- Produces: accurate final documentation, final pushed `main`, verified latest Pages build and a status report split by local, repository, Pages, Tally and production readiness.

- [ ] **Step 1: Record exact remote state**

Document:

- GitHub account and repository URL;
- public visibility;
- local and remote commit SHA;
- Pages source `main` and `/`;
- Pages build status and live URL checks;
- live landing/privacy browser verification;
- Tally update success, or the exact authentication/access blocker;
- the nine remaining privacy TODOs;
- retained `noindex, nofollow`.

`FINAL_REPORT.md` must retain:

```text
Publiczny podgląd techniczny. Niegotowe do produkcyjnego uruchomienia.
```

Even when GitHub Pages and Tally are working, do not call the site production-ready.

- [ ] **Step 2: Verify the documentation-only diff**

Run:

```bash
git diff --check
git diff -- WORKLOG.md FINAL_REPORT.md CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
npm test
```

Expected: only accurate documentation updates plus a fully passing suite.

- [ ] **Step 3: Commit and push the final record**

Run:

```bash
git add WORKLOG.md FINAL_REPORT.md CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
git commit -m "docs: record GitHub Pages and Tally preview state"
git push origin main
git status --short
```

Wait for the Pages build associated with this final commit and verify that it is terminal and successful.

- [ ] **Step 4: Final verification before completion claim**

Run:

```bash
git rev-parse HEAD
git ls-remote origin refs/heads/main
gh api repos/xShadW/pawel-kulpan-landing/pages/builds/latest
curl -I -L https://xshadw.github.io/pawel-kulpan-landing/
curl -I -L https://xshadw.github.io/pawel-kulpan-landing/privacy.html
```

Re-open the live landing and privacy URLs after the last deployment. Verify the footer link, noindex tags, counter and modal again.

Report separately:

- local implementation status;
- GitHub repository status;
- GitHub Pages status;
- Tally status;
- production-readiness status.

Do not combine a successful Pages deployment with a blocked Tally edit into a generic “everything complete” statement.

---

## Remote completion criteria

This plan is complete only when:

- authenticated account is `xShadW`;
- `xShadW/pawel-kulpan-landing` exists and is public;
- remote `main` equals local HEAD;
- GitHub Pages publishes from the root of `main`;
- landing and privacy URLs return HTTP 200 and pass browser verification;
- the footer relative link works under the repository subpath;
- the Tally notice and absolute privacy link are visible in the public form, or the missing editor access is explicitly documented as a blocker;
- the final handoff still says technical preview and not production-ready;
- the nine privacy TODOs and `noindex, nofollow` remain visible.
