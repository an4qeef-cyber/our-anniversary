# Anniversary Website — darling & naqeef ♡

A responsive romantic anniversary website made with plain HTML, CSS and JavaScript.

## 1. Open the website
1. Extract `anniversary-website.zip`.
2. Open the extracted `anniversary-website` folder in Visual Studio Code.
3. Open `index.html` in a browser. Recommended: install the **Live Server** extension in VS Code, right-click `index.html`, then choose **Open with Live Server**.

## 2. Add your own photos
Put your photos in `assets/photos/` and use these exact names:
- `cover.jpg` — main photo on the welcome page
- `story.jpg` — photo in the Our Story section
- `photo-1.jpg` through `photo-4.jpg` — gallery photos

JPG is recommended. If your image is PNG, either convert it to JPG or update the matching image filename in `index.html`. Use photos you have permission to share. Avoid private or sensitive photos if you publish the site publicly.

## 3. Add your song
1. Choose an MP3 audio file you have permission to use.
2. Put it in `assets/music/`.
3. Rename it to `our-song.mp3`.
4. The visitor must press **Play our song** because browsers do not allow websites to autoplay audio reliably.

## 4. Personalise the words
Open `index.html` and edit the paragraphs in:
- `Our little story`
- `A letter for you`
- `A tiny surprise`

You can change the names and footer text there too.

## 5. Change the anniversary date
The current date is December 30, 2026. It is set in `script.js`:
```js
const anniversaryDate = new Date(2026, 11, 30, 0, 0, 0);
```
JavaScript months start at zero, so December is `11`. For another date, use `new Date(YEAR, MONTH_INDEX, DAY, 0, 0, 0)`.

## 6. Publish it free with GitHub Pages
1. Create or sign in to a GitHub account at https://github.com/.
2. Create a new **public** repository, for example `our-anniversary`.
3. Upload the contents of this folder (upload `index.html`, `style.css`, `script.js`, and the `assets` folder; do not upload only the ZIP).
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then save.
7. Wait for GitHub Pages to publish. Your website link will appear in the Pages section, usually in the form `https://YOUR-USERNAME.github.io/our-anniversary/`.

Important: a public GitHub Pages website can be viewed by anyone who has the link (and may be discoverable). Do not include private information. The website's source files are also public in a public repository.

## Folder structure
```text
anniversary-website/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── photos/
    │   ├── cover.jpg
    │   ├── story.jpg
    │   ├── photo-1.jpg
    │   ├── photo-2.jpg
    │   ├── photo-3.jpg
    │   └── photo-4.jpg
    └── music/
        └── our-song.mp3
```

The photo and music files are yours to add; the site includes tasteful placeholders until you replace them.
