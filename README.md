# Jason Aguirre: personal website

The whole site is one file, `index.html`, which holds the content, the design and a small script. There's no build step: GitHub Pages serves it as-is, and any AI assistant can read and edit it.

## Publish it on GitHub Pages (about 15 minutes, no coding)

1. Create a free account at github.com and verify your email. While you're there, consider applying for the GitHub Student Developer Pack with your Pitt email. It includes a free one-year .me domain.
2. Create a new **public** repository named exactly `YOUR-USERNAME.github.io`.
3. On the new repository's page, choose **Add file > Upload files**. Drag in `index.html`, `README.md`, `CLAUDE.md` and the `images` folder, then click **Commit changes**.
4. Go to **Settings > Pages**. Under "Build and deployment," set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**, then save. (For `username.github.io` repositories this is often already set.)
5. After a minute or two, your site is live at `https://YOUR-USERNAME.github.io`.
6. Update your Instagram link-in-bio. Keep the Wix site until your photos are added (see below), then unpublish it.

## Add your photos

Until you add these files to the `images` folder, the site borrows the copies still on your Wix site. That stops working once the Wix site is gone, so add them first.

| File to add | Where it appears | Copy on your Wix site |
|---|---|---|
| `images/landscape.jpg` | Wide photo under the header (your old home page background) | https://static.wixstatic.com/media/7b3f19_550f70562d66431c8ba154941f15894e~mv2.jpg |
| `images/portrait.png` | Research section | https://static.wixstatic.com/media/7b3f19_cb942bc6609d4a8b983449179e6bf78d~mv2.png |
| `images/about.png` | About section | https://static.wixstatic.com/media/7b3f19_0e56654c2e624394a432a933296b6bd6~mv2.png |
| `images/near-fieldwork.png` | Experience section | https://static.wixstatic.com/media/7b3f19_73d32a11cf2842bfa203badd5aae6a5f~mv2.png |
| `images/data-jam.jpg` | Portfolio thumbnail | https://static.wixstatic.com/media/60fa2d3a-b544-46ae-9643-165cb3857c7d/v1/fill/w_1576,h_1314,al_c/60fa2d3a-b544-46ae-9643-165cb3857c7d |

For the best quality, download the originals from your Wix dashboard's media library, or use your own original photos. Opening the links above should also work. Rename each file to match the first column. If a photo has a different file type (for example `.jpg` instead of `.png`), change its name in `index.html` too, or ask Claude to. Photos load fastest at about 1600 pixels wide or smaller.

If a photo is missing entirely, the site shows a dashed box naming the file to add.

## Please check these

I rebuilt the site from the text on your Wix pages. A few things I couldn't confirm:

- **Headline.** I used "Aquatic ecologist and PhD student." The old site said "Environmental Scientist" on the home page and "aspiring aquatic ecologist" on About.
- **Guppies.** The old bio said "dreaming of having taking care of his pet guppies." I kept "taking care of my pet guppies." Add back anything that went missing.
- **Years.** Add the years for your post-baccalaureate program and your Binghamton degree (see the comments in the Education list).
- **Clearwater and Teatown.** Add their full names, your roles and the years. The old About page also had a fourth employer logo with no name.
- **Official names.** I kept your old wording for "Geology and Environmental Sciences" and "Space Research Coordinate Center." Pitt's own pages may use "Geology and Environmental Science" and "Space Research Coordination Center."
- **Home Run Against Drugs.** The old site wrote "Home Run Against Drug's," so check the organization's exact name.
- **Photo descriptions.** I couldn't see your photos, so their descriptions for screen readers are generic. Describe what each one shows.
- **More links.** There are spots ready for LinkedIn, ORCID, Google Scholar and a CV download. They're commented out in `index.html`.
- **Contact form.** GitHub Pages can't process forms, so the site uses an email button instead. A form service such as Formspree can add one later.

## Editing with AI

Either way, describe the change in plain words.

- **Claude chat:** upload `index.html`, ask for the change, download the updated file, and upload it to your repository (it replaces the old one).
- **Claude Code:** open your repository folder and ask for the change. It edits the files and can publish them for you. `CLAUDE.md` tells it how the site is organized.

Example requests: "Add a poster I presented at SFS 2026 to the portfolio." "Add a Publications section after Research." "Change the accent color to a deeper green."

## Using your own domain (optional)

Register a domain (the Student Pack's .me offer works), add it under **Settings > Pages > Custom domain**, and follow GitHub's instructions for setting up DNS at your registrar. Then fill in the `og:url` and `og:image` lines near the top of `index.html` so links shared on social media show a preview.
