import { notFound } from 'next/navigation'
import CityPage from '@/components/city-page'
import { MoneyLead } from '@/components/legacy-lead'
import { courtMarriageSlugs, getCourtMarriagePage } from '@/lib/service-pages'

export const dynamicParams = false

export function generateStaticParams() {
  return courtMarriageSlugs.map(city => ({ city }))
}

export async function generateMetadata({ params }) {
  const { city } = await params
  const page = getCourtMarriagePage(city)
  if (!page) return {}
  const url = `https://www.nikahhouse.com/court-marriage/${city}`
  return { title: page.title, description: page.description, alternates: { canonical: url }, openGraph: { title: page.title, description: page.description, url, type: 'website' } }
}

export default async function CourtMarriageCityPage({ params }) {
  const { city } = await params
  const page = getCourtMarriagePage(city)
  if (!page) notFound()
  return <CityPage page={page} lead={page.keep ? <MoneyLead online={false} place={page.placeData} /> : null} />
}
