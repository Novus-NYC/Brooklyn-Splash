# Brooklyn Splash

Website for Brooklyn Splash, a brushless hand car wash and steam detailing lot at 225 Montauk Ave, Brooklyn, with a mobile pressure washing van. Built by Novus from the Novus base template.

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Hosted on Vercel

## Project structure

```
src/
  app/                    Routes, root layout, global styles, icons and the social preview image
  lib/
    data/                 Business details and content (edit these to change the site's text)
      site.ts             Name, address, phone, hours, rating, socials, navigation, main calls to action
      packages.ts         Wash packages, prices and mobile van services
      reviews.ts          Google reviews and the photos customers posted with them
      social-clips.ts     Videos for the "Watch the wash" section
    components/
      layout/             Navbar and footer
      home/               Homepage sections, in page order in src/app/page.tsx
      booking/            Closing call to action, booking request form, gift certificate
      pricing/            Price cards with the vehicle size switch
      reviews/            Review photo stories and the quote ticker
      ui/                 Shared pieces: icons, scroll reveal, splash waves, illustrations, video player
public/
  images/                 Photos and the logo
  videos/                 Social clips, review video and their poster frames
```

## Development

```bash
npm install
npm run dev
```

Check a production build before committing:

```bash
npm run build
```