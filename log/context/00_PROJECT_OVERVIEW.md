# Academic website overview

> **Compiled:** 2026-12-15 at `e148797c` (first compiled 2026-11-27 at `2dece7e8`).
> **Evidence tier:** A. Three dated session logs, a project `CLAUDE.md`, period rollups and 1,067 commits; most site edits since mid-November were made from other projects' sessions and are documented here only through commit messages.
> **Provenance:** repository files, local Git history, `curl` checks of the live site on 2026-12-15, and statements by the maintainer where attributed. Unverified items are marked ⚠️ UNCERTAIN. Maintained with `/update-project-context`.

Oriol Vallès Codina's academic website, served by GitHub Pages at https://ecoclassical.github.io from the `master` branch. It brings together the CV, the research programme, publications, talks and teaching, and hosts public copies of outputs produced in other project repositories — most heavily the Leeds evidence site for *The Macroeconomic Consequences of Ecological Unequal Exchange* under `projects/leeds_model/`.

**Pushing `master` publishes the site.** Every push triggers the GitHub Pages build; there is no staging branch.

## Status

Active, but edited mostly as a by-product of other projects. Of the 38 commits after 2026-11-27, 36 touch `projects/leeds_model/` and were made from the Leeds project's sessions while preparing the R1 revision of the Ecological Economics paper (submitted 2026-12-07, per the tracker row for `leeds_model`). The site's own session logs stop at 2026-11-11.

## History, in short

- **October 2026** — the Research page was cut from 1,984 to about 1,250 words and opened on the three research tracks; the About page's research questions link into it (`126c93fb`). [Rollup](../rollup/month_2026-10.md).
- **November 2026** — a List | Grid toggle and a grid of research tracks × methods were added on Research (`b6735bbf`, 11 Nov) and moved to Publications (`8a457721`, 13 Nov); the Ricardo paper was redescribed through distribution and retitled (`5b7f698d`). [Rollup](../rollup/month_2026-11.md).
- **Late November – early December 2026** — the Leeds evidence site was rebuilt around the revised manuscript (regime grid, figure inventory, paper figure and table trackers; last such commit `70454200`, 5 Dec). No session log in this repository covers it.
- **2026-12-08** — `build_publications_csv.py` now reads `personal/agenda/research-output.csv` (the tracker was renamed from `deliverables.csv` that day) (`e148797c`, not yet pushed at compile time).

## External inputs

- `~/Documents/R/personal/agenda/research-output.csv` and `tracks.csv` → `build_publications_csv.py` → `_data/publications.csv` (the Publications list).
- `~/Documents/R/personal/agenda/research_grid_public.json` → `personal/tools/research_grid_public.py` → `_includes/research_grid.html` and `files/research_grid.html` (the Publications grid).
- `~/Documents/R/leeds_model/` → `projects/leeds_model/evidence/` (copied outputs; the Leeds repository owns the model and figures).
- `~/Documents/R/timbuktu/` → `files/timbuktu.html` (see `CLAUDE.md`).

## How to orient yourself fast

1. [Current state](06_CURRENT_STATE.md) — measured counts and sync state.
2. [Where to make each change](04_CODEBASE_MAP.md).
3. [Open problems](07_OPEN_PROBLEMS.md).
4. The project `CLAUDE.md` — layout, hidden pages, deploy.

## Terms

* **Jekyll** — the static-site generator GitHub Pages runs on this repository; it builds pages from `_pages/`, `_layouts/`, `_includes/`, `_data/`. Directories listed under `exclude:` in `_config.yml` (including `log`) are not published.
* **academicpages** — the Jekyll theme template the site was forked from; the template's own instructions remain at the bottom of `README.md`.
* **Research tracks (T1–T3)** — the three tracks of the research programme: ecological macroeconomics; uneven development and the global structure of production; an ecological approach to classical political economy.
* **Research grid / List | Grid toggle** — the second view on `/publications/`: tracks as rows, methods as columns, one entry per paper with a status pill and a summary.
* **Leeds evidence site** — the reviewer-facing pages under `projects/leeds_model/evidence/` for the ecological-unequal-exchange paper.
* **Tracker** — `personal/agenda/research-output.csv`, one row per paper or platform, which feeds the Publications list.

## Maintaining this folder

Compiled by `/create-project-context` on 2026-11-27; refreshed by `/update-project-context` on 2026-12-15. The knowledge base lives in `log/context/`, **not** a root `context/`, because `_config.yml` excludes `log` from the Jekyll build and does not exclude `context`: a root `context/` folder would be published on the public site. The files remain visible to anyone reading the GitHub repository.
