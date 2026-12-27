# Jason Aguirre: personal website

A multipage site with photo and video headers, moving text and a river network that draws itself on the home page. It's plain HTML, CSS and JavaScript with no build step, so GitHub Pages serves it as-is and any AI assistant can edit it.

## What's in the folder

| File or folder | What it is |
|---|---|
| `index.html` | Home page, with links out to every other page |
| `current-projects.html` | Your PhD research |
| `about.html` | Bio, education, leadership and where you've worked |
| `near.html` | Your Northeast Aquatic Research page (linked from About) |
| `publications.html` | Publications, presentations, awards and your research path |
| `teaching.html` | Courses, student testimonials, mentoring and outreach |
| `portfolio.html` | Projects, starting with River Wars (Data Jam 2015) |
| `contact.html` | Email, office and social links |
| `404.html` | Shown when someone follows a broken link |
| `assets/` | The shared design (`site.css`), behavior (`site.js`) and river graphic. **Required:** without it the pages lose their design. |
| `images/`, `videos/` | Empty for now; your photos and videos go here |
| `CLAUDE.md` | Instructions for AI assistants editing the site |

## Publish it on GitHub Pages

1. Unzip the download and open the `jason-aguirre-site` folder.
2. On your repository page, click **Add file > Upload files** (or the **uploading an existing file** link on an empty repository).
3. Select everything inside the folder **except** the empty `images` and `videos` folders, and drag it onto the page. Include the `assets` folder; dragging a folder keeps its name. If your browser won't accept folders, try Chrome.
4. Click **Commit changes**. Your repository should now show the `.html` files and an `assets` folder at the top level.
5. Go to **Settings > Pages**. Set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**, then save.
6. After a minute or two, your site is live at `https://YOUR-USERNAME.github.io`.

If you already uploaded the earlier one-page version, uploading these files replaces it.

## Add your photos

Until you add these files, the site borrows the copies still on your Wix site. That stops working once the Wix site is gone, so add them first.

| File to add | Where it appears | Copy on your Wix site |
|---|---|---|
| `images/home.jpg` | Home page header | https://static.wixstatic.com/media/7b3f19_550f70562d66431c8ba154941f15894e~mv2.jpg |
| `images/current-projects.jpg` | Current Projects header and home page link | https://static.wixstatic.com/media/7b3f19_1e5d4a77b43c4942babe1fb53afeec12~mv2.jpg |
| `images/about.png` | About header and home page link | https://static.wixstatic.com/media/7b3f19_0e56654c2e624394a432a933296b6bd6~mv2.png |
| `images/portfolio.jpg` | Portfolio header and home page link | https://static.wixstatic.com/media/7b3f19_e35e9c739bc14b63b78ae0f207790e15~mv2.jpg |
| `images/portrait.png` | Current Projects and NEAR pages | https://static.wixstatic.com/media/7b3f19_cb942bc6609d4a8b983449179e6bf78d~mv2.png |
| `images/near-fieldwork.png` | NEAR and Current Projects pages | https://static.wixstatic.com/media/7b3f19_73d32a11cf2842bfa203badd5aae6a5f~mv2.png |
| `images/near-poster.jpg` | NEAR header (shown before the video plays) and About page | https://static.wixstatic.com/media/7b3f19_97680c6bc9364fefb454675d0864e9d3f000.jpg |
| `images/contact-poster.jpg` | Contact header (shown before the video plays) and home page link | https://static.wixstatic.com/media/7b3f19_e8bffc1016b4455983d26d2c620d85fff000.jpg |


### New photos you can add (optional)

These spots stay hidden until you add a photo, so nothing looks unfinished in the meantime.

| File to add | Where it appears |
|---|---|
| `images/urban-stream-team.jpg` | Current Projects, next to the Urban Stream Team (landscape) |
| `images/mentoring.jpg` | Teaching, next to Mentoring (portrait) |
| `images/publications.jpg` | Publications header and its home page link (wide landscape) |
| `images/teaching.jpg` | Teaching header and its home page link (wide landscape) |
| `images/data-jam.jpg` | Portfolio, as the River Wars video still. Without it, the site uses YouTube's thumbnail. |

When you add one, update its description for screen readers in the page (or ask Claude to).

Tips:
- Use .jpg or .png files. iPhone .heic photos won't display in most browsers; on a Mac, open one in Preview and choose **File > Export** with the format set to JPEG.
- File names must match exactly, including capital letters. If a photo ends up as .jpg where the table says .png, ask Claude to update the name in the pages.
- Header photos look best around 1920 pixels wide and under about 500 KB.
- To upload, put the photos in the `images` folder and drag the whole folder onto **Add file > Upload files**.

## Add your videos

Save your Wix background videos (from your Wix dashboard's media library) as:

- `videos/near.mov` (NEAR page header)
- `videos/contact.mov` (Contact page header)

Until then, the site tries to play the copies on Wix and shows the still photo if it can't.

Two things to check:
- **Format.** Safari plays most .mov files, but Chrome and Firefox only play .mov files that use the common H.264 format. iPhone videos are often saved in a newer format (HEVC) that won't play there. If a video plays in Safari but not Chrome, re-export it as H.264. On a Mac, open it in QuickTime Player and choose **File > Export As > 1080p**, then pick **Greater Compatibility (H.264)**.
- **Size.** Keep each video to a 10 to 20 second loop with no sound, ideally under 10 MB. GitHub's upload page takes files up to 25 MB.

The videos play muted and looping, with a **Pause video** button. Visitors whose devices ask for reduced motion or data saving see the still photo instead. To add a video to another page header, ask Claude.

## Teaching testimonials

The Teaching page's "What students say" section shows six comments, word for word, from your anonymous Fall 2025 OMET surveys for Ecosystem Ecology, plus a one-sentence summary of your ratings.

To add more, open `teaching.html` on GitHub, click the pencil icon, search for `What students say`, and copy a whole `<figure class="testimonial">` block. Or send Claude the new survey reports and ask it to pick a few. For quotes from people you can name (like advisees or faculty), use their name only with their permission.

## Turn on visitor stats

GitHub Pages doesn't report visitors, so the site is set up for GoatCounter, a free, privacy-friendly stats service that uses no cookies (so no cookie banner).

1. Sign up at goatcounter.com. You'll pick a code, which becomes your dashboard address (for example, `jasonaguirre.goatcounter.com`).
2. On GitHub, open `assets/site.js` and click the pencil icon to edit.
3. Find the line `var GOATCOUNTER_CODE = "";` and type your code between the quotes, like `var GOATCOUNTER_CODE = "jasonaguirre";`
4. Click **Commit changes**. Visits start showing in your GoatCounter dashboard once the site updates.

Visitors who use ad or tracker blockers won't be counted, so treat the numbers as a floor.

## The home page map

The home page header animates a map of the Urban Stream Team's study streams, traced from your study-area map. Streams draw from their headwaters down to the USGS gage sites (the yellow dots), then the Allegheny and Monongahela flow to the Point and the Ohio carries it on. The same map, without motion, is the faint background on the dark bands throughout the site.

To change its colors, line widths, placement or timing, open `assets/site.css` and search for `hero-net`; each setting is labeled. The caption at the bottom right is in `index.html` (search for `hero-map-note`).

## Please check these

- **Headline.** I used "Aquatic ecologist and PhD student."
- **Guppies.** The old bio said "dreaming of having taking care of his pet guppies." I kept "taking care of my pet guppies."
- **Department name.** The site uses "Geology and Environmental Sciences," as most of your CV does. Pitt's own pages may use "Geology and Environmental Science."
- **Building name.** The Contact page keeps your old "Space Research Coordinate Center." Pitt's name may be "Space Research Coordination Center."
- **Photo descriptions.** I couldn't see your photos, so their descriptions for screen readers are generic.
- **More links.** LinkedIn is on the Contact page and in the footer. `contact.html` also has spots ready for ORCID and Google Scholar.
- **Contact form.** GitHub Pages can't process forms, so the site uses email links. A form service such as Formspree can add one later.

## Editing with AI

Describe the change in plain words. With a Claude chat, upload the files involved (for a design change, include `assets/site.css`) and upload the updated files back to GitHub. With Claude Code, open your repository folder and ask; `CLAUDE.md` tells it how the site is organized.

Example requests: "Add my new paper to the Publications page." "Add these three student quotes to the Teaching page." "Use my new video in the Current Projects header."

## Switching over from Wix

1. Add your photos and videos (above), then check the live site: right-click a photo and choose **Open image in new tab**. The address should start with your github.io address, not `static.wixstatic.com`.
2. Update your Instagram link-in-bio and anywhere else you've shared the Wix link.
3. Unpublish the Wix site from a computer: open it in the Wix Editor, click **Site > Unpublish Site**, then confirm.
4. Ask Claude to remove the Wix backup links (the `data-fallback` attributes that point to Wix, and the Wix video sources) from the pages.

## Using your own domain (optional)

Register a domain (the GitHub Student Developer Pack includes a free one-year .me domain), add it under **Settings > Pages > Custom domain**, and follow GitHub's DNS instructions. Then fill in the `og:image` line near the top of each page so links shared on social media show a preview.
