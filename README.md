# Marvel Hub

A fan-made, non-commercial website for Marvel movies and series. Plain HTML, CSS and JavaScript. No installs, no API, no cost.

## Files

- `index.html` - the page structure
- `style.css` - colors and layout
- `script.js` - search, filters, popup (you don't need to change this)
- `data.js` - **your content. Edit this file to add movies/series**
- `images/` - create this folder and put your poster images here

## Run it on your computer

Double-click `index.html`. Done.

## Add a movie or series

Open `data.js`, copy one `{ ... }` block, paste it below the last one (with a comma between blocks) and change the text. Put the poster in the `images` folder with the same file name you wrote in `poster`.

## Host it free

### Option A: Netlify Drop (easiest)
1. Go to https://app.netlify.com/drop and sign up free.
2. Drag the whole project folder onto the page.
3. You get a live link immediately.

### Option B: GitHub Pages
1. Create a free account at https://github.com
2. New repository -> name it `marvel-hub` -> Public -> Create.
3. Click "uploading an existing file", drag in all files and the `images` folder, then Commit.
4. Settings -> Pages -> Source: "Deploy from a branch" -> Branch: `main` / `(root)` -> Save.
5. After about a minute your site is at `https://YOURNAME.github.io/marvel-hub/`

To update later, upload the changed files again to the same repository.

## Notes
- Compress posters first (free at https://squoosh.app), under 150 KB each.
- Use lowercase file names without spaces, for example `iron-man.jpg`.
- Official posters are copyrighted. Keep the site non-commercial, keep the disclaimer in the footer, and link to official platforms instead of offering streams or downloads.
