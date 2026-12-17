# Portfolio website (Next.js)

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Edit your content
- **All your text, links, projects, education and contact details:** `src/data/portfolio.ts`
- **Your photo:** save it as `public/profile.jpg` (square or portrait works best). Until then, your initials are shown.
- **Resume:** set `resumeUrl` in `src/data/portfolio.ts` to your PDF (e.g. `/resume.pdf` after putting the file in `public/`).

## Structure
```
src/
  app/                  pages (routes)
    page.tsx            Home
    about/              About
    projects/           Projects
    education/          Education
    contact/            Contact Us
    layout.tsx          page shell (navbar, footer, theme)
    globals.css         colours, dark mode, glass effect
  components/           navbar, theme toggle, footer, cards, form, icons...
  data/portfolio.ts     your content
public/                 images (put profile.jpg here)
```

## Notes
- Navbar floats, stays visible while scrolling, has rounded corners and a frosted-glass look.
- The light/dark toggle is in the navbar. The choice is saved in the browser, and the first visit follows the system setting.
- The contact form opens the visitor's email app with the message filled in. No server is needed.
