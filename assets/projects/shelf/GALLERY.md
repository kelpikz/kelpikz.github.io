# Shelf gallery

Order matters. Item 1 is the trailer. All images are 1920x1080 WebP.
Each image has a thumbnail `<name>-t.webp` (320x180).

| # | File | Width | Height | Caption |
|---|------|-------|--------|---------|
| 1 | `trailer.mp4` (poster: `poster.webp`, thumb: `poster-t.webp`) | 1920 | 1080 | One command puts a folder online, then the Admin page controls it. |
| 2 | `admin-sites.webp` | 1920 | 1080 | The Admin page lists every site, and each one can be public or private. |
| 3 | `cli-upload.webp` | 1920 | 1080 | `shelf upload` checks, packs and sends a folder in one step. |
| 4 | `cli-checks.webp` | 1920 | 1080 | The CLI stops an upload that holds a leaked key. |
| 5 | `site.webp` | 1920 | 1080 | The uploaded site is live and served as plain files. |
| 6 | `approve.webp` | 1920 | 1080 | A new computer needs the owner to approve it, then it gets a 30-day key. |
| 7 | `admin-keys.webp` | 1920 | 1080 | Each computer has its own key, and the owner can cancel any key. |
| 8 | `delete.webp` | 1920 | 1080 | To delete a site, the owner must type its name first. |

## Gallery HTML hints

- Video item: `data-video="assets/projects/shelf/trailer.mp4"` and `data-poster="assets/projects/shelf/poster.webp"`, `data-w="1920"`, `data-h="1080"`.
- Image items: `data-w="1920"`, `data-h="1080"`, `data-cap` from the table.
- Thumbnails: `poster-t.webp`, `admin-sites-t.webp`, `cli-upload-t.webp`, `cli-checks-t.webp`, `site-t.webp`, `approve-t.webp`, `admin-keys-t.webp`, `delete-t.webp`.

## Trailer

- 45.2 s, 1920x1080, 60 fps, H.264 (High, yuv420p), no audio, `+faststart`.
- Scenes: title, CLI upload, a blocked upload, Admin page (make public, Index page, site live, archive, CLI keys), end card.

## Old files removed

These plain images from the first run are gone. Do not use their names:
`admin`, `index`, `keys`, `login`, `sites` (each with its `-t.webp`).
