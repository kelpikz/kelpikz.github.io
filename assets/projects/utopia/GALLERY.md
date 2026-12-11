# Utopia gallery

Order of the items on the page. Trailer first. Thumbnails are `<name>-t.webp` (320 px wide).

| # | File | Width | Height | Caption |
|---|---|---|---|---|
| 1 | `trailer.mp4` (poster: `poster.webp`, thumb: `poster-t.webp`) | 1920 | 1080 | Trailer: walk the campus, meet other students and play minigames. |
| 2 | `start-menu.webp` | 1920 | 1200 | The start screen. Press E to enter the campus. |
| 3 | `register-avatar.webp` | 1920 | 1200 | Sign up: choose how you look in Utopia. |
| 4 | `campus-admin.webp` | 1920 | 1200 | Walk the Admin block with other players. |
| 5 | `campus-places.webp` | 1920 | 1200 | Six areas of the campus: Main Gate, Admin Block, Octa, Orion, Library and NSO Grounds. |
| 6 | `players-chat.webp` | 1920 | 1200 | Students meet at the Library square and talk in live chat. |
| 7 | `minigame-2048.webp` | 1920 | 1200 | Minigame: 2048. |
| 8 | `minigame-pacman.webp` | 1920 | 1200 | Minigame: Pacman. |
| 9 | `minigame-stack.webp` | 1920 | 1200 | Minigame: Stack. |

Thumbnail sizes: `poster-t.webp` is 320x180. All other thumbnails are 320x200.

## Trailer

- `trailer.mp4`: 43.7 s, 1920x1080, 60 fps, H.264 High, yuv420p, no audio, `+faststart`, 8.5 MB.
- `poster.webp`: 1920x1080 (69 KB). It shows the first frame of the trailer.
- The trailer has no sound, so use `muted` and `playsinline` on the video tag.

## File sizes

| File | Size |
|---|---|
| `trailer.mp4` | 8.5 MB |
| `poster.webp` / `poster-t.webp` | 69 KB / 7 KB |
| `start-menu.webp` | 91 KB |
| `register-avatar.webp` | 41 KB |
| `campus-admin.webp` | 178 KB |
| `campus-places.webp` | 313 KB |
| `players-chat.webp` | 153 KB |
| `minigame-2048.webp` | 30 KB |
| `minigame-pacman.webp` | 46 KB |
| `minigame-stack.webp` | 38 KB |

## HTML example

```html
<li><a href="assets/projects/utopia/campus-admin.webp" data-w="1920" data-h="1200" data-cap="Walk the Admin block with other players."><img src="assets/projects/utopia/campus-admin-t.webp" alt="The Admin block with four players" width="320" height="200" loading="lazy"></a></li>
```

## Notes

- All images use one treatment: the game or app view in a rounded card with a shadow, on a soft blurred background made from the same picture.
- All data is demo data. Player names (campusfox, pixelchai and others) are fake demo accounts.
- No leaderboard image and no Hextris image: the available footage of both was weak.
- The old files (menu, spawn, area-*, players-group, social-chat-reply, register-avatar-picked, leaderboard-stack) are deleted. `projects.html` still points to them until the page agent updates it.
- The trailer and the stills use the same real game footage. The footage was not re-recorded.
