// src/data/projectsData.js

export const CATEGORIES = [
  {
    id: 'english',
    title: 'English',
    tag: 'Language & Speech',
    shortDesc: 'Video vlog berbahasa Inggris tentang diri sendiri, kegiatan, keluarga, dan kampung halaman.',
    color: 'bg-sky-200',
    items: [
      {
        name: '1. Introduction',
        date: 'ENGLISH VLOG',
        desc: 'Video vlog perkenalan diri.',
        link: 'https://drive.google.com/file/d/1PBQmJk8uV5uujNgCfgOoYX49yuXsJ0w6/view',
        semester: 1,
        featured: true,
      },
      {
        name: '2. Daily Activities',
        date: 'ENGLISH VLOG',
        desc: 'Video vlog tentang kegiatan sehari-hari.',
        link: 'https://drive.google.com/file/d/1E5MEy4-ad6nsMikS7zP-jR63fIWEHTOT/view',
        semester: 1,
      },
      {
        name: '3. Family And Friends',
        date: 'ENGLISH VLOG',
        desc: 'Video vlog tentang keluarga dan teman-teman.',
        link: 'https://drive.google.com/file/d/1od8XUFw06vp7GjdBW0t4PN3tWRIlbDrb/view',
        semester: 1,
      },
      {
        name: '4. Hometown',
        date: 'ENGLISH VLOG',
        desc: 'Video vlog tentang kampung halaman.',
        link: 'https://drive.google.com/file/d/11Svc5VrvAehFRoeRS98eUlGSwcSpoCj7/view',
        semester: 1,
      },
      {
        name: '5. Podcast About Past Experience',
        date: 'ENGLISH PODCAST',
        desc: 'Podcast berbahasa Inggris tentang pengalaman masa lalu.',
        link: 'https://drive.google.com/file/d/1Sf1UOb8Nh_9bTJ2lPaDKhx7OhIaKMuyM/view',
        semester: 1,
      }
    ]
  },
  {
    id: 'it',
    title: 'IT',
    tag: 'Coding & Design',
    shortDesc: 'Proyek React untuk score tracker dan analisis pertandingan.',
    color: 'bg-accent', // Kuning utama
    items: [
      {
        name: 'React Project',
        date: 'SCORCER',
        desc: 'Scorcer adalah web score tracker untuk informasi peringkat dan analisis pertandingan.',
        link: 'https://react-project-3o4lu45kz-azuka-desus-projects.vercel.app',
        semester: 1,
        featured: true,
      }
    ]
  }
];

export const PROJECTS = CATEGORIES.flatMap((category) =>
  category.items.map((item, index) => ({
    ...item,
    id: `${category.id}-${index + 1}`,
    category: category.title,
    categoryId: category.id,
  }))
);