import { notFound } from 'next/navigation'
import GuidePage, { guideMetadata } from '@/components/guide-page'
import { hubPage, namaTopics } from '@/lib/nikah-hub'

export const dynamicParams = false

export function generateStaticParams() {
  return namaTopics.map(topic => ({ topic }))
}

export async function generateMetadata({ params }) {
  const { topic } = await params
  const page = hubPage(`/nikah-nama/${topic}`)
  return page ? guideMetadata(page) : {}
}

export default async function Topic({ params }) {
  const { topic } = await params
  const page = hubPage(`/nikah-nama/${topic}`)
  if (!page) notFound()
  return <GuidePage page={page} />
}
