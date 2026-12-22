# Huanran Chen · [Personal homepage](https://huanranchen.github.io/)

This is a single Jekyll page. [`_pages/about.md`](_pages/about.md) sets the URL, redirects and section order. Edit the text in [`_includes/home/`](_includes/home/).

## Where to edit

| On the site | Source |
| --- | --- |
| Introduction, research taste, quick facts, three questions | [intro.md](_includes/home/intro.md) |
| Beyond Research, hiking, lyrics | [beyond-research.md](_includes/home/beyond-research.md) |
| Research Stories opening and story order | [research-stories.md](_includes/home/research-stories.md) |
| Stories and their paper lists | [Closeness](_includes/home/stories/closeness.md) · [Basin](_includes/home/stories/basin.md) · [Diffusion](_includes/home/stories/diffusion.md) |
| Experience, projects and service | [Experience](_includes/home/experience.md) · [Projects](_includes/home/projects.md) · [Service](_includes/home/academic-service.md) |
| People and contact details | [People](_includes/home/people.md) · [Contact](_includes/home/contact.md) |
| Profile, social links and navigation | [Site settings](_config.yml) · [Navigation](_data/navigation.yml) |

For a new story, follow the structure of [Closeness](_includes/home/stories/closeness.md): use a unique heading ID, keep the papers inside the disclosure, and add one include in [research-stories.md](_includes/home/research-stories.md). Jekyll expands these fragments before rendering Markdown, so they need no front matter. Keep existing IDs and image paths stable for shared links.

## Layout and interaction

- [Default layout](_layouts/default.html) assembles the [masthead](_includes/masthead.html), [sidebar](_includes/author-profile.html) and page content.
- [main.scss](assets/css/main.scss) loads the theme, then [homepage styles](_sass/_homepage.scss). The [home styles](_sass/home/) are grouped by component. Import order matters.
- The Closeness demo uses [closeness.js](assets/js/closeness.js) and [its styles](_sass/home/_closeness.scss). Its fallback image and other paper figures live in [images/papers/](images/papers/).

## Preview

With Ruby and Bundler installed, run from the repository root:

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000/). Restart the server after editing `_config.yml`. For a one-off build, run `bundle exec jekyll build`. Before publishing, check the navigation on a narrow screen, open each story and try the Closeness slider.

GitHub Pages publishes `main`. The [Scholar workflow](.github/workflows/google_scholar_crawler.yaml) maintains citation data on a separate branch.

## Credits

Based on [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) by Yi Ren ([MIT license](LICENSE), [original Chinese guide](docs/README-zh.md)). The theme draws on [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) and [Academic Pages](https://github.com/academicpages/academicpages.github.io), both MIT licensed. Font Awesome is distributed under the SIL OFL 1.1 and MIT licenses.
