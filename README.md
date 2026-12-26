# Fu Yanduo's Websites

This website is forked from [yaoyao-liu's template](https://img.shields.io/github/license/yaoyao-liu/minimal-light). If you like or use this template, please follow the link to the original project.

## Homepage maintenance

The homepage uses the existing Jekyll/GitHub Pages setup. Its layout is inspired by [Tian Tan's academic homepage](https://silverbullettt.bitbucket.io/), with a pale green palette and responsive styling implemented locally.

- Edit biography and service in `index.md`.
- Set `last_updated` in the front matter of `index.md` when updating homepage content; the footer shows this date rather than the build date.
- Edit the primary research area and interest labels in `_config.yml`. English text prefers locally installed SF Mono with monospace fallbacks; Chinese text prefers KaiTi/STKaiti.
- Edit publication records in `_data/publications.yml`; `venue_short` is the label displayed beside each paper.
- Edit page structure in `_layouts/homepage.html` and colors/spacing in `assets/css/style-no-dark-mode.scss`.
- Run `bundle install`, then `bundle exec jekyll serve` to preview at `http://localhost:4000`.

## Journal

The homepage nav links to `/journal/`, a page in the same style that lists daily entries.

- Add a daily entry in `_posts/YYYY-MM-DD-NNN.md` (one file per day). The post URL is `/journal/YYYY/MM/DD/`.
- Each post starts with front matter; `layout` and `permalink` are set by defaults in `_config.yml`:

  ```markdown
  ---
  title: 每日认知拓展 · 第 005 篇
  question: 为什么所有人都知道一件事，却还需要公开宣布一遍？
  concept: 共同知识
  tags: [博弈论, 认识论, 社会心理学]
  ---

  正文用 Markdown 写，可以分段落、加图片等。
  ```

- The article and directory share the question, concept and subject tags. Start the body directly with the introduction, without repeating the date or heading. Reuse existing tag names to group related posts.
- Directory searches combine space-separated terms with the selected subject. “包含正文” loads `/journal/search.json` on demand. Jekyll rebuilds the index from the posts.
- Images: put them under `assets/img/journal/` and reference them as `![说明](/assets/img/journal/photo.jpg)`.
- Math: use Kramdown's `$$E(P)$$` inside a paragraph and `$$` on separate lines with blank lines around a display block. Kramdown converts these to MathJax delimiters. The site loads its own copy of MathJax only on pages with math (set `math: true` or `math: false` to override). The SVG bundle and license in `assets/vendor/mathjax-3.2.2/` come from the npm package `mathjax@3.2.2`.
- Push to GitHub (or create the file through the GitHub web UI); GitHub Pages rebuilds the site automatically. To edit an entry, just edit the file and commit again.
- Journal layout: `_layouts/journal.html`; list page: `journal.md`; styles: `.journal-*` rules in `assets/css/style-no-dark-mode.scss`.
- Note: this is a public GitHub Pages site, so every entry (and its edit history) is public.

## License

This work is licensed under a [Creative Commons Zero v1.0 Universal](https://github.com/yaoyao-liu/minimal-light/blob/master/LICENSE) License.

## Acknowledgements

Our project uses the source code from the following repositories:

* [pages-themes/minimal](https://github.com/pages-themes/minimal)

* [orderedlist/minimal](https://github.com/orderedlist/minimal)

* [al-folio](https://github.com/alshedivat/al-folio)
