# D-Pay gallery

Order: trailer first, then the stills in story order.
All files are in `assets/projects/dpay/`. Each still has a thumbnail named `<name>-t.webp` (320 x 180).

| # | File | Width | Height | Caption (`data-cap`) |
|---|------|-------|--------|----------------------|
| 1 | `trailer.mp4` (poster: `poster.webp`) | 1920 | 1080 | A 36-second trailer: one payment goes from the phone to the server, the ledger and the stall screen. |
| 2 | `paid-live.webp` | 2560 | 1440 | The student pays on the phone, and the new order shows on the stall screen at the same moment. |
| 3 | `payment-steps.webp` | 2560 | 1440 | The student picks a stall, types an amount, enters a PIN and sees the payment confirmed. |
| 4 | `ledger.webp` | 2560 | 1440 | The server locks both wallets and saves one debit and one credit as a single transaction. |
| 5 | `live-service.webp` | 2560 | 1440 | A small Go service sends the new order to the stall screen over a WebSocket. |
| 6 | `both-sides.webp` | 2560 | 1440 | The student history and the stall table show the same transaction ID. |
| 7 | `wallet-home.webp` | 2560 | 1440 | The phone app: food stalls, wallet balance and transaction history. |

## HTML hints

- Video item: `data-video="assets/projects/dpay/trailer.mp4"`, `data-poster="assets/projects/dpay/poster.webp"`, `data-w="1920"`, `data-h="1080"`.
- Image items: use the width and height from the table. Thumbnail is `<name>-t.webp`.
- The old gallery files (`pwa-*.webp`, `vendor-*.webp`) were removed. Update `projects.html` to the new names.

## Trailer facts

- 1920 x 1080, 60 fps, H.264, yuv420p, `+faststart`, no audio, 36 s, about 9.3 MB.
- The phone and stall footage is real. The diagram numbers (+12 ms, +25 ms, +258 ms, +289 ms, +352 ms, +412 ms, +410 ms, +734 ms, +738 ms) come from the real request log of the same payment.
- The trailer slows the payment down. A label on screen says "Slowed down, real times from the log".
- The "under one second" claim is for a local test stack. Do not claim more.

## Notes for the page text

- The app and the code show **Nittfest '23**, but the page text says "Pragyan'23". Please check which name is right.
- The code is **Kotlin (Spring Boot)**, **MySQL**, **Go** and a **React PWA**. The page text says "Python, FastAPI, PostgreSQL, TypeScript". The trailer end card uses the code facts. Please make the page text match.
- The trailer end card says "Built by Delta Force". The trailer does not name the festival.
- The phone screen shows a red "Pay near the stall" notice while the amount is typed. It comes from the real app footage. The payment still passes. It is also visible in `payment-steps.webp` (step 2). If you do not want it, ask for a re-capture.
