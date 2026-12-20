# Updating Projects on GitHub

Merge this folder into your repository at the same level as index.html. Keep your existing photo folders. No build step is required. For a projects-only update, upload projects.html, projects/, assets/projects/, assets/css/case.css, assets/js/projects.js, assets/js/planning.js and assets/js/case.js. Keep the original style.css and main.js.

## Replace pictures

Upload photos to the matching folder in `assets/projects/`. In `assets/js/projects.js`, find the project ID and its `images` list. Each cover or section has its own list. For BioBuzz Planning, edit `assets/js/planning.js` instead.

For example, to add another chassis photo, replace the chassis entry with

    chassis: [
      { file: "chassis.png", subtitle: "Original drivetrain comparison" },
      { file: "chassis-2.jpg", subtitle: "Revised gear spacing" },
    ],

Match filenames and extensions exactly. Use an empty string for no subtitle. The order here sets the slide order. Missing images are skipped. With two or more available images, use the arrows, swipe, or focus the gallery and press the left or right arrow key. Select an image to enlarge it. The figure caption below the gallery applies to the whole group.

## Add 3D and code

Export a self-contained GLB, name it model.glb and upload beside cover.png in any folder marked for 3D. Open the deployed site over HTTPS. Explore in 3D appears after the file is detected. The viewer uses Google's model-viewer from jsDelivr on demand. A small optimized mesh helps mobile performance. Only upload models you want to share publicly.

To link a sketch or CAD file, upload it beside the photos and add this property before sections in the corresponding project in assets/js/projects.js. Remove any links you don't need.

    resources:[["Wave sketch","../assets/projects/spider-bot/wave.ino"],["CAD","../assets/projects/spider-bot/assembly.step"]],

## Add a project

1. Copy projects/spider-bot.html to projects/new-name.html. Change the title in the copy.
2. In assets/js/projects.js duplicate the entire Spider-Bot object, separating objects with a comma. Set id to "new-name" and edit its text. Keep three stats. Each section has a title, paragraph, PNG basename and caption. Set model to false to skip 3D. Use plain text and escape double quotes.
3. Upload images in assets/projects/new-name/. The list, section numbers, contents and next links update automatically. Keep a README there with your filenames.
4. Preview projects.html. Shared layout is in assets/js/case.js and styling is in assets/css/case.css.
