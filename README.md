# Oriol Vallès Codina’s academic website

The site brings together my CV, research, publications, talks and teaching. Browse the [academic website](https://ecoclassical.github.io/) or follow the [research overview](https://ecoclassical.github.io/research/) to individual projects.

## Working on this repository

This section is the orchestrator for anyone, human or agent, working on the repository. The detail lives in the knowledge base under `log/context/`, which Jekyll does not publish.

### Start here

1. [Measured state](log/context/06_CURRENT_STATE.md) — sync with `origin`, counts, live-site checks.
2. [Open problems](log/context/07_OPEN_PROBLEMS.md) — grouped by what blocks each one.
3. [Where to make each change](log/context/04_CODEBASE_MAP.md).
4. [Overview and terms](log/context/00_PROJECT_OVERVIEW.md) — how the site relates to the companion repositories.
5. Period reports in `log/rollup/`; dated session logs in `log/`; `CLAUDE.md` for layout and hidden pages.

### Invariants

1. **Pushing `master` publishes the site.** GitHub Pages rebuilds on every push; there is no staging branch. Commit freely; push only when the maintainer wants the change public.
2. **Anything not listed under `exclude:` in `_config.yml` is published**, including root-level scripts (`build_publications_csv.py` is served). Keep internal notes in `log/`, which is excluded; never create a root `context/` or `docs/` folder for internal material.
3. **Everything in `files/` is public by URL**, even when nothing links to it.
4. **Generated files are edited at their source.** `_data/publications.csv` comes from `personal/agenda/research-output.csv`; the Publications grid from `personal/agenda/research_grid_public.json`; `projects/leeds_model/` from the Leeds repository; `files/timbuktu.html` from `timbuktu/`.
5. **When removing or renaming a heading, check incoming links** (for example the bio's links into `/research/#…`), not only the links on the edited page.
6. **Never stage with `git add -A`**; other sessions often leave work in the tree.

### Task → files

| Task | Where to work | Read first |
|---|---|---|
| Edit public prose or navigation | `_pages/` and `_data/navigation.yml` | Invariant 5 |
| Update the publications list | edit the tracker row, then `python3 build_publications_csv.py` | [Codebase map](log/context/04_CODEBASE_MAP.md) |
| Update the publications grid (`/publications/#grid`) | edit `research_grid_public.json`, then `python3 ~/Documents/R/personal/tools/research_grid_public.py` | [Codebase map](log/context/04_CODEBASE_MAP.md) |
| Refresh Leeds or other project figures | the producing project first, then the copy under `projects/` | the producing project's `CLAUDE.md` |
| Preview pages | `bundle exec jekyll serve` from the root, then `http://localhost:4000` | see below |

### Commands

```bash
python3 build_publications_csv.py                                   # regenerate _data/publications.csv
python3 ~/Documents/R/personal/tools/research_grid_public.py        # regenerate the grid
bundle exec jekyll serve                                            # local preview (Homebrew Ruby; system Ruby 2.6 cannot read Gemfile.lock)
git status -sb                                                      # ahead/behind origin before any push
gh run list -L 3                                                    # last GitHub Pages builds
```

### State of play

As of 2026-12-15 local `master` is one commit ahead of `origin/master` (`e148797c`, a script path change); the live site was last built from `70454200` on 2026-12-05. Most recent work is the Leeds evidence site for the Ecological Economics revision. Details and numbers: [measured state](log/context/06_CURRENT_STATE.md).

### Session hygiene

Work is logged with `/save` into `log/session_YYYYMMDD.md`, summarised by `/rollup` into `log/rollup/`, and distilled into `log/context/` by `/update-project-context`. Edits made from another project's session should still get a short log here, or the site's own record goes silent — as it did from 2026-11-12 to 2026-12-15.

## Template and installation reference

# Academic Pages
**Academic Pages is a GitHub Pages template for personal and professional portfolio-oriented websites.**

![Academic Pages template example](images/homepage.png "Academic Pages template example")

# Getting Started

1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Click the "Use this template" button in the top right.
1. On the "New repository" page, enter your repository name as "[your GitHub username].github.io", which will also be your website's URL.
1. Set site-wide configuration and add your content.
1. Upload any files (like PDFs, .zip files, etc.) to the `files/` directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.
1. Check status by going to the repository settings, in the "GitHub pages" section
1. (Optional) Use the Jupyter notebooks or python scripts in the `markdown_generator` folder to generate markdown files for publications and talks from a TSV file.

See more info at https://academicpages.github.io/

## Running locally

When you are initially working your website, it is very useful to be able to preview the changes locally before pushing them to GitHub. To work locally you will need to:

1. Clone the repository and made updates as detailed above.
1. Make sure you have ruby-dev, bundler, and nodejs installed
    
    On most Linux distribution and [Windows Subsystem Linux](https://learn.microsoft.com/en-us/windows/wsl/about) the command is:
    ```bash
    sudo apt install ruby-dev ruby-bundler nodejs
    ```
    If you see error `Unable to locate package ruby-bundler`, `Unable to locate package nodejs `, run the following:
    ```bash
    sudo apt update && sudo apt upgrade -y
    ```
    then try run `sudo apt install ruby-dev ruby-bundler nodejs` again.

    On MacOS the commands are:
    ```bash
    brew install ruby
    brew install node
    gem install bundler
    ```
1. Run `bundle install` to install ruby dependencies. If you get errors, delete Gemfile.lock and try again.

    If you see file permission error like `Fetching bundler-2.6.3.gem ERROR:  While executing gem (Gem::FilePermissionError) You don't have write permissions for the /var/lib/gems/3.2.0 directory.` or `Bundler::PermissionError: There was an error while trying to write to /usr/local/bin.`
    Install Gems Locally (Recommended):
    ```bash
    bundle config set --local path 'vendor/bundle'
    ```
    then try run `bundle install` again. If succeeded, you should see a folder called `vendor` and open `.gitignore` then add `vendor` inside it.

1. Run `jekyll serve -l -H localhost` to generate the HTML and serve it from `localhost:4000` the local server will automatically rebuild and refresh the pages on change.
    You may also try `bundle exec jekyll serve -l -H localhost` to ensure jekyll to use specific dependencies on your own local machine.

If you are running on Linux it may be necessary to install some additional dependencies prior to being able to run locally: `sudo apt install build-essential gcc make`

## Using Docker

Working from a different OS, or just want to avoid installing dependencies? You can use the provided `Dockerfile` to build a container that will run the site for you if you have [Docker](https://www.docker.com/) installed.

You can build and execute the container by running the following command in the repository:

```bash
docker compose up
```

You should now be able to access the website from `localhost:4000`.

# Maintenance

Bug reports and feature requests to the template should be [submitted via GitHub](https://github.com/academicpages/academicpages.github.io/issues/new/choose). For questions concerning how to style the template, please feel free to start a [new discussion on GitHub](https://github.com/academicpages/academicpages.github.io/discussions).

This repository was forked (then detached) by [Stuart Geiger](https://github.com/staeiou) from the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License (see LICENSE.md). It is currently being maintained by [Robert Zupko](https://github.com/rjzupkoii) and additional maintainers would be welcomed.

## Bugfixes and enhancements

If you have bugfixes and enhancements that you would like to submit as a pull request, you will need to [fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) this repository as opposed to using it as a template. This will also allow you to [synchronize your copy](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) of template to your fork as well.

Unfortunately, one logistical issue with a template theme like Academic Pages that makes it a little tricky to get bug fixes and updates to the core theme. If you use this template and customize it, you will probably get merge conflicts if you attempt to synchronize. If you want to save your various .yml configuration files and markdown files, you can delete the repository and fork it again. Or you can manually patch.

---
<div align="center">
    
![pages-build-deployment](https://github.com/academicpages/academicpages.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)
[![GitHub contributors](https://img.shields.io/github/contributors/academicpages/academicpages.github.io.svg)](https://github.com/academicpages/academicpages.github.io/graphs/contributors)
[![GitHub release](https://img.shields.io/github/v/release/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/releases/latest)
[![GitHub license](https://img.shields.io/github/license/academicpages/academicpages.github.io?color=blue)](https://github.com/academicpages/academicpages.github.io/blob/master/LICENSE)

[![GitHub stars](https://img.shields.io/github/stars/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io)
[![GitHub forks](https://img.shields.io/github/forks/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/fork)
</div>
