export { courtMarriageCities, onlineMarriageLocations, onlineNikahCountries }
export const onlineNikahSlugs = Object.keys(onlineNikahCountries)
export const courtMarriageSlugs = Object.keys(courtMarriageCities)
export const onlineMarriageSlugs = Object.keys(onlineMarriageLocations)

import { CITY_TEAM } from './site'
import { courtMarriageCities, onlineMarriageLocations, onlineNikahCountries } from './places'
import { onlineNikahContent } from './city-content/online-nikah'
import { onlineMarriageContent as onlineMarriageCore } from './city-content/online-marriage'
import { omPunjab } from './city-content/om-punjab'
import { omSindh } from './city-content/om-sindh'
import { omKp } from './city-content/om-kp'
import { omBalochistan } from './city-content/om-balochistan'

const onlineMarriageContent = { ...onlineMarriageCore, ...omPunjab, ...omSindh, ...omKp, ...omBalochistan }
// Cities added on 15 Dec 2026 have no office of their own: the page says so and uses the nationwide team.
const remoteOnly = slug => !onlineMarriageCore[slug]
import { courtMarriageContent } from './city-content/court-marriage'

function teamFor(slug) { return CITY_TEAM[slug] || CITY_TEAM.overseas }

function assemble(base, content, slug) {
  const { team, reviewer } = teamFor(slug)
  return { ...base, ...content, intro: content.keep ? base.intro : content.intro, team, reviewer }
}

export function getOnlineNikahPage(slug) {
  const place = onlineNikahCountries[slug]
  if (!place) return null
  return assemble({
    type: 'online',
    slug,
    place: place.name,
    placeData: place,
    path: `/online-nikah/${slug}`,
    title: `Online Nikah for Couples in ${place.name} | Nikah House`,
    description: `Arrange an Online Nikah for couples connected with ${place.name}, with consent, witnesses, Nikahnama and document-use requirements reviewed carefully.`,
    eyebrow: `Online Nikah · ${place.name}`,
    heading: `Online Nikah Services For Couples In ${place.name}`,
    intro: `Nikah House coordinates Online Nikah services for couples living in or connected with ${place.name}. The service addresses the Islamic ceremony, identity and consent, witnesses, representation where appropriate, Nikahnama preparation and the separate steps required for civil or official use.`,
    areaServed: place.name,
    subject: `Online Nikah for ${place.name}`,
    schemaType: 'LegalService',
    serviceType: 'Online Nikah Services',
    hero: '/images/nikah-hero.webp',
    imageKind: 'online',
    cta: 'WhatsApp: Discuss Your Case',
  }, onlineNikahContent[slug], slug)
}

export function getCourtMarriagePage(slug) {
  const place = courtMarriageCities[slug]
  if (!place) return null
  return assemble({
    type: 'court',
    slug,
    place: place.name,
    placeData: place,
    path: `/court-marriage/${slug}`,
    title: `Court Marriage in ${place.name} | Nikah House`,
    description: `Lawyer-assisted Court Marriage services in ${place.name}, Pakistan, covering free consent, Nikah, witnesses, documentation and registration.`,
    eyebrow: `Court Marriage · ${place.name}`,
    heading: `Court Marriage In ${place.name} With Complete Documentation`,
    intro: `Nikah House provides Court Marriage services in ${place.name}, Pakistan, for adult couples marrying through free consent. We coordinate the Nikah, witnesses, Nikahnama particulars, supporting documentation and the route to official registration with the competent Pakistani authority.`,
    areaServed: `${place.name}, Pakistan`,
    subject: `Court Marriage in ${place.name}`,
    schemaType: 'LegalService',
    serviceType: 'Court Marriage Services',
    hero: '/images/nikah-ceremony.webp',
    imageKind: 'court',
    cta: 'WhatsApp: Discuss Your Case',
  }, courtMarriageContent[slug], slug)
}

export function getOnlineMarriagePage(slug) {
  const place = onlineMarriageLocations[slug]
  if (!place) return null
  const page = assemble({
    type: 'online-marriage',
    slug,
    place: place.name,
    placeData: place,
    path: `/online-marriage/${slug}`,
    title: `Online Marriage in ${place.name} | Nikah House`,
    description: `Online Marriage guidance for couples connected with ${place.name}, covering identity, consent, Nikah arrangements, documentation and later official use.`,
    eyebrow: `Online Marriage · ${place.name}`,
    heading: `Online Marriage Services In ${place.name}`,
    intro: `Nikah House provides a dedicated Online Marriage service page for couples connected with ${place.name}. We separate the religious Nikah process from civil registration, certificate requirements and later use of the marriage record, so each stage is planned according to the couple's circumstances.`,
    areaServed: `${place.name}, ${place.country}`,
    subject: `Online Marriage in ${place.name}`,
    schemaType: 'Service',
    serviceType: 'Online Marriage Services',
    hero: '/images/nikah-hero.webp',
    imageKind: 'marriage',
    cta: 'WhatsApp: Discuss Online Marriage',
  }, onlineMarriageContent[slug], slug)
  return remoteOnly(slug) ? { ...page, province: place.province, reviewer: 'mohsin', remote: true, updated: '15 December 2026', updatedISO: '2026-12-15', lawyerLabel: `Advocates reviewing ${place.name} marriage records` } : { ...page, province: place.province }
}
