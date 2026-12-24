# Divyansh Prakash Sharma: portfolio

Live at https://divyansh-portfolio-iota-livid.vercel.app

Built with Next.js, TypeScript and Tailwind CSS, from an open template by Ghost-oo5. All content is my own.

## Where the content is

- `utils/Data/PersonalData.ts`: introduction, contact, education and resume link
- `utils/Data/experience.ts`: jobs
- `utils/Data/projects-data.ts`: selected work
- `utils/Data/skills.ts`: skills
- `public/Divyansh_Prakash_Sharma_Resume.pdf`: the current resume

## Themes

Visitors switch themes with the Theme button, and the site remembers their choice. A link such as `/?theme=blockbuster` opens a theme directly.

- `src/themes/themes.ts`: the list of themes, and `DEFAULT_THEME` for first-time visitors
- `src/themes/themes.css`: the colours of each theme
- `src/themes/Logo.tsx`: the DPS logo, which takes its colours from the theme
- `src/themes/CinemaHero.tsx` and `public/cinema/`: the Blockbuster film scene
- `src/themes/MissionArt.tsx`: the film still on each project
- `src/themes/ComicCover.tsx`: the comic cover, an original character called The Architect

To add a theme, add an entry to the list and a block of colours to the CSS.

## Rule

This site explains the resume in more depth, so the two must agree. The Euinac internship is the one exception: it is left off the resume only to save space. When the resume changes, update these files and the PDF in the same change. Leave out product, client and internal names.

## Run it

    npm install
    npm run dev
