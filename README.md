# Shot by ARJ — Photography Portfolio

A clean, minimal photography portfolio website built with HTML, CSS & JavaScript.

## Pages
- **Home** — Hero, categories, about strip, CTA
- **Portfolio** — Filterable gallery (Events, Portraits, People, Weddings)
- **Services** — Four photography packages
- **About** — Personal story and approach
- **Contact** — Inquiry form

## How to Run Locally

1. Open VS Code
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **Open with Live Server**

That's it — no build step needed!

## How to Deploy to GitHub Pages

1. Create a new repo on GitHub (e.g. `shot-by-arj`)
2. In your terminal:
```bash
cd shot-by-arj
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shot-by-arj.git
git push -u origin main
```
3. Go to your repo on GitHub → **Settings** → **Pages**
4. Under "Branch", select `main` → Save
5. Your site will be live at `https://YOUR_USERNAME.github.io/shot-by-arj`

## Adding Your Photos

Replace the colored placeholder `div` backgrounds with real `<img>` tags:

```html
<!-- Before (placeholder) -->
<div class="cat-img" style="background:#e2ddd8"></div>

<!-- After (your photo) -->
<img class="cat-img" src="images/events-cover.jpg" alt="Event Photography" />
```

Put all your photos in the `images/` folder.

## Contact Form

The form currently simulates a send. To make it real, sign up at [Formspree.io](https://formspree.io):
1. Create a form and get your endpoint URL
2. Replace the form tag in `contact.html`:
```html
<form class="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
```
3. Remove the JS form handler in `main.js`
