# Engineering portfolio

Plain HTML, CSS, and JavaScript. No build step, no backend, no paid services.

## Folder structure

```
index.html               Home
projects.html            All projects
about.html               Background, skills, experience
achievements.html        Competition, research, outreach
contact.html             Contact details and email form
projects/
  biobuzz.html
  flywheel-launcher.html
  autonomous-navigation.html
  spider-bot.html
  _template.html         Copy this to add a new project
assets/
  css/style.css          All styling (colors and fonts at the top)
  js/main.js             Menu, placeholders, lightbox, expandable sections
  img/                   Your photos (see assets/img/README.md for filenames)
.nojekyll                Tells GitHub Pages to serve files as they are
```

## Fill in your content

1. Search the whole folder for `[Add:` and `[Your Name]`. Every placeholder is shown in blue with a dashed underline on the page.
2. Replace each one with your own text. Delete lines that do not apply.
3. Add photos to `assets/img/` using the filenames listed in `assets/img/README.md`. Missing images show a labeled placeholder.
4. Set your email address in `contact.html` (the `data-email` attribute on the form).
5. Write real alt text for each image (the `alt="..."` text).

Only include results, awards, and numbers you can document.

## Preview on your computer

Option A: double-click `index.html`. It opens in your browser.

Option B (closer to the real site): in the folder, run `python3 -m http.server 8000`, then open http://localhost:8000.

## Publish with GitHub Pages

1. Create a free GitHub account and click **New repository**. Name it `portfolio` (or `yourusername.github.io` for a root address). Set it to Public.
2. Upload the *contents* of this folder (not the folder itself) so that `index.html` is at the top level. Use **Add file > Upload files**, drag everything in, and commit. Make sure `.nojekyll` and the `assets` and `projects` folders are included.
3. Open **Settings > Pages**. Under Build and deployment, choose **Deploy from a branch**, pick the `main` branch and `/ (root)`, then Save.
4. Wait one to two minutes. The site appears at `https://yourusername.github.io/portfolio/`.
5. To update the site later, edit or upload files and commit. The site refreshes in a minute or two.

## Add a new project

1. Copy `projects/_template.html` and rename it, for example `projects/my-project.html`.
2. Edit the text. Rename the image references (`project-name-01.jpg` and so on) to match your files.
3. In `projects.html` (and `index.html` if featured), copy an existing `<article class="pcard">` block and change the title, link, text, tags, and image.

## Notes

- Fonts (Archivo and IBM Plex Sans) load free from Google Fonts. If they cannot load, the site falls back to system fonts.
- The header and footer are repeated in each HTML file. To change the navigation, edit it in each file.
- The hero diagram is a generic illustration, not project data.
