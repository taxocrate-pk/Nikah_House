import GuidePage, { guideMetadata } from '@/components/guide-page'
import { hubPage } from '@/lib/nikah-hub'

const page = hubPage('/nikah/marriage-contract')
export const metadata = guideMetadata(page)

export default function MarriageContractGuide() {
  return <GuidePage page={page} />
}
