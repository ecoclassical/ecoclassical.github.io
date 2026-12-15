# Where to make each change

> **Compiled:** 2026-12-15 at `e148797c` (first compiled 2026-11-27 at `2dece7e8`).
> **Evidence tier:** A. Three dated session logs, a project `CLAUDE.md`, period rollups and 1,067 commits; most site edits since mid-November were made from other projects' sessions and are documented here only through commit messages.
> **Provenance:** repository files, local Git history, `curl` checks of the live site on 2026-12-15, and statements by the maintainer where attributed. Unverified items are marked ⚠️ UNCERTAIN. Maintained with `/update-project-context`.

| Change | Source or owner | Tag |
|---|---|---|
| Homepage, CV, research, publications, talks and teaching | `_pages/` (16 tracked files). Header links: `_data/navigation.yml` (CV · Research · Publications · Talks · Teaching). | LIVE |
| Page structure or theme | `_layouts/`, `_includes/`, `_sass/`; public assets in `assets/` and `images/`. | LIVE |
| Publications list | `build_publications_csv.py` reads `personal/agenda/research-output.csv` (named `deliverables.csv` before 2026-12-08; path changed in `e148797c`) and `personal/agenda/tracks.csv`, and writes `_data/publications.csv`. The page shows rows with `show=true`. A tracker stage "revising" is shown as R&R only when `form` ≠ `draft`. | LIVE |
| Publications grid | `personal/tools/research_grid_public.py` reads `personal/agenda/research_grid_public.json`, writes `_includes/research_grid.html` and `files/research_grid.html`. Status labels in the grid come from the JSON, not from the tracker. | LIVE (generated) |
| Leeds evidence site | `projects/leeds_model/` (271 tracked paths under `evidence/`). Generated in `~/Documents/R/leeds_model/`; change it there first, then copy. | LIVE (copied) |
| Other project pages | `projects/NZIPL/`, `classical_economic_thermodynamics/`, `conservation_of_value/`, `ecological_unequal_exchange/`, `sraffa_acs/`. | LIVE (copied) |
| Static documents, bookmark-only pages | `files/` — served as-is and publicly reachable by URL. | LIVE |
| Local build | `Gemfile`, `Gemfile.lock`, `_config.yml`, `_config_docker.yml`, `Dockerfile`, `docker-compose.yaml`. `_site/` is local generated output. | LIVE |
| Older material | `_archive/`. | REFERENCE |
| Logs, rollups, this knowledge base | `log/` — excluded from the Jekyll build. | LIVE (not published) |

## Checks that prevent repeat failures

- **Test incoming fragments, not just outgoing links.** On 2026-10-20 the Research rewrite removed a heading the bio's job-market-paper link pointed to; every link *on* Research still worked. See the [October 20 log](../session_20261020.md).
- **Do not wrap page content in a `<div>` on pages using the `dark` layout.** That layout makes every direct-child `<div>` of `.page-content` span both columns, so a wrapper collapses the two-column list. The List | Grid toggle switches views with a class on `.page-content` instead (`session_20261111.md` §1).
- **A bookmark-only URL in `files/` is public.** Only place public material there.
- **Anything at the repository root not listed in `_config.yml` `exclude:` is published.** That is why the knowledge base is in `log/context/`.
