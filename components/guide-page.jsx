import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Footer, Header } from './site-shell'
import WhatsAppLink from '@/components/whatsapp-link'
import { Faqs, LawyerBlock, RENDER } from '@/components/city-page'
import { SITE } from '@/lib/site'
import { HUB_REVIEWER, HUB_UPDATED, HUB_UPDATED_ISO, hubPage } from '@/lib/nikah-hub'
import { round3H2 } from './city-page';

const kicker = 'text-xs font-semibold uppercase tracking-[0.24em] text-[#ad8750]'

// Nikah topic hub page: Article + FAQPage + BreadcrumbList, reviewer credit and visible updated date.
export default function GuidePage({ page }) {
  const url = `${SITE.url}${page.path}`
  const crumbs = [['Home', '/'], ...page.crumbs, [page.short, page.path]]
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/images/brand/nikah-house-logo.webp` },
      {
        '@type': 'Article', '@id': `${url}#article`, headline: page.h1, description: page.description, url, mainEntityOfPage: url, inLanguage: 'en',
        image: `${SITE.url}/images/media/${page.image[0]}.webp`, datePublished: page.published || HUB_UPDATED_ISO, dateModified: HUB_UPDATED_ISO,
        author: { '@id': `${SITE.url}/#org` }, publisher: { '@id': `${SITE.url}/#org` },
      },
      { '@type': 'WebPage', '@id': url, url, name: page.title, reviewedBy: { '@type': 'Person', name: HUB_REVIEWER.name, jobTitle: HUB_REVIEWER.title }, lastReviewed: HUB_UPDATED_ISO },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${href === '/' ? '' : href}` })) },
      { '@type': 'FAQPage', mainEntity: page.faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
    ],
  }
  const related = page.related.map(hubPage).filter(Boolean)
  return (
    <div className="bg-[#fbfaf7] text-[#142435]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-[#142435] px-6 pb-20 pt-40 lg:px-10 lg:pb-24 lg:pt-48">
          <Image src="/images/nikah-ceremony.webp" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142435] via-[#142435]/90 to-[#142435]/40" />
          <div className="relative mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap gap-2 text-xs text-white/50">{crumbs.map(([name, href], i) => <span key={href} className="flex gap-2">{i > 0 && <span>/</span>}{i < crumbs.length - 1 ? <Link href={href} className="hover:text-white">{name}</Link> : <span>{name}</span>}</span>)}</nav>
            <div className="max-w-4xl text-white">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#d7b878]">{page.eyebrow}</p>
              <h1 className="font-serif text-4xl leading-[1.06] tracking-tight md:text-6xl">{page.h1}</h1>
<h2 className="mt-4 font-serif text-2xl text-white md:text-3xl">{round3H2(page.h1)}</h2>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-white/70">{page.intro}</p>
              <p className="mt-6 text-sm text-white/55">Legal review: {HUB_REVIEWER.name}, {HUB_REVIEWER.title} · Updated <time dateTime={HUB_UPDATED_ISO}>{HUB_UPDATED}</time></p>
              <WhatsAppLink className="mt-8 inline-flex items-center rounded-full bg-[#d7b878] px-6 py-3.5 font-semibold text-[#142435] transition hover:bg-[#e8cf99]">{page.cta || 'WhatsApp: Ask About Your Nikah'} <ArrowRight className="ml-2 size-4" /></WhatsAppLink>
            </div>
          </div>
        </section>

        <section className="px-6 pt-16 lg:px-10"><figure className="mx-auto max-w-5xl overflow-hidden rounded-2xl shadow-lg"><Image src={`/images/media/${page.image[0]}.webp`} alt={page.image[1]} width={1200} height={800} sizes="(max-width: 1024px) 100vw, 1024px" className="h-auto w-full" /><figcaption className="bg-[#f7f3ec] px-5 py-3 text-sm text-[#5d6263]">{page.image[1]}</figcaption></figure></section>

        <section className="px-6 pt-10 lg:px-10"><div className="mx-auto max-w-5xl rounded-2xl border-l-4 border-[#d7b878] bg-white p-6 text-[15px] leading-7 text-[#5d6263]"><strong className="text-[#142435]">How to read this guide.</strong> Islamic content here is information drawn from the Quran, hadith collections and recognised scholarly positions; it is not a fatwa. Where the schools of thought differ, we say so. For a ruling on your own situation, consult a qualified mufti. Legal registration differs from country to country: Pakistan law is set out in detail, and for other countries we point to the official government source.</div></section>

        {page.sections.map((s, i) => { const C = RENDER[s.t]; return <C key={i} s={s} /> })}

        <LawyerBlock team={page.team || ['mohsin', 'fiaz']} label="Lawyers behind Nikah House guidance" />

        <Faqs faqs={page.faqs} h={page.faqHeading} />

        <section className="px-6 py-14 lg:px-10"><div className="mx-auto max-w-7xl"><p className={kicker}>Nikah topic hub</p><h2 className="mt-4 font-serif text-3xl leading-tight">Continue Reading</h2><ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map(r => <li key={r.path}><Link href={r.path} className="block h-full rounded-xl border border-[#d7d0c4] bg-white p-5 transition hover:border-[#ad8750]"><span className="block font-serif text-lg text-[#142435]">{r.short}</span><span className="mt-2 block text-sm leading-6 text-[#5d6263]">{r.blurb}</span></Link></li>)}</ul>
          <p className="mt-8 text-sm leading-7 text-[#5d6263]">Service pages: <Link href="/online-nikah/pakistan" className="text-[#8b692f] underline">Online Nikah in Pakistan</Link> · <Link href="/online-nikah/united-kingdom" className="text-[#8b692f] underline">UK</Link> · <Link href="/online-nikah/uae-middle-east" className="text-[#8b692f] underline">UAE &amp; Middle East</Link> · <Link href="/online-nikah/europe" className="text-[#8b692f] underline">Europe</Link> · <Link href="/online-nikah/canada" className="text-[#8b692f] underline">Canada</Link> · <Link href="/online-nikah/australia" className="text-[#8b692f] underline">Australia</Link> · <Link href="/court-marriage/karachi" className="text-[#8b692f] underline">Court Marriage in Karachi</Link> · <Link href="/online-marriage/karachi" className="text-[#8b692f] underline">Online Marriage in Karachi</Link></p></div></section>

        <section data-boilerplate className="bg-[#d7b878] px-6 py-16 lg:px-10"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center"><p className="max-w-3xl font-serif text-3xl leading-tight md:text-4xl">{page.ctaLine}</p><WhatsAppLink className="inline-flex shrink-0 items-center rounded-full bg-[#142435] px-6 py-4 font-semibold text-white transition hover:bg-[#20364a]">WhatsApp: Contact Nikah House <ArrowRight className="ml-2 size-4" /></WhatsAppLink></div></section>

        <section data-boilerplate className="px-6 py-14 lg:px-10"><div className="mx-auto max-w-5xl text-sm leading-7 text-[#5d6263]"><p className="font-semibold text-[#142435]">Official sources</p><ul className="mt-2 list-disc pl-5">{page.official.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className="text-[#8b692f] underline">{label}</a></li>)}</ul><p className="mt-6">Reviewed by <strong className="text-[#142435]">{HUB_REVIEWER.name}</strong>, {HUB_REVIEWER.title} · Published by {SITE.name} · Last updated <time dateTime={HUB_UPDATED_ISO}>{HUB_UPDATED}</time></p><p className="mt-1">General information only; not a fatwa and not advice on your particular case. For a religious ruling, consult a qualified mufti. WhatsApp: <WhatsAppLink className="text-[#8b692f] underline">{SITE.whatsappDisplay}</WhatsAppLink>.</p></div></section>
      </main>
      <Footer />
    </div>
  )
}

export function guideMetadata(page) {
  const url = `${SITE.url}${page.path}`
  return { title: page.title, description: page.description, alternates: { canonical: url }, openGraph: { title: page.title, description: page.description, url, type: 'article', images: [`${SITE.url}/images/media/${page.image[0]}.webp`] } }
}
