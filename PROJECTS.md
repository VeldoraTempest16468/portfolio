# Updating Projects on GitHub

Merge this folder into your repository at the same level as index.html. Keep your existing photo folders. No build step is required. For a projects-only update, upload projects.html, projects/, assets/projects/, assets/css/case.css, assets/js/projects.js and assets/js/case.js. Keep the original style.css and main.js.

## Replace pictures

Open assets/projects/ and choose a folder. Each README lists the exact PNG filenames and the captions they match. In GitHub choose Add file → Upload files, drop in the PNGs, and commit. Export as PNG first. Renaming JPEG extensions won't convert them. Use lowercase filenames. Try 1600 px wide for photos and high-resolution graphs with legible labels. Click an uploaded image to enlarge it. Missing images retain the dotted placeholder.

## Add 3D and code

Export a self-contained GLB, name it model.glb and upload beside cover.png in any folder marked for 3D. Open the deployed site over HTTPS. Explore in 3D appears after the file is detected. The viewer uses Google's model-viewer from jsDelivr on demand. A small optimized mesh helps mobile performance. Only upload models you want to share publicly.

To link a sketch or CAD file, upload it beside the photos and add this property before sections in the corresponding project in assets/js/projects.js. Remove any links you don't need.

    resources:[["Wave sketch","../assets/projects/spider-bot/wave.ino"],["CAD","../assets/projects/spider-bot/assembly.step"]],

## Add a project

1. Copy projects/spider-bot.html to projects/new-name.html. Change the title in the copy.
2. In assets/js/projects.js duplicate the entire Spider-Bot object, separating objects with a comma. Set id to "new-name" and edit its text. Keep three stats. Each section has a title, paragraph, PNG basename and caption. Set model to false to skip 3D. Use existing project IDs for related links. Use plain text and escape double quotes.
3. Upload images in assets/projects/new-name/. The list, section numbers, contents and next links update automatically. Keep a README there with your filenames.
4. Preview projects.html. Shared layout is in assets/js/case.js and styling is in assets/css/case.css.
