# Make Small Wins

Static Next.js site for [makesmallwins](https://github.com/makesmallwins), deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Customize

- Copy and sections: `app/page.js` (contact email, projects, concept sites)
- Styles: `app/globals.css`
- Page title/description: `app/layout.js`
- Photos: `public/images/`
- Concept sites: each lives in `app/concepts/<name>/` with its own styles, and is listed in the `concepts` array in `app/page.js`
- Automation demo and testimonials: set `automationDemo` and `testimonials` at the top of `app/page.js`. Their sections stay hidden until they have real content.

## Contact form

The form posts to [Formspree](https://formspree.io). Create a form there, then add the form ID
(the part after `/f/` in the endpoint) as a repository variable named `NEXT_PUBLIC_FORMSPREE_ID`
under Settings → Secrets and variables → Actions → Variables. For local testing, put it in `.env.local`.
Until it's set, the form opens the visitor's email app with the message pre-filled.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. In the repo, set Settings → Pages → Source to **GitHub Actions**.
