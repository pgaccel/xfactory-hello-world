# Static Info Page

Several fixed informational pages (About, Guide, Policies). Each page shows a title, a short intro and a few labelled sections. A switcher fixed at the bottom of the screen moves between the pages. No data, no saving, no sign-in.

## Run locally

```sh
npm install
npm run build
PORT=3000 npm start
```

Open http://localhost:3000. The light/dark toggle is in the header.

## Configuration

None. The page content lives in `src/lib/info-pages.ts`; replace the placeholder wording there.
