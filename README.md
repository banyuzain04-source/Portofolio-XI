# Portofolio XI

Portfolio website of Ahmad Banyu Azka Zain for Class XI, built with React and Vite.

## Project Overview

The portfolio includes:

- A Home page with featured/current projects
- A semester-based Projects archive
- English vlog and podcast projects
- An IT project for the Scorcer React website
- An interactive About journal
- A responsive Clean Neo-Brutalism interface

## Tech Stack

- React
- Vite
- Tailwind CSS
- Lucide React
- GSAP

## Getting Started

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Project Links

### English

- [Introduction](https://drive.google.com/file/d/1PBQmJk8uV5uujNgCfgOoYX49yuXsJ0w6/view)
- [Daily Activities](https://drive.google.com/file/d/1E5MEy4-ad6nsMikS7zP-jR63fIWEHTOT/view)
- [Family and Friends](https://drive.google.com/file/d/1od8XUFw06vp7GjdBW0t4PN3tWRIlbDrb/view)
- [Hometown](https://drive.google.com/file/d/11Svc5VrvAehFRoeRS98eUlGSwcSpoCj7/view)
- [Podcast About Past Experience](https://drive.google.com/file/d/1Sf1UOb8Nh_9bTJ2lPaDKhx7OhIaKMuyM/view)

### IT

- [Scorcer React Project](https://react-project-3o4lu45kz-azuka-desus-projects.vercel.app)

## Adding Semester 2 Projects

Add a project entry to the relevant `items` array in `src/data/projectsData.js`:

```jsx
{
  name: 'Project Name',
  date: 'PROJECT TYPE',
  desc: 'Project description.',
  link: 'https://project-url.example',
  semester: 2,
  featured: false,
}
```

The Projects page will automatically move it into the Semester 2 section and replace the Coming Soon placeholder.
