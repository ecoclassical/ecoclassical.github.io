# Measured repository state

> **Compiled:** 2026-12-15 at `e148797c` (first compiled 2026-11-27 at `2dece7e8`).
> **Evidence tier:** A. Three dated session logs, a project `CLAUDE.md`, period rollups and 1,067 commits; most site edits since mid-November were made from other projects' sessions and are documented here only through commit messages.
> **Provenance:** repository files, local Git history, `curl` checks of the live site on 2026-12-15, and statements by the maintainer where attributed. Unverified items are marked ⚠️ UNCERTAIN. Maintained with `/update-project-context`.

Measured 2026-12-15 after `git fetch origin`.

| Measured item | Result | Command |
|---|---:|---|
| Local `master` | `e148797c` (2026-12-08) | `git rev-parse --short HEAD` |
| `origin/master` | `70454200` (2026-12-05) | `git log origin/master -1` |
| Unpushed commits | 1 (`e148797c`, a path change in `build_publications_csv.py`; no page output changed) | `git status -sb` |
| Uncommitted paths before this refresh | 0 | `git status --short` |
| Commits | 1,067 | `git rev-list --count HEAD` |
| Tracked files | 705 | `git ls-files \| wc -l` |
| Tracked files in `_pages/` | 16 | |
| Header links in `_data/navigation.yml` | 5 | |
| Rows in `_data/publications.csv` | 32, of which 25 with `show=true` | |
| Directories under `projects/` | 6 | |
| Tracked paths under `projects/leeds_model/evidence/` | 271 (201 on 2026-11-27) | `git ls-files … \| wc -l` |
| Commits since 2026-11-27 (`2dece7e8`) | 38, of which 36 touch `projects/leeds_model/` | |
| Dated site session logs | 3 (2026-10-16, 10-20, 11-11) | |

## Live site (curl, 2026-12-15)

- HTTP 200 for `/`, `/research/`, `/publications/`, `/projects/leeds_model/`, `/files/research_grid.html`.
- The served `/research/` contains the script that redirects `#grid` to `/publications/#grid`.
- Last GitHub Pages build: success, 2026-12-05 18:10 UTC (`gh run list`), i.e. the build of `70454200`.
- ⚠️ UNCERTAIN — the grid's appearance and behaviour on desktop and phone widths has not been checked in a browser on the live site; `curl` only shows the pages are served.

## Public status labels for the two disputed papers

At `e148797c`, `_pages/research.md`, `_data/publications.csv` and `personal/agenda/research_grid_public.json` all show the Ricardo paper and the Işıkara–Mokre review as **in preparation**. Their tracker rows have stage `revising` and form `draft`. See [open problems](07_OPEN_PROBLEMS.md).
