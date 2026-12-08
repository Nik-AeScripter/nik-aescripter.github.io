# Nikhil Dere — portfolio

Static site: HTML, CSS, vanilla JS. No build step. Host from the folder root on GitHub Pages.

Live at https://nik-aescripter.github.io/ — to update, edit the files here, then run `./publish.sh nik-aescripter` from the `Portfolio 2026` folder (re-renders the PDFs, commits, pushes).

## Add a video
Paste a `<figure class="item">` inside the right `.grid-h` (16:9) or `.grid-v` (9:16) in `index.html`.
`data-aspect` is `16x9` or `9x16`.

**YouTube** (thumbnail loads automatically; Shorts work too, use the 11-char ID)
```html
<figure class="item"><button class="tile" type="button" data-type="youtube" data-id="VIDEO_ID" data-aspect="16x9" aria-label="Play: TITLE"><img src="https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg" loading="lazy" alt=""><span class="play" aria-hidden="true"></span></button><figcaption><span class="cap-t">TITLE</span><span class="cap-d">Optional description</span></figcaption></figure>
```

**Google Drive** (file must be shared "Anyone with the link"; ID is in `/file/d/FILE_ID/view`)
```html
<figure class="item"><button class="tile" type="button" data-type="drive" data-id="FILE_ID" data-aspect="16x9" aria-label="Play: TITLE"><img src="https://drive.google.com/thumbnail?id=FILE_ID&sz=w1280" loading="lazy" alt=""><span class="play" aria-hidden="true"></span></button><figcaption><span class="cap-t">TITLE</span></figcaption></figure>
```

**Vimeo** (dark tile, no thumbnail)
```html
<figure class="item"><button class="tile" type="button" data-type="vimeo" data-id="VIMEO_ID" data-aspect="16x9" aria-label="Play: TITLE"><span class="play" aria-hidden="true"></span></button><figcaption><span class="cap-t">TITLE</span></figcaption></figure>
```

**Instagram / any link** (opens in a new tab)
```html
<figure class="item"><a class="tile tile--link" data-type="link" data-aspect="9x16" href="https://www.instagram.com/reel/XXXX/" target="_blank" rel="noopener" aria-label="Watch on Instagram: TITLE"><span class="play" aria-hidden="true"></span><span class="tl">Watch on Instagram ↗</span></a><figcaption><span class="cap-t">TITLE</span></figcaption></figure>
```

## Replace a "Coming soon" placeholder
Replace the whole `<figure class="item">…</figure>` that contains `tile--soon` with one of the snippets above. Keep the title/description text.

## Swap the photo
Replace `assets/img/nikhil.jpg` (keep the name). It shows in a 4:5 frame with `object-position: center 20%` (edit in `assets/css/style.css`, `.photo-frame img`). It is also the Open Graph image.

## PDFs
Drop `Nikhil-Dere-Resume.pdf` and `Nikhil-Dere-CV.pdf` into `assets/files/` (exact names).

## Lottie
Put the JSON files in `assets/lottie/` named as in `index.html`: `Survey_Design_Banner`, `Survey_Design_Steps`, `Manage_Survey_Banner`, `Qualtrics_Battlecard`, `Release_3.0`, `NPS_Graphs` (each `.json`), then switch the strip on by deleting the `LOTTIE OFF (start)` and `LOTTIE OFF (end)` lines in `index.html`. Missing files are skipped. lottie-web 5.12.2 loads from cdnjs only when needed.
