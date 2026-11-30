import { notFound } from 'next/navigation'
import CityPage from '@/components/city-page'
import { MoneyLead } from '@/components/legacy-lead'
import { getOnlineNikahPage, onlineNikahSlugs } from '@/lib/service-pages'

export const dynamicParams = false

export function generateStaticParams() {
  return onlineNikahSlugs.map(country => ({ country }))
}

export async function generateMetadata({ params }) {
  const { country } = await params
  const page = getOnlineNikahPage(country)
  if (!page) return {}
  const url = `https://www.nikahhouse.com/online-nikah/${country}`
  return { title: page.title, description: page.description, alternates: { canonical: url }, openGraph: { title: page.title, description: page.description, url, type: 'website' } }
}

export default async function OnlineNikahCountryPage({ params }) {
  const { country } = await params
  const page = getOnlineNikahPage(country)
  if (!page) notFound()
  return <CityPage page={page} lead={page.keep ? <MoneyLead online place={page.placeData} /> : null} />
}
