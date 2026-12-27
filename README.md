# Yo Vibes

Yonatan's international and Ethiopian music web app — all in one place.

A static, phone-first music app that runs entirely in the browser:

- Discover New Music home screen with category tiles and Recently Played
- Full songs play inside the app through YouTube embeds
- Search, playlist, and favorites saved on the phone
- Add your own songs by YouTube, Spotify, or MP3 link
- **From Storage**: pick audio files from your phone; they save inside the
  app (IndexedDB) and play fully offline
- Profile photo from your gallery, saved on the phone
- Offline reopen through a service worker, and Add to Home Screen support
  on iPhone Safari

## Run it

Open `index.html` in a browser, or serve this folder with any static host.
On GitHub Pages: Settings → Pages → Build and deployment → Deploy from a
branch → `main` / (root).

All personal data (playlist, favorites, profile photo, offline songs)
stays in the browser on the device. Nothing is sent to a server.
