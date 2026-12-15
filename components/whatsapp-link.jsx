'use client'

import { usePathname } from 'next/navigation'
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, WHATSAPP_URL, whatsappHref } from '@/lib/whatsapp'

export { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, WHATSAPP_URL }

// The only way a WhatsApp link is written on this site. The pre-filled message names the service and
// city of the current page and carries its full URL (see lib/whatsapp.js).
export default function WhatsAppLink({ children, className, ...rest }) {
  const href = whatsappHref(usePathname())
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>{children}</a>
}
