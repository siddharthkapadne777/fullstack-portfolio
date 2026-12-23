# Siddharth Kapadne | Developer Portfolio

A responsive personal portfolio showcasing Siddharth Kapadne's full-stack development work, technical skills, experience, education, and achievements.

## Features

- Animated hero with an interactive skill sphere and scroll-driven transitions
- Profile summary and animated impact statistics
- Filterable skills with technology icons
- Featured projects with expandable details, tech stacks, and project links
- Experience timeline, hackathon achievements, and education cards
- Contact section with copy buttons, social links, and an email composition form
- Responsive layouts and mobile navigation

## Built with

React 19, Vite 6, Tailwind CSS 4, GSAP with ScrollTrigger, Lenis, and Lucide React.

## Getting started

Use Node.js 22 and npm. From the project directory, run

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and preview the production site, run

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Project structure

```text
src/
  components/       Portfolio sections and interactive elements
  data/             Profile, skills, projects, experience, and education content
  utils/            Shared scroll animation helpers
  App.jsx           Page composition and smooth scrolling
  index.css         Global styles and responsive layouts
  main.jsx          React entry point
public/
  images/           Hero and project images
  icons/skills/     Technology icons and attribution notes
```

## Customizing content

Edit `src/data/portfolioData.js` to update personal information, skills, projects, experience, achievements, and education. Place images in `public/images/` and reference them with paths beginning with `/images/`.

The contact form opens an email composition window using the visitor's mail handler. It has no server-side message delivery. Contact details and social URLs come from `PERSONAL_INFO`.

## Deployment

Deploy the contents of `dist/` to a static hosting service after running `npm run build`. Asset paths currently assume the site is hosted at the domain root. Subdirectory deployments require updating the Vite base and asset paths.

## Asset credits

Technology icon attribution notes are in [`public/icons/skills/ATTRIBUTION.md`](public/icons/skills/ATTRIBUTION.md).

## Contact

- [GitHub](https://github.com/siddharthkapadne777)
- [LinkedIn](https://www.linkedin.com/in/siddharth-kapadne-6161ba333)
- [Email](mailto:siddharthkapadne5@gmail.com)
