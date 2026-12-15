// Site identity and the lawyers shown on city pages (from the Qanoon Group lawyers register and RULES.md).
export const SITE = {
  name: 'Nikah House',
  url: 'https://www.nikahhouse.com',
  whatsappDisplay: '+92 333 112 7830',
  updated: '30 November 2026',
  updatedISO: '2026-11-30',
}

const P = '/images/lawyers/'
export const LAWYERS = {
  fiaz: { name: 'Fiaz Ahmed Khakh', title: 'Advocate Supreme Court (ASC), Islamabad principal seat and Lahore Registry', short: 'Advocate Supreme Court', city: 'Islamabad / Lahore', photo: `${P}fiaz-ahmed-khakh.webp` },
  mohsin: { name: 'Mohsin Ali Shah', title: 'Consulting Lawyer; Chairman, Qanoon Group; M.A., LL.B.', short: 'Consulting Lawyer, M.A., LL.B.', city: 'Karachi', photo: `${P}mohsin-ali-shah.webp` },
  sobia: { name: 'Sobia Mohsin', title: 'Advocate, family law', short: 'Advocate, family law', city: 'Karachi', photo: `${P}sobia-mohsin.webp` },
  zaheer: { name: 'Zaheer Ahmed Qazi', title: 'Advocate High Court (AHC)', short: 'Advocate High Court', city: 'Karachi', photo: `${P}zaheer-ahmed-qazi.webp` },
  akhtar: { name: 'Akhtar Bhatti', title: 'Advocate, Sindh High Court; Hyderabad partner', short: 'Advocate, Sindh High Court', city: 'Hyderabad', photo: `${P}akhtar-bhatti.webp` },
  shahnawaz: { name: 'Shah Nawaz', title: 'Advocate, Sindh High Court (Karachi and Hyderabad)', short: 'Advocate, Sindh High Court', city: 'Hyderabad', photo: `${P}shah-nawaz.webp` },
  rana: { name: 'Rana Shafqat Rasool', title: 'Advocate High Court (AHC); Faisalabad partner', short: 'Advocate High Court', city: 'Faisalabad', photo: `${P}rana-shafqat-rasool.webp` },
  junaid: { name: 'Muhammad Junaid Kahloon', title: 'Advocate High Court (AHC)', short: 'Advocate High Court', city: 'Lahore', photo: `${P}muhammad-junaid-kahloon.webp` },
  kashif: { name: 'Kashif Mumtaz', title: 'Advocate High Court (AHC)', short: 'Advocate High Court', city: 'Islamabad / Rawalpindi', photo: `${P}kashif-mumtaz.webp` },
  usman: { name: 'Muhammad Usman Bhatti', title: 'Advocate High Court (AHC)', short: 'Advocate High Court', city: 'Islamabad / Rawalpindi', photo: `${P}muhammad-usman-bhatti.webp` },
}

// RULES.md city table: photos and reviewing lawyer per city.
export const CITY_TEAM = {
  karachi: { team: ['sobia', 'zaheer'], reviewer: 'mohsin' },
  hyderabad: { team: ['akhtar', 'shahnawaz'], reviewer: 'mohsin' },
  faisalabad: { team: ['rana', 'mohsin'], reviewer: 'fiaz' },
  lahore: { team: ['junaid', 'mohsin'], reviewer: 'fiaz' },
  islamabad: { team: ['kashif', 'usman', 'fiaz'], reviewer: 'fiaz' },
  rawalpindi: { team: ['kashif', 'usman', 'fiaz'], reviewer: 'fiaz' },
  overseas: { team: ['fiaz', 'mohsin'], reviewer: 'fiaz' },
}

// Approved official sources (DNA 3.0 §5). Official links are not counted against the external-link cap.
export const SOURCES = {
  mflo: ['Muslim Family Laws Ordinance, 1961 (Pakistan Code)', 'https://pakistancode.gov.pk/pdffiles/administratordf5df7bd70945d88e28f6a85c1a9ef6b.pdf'],
  scmra: ['Sindh Child Marriages Restraint Act, 2013 (Sindh Laws)', 'https://www.sindhlaws.gov.pk/setup/publications_SindhCode/PUB-15-000083.pdf'],
  pcmra: ['Punjab Child Marriage Restraint Act, 2026 (Punjab Laws)', 'https://www.punjablaws.gov.pk/lawspdf/3009.pdf'],
  ictcmra: ['Islamabad Capital Territory Child Marriage Restraint Act, 2025 (Pakistan Code)', 'https://pakistancode.gov.pk/pdffiles/administratorecc8e12e1de9dfa4925e655c9cd5a385.pdf'],
  nadra: ['NADRA (National Database and Registration Authority)', 'https://www.nadra.gov.pk/'],
}

// Added 15 Dec 2026 for the divisional-city Online Marriage pages.
SOURCES.bcmra = ['The Balochistan Child Marriages Restraint Act, 2025 (Balochistan Prosecution Department)', 'https://prosecution.balochistan.gov.pk/wp-content/uploads/2026/01/The-Balochistan-Child-Marriages-Restraint-Act-2025.pdf']
SOURCES.fca = ['West Pakistan Family Courts Act, 1964, section 23 (Pakistan Code)', 'https://pakistancode.gov.pk/pdffiles/administratorf08eaec19066a65a1b82cb4ad49feb4d.pdf']
