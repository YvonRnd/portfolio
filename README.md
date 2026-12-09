# Portfolio — Developer & Designer

React 19 + TypeScript + Vite. Bilingue FR/EN, thème sombre/clair, animations Framer Motion + Lenis.

## Démarrer

```bash
npm install
npm run dev      # serveur de dev
npm run build    # typecheck + build de production
npm run lint     # oxlint
```

## Structure

```
src/
  components/
    layout/      Header, Footer
    sections/    Hero, Work, About, Contact
    ui/          composants réutilisables (boutons, curseur, etc.)
  pages/         pages (Home, plus tard les études de cas)
  hooks/         useTheme, useSmoothScroll
  lib/           helpers d'animation (motion.ts)
  i18n/          configuration + locales/fr.json, en.json
  data/          projects.ts (tes projets, bilingues)
  styles/        global.css (tokens de design, thème)
  types/         types partagés
```

## À personnaliser en premier

- `src/data/projects.ts` : tes vrais projets
- `src/i18n/locales/*.json` : tes textes
- `src/components/sections/Contact.tsx` : ton email
- `src/styles/global.css` : couleurs (`--accent`) et polices
