export const company = {
  legal: 'Sterling Conglomerate LLC',
  street: '8942 North Seneca Street, Suite 681',
  city: 'Weedsport, NY 13166, USA',
  phone: '(680) 223-8961',
  tel: 'tel:+16802238961',
  email: 'sterlingconglomerate@gmail.com',
  support: 'support@digitalfirehouse.com',
  play: 'https://play.google.com/store/apps/details?id=com.digitalfirehouse',
}

export const record = [
  ['Legal name', 'Sterling Conglomerate LLC'],
  ['Entity type', 'New York domestic limited liability company'],
  ['NY Department of State ID', '5952065'],
  ['Formed', '2021, Cayuga County, New York'],
  ['Owner', 'Dave Sterling, sole member'],
  ['Office', '8942 North Seneca Street, Suite 681, Weedsport, NY 13166'],
]

export const businesses = [
  {
    id: 'digital-firehouse', name: 'Digital Firehouse', nebula: 'ember', logo: '/img/logo-dfh.webp',
    kind: 'Fire service software', status: 'Live on web and Android',
    summary: 'Websites, records and communication for fire departments, run from one place.',
    detail: 'Departments use Digital Firehouse to manage members, documents, equipment, call logs, fundraising and their public website. It is our flagship product and where most of our work goes.',
    points: ['Department websites and email', 'Member, document and equipment records', 'Call logs and notifications', 'Recruitment, donations and fundraisers'],
    to: '/digital-firehouse', href: 'https://digitalfirehouse.com', label: 'digitalfirehouse.com',
  },
  {
    id: 'intellect-united', name: 'Intellect United', nebula: 'tide',
    kind: 'Open data library', status: 'Live on web',
    summary: 'New York open data, cleaned up, documented and ready to use.',
    detail: 'Intellect United republishes public datasets with the parts that are usually missing: a plain README, a data dictionary, statistics, an API and a citation back to the agency that published it.',
    points: ['Documented public datasets', 'Browsable records and statistics', 'CSV, JSON and REST API access', 'Every figure linked to its source'],
    href: 'https://intellectunited.com', label: 'intellectunited.com',
  },
  {
    id: 'sterlingcad', name: 'SterlingCAD', nebula: 'slate', logo: '/img/logo-cad.webp',
    kind: 'Design and engineering', status: 'Engineering studio',
    summary: 'CAD, production drawings and CNC work, from sketch to finished part.',
    detail: 'SterlingCAD is the hardware side of the company. It covers 3D modeling, production drawings, CNC programming and prototyping, for our own products and for custom projects.',
    points: ['3D modeling and assemblies', 'Production drawings with GD&T', 'CNC programming and toolpaths', 'Prototyping and fixtures'],
  },
  {
    id: 'boot-blazers', name: 'Boot Blazers', nebula: 'cinder', logo: '/img/logo-boot.webp',
    kind: 'Consumer product', status: 'Product line',
    summary: 'Thin reflective insoles for cold-weather boots.',
    detail: 'Boot Blazers reflect body heat back toward the foot and stay thin enough to fit boots you already own. We designed them for upstate New York winters.',
    points: ['Reflective, low-bulk construction', 'Fits inside existing boots', 'Designed in-house', 'Private-label inquiries welcome'],
  },
  {
    id: 'dogepay', name: 'DogePay', nebula: 'brass', logo: '/img/logo-doge.webp',
    kind: 'Payments software', status: 'In development',
    summary: 'A merchant payments project, still being built.',
    detail: 'DogePay is our research and development work on lower-cost merchant payments. It is not open to the public and does not process payments today.',
    points: ['In development', 'Not yet available'],
  },
]
