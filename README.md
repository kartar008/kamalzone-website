# Kamalzone Website

A responsive, multi-page creator website made with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and does **not** require a database, backend, API key, or admin dashboard.

## Pages
- `index.html` — Home
- `socials.html` — Social media links and QR codes
- `instagram.html` — Six editable gallery slots
- `youtube.html` — Three editable video slots
- `about.html` — About Kamalzone

## Publish on GitHub Pages
1. Download and unzip this folder.
2. Create a **public** repository on GitHub (for example, `kamalzone`).
3. Extract this ZIP and upload ALL files directly into the repository's main/root directory. This edition intentionally keeps every file at the root, so no folders need to be created.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then save.
7. Wait a few minutes. GitHub will show your published website URL in the Pages section.

Your URL will look like `https://YOUR-USERNAME.github.io/kamalzone/`. Replace `YOUR-USERNAME` with your GitHub username.

## Easy editing

Open `config.js` in any text editor.

### Social links
The Instagram, YouTube and Facebook URLs are already filled in. Change them there if your profile links change.

### Statistics
Update the four values under `counts`. They start at zero so the website does not display made-up follower numbers.

### YouTube videos (no API)
1. Open one of your YouTube videos.
2. Copy the video ID from the URL. For a URL like `https://www.youtube.com/watch?v=AbCdEf12345`, the ID is `AbCdEf12345`.
3. In `config.js`, replace the empty `id` for a video with that ID and edit its title.
4. Repeat for up to three videos.

GitHub Pages is static hosting. YouTube's public RSS feed cannot be fetched consistently from browser JavaScript on GitHub Pages because of cross-origin restrictions. To keep this project API-free and reliable, the video cards use manual video IDs and include a direct channel link.

### Instagram gallery
1. Add your image files to `` (example: `photo-1.jpg`).
2. In `config.js`, set each gallery item's `image` to its relative path, such as `photo-1.jpg`.
3. Edit the caption.
4. Commit and push the changes to GitHub.

Tap an uploaded image to open it full-screen. Tapping an empty slot opens Instagram.

## Notes
- The statistics are manual editable values; no tracking is installed.
- External social links open safely in a new tab.
- The site has no contact form, WhatsApp section, music autoplay, API integration or admin panel.
- Google Fonts are used for typography; if unavailable, the site falls back to system fonts.
- QR codes are stored as SVG files in ``.
- For a custom sitemap/canonical URL later, add your final published GitHub Pages address once the repository username is known.
