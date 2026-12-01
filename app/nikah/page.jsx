import GuidePage, { guideMetadata } from '@/components/guide-page'
import { hubPage } from '@/lib/nikah-hub'

const page = hubPage('/nikah')
export const metadata = guideMetadata(page)

export default function NikahGuide() {
  return <GuidePage page={page} />
}
