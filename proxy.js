import { NextResponse } from 'next/server'

// nikahhouse.com used to be a WordPress site. It was hacked and spam posts were injected
// (Turkish betting "mostbet-giris", "crypto-nedir", Vietnamese "xo-so"/"tai-xiu" casino posts, etc.).
// The Next.js site never serves them, but Google still holds the old URLs. Answer 410 Gone
// (after Next's usual trailing-slash 308) so they drop out of the index quickly.
const SPAM = /(xbet|1win|mostbet|melbet|bet365|betting|bahis|bets?\b|casino|kazino|slot|gacor|deneme-bonus|bonus|giris|nedir|kripto|crypto|bitcoin|forex|xo-so|tai-xiu|b52club|hitclub|iwin|rikvip|go88|sunwin|roulette|poker|aviator|bukmeker|viagra|cialis|pharma|pills|porn|escort|loan|sp5der|hoodie|youtube|billionaire|discover-who|kazanc|rusya|tyyar|chess|%d0|%d1|%c9|%c3)/i
// Old WordPress system, archive and query URLs that the Next.js site has no equivalent for.
const WP = /^\/(wp-content|wp-includes|wp-json|wp-admin|wp-login\.php|xmlrpc\.php|feed|category|tag|author|page|elementor-hf|\d{4}\/\d{2})(\/|$)|\/feed\/?$|\.php$/i
const WP_QUERY = ['p', 'page_id', 'cat', 's', 'm', 'attachment_id', 'jkit-ajax-request']

function gone() {
  return new NextResponse('Gone', { status: 410, headers: { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=3600' } })
}

export function proxy(req) {
  const { pathname, searchParams } = req.nextUrl
  let decoded = pathname
  try { decoded = decodeURIComponent(pathname) } catch {}
  if (WP.test(pathname) || SPAM.test(pathname) || SPAM.test(req.nextUrl.search) || /[^\x00-\x7F]/.test(decoded) || WP_QUERY.some(k => searchParams.has(k))) {
    return gone()
  }
  return NextResponse.next()
}

export const config = { matcher: ['/((?!_next|images|favicon|.*\\.(?:webp|png|jpg|svg|ico|css|js|xml|txt)$).*)'] }
