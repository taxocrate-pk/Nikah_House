import { notFound } from 'next/navigation'
import CityPage from '@/components/city-page'
import { MarriageLead } from '@/components/legacy-lead'
import { getOnlineMarriagePage, onlineMarriageSlugs } from '@/lib/service-pages'

export const dynamicParams = false

export function generateStaticParams() {
  return onlineMarriageSlugs.map(location => ({ location }))
}

export async function generateMetadata({ params }) {
  const { location } = await params
  const page = getOnlineMarriagePage(location)
  if (!page) return {}
  const url = `https://www.nikahhouse.com/online-marriage/${location}`
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.title, description: page.description, url, type: 'website' },
  }
}

export default async function OnlineMarriageLocationPage({ params }) {
  const { location } = await params
  const page = getOnlineMarriagePage(location)
  if (!page) notFound()
  return <CityPage page={page} lead={page.keep ? <MarriageLead place={page.placeData} /> : null} />
}
