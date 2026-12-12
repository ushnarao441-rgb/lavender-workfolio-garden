# Ushna Dilshad — Student Portfolio

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploying on Netlify

Netlify runs `bun run build` and publishes `dist/client`, as configured in `netlify.toml`.
Netlify builds use the Netlify TanStack Start Vite plugin for server-side rendering instead of Nitro. Other builds retain the Lovable/Nitro setup.

## Editing the portfolio

- `src/data/portfolio.ts`: all personal facts, interests, skill categories, projects, contact links, the `showAchievements` flag, and the single `contact.formEndpoint` setting.
- `src/components/portfolio/`: individual Navbar, Hero, About, Education, Skills, Projects, Achievements, Contact, and Footer sections. Shared helpers live in `shared/`.
- `src/styles.css`: lavender design tokens, typography, layout, and reduced-motion-aware animations.
- `src/routes/index.tsx`: the single scrolling page and its share metadata.
- `src/test/portfolio.test.ts`: education accuracy, safe link handling, placeholder honesty, and form validation checks. Run `npm test`.

## Details still needed

- Real email address and GitHub profile URL — supplied and shown in the Contact section. LinkedIn is not part of this portfolio.
- Projects supplied: Phishing Email Risk Scorer (completed console-based project), Trekit (travel agency website), and PhishingGuard (phishing email detector website in progress). Technologies and project/repository URLs have not been supplied. Trekit’s completion status is unspecified.
- Achievements are removed from the page and navigation.
- A form service endpoint to receive messages. Until supplied, valid submissions clearly say that nothing has been sent and retain the message. No backend or email delivery is included.

Only the supplied program and semester are shown. No university, grades, usernames, awards, certificates, or completed projects have been invented. The illustration represents a decorative robot, not the portfolio owner.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
