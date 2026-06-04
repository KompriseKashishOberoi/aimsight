# AIMSight Landing Page

Static site based on [aimsight.io](https://aimsight.io/) with a gated **Download Rideshare Analysis Packet** flow.

No build step, no dependencies — just a local web server.

---

## Quick start (macOS)

### 1. Unzip

Double-click `aimsight-landing-page.zip` (or unzip from Terminal):

```bash
unzip aimsight-landing-page.zip
cd aimsight-landing-page
```

### 2. Start the server

**Option A — helper script**

```bash
./start.sh
```

**Option B — Python directly**

macOS includes Python 3. From inside this folder:

```bash
python3 -m http.server 8080
```

You should see:

```text
Serving HTTP on :: port 8080 (http://[::]:8080/) ...
```

### 3. Open in a browser

Go to:

**http://localhost:8080**

- Home page: `index.html` (loads automatically at `/`)
- Download page: `http://localhost:8080/download.html`

### 4. Stop the server

Press `Ctrl + C` in the Terminal window.

---

## What’s included

| File / folder | Purpose |
|---------------|---------|
| `index.html` | Main landing page |
| `download.html` | Lead form before PDF download |
| `download.js` | Form handling + PDF trigger |
| `script.js` | Home page interactions (video, stats, menu) |
| `styles.css` | Site styling (aimsight.io palette) |
| `assets/` | Images, hero videos, PDF packet |

---

## Download flow

1. Click **Download Rideshare Analysis Packet** on the home page (header or contact section).
2. Enter on `download.html`:
   - First Name *
   - Last Name *
   - Email *
   - Organization Name *
   - Role (optional)
3. Click **Download Packet** — the PDF saves automatically.
4. If the browser blocks the download, use **Download again** on the success screen.

PDF file: `assets/rideshare-analysis-packet.pdf`

---

## Troubleshooting

**“python3: command not found”**

Install Python 3 from [python.org](https://www.python.org/downloads/) or via Homebrew:

```bash
brew install python
```

**Page looks broken or videos don’t load**

Do not open `index.html` directly from Finder (`file://`). Always use the local server (`http://localhost:8080`) so assets load correctly.

**Port 8080 already in use**

Pick another port:

```bash
python3 -m http.server 9000
```

Then open http://localhost:9000

**PDF doesn’t download**

Some browsers block programmatic downloads. Use the **Download again** button after submitting the form, or allow downloads for `localhost`.

---

## Customization

| Change | Edit |
|--------|------|
| Replace the PDF | `assets/rideshare-analysis-packet.pdf` |
| Download form fields | `download.html`, `download.js` |
| Home page copy | `index.html` |
| Colors / layout | `styles.css` |

Form submissions are **client-side only** — details are not sent to a server. To capture leads (email, CRM, etc.), you’ll need a backend or form service.

---

## Requirements

- macOS (or any OS with Python 3)
- Modern browser (Chrome, Safari, Firefox, Edge)
- ~52 MB disk space (mostly hero videos)
