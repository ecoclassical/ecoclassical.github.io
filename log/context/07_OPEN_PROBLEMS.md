# Open problems

> **Compiled:** 2026-12-15 at `e148797c` (first compiled 2026-11-27 at `2dece7e8`).
> **Evidence tier:** A. Three dated session logs, a project `CLAUDE.md`, period rollups and 1,067 commits; most site edits since mid-November were made from other projects' sessions and are documented here only through commit messages.
> **Provenance:** repository files, local Git history, `curl` checks of the live site on 2026-12-15, and statements by the maintainer where attributed. Unverified items are marked ⚠️ UNCERTAIN. Maintained with `/update-project-context`.

## Blocked on the maintainer

* **Public status of two papers** (open since 2026-11-11). The maintainer gave the Ricardo paper (*The climate crisis is a problem of distribution*, for *Ecological Economics*) and the Işıkara–Mokre review (for *Review of Political Economy*) as *revise and resubmit*. The site shows both as *in preparation*: the list via the `build_publications_csv.py` rule (stage "revising" counts as R&R only when `form` ≠ `draft`, and both tracker rows have `form=draft`), and the grid via `research_grid_public.json`. Settle which is true, then set the tracker row, the JSON and `_pages/research.md` to match and regenerate both views.
* **Push `e148797c`** (since 2026-12-08). The commit only repoints `build_publications_csv.py` at the renamed tracker; it changes no served page, but leaving it unpushed means the next pusher publishes it with their own work. Pushing publishes the site, so it is the maintainer's call.

## Unverified

* **Source facts removed from Research on 2026-10-20** (open since then). The observed versus nowcast year coverage of the GLORIA release used in the eco-eco-network work, and the input–output databases actually used in the 2023 (*JEBO*) and 2024 (*Jahrbücher*) multi-sector papers. The [October 20 hand-off](../NEXT_SESSION.md) asks for both to be checked before either returns to the page.
* **Live check of the Publications grid** (open since 2026-11-11). Pages are served and the `/research/#grid` redirect script is live (curl, 2026-12-15), but the grid has not been exercised in a browser at desktop and phone widths on the live site.

## Resolved

* Redirect of old `/research/#grid` links — implemented in `8a457721` (2026-11-13) and confirmed served on 2026-12-15.

## Observed, deferred

* **Spelling of Işıkara in the publication data.** `_pages/research.md` and the grid JSON spell **Işıkara** (both dotless ı, as in the review manuscript); the tracker row and therefore `_data/publications.csv` spell it **Işikara**. Fix in the tracker, then regenerate the list.
* **`build_publications_csv.py` is published.** It is at the repository root and not in `_config.yml` `exclude:`, so `https://ecoclassical.github.io/build_publications_csv.py` returns HTTP 200 (curl, 2026-12-15). It contains local file paths and nothing secret. Adding it to `exclude:` would remove it from the site; not done, since that is a site change.
