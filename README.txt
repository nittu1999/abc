THS OVEN — The Hearth Studio Bakery Tracker (installable app package)
==================================================

Why this isn't a plain .apk file
---------------------------------
I can't build a real Android .apk in this environment — that needs the Android
SDK, Gradle, and Google's Maven repository, none of which are reachable here.
Instead, I've packaged the bakery app for The Hearth Studio as a Progressive Web App (PWA): a small
set of web files that install on Android exactly like an app — home screen
icon, full-screen window, no browser bar, works offline — and that you can
also turn into a genuine installable .apk in a few clicks using a free tool.
No coding required either way.

What's in this folder
----------------------
  index.html            the app, fully self-contained (fonts/React load from the
                         internet, but the app code itself is bundled inside this
                         one file so hosts serve it correctly)
  app.jsx                a plain copy of the app's source code, for reference /
                         for me to edit when you ask for changes — not loaded
                         directly by index.html
  manifest.json          tells Android this is an installable app
  sw.js                  lets it work offline after first load
  icon-192.png / icon-512.png / icon-maskable-512.png   app icons

Your data is saved with the browser's local storage, on-device only —
nothing is uploaded anywhere.


OPTION A — Install it as an app today (fastest)
------------------------------------------------
1. Put this folder online somewhere free:
     • GitHub Pages (if you have a GitHub account):
         - Create a new repository, upload all the files in this folder
           to it, then in the repo's Settings → Pages, set the source to
           the main branch. You'll get a URL like
           https://yourname.github.io/reponame/
     • or Netlify Drop (no account needed):
         - Go to https://app.netlify.com/drop in a browser
         - Drag this whole folder onto the page
         - You'll get an instant https:// URL

2. Open that URL on your Android phone in Chrome.

3. Tap the ⋮ menu → "Add to Home screen" / "Install app".

That's it — you now have a THS Oven app icon on your home screen that opens
full-screen, no browser chrome, and keeps working offline.


OPTION B — Get an actual installable .apk file
-------------------------------------------------
Once you've hosted the app (step 1 above), you can wrap it into a real .apk:

1. Go to https://www.pwabuilder.com
2. Paste in your hosted URL (from Option A, step 1) and press "Start".
3. PWABuilder will scan the app and confirm it's installable.
4. Click "Package for stores" → choose "Android" → download the package.
5. You'll get a signed .apk (or .aab) you can install directly on a phone
   (enable "Install unknown apps" for your browser/file manager first) or
   submit to the Play Store.

This takes about 5 minutes and is entirely free.


Updating the app later
------------------------
If you ask me for changes, I'll give you an updated index.html (or full folder)
— just re-upload it to the same hosting location and everything updates,
including any app you've already installed via PWABuilder next time you
rebuild it.


If the app gets stuck on "Loading…" or shows a red error box
------------------------------------------------------------------
Earlier versions of this package had two hosting bugs, both fixed now:
  1. The app's code lived in a separate .jsx file, which some hosts (GitHub
     Pages included) serve as a file type browsers refuse to run as code.
  2. A fix for that loaded a JSX-to-JavaScript converter from an external
     CDN link at the moment the page opened, which could fail depending on
     the visitor's network.

Everything the app needs — React, and the app's own code (already converted
to plain JavaScript ahead of time) — is now bundled directly inside
index.html. There's nothing left to fetch except the page itself and
(optionally) a Google font for the headings, which the app works fine
without if that's blocked.

IMPORTANT — if you already tested an earlier version on this device:
Your phone may have saved ("cached") the old, broken version so it keeps
showing up even after you re-upload the fix. Do this once to clear it:
  1. Tap the padlock / "i" icon next to the web address in Chrome
  2. Tap "Site settings" (or "Permissions")
  3. Tap "Delete data on device" / "Clear & reset", then confirm
  4. Reload the page
Or, to quickly check whether the fix worked before doing that: open the
same link in an Incognito/Private tab — that always loads fresh.

This won't happen again going forward — the app now always checks for the
latest version first and only uses a saved copy if you're offline.

