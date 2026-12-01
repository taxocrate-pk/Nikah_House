import { notFound } from 'next/navigation'
import GuidePage, { guideMetadata } from '@/components/guide-page'
import { contractTopics, hubPage } from '@/lib/nikah-hub'

export const dynamicParams = false

export function generateStaticParams() {
  return contractTopics.map(topic => ({ topic }))
}

export async function generateMetadata({ params }) {
  const { topic } = await params
  const page = hubPage(`/nikah/marriage-contract/${topic}`)
  return page ? guideMetadata(page) : {}
}

export default async function ContractTopic({ params }) {
  const { topic } = await params
  const page = hubPage(`/nikah/marriage-contract/${topic}`)
  if (!page) notFound()
  return <GuidePage page={page} />
}
