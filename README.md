# LAST DEPT.

A footwear store concept: a lit wall of ten sneakers. Pick a pair to bring it into a close-up with a camera move, then add it to the bag.

## Features

- **Lit shelf** of ten silhouettes, each with its own colour and price.
- **Camera move** when you open a pair, forward and reverse.
- **Bag counter** in the header.
- **Studio notes** dialog.
- **Prices in rupees (₹).** Checkout is not implemented.

## Run it

Requires Node.js 18 or newer. No dependencies to install.

```
npm start
```

Then open http://localhost:3002. Set `PORT` to use another port.

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | The page markup. |
| `product-scene.css` | Layout and styles. |
| `storefront-v20.js` | Shelf, product and bag logic. |
| `media-v15/`, `media-v18/` | Wall images, detail images, thumbnails and camera videos. |
| `zonas.json` | Hit zones for the shelf. |
| `server.js` | Small static server with range-request support for video. |

## Notes

- Phone-sized detail images are not included, so phone layouts will miss some pictures.
