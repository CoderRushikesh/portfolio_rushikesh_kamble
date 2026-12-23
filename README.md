# Rushikesh Kamble - Portfolio

## Run in VS Code
1. Install Node.js 20 LTS or newer.
2. Unzip, then open the `rushikesh-portfolio` folder in VS Code.
3. Open the terminal (Ctrl + `) and run:

       npm install
       npm run dev

4. Open the address shown (usually http://localhost:5173).

## Add your photo
Put one image (png, jpg, webp) into `src/photo/`, for example `me.jpg`.

## Add screenshots
Put images (png, jpg, webp) into:

- `src/screenshots/tejas-photography/`
- `src/screenshots/samrajya-makeover/`
- `src/screenshots/kk-fire-services/`

The file name becomes the caption and the number sets the order:
`01-home-page.png`, `02-admin-dashboard.png`. The first image is the card cover.
Use dummy data in admin screenshots. Restart `npm run dev` if a new image does not appear.

## Edit text or colours
Text: `src/data.js`. Colours: top of `src/styles.css`.

## Publish on Netlify
Run `npm run build`, then upload the `dist` folder.
