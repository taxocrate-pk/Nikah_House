import GuidePage, { guideMetadata } from '@/components/guide-page'
import { hubPage } from '@/lib/nikah-hub'

const page = hubPage('/nikah-nama')
export const metadata = guideMetadata(page)

export default function NikahNamaGuide() {
  return <GuidePage page={page} />
}
