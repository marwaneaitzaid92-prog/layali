# LAYLA MOMTI3A (ليلة ممتعة)
Offline, private Android app (Capacitor) for married adult couples (18+). 100 numbered positions, scratch-to-reveal, 4 languages (ar/en/fr/es), favorites, recents, search, themes. No account, no tracking.

## Upload to GitHub
1. Unzip. `package.json`, `capacitor.config.json`, `scripts/`, `src/`, `.github/` must sit in the repo ROOT.
2. Create repo `LAYLA-MOMTI3A`, then in the folder: `git init && git add . && git commit -m init && git branch -M main && git remote add origin https://github.com/YOUR-USER/LAYLA-MOMTI3A.git && git push -u origin main`
3. Actions tab -> "Android APK" -> Run workflow (it also runs on every push to main). Download the APK from the run page -> Artifacts.

## Local
`npm install && npm run gen && npm run build && npx cap add android && npx cap sync android` (Android Studio / JDK 17 needed to build).
Open `www/index.html` in a browser for a quick preview.

## Layout
`src/` app (index.html, app.js, i18n.js, svg/001-100.svg) · `scripts/gen.js` regenerates SVGs · `scripts/build.js` validates and copies src -> www.
