export const STUDIO = {
  name: 'Kora Studio',
  city: 'Bangalore',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '919999999999',
  email: process.env.NEXT_PUBLIC_EMAIL || 'suyambuakila2000@gmail.com',
};
export const waLink = (text = 'Hi, I would like to discuss a project.') =>
  `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(text)}`;
export const mailLink = (subject, body) =>
  `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const TAGS = ['Residential', 'Interiors', 'Hospitality', 'Cultural', 'Workspaces'];
export const TYPES = ['Residential', 'Interiors', 'Hospitality', 'Workspaces'];
export const PROJECTS = [
  { name: 'House 01', place: 'Bangalore', year: '2026', area: '420 m²', tag: 'Concrete residence' },
  { name: 'Cafe Haven', place: 'Mysuru', year: '2025', area: '96 m²', tag: 'Hospitality' },
  { name: 'Studio Flat', place: 'Chennai', year: '2025', area: '58 m²', tag: 'Interiors' },
];
export const STATS = [
  { n: '95%', t: 'of living areas lit by daylight' },
  { n: '70%', t: 'of materials sourced locally' },
  { n: '42', t: 'homes completed since 2019' },
];
