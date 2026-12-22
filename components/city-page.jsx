import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ChevronDown, MapPin } from 'lucide-react'
import { Footer, Header } from './site-shell'
import WhatsAppLink from '@/components/whatsapp-link'
import CityOfficeHero, { officeCities } from '@/components/city-office'
import { pageImage } from '@/lib/page-images'
import { LAWYERS, SITE } from '@/lib/site'
import { onlineMarriageLocations } from '@/lib/places'

const R3_OFFICES = [
  ['Karachi', 'Munir Mobile Mall, Block 17, Gulistan-e-Johar, Karachi'],
  ['Islamabad', 'Laraib Plaza, Karachi Company, G-9 Markaz, Islamabad'],
  ['Lahore', 'Al-Mairaj Arcade, Near Surayya Azeem Trust Hospital, Bahawalpur Road, Chauburji Chowk (Near Mozang Chungi), Lahore'],
  ['Rawalpindi', 'Al-Hameed Plaza, Marir Hassan Chowk, Rawalpindi'],
  ['Hyderabad', 'Behlum Heights, Civil Court Road, Hyderabad'],
  ['Faisalabad', 'Jalal Law Chambers, District Courts, Faisalabad'],
  ['Multan', 'Jalal Law Chambers, District Courts, Faisalabad (nearest office to Multan)'],
];
export function round3Office(text = '') {
  const hit = R3_OFFICES.find(([c]) => new RegExp(c, 'i').test(text));
  return hit ? { city: hit[0], address: hit[1] } : null;
}
export function round3H2(h1 = '') {
  return h1.split(/[:\u2014\u2013]/)[0].trim();
}

// Inline markup: [anchor](/internal-path) becomes a Next.js link; everything else is plain text.
export function Rich({ text }) {
  const parts = []
  const re = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const cls = 'font-medium text-[#8b692f] underline decoration-[#d7b878] underline-offset-4 hover:text-[#142435]'
    parts.push(/^https?:/.test(m[2]) ? <a key={m.index} href={m[2]} target="_blank" rel="noopener noreferrer" className={cls}>{m[1]}</a> : <Link key={m.index} href={m[2]} className={cls}>{m[1]}</Link>)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

const kicker = 'text-xs font-semibold uppercase tracking-[0.24em] text-[#ad8750]'
const h2c = 'mt-4 font-serif text-3xl leading-tight md:text-4xl'
const body = 'leading-8 text-[#5d6263]'

function Prose({ s }) {
  return <section className="px-6 py-16 lg:px-10"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]"><div>{s.k && <p className={kicker}>{s.k}</p>}<h2 className={h2c}>{s.h}</h2></div><div className={`space-y-6 ${body}`}>{s.p.map((t, i) => <p key={i}><Rich text={t} /></p>)}</div></div></section>
}

function Note({ s }) {
  return <section className="px-6 py-12 lg:px-10"><div className="mx-auto max-w-4xl rounded-2xl border-l-4 border-[#d7b878] bg-[#f7f3ec] p-7 md:p-10"><h2 className="font-serif text-2xl leading-tight md:text-3xl">{s.h}</h2><div className={`mt-4 space-y-4 ${body}`}>{s.p.map((t, i) => <p key={i}><Rich text={t} /></p>)}</div></div></section>
}

function QA({ s }) {
  return <section className="bg-[#f7f3ec] px-6 py-16 lg:px-10"><div className="mx-auto max-w-5xl">{s.k && <p className={kicker}>{s.k}</p>}<h2 className={h2c}>{s.h}</h2><div className="mt-8 grid gap-8 md:grid-cols-2">{s.items.map(([q, a]) => <article key={q} className="border-t border-[#d7b878] pt-5"><h3 className="font-serif text-xl leading-snug">{q}</h3><p className={`mt-3 ${body}`}><Rich text={a} /></p></article>)}</div></div></section>
}

function Table({ s }) {
  return <section className="px-6 py-16 lg:px-10"><div className="mx-auto max-w-6xl">{s.k && <p className={kicker}>{s.k}</p>}<h2 className={h2c}>{s.h}</h2>{s.intro && <p className={`mt-5 max-w-3xl ${body}`}><Rich text={s.intro} /></p>}<div className="mt-8 overflow-x-auto rounded-xl border border-[#d7d0c4]"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-[#142435] text-white"><tr>{s.head.map(c => <th key={c} scope="col" className="px-4 py-3 font-semibold">{c}</th>)}</tr></thead><tbody>{s.rows.map((r, i) => <tr key={i} className="border-t border-[#d7d0c4] align-top odd:bg-[#fbfaf7] even:bg-[#f7f3ec]">{r.map((c, j) => j === 0 ? <th key={j} scope="row" className="px-4 py-3 font-semibold text-[#142435]">{c}</th> : <td key={j} className="px-4 py-3 leading-6 text-[#5d6263]"><Rich text={c} /></td>)}</tr>)}</tbody></table></div></div></section>
}

function Areas({ s }) {
  return <section className="px-6 py-16 lg:px-10"><div className="mx-auto max-w-7xl">{s.k && <p className={kicker}>{s.k}</p>}<h2 className={h2c}>{s.h}</h2>{s.intro && <p className={`mt-5 max-w-3xl ${body}`}><Rich text={s.intro} /></p>}<ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.items.map(([n, t]) => <li key={n} className="rounded-xl border border-[#d7d0c4] bg-white p-5"><p className="flex items-center gap-2 font-serif text-lg text-[#142435]"><MapPin className="size-4 text-[#ad8750]" />{n}</p><p className="mt-2 text-sm leading-6 text-[#5d6263]">{t}</p></li>)}</ul>{s.outro && <p className={`mt-6 max-w-3xl ${body}`}><Rich text={s.outro} /></p>}</div></section>
}

function Steps({ s }) {
  return <section className="bg-[#142435] px-6 py-16 text-white lg:px-10"><div className="mx-auto max-w-7xl">{s.k && <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d7b878]">{s.k}</p>}<h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight md:text-4xl">{s.h}</h2>{s.intro && <p className="mt-5 max-w-3xl leading-8 text-white/65">{s.intro}</p>}<ol className={`mt-10 grid gap-8 ${s.items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4'}`}>{s.items.map(([t, d], i) => <li key={t} className="border-t border-[#d7b878] pt-5"><span className="font-serif text-2xl text-[#d7b878]">{String(i + 1).padStart(2, '0')}</span><p className="mt-4 font-serif text-xl">{t}</p><p className="mt-2 text-sm leading-7 text-white/65"><Rich text={d} /></p></li>)}</ol></div></section>
}

function List({ s }) {
  return <section className="px-6 py-16 lg:px-10"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2"><div>{s.k && <p className={kicker}>{s.k}</p>}<h2 className={h2c}>{s.h}</h2>{s.intro && <p className={`mt-5 ${body}`}><Rich text={s.intro} /></p>}</div><ul className="grid gap-3">{s.items.map(t => <li key={t} className="flex gap-3 border-b border-[#d7d0c4] py-3 text-[15px] leading-7 text-[#424b4c]"><Check className="mt-1.5 size-4 shrink-0 text-[#ad8750]" /><span><Rich text={t} /></span></li>)}</ul></div></section>
}

function Summary({ s }) {
  return <section className="px-6 pt-14 lg:px-10"><div className="mx-auto max-w-7xl"><p className={kicker}>{s.k || 'Executive summary'}</p><div className="mt-5 grid gap-px overflow-hidden rounded-2xl bg-[#d7d0c4] md:grid-cols-3">{s.items.map(([l, v]) => <div key={l} className="bg-[#f7f3ec] p-6"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ad8750]">{l}</p><p className="mt-3 leading-7 text-[#5d6263]">{v}</p></div>)}</div></div></section>
}

export const RENDER = { prose: Prose, note: Note, qa: QA, table: Table, areas: Areas, steps: Steps, list: List, summary: Summary }

export function LawyerBlock({ team, city, label }) {
  const people = team.map(k => LAWYERS[k])
  return <section data-boilerplate className="px-6 py-14 lg:px-10"><div className="mx-auto max-w-5xl rounded-2xl border border-[#d7d0c4] bg-white p-6 md:p-8"><p className={kicker}>{label || `Advocates who handle ${city} matters`}</p><div className={`mt-6 grid gap-6 ${people.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>{people.map(p => <figure key={p.name} className="text-center"><Image src={p.photo} alt={`${p.name}, ${p.short}, ${p.city}`} width={400} height={476} loading="lazy" sizes="(max-width: 640px) 45vw, 260px" className="mx-auto h-auto w-full max-w-[220px] rounded-xl bg-[#f7f3ec] object-cover" /><figcaption className="mt-3 text-sm leading-5"><span className="block font-semibold text-[#142435]">{p.name}</span><span className="text-[#5d6263]">{p.short}</span></figcaption></figure>)}</div></div></section>
}

export function Faqs({ faqs, h }) {
  return <section className="px-6 py-16 lg:px-10"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className={kicker}>Questions clients ask</p><h2 className={h2c}>{h}</h2></div><div className="divide-y divide-[#d7d0c4] border-y border-[#d7d0c4]">{faqs.map(([q, a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg"><span>{q}</span><ChevronDown className="size-5 shrink-0 text-[#ad8750] transition group-open:rotate-180" /></summary><p className="max-w-3xl pt-4 pr-8 leading-7 text-[#666b69]">{a}</p></details>)}</div></div></section>
}

function Credits({ page }) {
  const r = LAWYERS[page.reviewer]
  return <section data-boilerplate className="px-6 pb-16 lg:px-10"><div className="mx-auto max-w-5xl border-t border-[#d7d0c4] pt-8 text-sm leading-7 text-[#5d6263]"><p className="font-semibold text-[#142435]">Official sources</p><ul className="mt-2 list-disc pl-5">{page.official.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className="text-[#8b692f] underline">{label}</a></li>)}</ul><p className="mt-6">Reviewed by <strong className="text-[#142435]">{r.name}</strong>, {r.title} · Published by {SITE.name} · Last updated <time dateTime={page.updatedISO || SITE.updatedISO}>{page.updated || SITE.updated}</time></p><p className="mt-1">{SITE.name} is a nationwide online Nikah and marriage-documentation service. WhatsApp: <WhatsAppLink className="text-[#8b692f] underline">{SITE.whatsappDisplay}</WhatsAppLink>. General information only, not advice on your particular case.</p></div></section>
}

// Links between Online Marriage city pages (same province first, then the other provinces).
function NearbyCities({ page }) {
  const here = onlineMarriageLocations[page.slug]
  if (!here) return null
  const mine = Object.entries(onlineMarriageLocations).filter(([k, v]) => k !== page.slug && v.province === here.province)
  const other = Object.entries(onlineMarriageLocations).filter(([, v]) => v.province !== here.province)
  const chip = ([k, v]) => <li key={k}><Link href={`/online-marriage/${k}`} className="text-[15px] text-[#8b692f] underline decoration-[#d7b878] underline-offset-4 hover:text-[#142435]">Online Marriage in {v.name}</Link></li>
  return <section data-boilerplate className="px-6 pb-10 lg:px-10"><div className="mx-auto max-w-5xl rounded-2xl bg-[#f7f3ec] p-6 md:p-8"><h2 className="font-serif text-2xl leading-tight md:text-3xl">Online Marriage in Other Cities</h2>{mine.length > 0 && <><h3 className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-[#ad8750]">More in {here.province}</h3><ul className="mt-3 grid gap-2 sm:grid-cols-2">{mine.map(chip)}</ul></>}<h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-[#ad8750]">Other Provinces</h3><ul className="mt-3 grid gap-2 sm:grid-cols-2">{other.map(chip)}</ul></div></section>
}

// Links from every city page into the Nikah topic hub.
const GUIDES = [
  ['Nikah in Islam: complete guide', '/nikah'],
  ['Marriage contract: clauses explained', '/nikah/marriage-contract'],
  ['From Nikah to official record', '/nikah/marriage-contract/official-record'],
  ['Nikah Registrar: role and licensing', '/nikah/nikah-registrar'],
  ['Nikah on phone and virtual Nikah', '/nikah/nikah-on-phone-virtual-nikah'],
  ['Simple Nikah and Nikah in a mosque', '/nikah/simple-nikah-mosque'],
]
function GuideLinks() {
  return <section data-boilerplate className="px-6 pb-10 lg:px-10"><div className="mx-auto max-w-5xl rounded-2xl bg-[#f7f3ec] p-6 md:p-8"><p className={kicker}>Nikah guides</p><ul className="mt-4 grid gap-2 sm:grid-cols-2">{GUIDES.map(([t, h]) => <li key={h}><Link href={h} className="text-[15px] text-[#8b692f] underline decoration-[#d7b878] underline-offset-4 hover:text-[#142435]">{t}</Link></li>)}</ul></div></section>
}

export default function CityPage({ page, lead }) {
  const im = pageImage(page.imageKind, page.place)
  const url = `${SITE.url}${page.path}`
  const r = LAWYERS[page.reviewer]
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, url: SITE.url },
      { '@type': 'WebPage', name: page.title, description: page.description, url, dateModified: page.updatedISO || SITE.updatedISO, reviewedBy: { '@type': 'Person', name: r.name, jobTitle: r.title }, publisher: { '@id': `${SITE.url}/#org` } },
      { '@type': page.schemaType, name: page.subject, serviceType: page.serviceType, areaServed: page.areaServed, provider: { '@id': `${SITE.url}/#org` }, description: page.description },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url }, { '@type': 'ListItem', position: 2, name: page.subject, item: url }] },
      { '@type': 'FAQPage', mainEntity: page.faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
    ],
  }
  return (
    <div className="bg-[#fbfaf7] text-[#142435]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-[#142435] px-6 pb-24 pt-40 lg:px-10 lg:pb-28 lg:pt-48">
          <Image src={page.hero} alt={`${page.subject} service`} fill priority sizes="100vw" className="object-cover object-center opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142435] via-[#142435]/90 to-[#142435]/35" />
          <div className="relative mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-10 flex gap-2 text-xs text-white/45"><Link href="/">Home</Link><span>/</span><span>{page.subject}</span></nav>
            <div className="max-w-4xl text-white">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#d7b878]">{page.eyebrow}</p>
              <h1 className="font-serif text-5xl leading-[1.04] tracking-tight md:text-7xl">{page.heading}</h1>
              <CityOfficeHero path={page.path} />
              <h2 className="mt-4 font-serif text-2xl text-white md:text-3xl">{round3H2(page.heading)}</h2>
              {page.remote && <p className="mt-4 max-w-3xl text-sm text-white/80"><span className="font-semibold text-[#d7b878]">Handled online for {page.place}:</span> we have no office in {page.place}. Meetings at our offices in Karachi, Islamabad, Lahore, Rawalpindi, Hyderabad and Faisalabad are by appointment, please WhatsApp first.</p>}
              {!page.remote && !officeCities(page.path).length && round3Office(page.heading) && <p className="mt-4 max-w-3xl text-sm text-white/80"><span className="font-semibold text-[#d7b878]">{round3Office(page.heading).city} office:</span> {round3Office(page.heading).address}. Meetings by appointment, please WhatsApp first.</p>}
              <p className="mt-7 max-w-3xl text-lg leading-8 text-white/70">{page.intro}</p>
              <WhatsAppLink className="mt-9 inline-flex items-center rounded-full bg-[#d7b878] px-6 py-3.5 font-semibold text-[#142435] transition hover:bg-[#e8cf99]">{page.cta} <ArrowRight className="ml-2 size-4" /></WhatsAppLink>
            </div>
          </div>
        </section>

        <section className="px-6 pt-16 lg:px-10"><figure className="mx-auto max-w-5xl overflow-hidden rounded-2xl shadow-lg"><Image src={im.src} alt={im.alt} width={1200} height={800} sizes="(max-width: 1024px) 100vw, 1024px" className="h-auto w-full" /><figcaption className="bg-[#f7f3ec] px-5 py-3 text-sm text-[#5d6263]">{im.alt}</figcaption></figure></section>

        {lead}

        {page.sections.map((s, i) => { const C = RENDER[s.t]; return <C key={i} s={s} /> })}

        <LawyerBlock team={page.team} city={page.place} label={page.lawyerLabel} />

        <Faqs faqs={page.faqs} h={page.faqHeading} />

        <section data-boilerplate className="bg-[#d7b878] px-6 py-16 lg:px-10"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center"><p className="max-w-3xl font-serif text-3xl leading-tight md:text-4xl">{page.ctaLine}</p><WhatsAppLink className="inline-flex shrink-0 items-center rounded-full bg-[#142435] px-6 py-4 font-semibold text-white transition hover:bg-[#20364a]">WhatsApp: Contact Nikah House <ArrowRight className="ml-2 size-4" /></WhatsAppLink></div></section>

        {page.type === 'online-marriage' && <NearbyCities page={page} />}

        <GuideLinks />

        <Credits page={page} />
      </main>
      <Footer />
    </div>
  )
}
