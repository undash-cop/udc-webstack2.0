# Undash-cop Website

The website for Undash-cop Private Limited, built with React, TypeScript, and Vite and hosted on Netlify.

## Quick Start

### Prerequisites
- **Node.js 22+**
- npm 10+
- Git

### Installation
```bash
git clone https://github.com/undash-cop/udc-webstack2.0.git
cd udc-webstack2.0
npm install
```

### Development
```bash
npm run dev
```

**Access**: http://localhost:5173

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Framer Motion
- **Backend services**: EUP Suite APIs on `app.undash-cop.com` for recruitment, demo booking, and the contact form
- **Hosting**: Netlify
- **SEO**: Prerendered page metadata and blog posts, generated sitemap, RSS and Atom feeds

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build the site, sitemap, feeds, and prerendered pages |
| `npm run build:optimized` | Optimize images, then build (used by Netlify) |
| `npm run build:production` | Alias for `npm run build` |
| `npm run build:analyze` | Build and analyze bundle size |
| `npm run preview` | Preview production build |
| `npm run start` | Build and preview |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run type-check` | Run TypeScript type checking |
| `npm test` | Run tests |
| `npm run check:links` | Check external links |
| `npm run generate:sitemap` | Generate sitemap and feeds |
| `npm run optimize:images` | Optimize images |
| `npm run clean` | Clean build artifacts |
| `npm run check:node` | Check Node.js version |
| `npm run upgrade:node22` | Upgrade to Node.js 22 |

## Configuration

Copy `env.example` to `.env.local` for local development. `VITE_` variables are exposed in the browser bundle, so never put secrets in them.

| Variable | Purpose |
|----------|---------|
| `VITE_APP_BASE_URL` | Site base URL |
| `VITE_APP_ENV` | Environment name |
| `VITE_GA_TRACKING_ID` | Google Analytics ID (loaded only after consent) |
| `VITE_RECRUITMENT_API_BASE` | Recruitment API |
| `VITE_USE_STATIC_JOBS` | Use the bundled job listings instead of the API |
| `VITE_MEETINGS_API_BASE` | Demo booking API |
| `VITE_APP_BOOKING_ORIGIN` | Origin of the booking pages |

See [docs/CAREERS_API.md](./docs/CAREERS_API.md) and [docs/DEMO_BOOKING_API.md](./docs/DEMO_BOOKING_API.md) for the API integrations.

## Deployment

Netlify builds and deploys the site from the `main` branch using `netlify.toml`. Redirects live in `public/_redirects`; the build adds redirects for retired content URLs.

Scheduled blog posts go live on the next build. The `.github/workflows/scheduled-rebuild.yml` workflow triggers a daily rebuild when the `NETLIFY_BUILD_HOOK_URL` repository secret is set.

## Project Structure

```
├── src/
│   ├── components/        # Reusable UI components
│   ├── config/            # API configuration
│   ├── contexts/          # React contexts
│   ├── data/              # Products, blog posts, case studies, resources, jobs
│   ├── hooks/             # Custom React hooks
│   ├── layouts/           # Layout components
│   ├── pages/             # Application pages
│   ├── services/          # Recruitment and booking API clients
│   ├── ssr/               # Blog prerendering
│   └── utils/             # Utility functions
├── public/                # Static assets
├── scripts/               # Build and maintenance scripts
├── tests/                 # Unit tests
├── docs/                  # Integration notes
├── netlify.toml           # Netlify configuration
└── package.json           # Dependencies and scripts
```

## Troubleshooting

**Node.js version**
```bash
node --version   # should be 22 or later
```

**Build failures**
```bash
npm run clean
npm ci
npm run build
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run type-check`, `npm run lint`, and `npm test`
4. Submit a pull request

## License

This project is proprietary software of Undash-cop Private Limited.

## Support

- Email: info@undash-cop.com
- Website: https://undash-cop.com
