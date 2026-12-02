# Fatima's Birthday Website

A responsive birthday surprise made with plain HTML, CSS and JavaScript.

## Files
- `index.html` — page structure and editable text
- `style.css` — colours, layout, responsive styling and animations
- `script.js` — countdown, candles, quiz, gift, wishes, confetti and sharing
- `images/` — put your own photos here
- `media/` — put your own MP3 music file here

## Preview on your computer
1. Extract the ZIP file.
2. Open the `fatima_birthday_website` folder.
3. Double-click `index.html` (Chrome or Edge is recommended).
4. For easier editing, open the folder in Visual Studio Code and use the Live Server extension.

## Personalise it
Open `script.js` and edit the `SETTINGS` object at the top:
- `name`
- `birthday` — format `YYYY-MM-DDTHH:MM:SS` in the visitor's local timezone
- `intro`

Then open `index.html` to edit the letter and section text. Open `style.css` to change colours, fonts, spacing and effects.

### Add photos
Copy your photos into `images/` and name them exactly:
- `memory-1.jpg`
- `memory-2.jpg`
- `memory-3.jpg`

If your images are PNG, either convert them to JPG or update the `data-photo` values in `index.html`.

### Add background music
Place a legally usable MP3 file in `media/` and name it `birthday-music.mp3`.
Browsers generally block autoplay with sound until the visitor interacts with the page. Fatima can start/stop the music with the music button.

## Publish and share a link
### Easiest: Netlify Drop
1. Go to https://app.netlify.com/drop
2. Sign in or create a free Netlify account.
3. Drag the whole `fatima_birthday_website` folder (not just `index.html`) onto the page.
4. Netlify will publish it and show a public URL ending in `netlify.app`.
5. Open that URL in an incognito/private browser window to test it.
6. Share the URL with Fatima on WhatsApp.

To update it later, edit your local files and drag the updated folder to Netlify Drop again, or connect a GitHub repository for easier ongoing updates.

### Alternative: GitHub Pages
1. Create a GitHub repository and upload all files/folders.
2. Open repository Settings → Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select `main` and `/ (root)`, then Save.
5. Wait for the published URL shown in Pages.

## Important privacy and feature notes
- `noindex, nofollow` asks search engines not to index the page; it does NOT make the URL private or password-protected.
- Anyone who has the published URL can open and share it. Do not put private photos, phone numbers or sensitive details on a public static site.
- The wishes wall in this starter version uses browser `localStorage`. A wish is saved only in the browser/device where it was submitted; it will NOT appear for other visitors. To create a genuinely shared guestbook/wishes wall, connect a backend such as Firebase or Supabase and add access rules.
- The requested private/password-protected link cannot be made secure with front-end-only HTML/CSS/JS. A real password gate requires hosting/platform access controls or server-side authentication.
- The gallery, video carousel, voice messages, QR code and real multi-user likes are not wired to cloud storage in this starter. Add your own video/audio files or a backend if you want those shared across devices.
- Autoplay audio is restricted by browsers; the visitor must tap the music control first.
- Countdown is set for December 3, 2026 at midnight in each visitor's local time. Change the date in `script.js` if needed.

Have fun surprising Fatima! ✨
