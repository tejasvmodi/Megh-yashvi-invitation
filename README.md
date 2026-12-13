# Yashvi & Megh wedding invitation (React + Vite)

## Run it
```
npm install
npm run dev        # opens a local preview
npm run build      # makes the finished site in the dist/ folder
npm run preview    # test the built site locally
```
Upload the contents of `dist/` to any host (Netlify, Vercel, GitHub Pages, your own server).

## Wishes page (stored in Firebase)
Guests tap "Send your wishes", enter their name and wish, and it is saved in Firebase Firestore
with a server timestamp. The page shows the newest wish first and updates live. The
"Download CSV" button on that page saves every wish as `wishes.csv` (`timestamp,name,wish`).

### One-time Firebase setup
1. Go to https://console.firebase.google.com and create a project (the free Spark plan is enough).
2. **Build > Firestore Database > Create database** (production mode, pick a region near you).
3. **Rules** tab: paste the contents of `firestore.rules` from this project and click Publish.
4. **Project settings > Your apps > Web (`</>`)**: register an app and copy the config values.
5. Locally: copy `.env.example` to `.env` and paste the values. Then `npm run dev`.

### Deploy on Vercel (free Hobby plan)
1. Push the project to GitHub (`node_modules`, `dist` and `.env` are ignored).
2. In Vercel: Add New > Project > pick the repo. Framework Vite is detected
   (build command `npm run build`, output folder `dist`).
3. Before deploying, open **Environment Variables** and add the six `VITE_FIREBASE_...` values.
4. Deploy. Wishes now work with no server.

Notes: the Firebase web config is not a secret. What protects your data is `firestore.rules`
(guests can only add a valid wish; nobody can edit or delete from the site). To remove a
wish, delete it in the Firebase console. The site is hosted on Vercel, but the wishes live in Firebase.

## Change things
- **Names, dates, venue, wording:** `src/data.js`
- **Photos:** put images in `src/assets/photos/` (jpg, png or webp). They appear in the
  "Pre-wedding shoot" carousel in file-name order. Any number works.
- **Music:** replace `src/assets/music.mp3` with your own mp3 (keep the same name).
- **Look and colours:** `src/styles.css`

## Notes
- Music tries to start when the page loads. Phones and many browsers block that, so it
  starts on the visitor's first touch, scroll or key press. The Play/Pause button always works.
- "Add to calendar" opens Google Calendar with the event filled in.
- Fonts load from Google Fonts. Without internet the page falls back to a plain serif font.
