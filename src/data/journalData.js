// src/data/journalData.js

export const JOURNAL_PROFILE = {
  // Taruh file fotomu di: public/img/photo_2026-09-24_06-56-28 (3).jpg
  photoSrc: '/img/photo_2026-09-24_06-56-28 (3).jpg',
  photoAlt: 'Ahmad Banyu Azka Zain — HSI Boarding School',
  summary:
    'Catatan kelanjutan belajar di tahun ajaran ke-2 HSI Boarding School, mendalami JavaScript dan React serta menargetkan hafalan Al-Qur’an Juz 28.',
};

export const JOURNAL_CERTIFICATES = [
  {
    id: 'mahirdev-dasar-web',
    title: 'Dasar Web Development',
    issuer: 'MAHIR.DEV ACADEMY · Official Credential',
    issuedOn: '05 Nov 2026, 14:18 UTC',
    credentialId: 'MAHIR-C-2026-PQD6-9NJE-3CVY',
    note: 'Sertifikat penyelesaian pembelajaran dasar web development atas nama Ahmad Banyu Azka Zain.',
    // Taruh file PDF-mu di: public/journal/Sertifikat MahirDev (Dasar Web Developer).pdf
    pdfSrc: '/journal/Sertifikat MahirDev (Dasar Web Developer).pdf',
  },
];

export const JOURNAL_SOCIALS = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@just_a_water04',
    url: 'https://instagram.com/just_a_water04',
    badgeColor: 'bg-accent',
    description: 'Akun Instagram pribadi untuk update aktivitas dan cerita singkat.',
    actionType: 'link',
  },
  {
    id: 'discord',
    platform: 'Discord',
    handle: 'banyuzain04',
    url: '',
    badgeColor: 'bg-sky-200',
    description: 'Username Discord untuk diskusi coding, belajar bareng, atau komunikasi.',
    actionType: 'copy',
  },
  {
    id: 'github',
    platform: 'GitHub',
    handle: 'banyuzain04-source',
    url: 'https://github.com/banyuzain04-source',
    badgeColor: 'bg-emerald-200',
    description: 'Repositori kode, latihan JavaScript/React, dan proyek portofolio.',
    actionType: 'link',
  },
];