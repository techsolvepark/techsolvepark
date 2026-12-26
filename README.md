# Tech Solve Park website

Next.js (static export), React and Tailwind CSS.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to out/
```

- Business details (WhatsApp, email, Instagram) and service text: `src/lib/site.ts`
- Pages: `src/app`, parts: `src/components`, colours and styles: `src/app/globals.css`
- Anything still missing shows on the site as `[NEEDED: ...]`
- The contact form opens WhatsApp with the message filled in. It stores nothing.
- Video ads on the home page: `src/lib/ads.ts`, files in `public/ads` (540 x 960 MP4 and a WebP cover)
