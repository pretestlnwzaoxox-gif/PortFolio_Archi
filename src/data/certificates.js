// Add or edit certificates in this file
// - file: put the file in public/certificates, then set e.g. '/certificates/award.jpg' or '/certificates/award.pdf'
// - url: link to verify the certificate with its issuer (optional)
// - competition: slug of the related competition (optional)
// - sample: delete this once the entry is real, and the "Sample" label disappears
export const certificateTypes = ['Award', 'Participation', 'Course']

export const certificates = [
  { slug: 'iot-award', title: 'Second place, IoT Innovation Hackathon', issuer: 'Competition organizer', date: '2026-08', type: 'Award', competition: 'iot-hackathon', file: '', url: '', sample: true },
  { slug: 'network-course', title: 'Networking Fundamentals', issuer: 'Issuing institution', date: '2026-05', type: 'Course', file: '', url: '', sample: true },
  { slug: 'network-finalist', title: 'Finalist, Network Skills Contest', issuer: 'Competition organizer', date: '2025-04', type: 'Participation', competition: 'network-contest', file: '', url: '', sample: true },
  { slug: 'web-award', title: 'Honorable mention, Web App Hackathon', issuer: 'Competition organizer', date: '2023-10', type: 'Award', competition: 'web-hackathon', file: '', url: '', sample: true },
]
