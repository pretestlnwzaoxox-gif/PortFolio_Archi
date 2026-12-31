// Add or edit certificates in this file
// - file: put the file in public/certificates, then set e.g. '/certificates/award.jpg' or '/certificates/award.pdf'
// - url: link to verify the certificate with its issuer (optional)
// - competition: slug of the related competition (optional)
// - sample: delete this once the entry is real, and the "Sample" label disappears
export const certificateTypes = ['Award', 'Participation', 'Course']

export const certificates = [
  { slug: 'bim-course', title: 'Introduction to BIM', issuer: 'Issuing institution', date: '2026-05', type: 'Course', file: '', url: '', sample: true },
  { slug: 'waterfront-award', title: 'Second place, Waterfront Public Space Competition', issuer: 'Competition organizer', date: '2025-11', type: 'Award', competition: 'waterfront-competition', file: '', url: '', sample: true },
  { slug: 'reuse-participation', title: 'Finalist, Building Reuse Workshop', issuer: 'Competition organizer', date: '2025-04', type: 'Participation', competition: 'reuse-workshop', file: '', url: '', sample: true },
  { slug: 'small-house-award', title: 'Honorable mention, Small House Competition', issuer: 'Competition organizer', date: '2023-10', type: 'Award', competition: 'small-house-competition', file: '', url: '', sample: true },
]
