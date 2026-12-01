# Jocelin Helsa: portfolio website

Live address once deployed: https://celynhs.github.io

## What's in this folder

| File or folder | What it is | Do you edit it? |
|---|---|---|
| `index.html` | The page itself (all the text) | Only to change wording |
| `css/style.css` | The design (colours, fonts, layout) | No |
| `js/main.js` | The quiz, animations and dashboard | No |
| `js/config.js` | **Your phone, WhatsApp, Kobo, Google Sheets, dashboard and Loom links** | **Yes** |
| `images/` | Pictures. **Add `profile.jpg` here** | Yes, add your photo |
| `files/` | The 3-page sales dashboard PDF and the sales analysis workbook | Only to replace them |

## Manual edits before you go live

1. **Profile photo:** save your photo as `profile.jpg` (lowercase, exactly that name) in the `images` folder.
   - A portrait (taller than wide) works best, about 1000 × 1250 pixels and under 500 KB.
   - Until you add it, the frame shows your initials "JH".
2. **Your details in `js/config.js`:** open it in Notepad or VS Code and fill in between the quotes.
   - `phone`: how it should be shown, e.g. `"+61 412 345 678"`
   - `whatsapp`: digits only, country code first, no `+` or spaces, e.g. `"61412345678"`
   - `koboLink`: your Kobo demo form's Online-Offline link
3. **Google Sheets links in `js/config.js`.** Upload each Excel file to Google Drive, open it with Google Sheets, then click Share, set General access to "Anyone with the link" as Viewer, and copy the link.
   - `sheetXlsform`: the NGO survey XLSForm (`01_VTP_Impact_Survey_XLSForm.xlsx`)
   - `sheetNgoCleaning`: the NGO cleaning log (`02_VTP_Data_Cleaning_Template.xlsx`). This link is also used as the "Example Excel cleaning log" in the business section.
   - `sheetBizAnalysis`: `files/Sales_Analysis_Sample.xlsx` from this folder
   - Left blank, the first two link to the files on GitHub, and the third downloads the workbook from the site.
4. **Dashboards.** `dashNgo` already holds your Looker Studio link. `dashBiz` is optional: add a live sales dashboard link later and an extra button appears next to the PDF.
5. **Loom videos.** `loomNgo` and `loomBiz`: while blank, the video sections are removed from the page.

## Check it on your computer first

Double-click `index.html` to open it in your browser. Yellow boxes show anything still missing.

## Deploy to GitHub Pages

1. Sign in to https://github.com as **celynhs**.
2. Click **+** (top right), then **New repository**.
   - Repository name: `celynhs.github.io` (exactly this)
   - Visibility: **Public**
   - Click **Create repository**.
   - If this repository already exists from the old site, open it instead and delete the old `index.html` and `images` folder first.
3. On the new repository page, click **uploading an existing file**.
4. Open this folder on your computer, select **everything inside it** (`index.html`, `README.md`, and the `css`, `js`, `images` and `files` folders), and drag it all into the browser window. Use Chrome or Edge, which can upload folders.
5. Wait until every file is listed. Scroll down and click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**
   - Click **Save**.
7. Wait 1 to 5 minutes, then open https://celynhs.github.io. If you see a 404 page, wait a few more minutes and refresh.

## Updating later

- **Change a detail:** open the repository on GitHub, click `js/config.js`, click the pencil icon, edit, then **Commit changes**. The site updates in about a minute.
- **Replace your photo:** open the `images` folder on GitHub, then **Add file → Upload files**. Upload the new `profile.jpg` with the same name.
- **See the old version after an update?** Press Ctrl+F5 (Windows) to refresh without the cache.
