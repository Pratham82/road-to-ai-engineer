# Website

A Vite, React and TypeScript site for the roadmaps and resources in this repo.
Needs Node 20.19+ (or 22.12+) and Python 3.9+.

```bash
npm install
npm run dev      # local server
npm run build    # type check, then write dist/
```

- `build_data.py` reads the links in the root, `resources/`, `roadmaps/` and `study-tracker/docs/` Markdown, plus the interview questions, and writes `src/data.json`. It runs before `dev` and `build`, so new links appear by themselves.
- Vercel builds and deploys every push to `master`, and gives each pull request a preview. The project's root directory is `site`. Keep "Include files outside the root directory" on and "Skip deployments when there are no changes" off, or link changes elsewhere in the repo won't reach the site.
- `src/content.ts` holds the hand-written phase, route and track copy. Update it when the roadmaps change.
