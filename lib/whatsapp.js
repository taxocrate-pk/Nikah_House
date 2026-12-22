// One place that builds every WhatsApp link on the site (owner order, 15 Dec 2026).
// The message names the service and the city of the page the visitor is on and carries the full
// page URL, so the office can see where each enquiry came from. It is derived from the pathname only,
// so the same text is produced on the server (static HTML) and in the browser.
import { singleCityOffice } from '@/components/city-office'
import { courtMarriageCities, onlineMarriageLocations, onlineNikahCountries } from './places'

export const WHATSAPP_NUMBER = '923331127830'
export const WHATSAPP_DISPLAY = '+92 333 112 7830'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const SITE_ORIGIN = 'https://www.nikahhouse.com'

// Service names for the Nikah guide pages, which have no city.
const GUIDE_SERVICES = {
  '/nikah': 'Nikah',
  '/nikah/marriage-contract': 'Nikah Nama',
  '/nikah/marriage-contract/official-record': 'Nikah Nama Registration',
  '/nikah/marriage-contract/translation-for-overseas-use': 'Nikah Nama Translation',
  '/nikah/marriage-contract/certified-copy': 'Certified Nikah Nama Copy',
  '/nikah/nikah-registrar': 'Nikah Registrar',
  '/nikah/nikah-on-phone-virtual-nikah': 'Virtual Nikah',
  '/nikah/second-nikah': 'Second Nikah',
  '/nikah/simple-nikah-mosque': 'Simple Nikah',
}

function clean(pathname) {
  const p = (pathname || '/').split(/[?#]/)[0].replace(/\/+$/, '')
  return p || '/'
}

// Returns { service, city, url } for a pathname. service is null for pages that are not one service
// (home, about, contact, blog); city is null when the page has no city.
export function whatsappContext(pathname) {
  const path = clean(pathname)
  const [section, slug] = path.split('/').filter(Boolean)
  const url = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`
  if (section === 'online-marriage' && onlineMarriageLocations[slug]) return { service: 'Online Marriage', city: onlineMarriageLocations[slug].name, url }
  if (section === 'online-nikah' && onlineNikahCountries[slug]) return { service: 'Online Nikah', city: onlineNikahCountries[slug].name, url }
  if (section === 'court-marriage' && courtMarriageCities[slug]) return { service: 'Court Marriage', city: courtMarriageCities[slug].name, url }
  if (GUIDE_SERVICES[path]) return { service: GUIDE_SERVICES[path], city: null, url }
  return { service: null, city: null, url }
}

// "Assalam o Alaikum, I am interested in your Online Marriage service in Lahore: https://www.nikahhouse.com/online-marriage/lahore"
export function whatsappMessage(pathname) {
  const { service, city, url } = whatsappContext(pathname)
  const what = service ? `${service} service` : 'services'
  return `Assalam o Alaikum, I am interested in your ${what}${city ? ` in ${city}` : ''}: ${url}`
}

export function whatsappHref(pathname) {
  const office = singleCityOffice(pathname)
  return `${office ? `https://wa.me/${office.wa}` : WHATSAPP_URL}?text=${encodeURIComponent(whatsappMessage(pathname))}`
}
