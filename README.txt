━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 AZ STUDIO PORTFOLIO — README
 No coding knowledge required. Follow steps below.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

╔══════════════════════════════════════╗
║  HOW TO EDIT YOUR PERSONAL INFO      ║
╚══════════════════════════════════════╝

1. Open "index.html" in Notepad (right-click → Open with → Notepad)
2. Use CTRL+F to search for:  ✏️ EDIT
3. Every place you need to change something is marked with that tag.

Things to change:
  - Your name (currently: AZIZ)
  - Your email (currently: hello@azizstudio.com)
  - Your Fiverr link (currently: #)
  - Clients, bio paragraph, etc.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

╔══════════════════════════════════════╗
║  HOW TO ADD A NEW PROJECT            ║
╚══════════════════════════════════════╝

Step 1: Add your project image to the folder:
        images/portfolio/
        (Name it something like: project5.jpg)

Step 2: Open "projects.json" in Notepad.
        Copy this block and paste it BEFORE the last ] bracket:

  ,
  {
    "gate": "G·05",
    "title": "YOUR PROJECT TITLE",
    "category": "Category",
    "description": "Short description of the project.",
    "image": "images/portfolio/project5.jpg",
    "year": "2025",
    "link": "#"
  }

Step 3: Save the file. Done! Refresh your website.

  TIP: For "link", you can put a Behance URL or leave "#".

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

╔══════════════════════════════════════╗
║  HOW TO PUBLISH ONLINE FOR FREE      ║
╚══════════════════════════════════════╝

OPTION A — Netlify Drop (EASIEST — 60 seconds)
──────────────────────────────────────────────
1. Go to:  https://app.netlify.com/drop
2. Drag and drop the entire "az-studio-portfolio" folder
   onto the page (the big upload area).
3. Wait ~10 seconds. Netlify gives you a live URL like:
   https://random-name-123.netlify.app
4. Share that link with clients!
5. To UPDATE your site: just drag-drop the folder again.

OPTION B — GitHub Pages (Free custom domain support)
─────────────────────────────────────────────────────
1. Create a free account at: https://github.com
2. Click "New repository" → name it: az-studio-portfolio
3. Upload all files from this folder
4. Go to: Settings → Pages → Source → main branch → Save
5. Your site is live at:
   https://yourusername.github.io/az-studio-portfolio
6. You can connect a custom domain (azizstudio.com etc.)
   for free through GitHub Pages settings.

RECOMMENDATION: Start with Netlify Drop (Option A).
It is the fastest. No account needed for basic use.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

╔══════════════════════════════════════╗
║  FILE STRUCTURE                      ║
╚══════════════════════════════════════╝

  az-studio-portfolio/
  │
  ├── index.html         ← The entire website
  ├── style.css          ← All design styles (do not edit)
  ├── main.js            ← All animations (do not edit)
  ├── projects.json      ← YOUR CMS: add projects here
  ├── README.txt         ← This file
  │
  └── images/
      └── portfolio/
          ├── project1.jpg
          ├── project2.jpg
          ├── project3.jpg
          └── project4.jpg

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTE: The website requires an internet connection to load
the fonts (Google Fonts). If you want to use it offline,
let your developer know to embed the fonts locally.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
