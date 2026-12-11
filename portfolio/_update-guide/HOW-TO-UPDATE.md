# How to update your portfolio

You never need to touch CSS. Almost everything is either **text in an HTML file** or **one list in `site-data.js`**.

**To preview any change:** save the file in VS Code, then double-click `index.html` (or refresh the browser tab). No server or install needed.

---

## What updates itself

Once a project is in `site-data.js`, these all update on every page automatically. Don't edit them by hand:

- the project tiles on the home page
- the three dropdown menus in the top bar
- the "Next:" button at the bottom of each project page
- the footer buttons (Email, Resume, LinkedIn...) and the **Contact Me** button in the top bar that scrolls down to them (rename or remove it with `contactLabel` in `site-data.js`)
- the **"On this page"** side menu on each project page (it reads your section headings)
- the **View gallery** button and the click-to-enlarge pictures

---

## Quick map: "I want to..."

| I want to... | Open this | What to do |
|---|---|---|
| Change my intro on the home page | `index.html` | Search for `finishing my degree` and edit that line and the one after it |
| Replace my resume | `Alyssa_Jacoby_Resume.pdf` | Drop in a new PDF with the **same file name** |
| Change my email / LinkedIn / any contact button | `site-data.js` | Edit the `links` list at the top. The footer, the home-page buttons, and the top bar all follow it |
| Edit the words on a project page | `projects/that-project.html` | Find the sentence (Ctrl+F) and retype it, keeping the `< >` tags around it |
| Hide a project | `site-data.js` | Change `show: true` to `show: false` |
| Remove a project for good | `site-data.js` + files | See "Remove a project" below |
| Add a project | see below | Template + one entry in `site-data.js` |
| Change the order of projects | `site-data.js` | Cut and paste a whole `{ ... }` block higher or lower |
| Rename a dropdown, or add one | `site-data.js` | Edit the `menus` list |
| Swap a picture | `images/` | Replace the file, keeping the **same name** |
| Replace the video | `media/gtlo-story-video.mp4` | Replace the file, keeping the same name (compress it first, see below) |

---

## Add a new project

1. **Pictures.** Make a folder `images/your-project/` and put the project pictures in it. Also make a **square tile image** (about 1200 x 1200) saved as `images/your-project.webp` for the home page.
2. **Page.** Copy `_update-guide/new-project-template.html` into the `projects` folder and rename it, for example `projects/your-project.html` (lowercase, dashes, no spaces). Open it and change everything marked `EDIT`. Delete the layouts you don't use.
3. **List it.** Open `site-data.js`, copy a whole `{ ... }` block inside `projects`, paste it where you want it to appear, and change it:
   - `page` must match the file name without `.html` (`'your-project'`)
   - `title`, `type`, `image`, `imageAlt`, `menuName`
   - `menus`: which dropdowns it appears in (`'sports'`, `'branding'`, `'social'`, or `[]` for none)
4. **Check it.** Open `index.html` in your browser: the tile, the dropdowns, and the "Next" buttons should all show it.
5. **Publish** (below).

## Remove a project

- **Just hide it:** set `show: false`. The page file stays, it just isn't linked anywhere.
- **Delete it completely:** delete its block in `site-data.js`, delete `projects/that-page.html`, and delete its pictures in `images/`. (A hidden page can still be opened by anyone who has its exact web address, so delete it if that matters.)

---

## Pictures and video

- **Size:** export pictures about **1600 pixels wide** (or 1080 for social posts), as `.webp` or `.jpg`, under about 400 KB each. A free tool that does all of this in the browser: **squoosh.app** (drop the image in, choose WebP, resize, download).
- **Alt text:** every `<img>` has `alt="..."`. Write one short sentence describing the picture. It's read aloud for people who can't see it, and short ones also show as the caption in the gallery.
- **Video:** compress before adding. In **HandBrake** (free) use the preset *Fast 720p30* with *Web Optimized* checked. A 20-second story video comes out around 3 MB. GitHub rejects files over 100 MB. The still shown before the video plays is `images/blender/story-poster.webp`; replace it with a new still (same name) if the video changes a lot.
- **Gallery order** is simply the order pictures appear down the page.

---

## Publish your changes

**Always preview first:** open `index.html` in your browser and check that the tiles and menus show up, then publish.

With the recommended setup below (Cloudflare connected to your GitHub repository), publishing is just this: in VS Code open **Source Control** (left sidebar, third icon), type a short message like "update Blender page", click **Commit**, then **Sync Changes**. Cloudflare notices the new commit and publishes it, usually within a minute or two. You can watch it under **Workers & Pages > your project > Deployments** in the Cloudflare dashboard. (Hard refresh with Ctrl+Shift+R if you still see the old version.)

No Git? On github.com open your repository, choose **Add file > Upload files**, drag in the changed files (folders keep their structure), and commit. Cloudflare publishes that too.

Don't be surprised that page addresses on the live site have no `.html` (for example `jacobydsgn.com/projects/blender-inc`). Cloudflare does that on its own and everything still works.

---

## Hosting and your domain (Cloudflare)

The recommended setup is **Cloudflare Pages connected to your GitHub repository**, so every commit you sync goes live automatically.

One-time setup:

1. In the Cloudflare dashboard open **Workers & Pages > Create application > Pages > Import an existing Git repository**, then pick your site's repository and branch (usually `main`).
2. Build settings: leave **Build command** empty (or type `exit 0`). Set **Build output directory** to the folder that holds `index.html`. If `index.html` is at the top of your repository, use a single dot: `.`
3. Click **Save and Deploy.** You'll get a working address ending in `.pages.dev`. Open it and click around before moving on.
4. Add your domain: in your project open **Custom domains > Set up a domain** and enter `jacobydsgn.com`.
   - If you bought the domain **through Cloudflare**, that's all. Cloudflare sets up the DNS record and the HTTPS certificate for you.
   - If you bought it **somewhere else**, Cloudflare must manage the domain's nameservers. Add the domain to your Cloudflare account (the free plan is fine), then at the company you bought it from replace the nameservers with the two Cloudflare shows you. This can take up to a day.
   - Add the domain **through the Pages screen** rather than creating a DNS record by hand that points at `.pages.dev`. A hand-made record on its own can produce a 522 error.
5. Optional: once that works, add `www.jacobydsgn.com` as a second custom domain so both addresses reach your site.

**Avoid "Direct Upload" (drag and drop).** It works, but a project made that way can't be switched to GitHub later, and you'd have to re-upload the whole folder for every change.

The file named `_redirects` at the top of your folder is read by Cloudflare. It sends anyone who types the address of this update guide back to your home page, so the guide stays private. Leave it in place.

Afterward, update the places that still say the old address: your resume's portfolio link, LinkedIn, and Handshake.

---

## If something looks broken

- **Home page tiles or menus missing:** `site-data.js` almost certainly has a missing comma or quote. Press **F12**, open **Console**, and read the red message. Every `{ ... }` block needs a comma after its `}` except the last one. Every line inside needs a comma at the end except the last line of the block.
- **A project page shows 'page not found':** `page:` in `site-data.js` doesn't exactly match the file name.
- **A picture is missing:** the file name or folder in `src="..."` doesn't match (capital letters count: `Logo.webp` is not `logo.webp`).
- **Undo anything:** in VS Code press Ctrl+Z, or in Source Control right-click the file and choose **Discard Changes** (before you commit).

## Files you can ignore

`style.css`, `projects/project.css`, `script.js`, `site.js`, `projects/case.js` control how things look and behave. Leave them alone unless you want to change the design (ask for help with those). The `mr-pickleball-site` folder is the working Mr. Pickleball website and has its own files.
