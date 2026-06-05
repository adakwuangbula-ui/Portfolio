# Emmanuel Adakwu — Portfolio

Personal portfolio website for **Emmanuel Angbula Adakwu** — Data Annotation Specialist, Data Analyst, and Adobe Certified Professional.

## 🚀 Deploy to GitHub Pages (5 minutes)

### Step 1 — Create a GitHub repository
1. Go to [github.com](https://github.com) and sign in (or create a free account).
2. Click the **+** icon → **New repository**.
3. Name it exactly: `your-username.github.io`  
   *(Replace `your-username` with your actual GitHub username — this is important!)*
4. Set it to **Public**.
5. Click **Create repository**.

### Step 2 — Upload your files
1. On the new repo page, click **uploading an existing file**.
2. Drag and drop **all files** from this folder:
   - `index.html`
   - `style.css`
   - `main.js`
   - `Emmanuel_Adakwu_ATS_CV.docx`
   - `README.md`
3. Scroll down, click **Commit changes**.

### Step 3 — Enable GitHub Pages
1. Go to your repo → **Settings** → **Pages** (left sidebar).
2. Under **Source**, select **Deploy from a branch**.
3. Choose branch: **main**, folder: **/ (root)**.
4. Click **Save**.

### Step 4 — Your site is live!
After ~2 minutes, visit:  
**`https://your-username.github.io`**

---

## 📁 File Structure

```
portfolio/
├── index.html                    ← Main page (all sections)
├── style.css                     ← All styles
├── main.js                       ← Animations & interactions
├── Emmanuel_Adakwu_ATS_CV.docx   ← Downloadable CV (place in same folder)
└── README.md                     ← This file
```

---

## ✏️ Customisation

### Update contact links
In `index.html`, search for `adakwuangbula@gmail.com` and `+234 702 679 9511` to update.

### Link your LinkedIn / GitHub
Add to the `.contact-links` div in `index.html`:
```html
<a href="https://linkedin.com/in/your-profile" class="contact-item" target="_blank">
  <span class="ci-icon">💼</span>
  <span>linkedin.com/in/your-profile</span>
</a>
```

### Update the contact form
The form currently shows a simulated success message. To receive real emails, sign up free at [Formspree](https://formspree.io) and replace the form tag:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" class="contact-form">
```
Then remove the `onsubmit="handleSubmit(event)"` attribute and the JS function.

---

## 🛠 Tech Stack

- Pure HTML, CSS, JavaScript — zero dependencies, zero build step
- Google Fonts: Syne + DM Sans + DM Mono
- Works on all modern browsers, fully responsive (mobile/tablet/desktop)

---

*Built for Emmanuel Angbula Adakwu · 2025*
