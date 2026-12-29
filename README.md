# Koyande Research Group website

A plain static website: no database, no paid services, no build step.
It is hosted free on GitHub Pages and will keep running with or without any Claude subscription.

## Files
| File | What it is | Edit it? |
|---|---|---|
| `content.js` | **All text**: bio, projects, people, publications, awards, CV, news | **Yes — this is the only file you normally change** |
| `index.html`, `app.js`, `style.css` | Layout and design | Rarely |
| `images/` | Your photo (`pi.jpg`), student photos, project pictures | Upload pictures here |
| `files/` | Optional downloads (e.g. open-access PDFs) | Only upload files you are happy to make public |

## One-time setup (about 10 minutes, free)
1. Create a free account at https://github.com (e.g. username `apuravkoyande`).
2. Click **+ → New repository**. Name it exactly `<your-username>.github.io` (e.g. `apuravkoyande.github.io`), set it to **Public**, then click **Create**.
3. Click **uploading an existing file**, drag in **all** the files and folders from this zip, then click **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch", choose `main` and `/ (root)`, then click **Save**.
5. About a minute later your site is live at `https://<your-username>.github.io`.

Optional: if you buy a custom domain such as `koyandelab.com` (about RM 50 a year), you can connect it under Settings → Pages → Custom domain. You don't need one, though; the github.io address stays free forever.

## Updating later (with free Claude or any AI)
1. On GitHub, open `content.js` and click the pencil (Edit) icon.
2. Copy everything, paste it into Claude, and ask, for example:
   - "Add this paper: <paste the citation>"
   - "Add FYP student Ali bin Ahmad, 2026, topic: CO2 mineralisation of steel slag"
   - "Move <name> to alumni; she is now at PETRONAS"
   - "Add a news item: received FRGS grant RM 120,000"
   - "Return the complete file."
3. Paste Claude's full reply back over the old text, then click **Commit changes**. The site updates in about a minute.

To add photos, open the `images` folder on GitHub, click **Add file → Upload files**, and then use that filename in `content.js` (e.g. `photo: "images/ali.jpg"`).

## Previewing on your computer
Double-click `index.html` and it opens in your browser.
