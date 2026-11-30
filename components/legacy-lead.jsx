// The opening blocks of pages that ranked in the top 10 before the November 2026 core update.
// DNA 3.0 §4: these pages keep their title, H1 and first 250–300 words, so this markup and text are unchanged.

export function MoneyLead({ online, place }) {
  const subject = online ? `Online Nikah for ${place.name}` : `Court Marriage in ${place.name}`
  return <>
    <section className="px-6 py-20 lg:px-10"><div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-2xl bg-[#d7d0c4] md:grid-cols-3">{[
      [online ? 'Service Scope' : 'Availability', online ? 'Online Nikah coordination for international and Pakistan-connected couples' : `Court Marriage service in ${place.name}, Pakistan`],
      ['Core Requirements', 'Identity, legal capacity, free consent, witnesses and accurate particulars'],
      ['Documents', online ? 'Nikahnama, registration plan and overseas-use preparation' : 'Nikahnama, supporting papers and official registration route'],
    ].map(([label, value]) => <div key={label} className="bg-[#f7f3ec] p-7"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ad8750]">{label}</p><p className="mt-3 leading-7 text-[#5d6263]">{value}</p></div>)}</div></section>

    <section className="px-6 pb-12 lg:px-10"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ad8750]">A Case-Specific Service</p><h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">What We Review Before Arranging {subject}</h2></div><div className="space-y-7 text-base leading-8 text-[#5d6263]"><p>Every marriage service begins with the people involved, not a generic checklist. We review identity, nationality, residence, age, current marital status, prior marriage documents and the ability of each party to consent freely. Names and dates must remain consistent across passports, identity cards and the final marriage record.</p><p>{online ? `For couples connected with ${place.name}, special attention is given to ${place.focus}. The law connected with the ceremony may differ from the rules applied by the authority that later receives the documents.` : `For couples in ${place.name}, the service focuses on ${place.focus}. Court Marriage is offered only through our Pakistan service; foreign-country pages are reserved for Online Nikah.`}</p><p>A religious ceremony, civil registration, immigration acceptance and overseas recognition are related but distinct questions. Nikah House does not claim that one document automatically resolves every later legal or administrative requirement.</p></div></div></section>
  </>
}

export function MarriageLead({ place }) {
  return <>
    <section className="px-6 py-20 lg:px-10"><div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-2xl bg-[#d7d0c4] md:grid-cols-3">{[
      ['Service Scope', `Online Marriage planning for couples connected with ${place.name}`],
      ['Core Requirements', 'Identity, legal capacity, free consent, witnesses and accurate particulars'],
      ['Documents', 'Nikahnama, registration planning, certificates and later document-use preparation'],
    ].map(([label, value]) => <div key={label} className="bg-[#f7f3ec] p-7"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ad8750]">{label}</p><p className="mt-3 leading-7 text-[#5d6263]">{value}</p></div>)}</div></section>

    <section className="px-6 pb-12 lg:px-10"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ad8750]">A Distinct Search Intent</p><h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Online Marriage Is More Than A Video Call</h2></div><div className="space-y-7 text-base leading-8 text-[#5d6263]"><p>People searching for Online Marriage are often trying to solve several different problems at once. One couple may only need a properly arranged Islamic Nikah while living in different places. Another may need a marriage record suitable for local registration. A third may already be married religiously and now needs to understand certificates, translation, attestation or use of the record abroad. These are related matters, but they should not be merged into a single promise.</p><p>For couples connected with {place.name}, special attention is given to {place.focus}. The correct route depends on where the parties are located, their nationality and marital status, how the ceremony is arranged, and where the resulting documents will eventually be used.</p><p>Nikah House therefore treats Online Marriage as a case-specific service. We first identify the actual objective, then separate the religious ceremony, civil registration and document-use stages so the couple can see what is required and what is not.</p></div></div></section>
  </>
}
