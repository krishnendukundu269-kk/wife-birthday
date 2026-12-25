# Chini's birthday website 💗

A responsive birthday surprise website for Chini, dated 24 March 2027.

## Preview on your computer
1. Extract `chini-birthday-website.zip`.
2. Open the extracted folder.
3. Double-click `index.html` to open it in Chrome, Edge, or another browser.

It works on both phones and PCs. An internet connection is needed for the optional Google Fonts; the rest of the site works locally.

## Add your photos (optional)
The three memory cards currently contain photo placeholders.
To add a photo:
1. Put your image files in this folder (for example `photo1.jpg`, `photo2.jpg`, `photo3.jpg`).
2. Open `index.html` in VS Code.
3. In each `.photo-placeholder` block, replace the `<span>` and `<small>` with an image, like:
   `<img src="photo1.jpg" alt="Our favourite memory">`
4. Add this to `style.css`:
   `.photo-placeholder img { width:100%; height:100%; object-fit:cover; border-radius:10px; }`

## Publish it free with Vercel
1. Create/sign in to GitHub and Vercel.
2. Create a new GitHub repository, for example `chini-birthday`.
3. Upload `index.html`, `style.css`, and `script.js` (and any photos you add) to the repository root.
4. In Vercel, choose **Add New → Project**, import that GitHub repository, and deploy.
5. Vercel will give you a public URL you can send to Chini.

No build command or framework is required. This is a plain static website.

## Personal message
The birthday letter is a warm starter draft. Please edit it in `index.html` to include your own shared memories and words before sending it to her.
