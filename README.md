# STRIDE

A footwear store concept. A lit wall holds ten sneakers. Pick a pair and the camera moves in for a close-up, then add it to your bag.

## Features

- **Lit shelf** of ten silhouettes, each with its own colour and price.
- **Camera move** into a close-up, forward and reverse.
- **Bag** in the header with a live item count.
- **Studio notes** panel with the store's story.
- **Prices in rupees (₹).** Checkout is a demo and is not connected to payments.

## Run it

Requires Node.js 18 or newer. There is nothing to install.

```
npm start
```

Then open http://localhost:3002. Set `PORT` to use another port.

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | Page markup. |
| `product-scene.css` | Layout and styles. |
| `storefront-v20.js` | Shelf, product, camera and bag logic. |
| `media-v15/`, `media-v18/` | Wall images, close-ups, thumbnails and camera videos. |
| `led_1.png` … `led_10.png` | Lamp images for the shelf lights. |
| `zonas.json` | Hit zones for the shelf. |
| `server.js` | Small static server with range-request support for video. |

## Notes

- Phone-sized close-ups are not included, so on phones some pictures will be missing.
- Video is large; the first visit to a pair takes a moment to load.
