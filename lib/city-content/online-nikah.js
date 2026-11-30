import { SOURCES } from '../site'

// Unique content per Online Nikah page (DNA 3.0). `keep: true` = ranked in the top 10 before the
// November 2026 core update, so the original title, H1, intro and opening blocks are preserved.

export const onlineNikahContent = {
  'united-kingdom': {
    keep: false,
    intro: 'Nikah House arranges remote Nikah for British Pakistani families where the bride or groom lives in the UK and the other party, the family or the Nikah Khawan is in Pakistan. We plan the ceremony, the Nikahnama and registration in Pakistan, and we flag the separate UK steps, such as a civil ceremony or spouse-visa evidence, before anything is fixed.',
    sections: [
      { t: 'summary', items: [['Who it suits', 'A UK resident marrying a partner in Pakistan, or two UK residents whose parents or Wali are in Pakistan'], ['What we arrange', 'The remote Nikah, accurate Nikahnama particulars and registration with a Nikah Registrar in Pakistan'], ['What stays with UK advisers', 'A civil marriage in England, Wales, Scotland or Northern Ireland, and any Home Office application']] },
      { t: 'prose', k: 'From our UK enquiries', h: 'How Online Nikah Works for UK-Based Couples', p: [
        'Most messages we receive from Britain follow one of two patterns. In the first, one partner is settled in the UK and the other lives in Pakistan, and both families want the Nikah completed before a spouse-visa application. In the second, both partners live in the UK but want the Nikah performed and registered in Pakistan because parents, a Wali or a trusted Nikah Khawan are there. We ask which pattern applies on the first call, because the planning differs.',
        'Online Nikah from the UK means an Islamic marriage in which one or more participants join by live video, while the Nikahnama is completed and entered by a licensed Nikah Registrar in Pakistan. Our page on [Online Nikah in Pakistan](/online-nikah/pakistan) explains that registration stage step by step.',
        'A Nikah held only as a religious ceremony inside England and Wales is not, on its own, a civil marriage there. That is why many British couples also hold a civil ceremony. We say this at the start so that no family assumes the Nikahnama replaces UK registration. Where the Pakistani partner lives in Punjab, our [Lahore](/online-nikah/lahore) and [Rawalpindi](/online-nikah/rawalpindi) pages describe the local registration bodies.',
      ] },
      { t: 'table', h: 'Which Document Answers Which UK Question?', intro: 'British families often mix up four separate questions. This table separates them.', head: ['Question', 'Document usually involved', 'Who decides'], rows: [
        ['Are we married in Islamic terms?', 'The signed Nikahnama, with two witnesses and the agreed Haq Mehr', 'The parties, the Nikah Khawan and the witnesses'],
        ['Is the marriage registered in Pakistan?', 'The Nikahnama entered by a Nikah Registrar, then the NADRA computerised certificate issued through the Union Council', 'Union Council and NADRA'],
        ['Will it support a spouse visa?', 'Registered Pakistani documents with translation and evidence of the relationship', 'UK Visas and Immigration, under its own rules'],
        ['Are we married under UK civil law?', 'A UK marriage certificate, or recognition of a valid overseas marriage', 'UK registration authorities and courts'],
      ] },
      { t: 'qa', h: 'Questions British Families Ask First', items: [
        ['Can the groom stay in Birmingham while the bride is in Lahore?', 'Often, yes. The groom joins by live video or appoints a representative by written authority, and the bride gives consent before witnesses. Which route fits depends on the families and on how the record will be used later, so we settle the format before a date is chosen.'],
        ['Do witnesses have to be in Pakistan?', 'Witnesses must clearly hear the offer and acceptance and be identifiable on the Nikahnama. Remote witnesses are recorded with full names and identity details. Many families keep both witnesses physically present with the bride in Pakistan, which keeps the record straightforward for registration.'],
      ] },
      { t: 'areas', h: 'Where Our UK Clients Usually Live', intro: 'We work with families across Britain by WhatsApp and video. Enquiries most often come from these places:', items: [
        ['Birmingham', 'A large Mirpuri and Punjabi community; where the other family is in Azad Kashmir, registration follows the AJK system rather than a Punjab Union Council.'],
        ['Bradford', 'Frequent enquiries from families with roots around Mirpur, Jhelum and Gujar Khan.'],
        ['Manchester and Oldham', 'Mixed Punjabi and Pashtun families; we first confirm which province the Pakistani party lives in.'],
        ['East London', 'Newham, Redbridge and Waltham Forest families, often marrying a partner in Karachi or Lahore.'],
        ['Luton and Slough', 'Smaller but steady demand, usually linked to spouse-visa planning.'],
        ['Glasgow', 'Scottish couples, where Scots law rather than English law governs any ceremony held in Scotland.'],
      ], outro: 'We have no UK office. UK matters are handled remotely, with the Nikah registered in Pakistan.' },
      { t: 'steps', h: 'From First Message to Registered Nikahnama', items: [
        ['Share the basics', 'Each party’s city, nationality, marital status and any visa or civil-ceremony plan.'],
        ['Agree the format', 'Video or representative, the witnesses, the Wali where relevant and the Haq Mehr.'],
        ['Hold the Nikah', 'The Nikah Khawan conducts the ceremony and the Nikahnama is completed with matching names.'],
        ['Register, then translate', 'Registration in Pakistan comes first; translation or an apostille only if the UK body asks for it.'],
      ] },
      { t: 'note', h: 'A Word on Spouse-Visa Evidence', p: ['A registered Nikahnama is evidence of a marriage, not a visa decision. The Home Office looks at the whole relationship against its own requirements. We prepare the Pakistani paperwork carefully and suggest that families speak to a regulated UK immigration adviser before applying.'] },
    ],
    faqHeading: 'Online Nikah and the UK: Common Questions',
    faqs: [
      ['Is an Online Nikah recognised in the UK?', 'UK law decides recognition, and it looks at where and how the marriage was celebrated. A Nikah registered in Pakistan is treated differently from a religious-only ceremony held in England. Because a remote ceremony raises the question of where the marriage took place, UK advice is sensible before relying on it.'],
      ['Can we have the Nikah now and a civil ceremony in the UK later?', 'Many couples do exactly that. The Nikah settles the religious marriage and the Pakistani record; a later civil ceremony gives a UK certificate. Tell us the plan so that names and dates match on both.'],
      ['My partner holds a NICOP rather than a CNIC. Is that a problem?', 'No. A NICOP, or a Pakistani or British passport, can be used to record identity. What matters is that the same spelling and date of birth appear everywhere.'],
      ['Do you need my UK divorce papers?', 'If either party was married before, we need the document that ended that marriage, such as a UK decree or a Pakistani divorce certificate. The Nikahnama asks about previous marriages and the answer must be supported.'],
      ['How do I start?', 'Send a WhatsApp message with both parties’ cities and your intended date. We reply with what we need and an outline of the steps.'],
    ],
    ctaLine: 'Planning a Nikah between the UK and Pakistan? Tell us where each of you lives.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  'united-states': {
    keep: true,
    sections: [
      { t: 'note', h: 'Why US Immigration Treats a Video Nikah Differently', p: [
        'US immigration law has a specific rule for marriages in which the bride and groom were not in each other’s physical presence. Under section 101(a)(35) of the Immigration and Nationality Act, such a marriage is not treated as a marriage for immigration purposes unless it was later consummated.',
        'So a video Nikah can be sound in Islamic terms and properly registered in Pakistan, yet a US spousal petition may still need evidence that the couple met and lived as spouses afterwards. We explain this to American families at the outset, and we recommend a US immigration attorney for the petition itself. If the bride’s family is in Karachi, see [Online Nikah in Karachi](/online-nikah/karachi); for the national registration route, see [Online Nikah in Pakistan](/online-nikah/pakistan).',
      ] },
      { t: 'qa', h: 'What American Couples Usually Ask', items: [
        ['Will a US state register our Nikah?', 'US states do not re-register a marriage that took place abroad. A foreign marriage is generally recognised if it was valid where it was celebrated, and it is proved with the foreign certificate. With a remote ceremony, where it was celebrated can be argued, so a state-law opinion is worth having.'],
        ['Can a US citizen marry in Pakistan without travelling?', 'In Islamic terms, a groom or bride can usually take part by video or through a representative appointed in writing. Registration in Pakistan can then follow. The immigration rule above is the reason many US families still plan a later visit before filing any petition.'],
        ['Should we hold a civil marriage in America as well?', 'Some couples choose a civil marriage in their state after the Nikah, which gives a US certificate. Others rely on the registered Pakistani record. The choice depends on your immigration and family plans, and a US lawyer can advise on it.'],
      ] },
      { t: 'areas', h: 'US Communities We Hear From Most', intro: 'Our American clients are spread widely, but most enquiries come from a handful of areas:', items: [
        ['Houston, Texas', 'Sugar Land and Katy families, often with relatives in Karachi.'],
        ['New York City', 'Queens and the Coney Island Avenue area of Brooklyn.'],
        ['New Jersey', 'Jersey City, Edison and Paterson.'],
        ['Chicago, Illinois', 'Families around Devon Avenue and the north-west suburbs.'],
        ['Dallas–Fort Worth', 'Irving and Richardson, many of them professionals on work visas.'],
        ['Northern Virginia', 'The Washington DC suburbs, including Fairfax County.'],
        ['California', 'The Bay Area and Orange County.'],
      ] },
      { t: 'table', h: 'The Paper Trail for a US-Linked Case', head: ['Document', 'Language', 'Why it matters'], rows: [
        ['Nikahnama', 'Urdu, with some English entries', 'The primary record of the marriage, signed by the parties, witnesses and Nikah Registrar'],
        ['NADRA marriage registration certificate', 'English', 'Issued through the Union Council once the Nikah is registered; usually the document a US body asks for first'],
        ['Certified translation', 'English', 'Needed where Urdu entries must be read by a US authority'],
        ['Apostille', 'n/a', 'Pakistan and the US are both parties to the Hague Apostille Convention; an apostille confirms a document’s origin if it is requested'],
      ] },
      { t: 'list', h: 'Details We Check Before a US-Linked Nikah', intro: 'Small mismatches cause most delays later. These are the points we check for American files:', items: [
        'Name order on a US passport against the CNIC or NICOP, including middle names and the father’s name',
        'Date format: US documents write the month first, Pakistani forms the day first',
        'Any earlier divorce decree from a US state court, and whether it is final',
        'A consistent current address for the US party',
        'The CNIC details of the Wali, where applicable, and of both witnesses',
        'The written authority, if a representative will accept on someone’s behalf',
      ] },
    ],
    faqHeading: 'Online Nikah With a US Partner: More Questions',
    faqs: [
      ['Is a video Nikah enough for a K-1 or spousal visa?', 'Not by itself. US law does not treat a marriage without physical presence as a marriage for immigration purposes unless it was later consummated. Speak to a US immigration attorney about the right route before filing.'],
      ['Can the bride be in Pakistan and the groom in Texas?', 'Yes, that is a common arrangement for the Islamic ceremony and Pakistani registration. The immigration consequences are separate and should be planned in advance.'],
      ['Do you prepare the US petition?', 'No. Nikah House handles the Nikah and the Pakistani documents. US petitions should be handled by a qualified US attorney or the couple themselves.'],
      ['What if the US partner was previously married?', 'We need the final divorce decree or death certificate. The Nikahnama records marital status, and it must match the evidence.'],
      ['Which number do I contact?', 'Our single WhatsApp line, shown at the foot of this page. Message us with both parties’ locations to begin.'],
    ],
    ctaLine: 'US partner, Pakistani family? Let us plan the Nikah and the paperwork in the right order.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  canada: {
    keep: true,
    sections: [
      { t: 'table', k: 'The rule Canadian couples need to know', h: 'Canadian Sponsorship and the Physical-Presence Rule', intro: 'Section 5 of Canada’s Immigration and Refugee Protection Regulations excludes, for spousal sponsorship, a marriage in which one or both parties were not physically present, such as a proxy, telephone or internet marriage (with a narrow exception for some Canadian Forces members). Here is how that plays out:', head: ['Arrangement', 'Islamic and Pakistani position', 'Canadian sponsorship position'], rows: [
        ['Both partners present together in Pakistan', 'Nikah performed and registered in the usual way', 'Can generally be relied on if valid where celebrated'],
        ['Groom in Toronto by video, bride in Pakistan', 'Can be a valid Nikah and can be registered', 'Not accepted as a spousal relationship for sponsorship'],
        ['Groom represented by a written authority', 'A representative can accept on his behalf', 'Also treated as a marriage without physical presence'],
      ] },
      { t: 'prose', h: 'Planning a Canada–Pakistan Nikah Around That Rule', p: [
        'Because of the sponsorship rule, Canadian families often take one of two paths. Some hold the Online Nikah now for religious and family reasons, then plan an in-person ceremony later before any sponsorship application. Others wait and travel so both partners are present at the Nikah in Pakistan. Neither path is wrong; the right one depends on what the couple needs the marriage record for.',
        'We set the ceremony out so that both options stay open: names, dates and identity numbers are recorded consistently, and the Nikahnama is registered properly. If the couple later marries again in person, the two records will not contradict each other. Couples whose Pakistani partner lives in Punjab can read about the [Faisalabad](/online-nikah/faisalabad) or [Lahore](/online-nikah/lahore) registration routes.',
      ] },
      { t: 'areas', h: 'Canadian Cities Our Clients Come From', items: [
        ['Mississauga', 'The largest single source of our Canadian enquiries.'],
        ['Brampton and Milton', 'Peel Region families, often with relatives in central Punjab.'],
        ['Scarborough, Toronto', 'Families with links to Karachi and Hyderabad.'],
        ['Calgary', 'North-east Calgary communities.'],
        ['Edmonton', 'Smaller but regular enquiries.'],
        ['Surrey, British Columbia', 'Mainly West Coast families with Punjab roots.'],
        ['Montreal', 'Park Extension and the West Island.'],
      ] },
      { t: 'steps', h: 'How We Run a Canadian Case', items: [
        ['Purpose first', 'We ask whether the record is for family, religious or immigration use, because the rule above changes the advice.'],
        ['Identity check', 'Canadian passport or PR card details are matched against the CNIC or NICOP.'],
        ['Nikah and registration', 'The ceremony is held and the Nikahnama registered in Pakistan.'],
        ['Certificate and copies', 'The NADRA certificate is obtained, with translation if a Canadian body asks for it.'],
      ] },
      { t: 'qa', h: 'Two Questions Every Canadian Family Asks', items: [
        ['Does Ontario or another province register our Nikah?', 'Canadian provinces do not re-register a marriage performed abroad. A foreign marriage is proved with the foreign certificate, and recognition generally depends on validity where it was celebrated. Provincial rules matter more if you later hold a civil ceremony in Canada.'],
        ['Can we hold a second, in-person Nikah later?', 'Yes. Many families hold a later ceremony when the Canadian partner visits. We advise keeping the details on both records consistent and telling any immigration adviser about both ceremonies.'],
      ] },
    ],
    faqHeading: 'Canada and Online Nikah: Further Questions',
    faqs: [
      ['Can I sponsor my spouse after a video Nikah?', 'Canada’s regulations exclude marriages where a party was not physically present from spousal sponsorship. Take advice from a licensed Canadian immigration consultant or lawyer about your options.'],
      ['Is the Online Nikah still valid religiously?', 'A properly conducted Nikah with consent, witnesses and Haq Mehr can be valid in Islamic terms. Religious validity and immigration recognition are separate questions.'],
      ['My fiancée has Canadian PR, not citizenship. Does that change anything?', 'Her status affects the immigration side, not the Nikah itself. Give us her PR card name exactly as printed.'],
      ['Do you provide immigration advice?', 'No. We arrange the Nikah and Pakistani paperwork. Canadian immigration advice should come from a licensed professional.'],
      ['Can documents be couriered to Canada?', 'Copies can be sent once registration is complete. We confirm what is needed before sending originals.'],
    ],
    ctaLine: 'Canadian partner? Ask us how to plan the Nikah so later options stay open.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  europe: {
    keep: true,
    sections: [
      { t: 'areas', k: 'Country by country', h: 'European Countries Our Couples Live In', intro: 'Europe is not one legal system. Each state has its own civil registry and its own view of marriages celebrated abroad. These are the countries we hear from most:', items: [
        ['Norway', 'Oslo’s long-established Pakistani community; ask the Norwegian authorities about any foreign-marriage rules before the ceremony.'],
        ['Spain', 'Barcelona and Badalona families; Spanish bodies usually want a sworn translation.'],
        ['Italy', 'Brescia, Milan and Bologna; Italian citizens normally have a foreign marriage transcribed by their comune.'],
        ['Greece', 'Athens and Piraeus, often workers marrying a partner in Punjab.'],
        ['France', 'Paris region; French nationals’ foreign marriages go through French civil-status transcription.'],
        ['Germany', 'Frankfurt, Berlin and Munich.'],
        ['Netherlands and Belgium', 'The Hague, Amsterdam and Brussels.'],
        ['Denmark', 'Copenhagen families.'],
      ] },
      { t: 'qa', h: 'Questions European Couples Put to Us', items: [
        ['Will my European country accept an Online Nikah?', 'It depends on the country. Some states examine whether both parties were physically present before recognising a marriage celebrated abroad; others mainly look at validity where it was celebrated. Check with your local registry before the ceremony, and we will build the paperwork around its answer.'],
        ['What does a European registry usually ask for?', 'Commonly the registered marriage certificate, a translation by an approved translator, and proof of the document’s origin, often an apostille, which Pakistan has issued since joining the Hague Convention. Some registries also want birth records or proof of single status.'],
      ] },
      { t: 'prose', h: 'Why the European Side Is Planned Before the Nikah', p: [
        'With European couples, the expensive mistakes happen after the ceremony: a name spelled one way on a Spanish residence card and another on the Nikahnama, a date of birth that differs by a day, or a missing record of an earlier divorce. Each of these can stall transcription or a family-reunification file for months.',
        'So we start with the European documents the couple already holds and make the Pakistani record match them. Where the Pakistani partner lives in Sindh, our [Hyderabad](/online-nikah/hyderabad) page covers registration there; for the country as a whole, see [Online Nikah in Pakistan](/online-nikah/pakistan).',
      ] },
      { t: 'list', h: 'Before You Book: A European Checklist', items: [
        'Ask your registry whether it accepts a marriage where one party joined remotely',
        'Find out whether it wants an apostille, a legalised copy or both',
        'Check which translators it accepts, as sworn translators are required in some countries',
        'Bring your residence permit and passport details exactly as printed',
        'Gather proof that any earlier marriage ended',
        'Tell us if a family-reunification application will follow',
      ] },
      { t: 'note', h: 'Our Role, and Its Limits', p: ['Nikah House coordinates the Nikah and the Pakistani record. We do not give advice on the law of individual European states, and we do not promise that a registry or immigration office will accept a document. Where the answer matters, we ask you to obtain it locally first.'] },
    ],
    faqHeading: 'Online Nikah for Couples in Europe: More Answers',
    faqs: [
      ['Is one European rule enough for my case?', 'No. Recognition and registration are decided country by country, so always check the state where you live or hold citizenship.'],
      ['Can the bride be in Italy and the groom in Pakistan?', 'For the Islamic ceremony, yes, in many cases. Whether Italy will transcribe the marriage is a separate question for the comune.'],
      ['Do I need an apostille?', 'If your registry asks for one. Pakistan joined the Hague Apostille Convention, so apostilles are available for many Pakistani public documents.'],
      ['Who translates the documents?', 'Use a translator your registry accepts. Some countries require a sworn translator.'],
      ['Can we start now and check the European rules in parallel?', 'Yes. We can review identity and marital-status documents while you confirm the registry’s requirements.'],
    ],
    ctaLine: 'Living in Europe? Send us your country and we will plan the Nikah around its registry.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  australia: {
    keep: true,
    sections: [
      { t: 'prose', k: 'The Australian position', h: 'How Australia Looks at a Marriage Held in Pakistan', p: [
        'Australia’s Marriage Act 1961 has a part dealing with the recognition of foreign marriages. In broad terms, a marriage valid where it was celebrated is recognised, with exceptions such as a lack of real consent, a prohibited relationship or a party under marriageable age. That framework is why we put so much weight on clear consent and an accurate record.',
        'Remote ceremonies add one question: where was the marriage celebrated? When the bride and the Nikah Khawan are in Pakistan and the groom joins from Sydney, the answer is not always obvious. Couples who need certainty for a partner visa should take advice from a registered Australian migration agent before the ceremony. The Pakistani side of the process is set out in [Online Nikah in Pakistan](/online-nikah/pakistan), and families in Sindh can read [Online Nikah in Hyderabad](/online-nikah/hyderabad).',
      ] },
      { t: 'steps', h: 'Working Across the Time Difference', intro: 'Pakistan is several hours behind the Australian east coast, so we plan the day carefully.', items: [
        ['Pick a slot', 'An evening in Sydney or Melbourne is usually mid-afternoon in Pakistan, which suits families and witnesses.'],
        ['Test the link', 'A short trial call the day before, with the Nikah Khawan present.'],
        ['Hold the ceremony', 'Consent, witnesses and Haq Mehr are confirmed on the call and recorded.'],
        ['Register', 'The Nikahnama is entered in Pakistan and the NADRA certificate follows.'],
      ] },
      { t: 'qa', h: 'Australian Couples’ Common Concerns', items: [
        ['Can the Pakistani record support a partner visa?', 'A registered marriage certificate is usually part of the evidence, but the Department of Home Affairs assesses the relationship as a whole. The certificate does not decide the visa. A registered migration agent can tell you what else to prepare.'],
        ['Do we need an Australian ceremony too?', 'Not necessarily. A recognised foreign marriage does not need repeating. Some couples hold a civil ceremony anyway for certainty; that choice is yours.'],
      ] },
      { t: 'areas', h: 'Where Our Australian Clients Live', items: [
        ['Western Sydney', 'Blacktown, Parramatta and the Hills district.'],
        ['Melbourne', 'Craigieburn, Dandenong and the northern suburbs.'],
        ['Brisbane', 'Logan and the southern suburbs.'],
        ['Perth', 'Canning Vale and the south-east.'],
        ['Adelaide', 'A smaller, growing community.'],
        ['Canberra', 'Often public servants and students.'],
      ] },
      { t: 'table', h: 'Documents Australian Files Commonly Include', head: ['Item', 'Note'], rows: [
        ['Australian passport or visa grant', 'Name exactly as printed'],
        ['CNIC or NICOP of the Pakistani party', 'Matching the Nikahnama'],
        ['Evidence that an earlier marriage ended', 'Only if either party was married before'],
        ['Registered marriage certificate', 'Obtained after registration in Pakistan'],
        ['Translation', 'If an Australian body asks for Urdu entries in English'],
      ] },
    ],
    faqHeading: 'Online Nikah and Australia: Questions We Answer Often',
    faqs: [
      ['Is an Online Nikah legal in Australia?', 'Australia recognises many foreign marriages that are valid where celebrated, subject to exceptions. A remote ceremony raises extra questions, so get Australian advice if recognition matters.'],
      ['Can the groom join from Melbourne?', 'Yes, for the Islamic ceremony. We plan the timing and witnesses so that the record is clear.'],
      ['Will you deal with Home Affairs for us?', 'No. We prepare the Pakistani documents; visa applications are for you or your migration agent.'],
      ['What if my partner is under 18?', 'We do not arrange such a marriage. Pakistani provincial laws, such as Sindh’s 2013 Act, set 18 as the minimum age.'],
      ['How do we begin?', 'Message us on WhatsApp with both parties’ cities and preferred dates.'],
    ],
    ctaLine: 'In Australia with family in Pakistan? Tell us your city and the time that works.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  'uae-middle-east': {
    keep: true,
    sections: [
      { t: 'list', k: 'Gulf paperwork', h: 'Attestation Points to Settle Early', intro: 'Gulf employers, courts and immigration offices often ask for Pakistani marriage documents to be attested. The chain differs by country, so we check it before the Nikah rather than after.', items: [
        'Whether the destination country accepts an apostille or still needs embassy attestation',
        'Whether the document must first be verified by Pakistan’s Ministry of Foreign Affairs',
        'Whether the employer or sponsor wants an Arabic translation, and from whom',
        'The exact name spelling on the Gulf residence visa and Emirates ID or iqama',
        'Whether the spouse will be sponsored for a family visa afterwards',
      ] },
      { t: 'areas', h: 'Where Our Gulf Clients Work and Live', items: [
        ['Dubai', 'Al Qusais, Deira, Bur Dubai and Jebel Ali workers.'],
        ['Sharjah and Ajman', 'Often families who commute to Dubai.'],
        ['Abu Dhabi', 'Mussafah and the city centre.'],
        ['Riyadh', 'Professionals and long-term residents.'],
        ['Jeddah and Dammam', 'Western and Eastern Province families.'],
        ['Doha', 'Qatar-based engineers and drivers.'],
        ['Muscat', 'Oman residents, many from Karachi and Balochistan.'],
        ['Kuwait City', 'Long-standing Pakistani community.'],
      ] },
      { t: 'table', h: 'Marrying in the Gulf or Marrying in Pakistan?', intro: 'A couple living in the Gulf can sometimes marry before a local court instead. The two routes produce different records.', head: ['Route', 'Record produced', 'Points to consider'], rows: [
        ['Online Nikah registered in Pakistan', 'Nikahnama and NADRA certificate', 'Suits a bride or family in Pakistan; may need attestation for Gulf use'],
        ['Marriage before a Gulf court', 'A local court marriage contract', 'Both parties usually need to be in that country; local procedure applies'],
        ['Nikah during a visit to Pakistan', 'Nikahnama and NADRA certificate', 'Depends on the groom getting leave from work'],
      ] },
      { t: 'note', h: 'When Leave Is the Real Problem', p: ['Many grooms in the Gulf cannot get leave at the time the family wants the Nikah. A remote ceremony, or a representative appointed in writing, can let the Nikah go ahead in Pakistan. We check the authority document carefully, because a weak authority is the most common reason a record is questioned later. Families in Karachi can read [Online Nikah in Karachi](/online-nikah/karachi), and those in central Punjab [Online Nikah in Faisalabad](/online-nikah/faisalabad).'] },
      { t: 'qa', h: 'Gulf-Specific Questions', items: [
        ['Can my employer’s HR use the Pakistani certificate?', 'Usually, once it is attested in the way that country requires. Ask HR for the exact list in writing, and we will prepare the Pakistani side to match.'],
        ['My wife will join me on a family visa. What should we watch?', 'Make sure her passport name matches the Nikahnama exactly and that the certificate is attested as required. Family-visa decisions belong to the Gulf authority.'],
      ] },
    ],
    faqHeading: 'Online Nikah From the UAE and Gulf: More Questions',
    faqs: [
      ['Is an apostille enough for the UAE?', 'Requirements vary across the Gulf and change from time to time. Confirm the current rule with the embassy or receiving office; we will not guess.'],
      ['Can the Nikah happen while I am in Dubai?', 'Yes, by video or through a representative appointed in writing, with the bride and witnesses in Pakistan.'],
      ['Do you translate into Arabic?', 'We can point you to translation once you know which translators the receiving office accepts.'],
      ['Will you prepare the family-visa file?', 'No. We prepare the Pakistani marriage documents; the visa file is for you and your sponsor.'],
      ['What if I was married before?', 'Tell us at the start. The Nikahnama records marital status, and a second marriage has its own legal steps in Pakistan.'],
    ],
    ctaLine: 'Working in the Gulf? Tell us the country and we will check the attestation route first.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  pakistan: {
    keep: false,
    intro: 'Nikah House coordinates Online Nikah anywhere in Pakistan as a nationwide remote service. We plan consent, witnesses and the Nikahnama, then follow the marriage through to registration by a Nikah Registrar and the NADRA computerised certificate, whichever province the couple lives in.',
    sections: [
      { t: 'summary', k: 'At a glance', items: [['Coverage', 'All provinces and territories, handled remotely'], ['Core law', 'Muslim Family Laws Ordinance 1961, sections 5 and 6, plus provincial age laws'], ['End documents', 'Registered Nikahnama and NADRA marriage registration certificate']] },
      { t: 'prose', k: 'How we work nationally', h: 'Online Nikah in Pakistan, Explained Simply', p: [
        'Online Nikah in Pakistan is an Islamic marriage in which a participant joins by live video or through a written authority, with the Nikahnama then registered under section 5 of the Muslim Family Laws Ordinance 1961. Registration is done by a Nikah Registrar licensed by the Union Council for the area.',
        'We hear daily from couples split between cities: a bride in Peshawar and a groom in Karachi, or a family in Quetta with the groom working in Lahore. The Islamic requirements are the same everywhere; what changes is the local body that registers the marriage and the provincial law on minimum age. City guides are available for [Karachi](/online-nikah/karachi), [Islamabad](/online-nikah/islamabad) and [Hyderabad](/online-nikah/hyderabad).',
      ] },
      { t: 'table', h: 'How Registration Differs Across Pakistan', head: ['Area', 'Registering body', 'Minimum marriage age'], rows: [
        ['Sindh', 'Union Council or, in urban areas, Union Committee under the Sindh Local Government Act 2013', '18 under the Sindh Child Marriages Restraint Act 2013'],
        ['Punjab', 'Union Council Nikah Registrar; Cantonment Boards in cantonment areas', '18 under Punjab’s 2026 child-marriage law'],
        ['Islamabad Capital Territory', 'Union Councils of the ICT', '18 under the ICT Child Marriage Restraint Act 2025'],
        ['Khyber Pakhtunkhwa', 'Village and Neighbourhood Councils under the KP local government law', 'Check current provincial law'],
        ['Balochistan', 'Union Councils', 'Check current provincial law'],
        ['Azad Kashmir and Gilgit-Baltistan', 'Their own registration systems', 'Check current local law'],
      ] },
      { t: 'steps', h: 'The Registration Path, Step by Step', items: [
        ['Nikah', 'Offer and acceptance before two witnesses, with the Haq Mehr agreed and recorded.'],
        ['Entry by the Nikah Registrar', 'The Nikahnama is completed and entered in the register, as section 5 requires.'],
        ['Union Council record', 'The registered Nikahnama is kept with the local council.'],
        ['NADRA certificate', 'The council issues the computerised marriage registration certificate through NADRA’s system.'],
      ] },
      { t: 'qa', h: 'Two Legal Points Families Ask About', items: [
        ['Is an unregistered Nikah invalid?', 'No. Failing to register is an offence under section 5 of the 1961 Ordinance, but it does not by itself undo a valid Nikah. Registration is still essential: without it you cannot obtain the NADRA certificate that banks, passport offices and embassies ask for.'],
        ['What if the husband is already married?', 'Section 6 of the 1961 Ordinance requires written permission from the Arbitration Council before a further marriage. We do not arrange a second marriage without that permission being addressed properly.'],
      ] },
      { t: 'list', h: 'What We Need From Each Party', items: ['CNIC, NICOP or passport', 'Current city and province', 'Marital status, with proof if previously married', 'Names and CNICs of two witnesses', 'Wali details where applicable', 'The agreed Haq Mehr'] },
    ],
    faqHeading: 'Online Nikah Across Pakistan: Frequently Asked',
    faqs: [
      ['Is Online Nikah valid in Pakistan?', 'A Nikah with clear consent, two witnesses and agreed Haq Mehr can be valid, and it can be registered under the 1961 Ordinance. We discuss the participation method with each family before the date is set.'],
      ['Which Union Council registers the marriage?', 'Usually the council for the area where the Nikah is solemnised or where the bride lives. We confirm the right council for your case.'],
      ['Do you have offices in every city?', 'No. Online Nikah is a nationwide remote service. We work with panel advocates in several cities and handle the rest by WhatsApp and video.'],
      ['Can overseas Pakistanis use this service?', 'Yes. See our pages for the UK, Europe, Canada and the Gulf for country-specific points.'],
      ['How long does registration take?', 'It depends on the council and the documents. We do not quote timelines we cannot control.'],
    ],
    ctaLine: 'Wherever you are in Pakistan, tell us both cities and we will map the registration route.',
    official: [SOURCES.mflo, SOURCES.scmra, SOURCES.pcmra, SOURCES.ictcmra],
  },

  karachi: {
    keep: false,
    intro: 'Nikah House arranges Online Nikah for Karachi couples and families who cannot gather in one place, for example when the groom works abroad or the bride’s family is in another city. The ceremony is coordinated remotely, and the Nikahnama is registered through the Karachi council that covers the bride’s area.',
    sections: [
      { t: 'summary', k: 'Karachi in brief', items: [['Typical case', 'Bride in Karachi, groom in the Gulf, UK or another Pakistani city'], ['Registration', 'Union Committee, Union Council or Cantonment Board, depending on the locality'], ['Age law', 'Sindh Child Marriages Restraint Act 2013: 18 for both parties']] },
      { t: 'prose', k: 'What Karachi families tell us', h: 'Online Nikah in Karachi When Families Are Apart', p: [
        'A large share of our Karachi enquiries come from families whose son works in Dubai, Riyadh or Doha and cannot get leave on the date chosen for the Nikah. In others, the bride is in Karachi and the groom’s family lives in Lahore or abroad. A remote ceremony lets the Nikah go ahead with the bride, witnesses and Nikah Khawan together in Karachi.',
        'Karachi is split into seven districts (South, East, West, Central, Korangi, Malir and Keamari), and the body that registers the Nikahnama depends on the locality. In urban areas this is usually a Union Committee under the Sindh Local Government Act 2013; in cantonment areas it is the Cantonment Board. Getting this right first saves a second trip later. If a court-assisted marriage is what you need instead, see [Court Marriage in Karachi](/court-marriage/karachi).',
      ] },
      { t: 'areas', h: 'Karachi Localities Our Clients Come From', items: [
        ['DHA and Clifton', 'Under the Clifton Cantonment Board, so registration follows the cantonment route.'],
        ['Gulshan-e-Iqbal', 'One of our most frequent sources of enquiries.'],
        ['Gulistan-e-Jauhar', 'Often families with a son working in the Gulf.'],
        ['North Nazimabad', 'District Central families.'],
        ['PECHS and Bahadurabad', 'Central Karachi households.'],
        ['Federal B Area', 'Close-knit family networks, often with relatives abroad.'],
        ['Korangi and Landhi', 'District Korangi.'],
        ['Malir', 'Including Malir Cantonment, which has its own board.'],
        ['Saddar and Garden', 'Older central neighbourhoods in District South.'],
      ] },
      { t: 'qa', h: 'Karachi Questions We Answer Every Week', items: [
        ['Which council registers a Nikah in Gulshan-e-Iqbal?', 'The Union Committee for the bride’s block under the Karachi Metropolitan Corporation set-up. We confirm the exact committee from her CNIC address or current residence before the ceremony, so the Nikah Registrar is the right one.'],
        ['The groom is in Saudi Arabia. Can he still sign?', 'He can join by video or appoint a representative by a written authority. His signature or his representative’s is recorded on the Nikahnama, and we check the authority document before the day.'],
      ] },
      { t: 'table', h: 'Matching the Karachi Record to Overseas Use', head: ['If the groom lives in…', 'Plan for'], rows: [
        ['UAE or Saudi Arabia', 'Attestation for the employer or a family visa'],
        ['United Kingdom', 'Translation and spouse-visa evidence'],
        ['Canada', 'The physical-presence rule for sponsorship'],
        ['Another Pakistani city', 'Registration in the bride’s Karachi council'],
      ] },
      { t: 'note', h: 'Age and Consent in Sindh', p: ['Sindh’s Child Marriages Restraint Act 2013 sets 18 as the minimum marriage age for both parties. We confirm age from the CNIC or birth record and speak to the bride directly to confirm her consent. For registration of an older Nikah or a certificate correction, see [Online Marriage in Karachi](/online-marriage/karachi).'] },
    ],
    faqHeading: 'Online Nikah in Karachi: More Questions',
    faqs: [
      ['Do you have an office in Karachi?', 'Our Karachi matters are handled by panel advocates and coordinated remotely; Online Nikah itself does not need an office visit.'],
      ['Can the Nikah Khawan come to our home in Karachi?', 'In many cases the ceremony is held at the family home with the Nikah Khawan present and the groom on video. We arrange the details with you.'],
      ['We live in DHA. Is registration different?', 'Yes. DHA and Clifton fall under the Clifton Cantonment Board, so the cantonment route applies.'],
      ['Can the bride’s father act as Wali on video?', 'If he is abroad, his participation can be arranged. We record his details on the Nikahnama.'],
      ['What happens after the Nikah?', 'The Nikahnama is registered and the NADRA computerised certificate is obtained from the council.'],
    ],
    ctaLine: 'Karachi family, groom abroad? Send us both locations to start.',
    official: [SOURCES.mflo, SOURCES.scmra],
  },

  lahore: {
    keep: true,
    sections: [
      { t: 'qa', k: 'Lahore questions first', h: 'What Lahore Couples Ask Before an Online Nikah', items: [
        ['Which body registers a Nikah in Lahore?', 'Usually the Union Council for the bride’s area, through its licensed Nikah Registrar. In Lahore Cantonment and Walton Cantonment, the Cantonment Board handles registration. We confirm which applies from the address before the ceremony.'],
        ['Can the groom join from abroad while the family gathers in Lahore?', 'Yes. Many Lahore families hold the Nikah at home or in a hall with the bride, witnesses and Nikah Khawan present and the groom on live video, or through a representative appointed in writing.'],
        ['Is a Lahore Nikahnama in Urdu acceptable abroad?', 'Most overseas bodies ask for the NADRA computerised certificate, which is in English, and some want a translation of the Nikahnama as well. Check with the receiving office.'],
      ] },
      { t: 'areas', h: 'Lahore Neighbourhoods We Hear From', items: [
        ['Gulberg', 'Central Lahore families, often professionals abroad.'],
        ['DHA Lahore', 'Defence phases, many with relatives in the UK and Gulf.'],
        ['Model Town', 'Long-established households.'],
        ['Johar Town', 'Younger families and students.'],
        ['Allama Iqbal Town', 'Large residential area with frequent enquiries.'],
        ['Shadman and Samanabad', 'Older central neighbourhoods.'],
        ['Township and Green Town', 'South Lahore.'],
        ['Bahria Town Lahore', 'Newer housing schemes.'],
        ['Lahore Cantonment', 'Cantonment Board registration applies.'],
      ] },
      { t: 'note', h: 'Punjab’s Minimum Age Law', p: ['Punjab’s 2026 child-marriage restraint law sets 18 as the minimum age for marriage. We check the age of both parties from their CNIC or birth certificate before any date is fixed.'] },
      { t: 'steps', h: 'Our Lahore Process', items: [
        ['Call and documents', 'A WhatsApp call with the family; CNICs and marital-status papers reviewed.'],
        ['Ceremony plan', 'Venue, witnesses, Wali and Haq Mehr agreed; video link tested.'],
        ['Nikah', 'Conducted by the Nikah Khawan with the groom on video or represented.'],
        ['Registration', 'Entry with the Union Council or Cantonment Board, then the NADRA certificate.'],
      ] },
      { t: 'prose', h: 'Lahore Families With Members Overseas', p: [
        'Lahore sends many young people abroad to study and work, so the groom is often in Manchester, Toronto or Dubai when the families agree the match. Our Lahore matters are handled with the help of Advocate Muhammad Junaid Kahloon, while the ceremony itself is coordinated remotely; we do not run a walk-in office in the city.',
        'Couples who also need registration advice for certificates and foreign use can read our [Online Marriage in Lahore](/online-marriage/lahore) guide. For a court-assisted, free-will marriage, see [Court Marriage in Lahore](/court-marriage/lahore).',
      ] },
    ],
    faqHeading: 'Online Nikah in Lahore: Further Answers',
    faqs: [
      ['Can the Nikah be held in a Lahore marquee?', 'Yes. The venue does not change the legal steps. The bride, witnesses and Nikah Khawan attend, and the groom joins remotely if needed.'],
      ['Do witnesses need Lahore addresses?', 'No, but they need valid CNICs and must be able to follow the ceremony.'],
      ['Who reviews Lahore matters?', 'This page is reviewed by Fiaz Ahmed Khakh, Advocate Supreme Court.'],
      ['Can a divorced woman remarry through Online Nikah?', 'Yes, once the earlier marriage has ended and the required documents are available. Her status is recorded on the Nikahnama.'],
      ['How do I get the NADRA certificate?', 'It is issued through the registering council after the Nikahnama is entered.'],
    ],
    ctaLine: 'Planning an Online Nikah in Lahore? Message us with the family’s area and the groom’s location.',
    official: [SOURCES.mflo, SOURCES.pcmra],
  },

  islamabad: {
    keep: false,
    intro: 'Nikah House coordinates Online Nikah for couples in Islamabad Capital Territory, including marriages where one partner is a foreign national or works overseas. We check identity and consent, arrange the ceremony remotely and see the Nikahnama registered with the ICT Union Council for the bride’s sector.',
    sections: [
      { t: 'summary', k: 'Islamabad in brief', items: [['Jurisdiction', 'Islamabad Capital Territory, not Punjab'], ['Age law', 'ICT Child Marriage Restraint Act 2025: 18'], ['Frequent case', 'A foreign or dual-national partner, or a groom abroad']] },
      { t: 'prose', k: 'Why the capital is different', h: 'Online Nikah in Islamabad and the ICT Rules', p: [
        'Islamabad is federal territory, so Punjab’s provincial laws do not apply inside the ICT boundary. The minimum marriage age here is set by the Islamabad Capital Territory Child Marriage Restraint Act 2025, which fixes 18 for both parties, and registration is handled by the Union Councils of the capital.',
        'We see more mixed-nationality marriages in Islamabad than anywhere else. A partner may hold a foreign passport, or work for an international organisation, and their own country’s embassy may ask for particular documents. We plan the Nikahnama so that the foreign identity details are recorded exactly. Couples living across the boundary should compare our [Rawalpindi](/online-nikah/rawalpindi) page, because a Punjab address means a Punjab council.',
      ] },
      { t: 'table', h: 'If One Partner Is a Foreign National', head: ['Point', 'What we check'], rows: [
        ['Identity', 'Passport details, with name order matched to the Nikahnama'],
        ['Religion', 'How the parties wish this to be recorded on the Nikahnama'],
        ['Marital status', 'Divorce or death records from the foreign country, with translation'],
        ['Embassy requirements', 'Whether the partner’s embassy wants notice, a certificate or attestation'],
        ['Later use', 'Registration abroad, residence permits or a spouse visa'],
      ] },
      { t: 'areas', h: 'Islamabad Sectors and Areas We Cover', items: [
        ['F-6 and F-7', 'Central sectors near Jinnah Super and Kohsar.'],
        ['F-10 and F-11', 'Family sectors with many overseas links.'],
        ['G-9, G-10 and G-11', 'Busy residential sectors.'],
        ['I-8', 'Families and professionals.'],
        ['E-11', 'Private housing near the Margalla Hills.'],
        ['DHA and Bahria Town (ICT phases)', 'Check whether the phase lies in the ICT or in Rawalpindi.'],
        ['Bani Gala and Chak Shahzad', 'Rural areas of the ICT.'],
        ['Diplomatic Enclave staff', 'Often foreign nationals marrying Pakistanis.'],
      ] },
      { t: 'qa', h: 'Questions From Islamabad Couples', items: [
        ['Does a Bahria Town address count as Islamabad?', 'Not always. Some phases are in the ICT and others in Rawalpindi District, Punjab. The registering council, and the age law that applies, follow the actual location, so we check the phase.'],
        ['Can a foreign partner join by video from abroad?', 'Yes, for the Islamic ceremony. We record passport details carefully, and we recommend that the foreign partner checks how their own country treats a marriage where they were not physically present.'],
      ] },
      { t: 'steps', h: 'How an Islamabad Online Nikah Runs', items: [
        ['Review', 'Documents of both parties, including any foreign records.'],
        ['Format', 'Witnesses, Wali and Haq Mehr agreed; video or representative settled.'],
        ['Nikah', 'Conducted with clear consent recorded on the day.'],
        ['ICT registration', 'Entry with the sector’s Union Council and the NADRA certificate; see [Online Marriage in Islamabad](/online-marriage/islamabad) for embassy-ready records.'],
      ] },
    ],
    faqHeading: 'Online Nikah in Islamabad: Frequently Asked',
    faqs: [
      ['Is Islamabad covered by Punjab law?', 'No. Islamabad Capital Territory has its own laws, including the 2025 Act on minimum marriage age.'],
      ['Can a non-Pakistani marry through Online Nikah in Islamabad?', 'Yes, subject to Islamic requirements and accurate identity records. Their own country’s rules on recognition should be checked.'],
      ['Who reviews this page?', 'Fiaz Ahmed Khakh, Advocate Supreme Court, Islamabad principal seat.'],
      ['Do you meet clients in person?', 'Online Nikah is handled remotely. Where an in-person meeting is needed, we arrange it case by case.'],
      ['What is the final document?', 'The registered Nikahnama and the NADRA computerised marriage registration certificate.'],
    ],
    ctaLine: 'Marrying in Islamabad, perhaps across nationalities? Tell us about both partners.',
    official: [SOURCES.mflo, SOURCES.ictcmra],
  },

  rawalpindi: {
    keep: true,
    sections: [
      { t: 'areas', k: 'Rawalpindi localities', h: 'Where Our Rawalpindi Couples Live', intro: 'Rawalpindi District is in Punjab, so Punjab law and Punjab councils apply, even where a neighbourhood sits beside the Islamabad boundary.', items: [
        ['Saddar', 'Central cantonment area.'],
        ['Satellite Town', 'Large residential area with frequent enquiries.'],
        ['Westridge', 'Cantonment neighbourhoods off Peshawar Road.'],
        ['Chaklala and Chaklala Scheme III', 'Under the Chaklala Cantonment Board.'],
        ['Bahria Town (Rawalpindi phases)', 'Check the phase, as some are in the ICT.'],
        ['Gulraiz and Adiala Road', 'Growing housing schemes.'],
        ['Raja Bazaar and the old city', 'Long-established families.'],
        ['Gujar Khan', 'A tehsil with strong UK and Gulf links.'],
      ] },
      { t: 'note', h: 'Cantonment or Union Council? The Rawalpindi Question', p: [
        'Much of Rawalpindi lies within the Rawalpindi Cantonment Board or the Chaklala Cantonment Board, and civil registration in those areas usually goes through the board rather than a Union Council. The rest of the city and district falls under Punjab Union Councils.',
        'This is the single most common source of confusion in Rawalpindi files. We check the bride’s address before the ceremony so the Nikahnama is entered with the right body the first time.',
      ] },
      { t: 'qa', h: 'Rawalpindi Couples Often Ask', items: [
        ['We live in Rawalpindi but our Nikah Khawan is in Islamabad. Is that a problem?', 'No. The Nikah Khawan can travel or join as arranged. Registration still follows the place of solemnisation or the bride’s area, which for a Rawalpindi address means a Punjab body, not an ICT council.'],
        ['Many of our relatives are in Britain. Can they join?', 'Yes. Relatives can watch the video link; the two witnesses whose names go on the Nikahnama should be clearly identified and able to follow the ceremony.'],
      ] },
      { t: 'list', h: 'Rawalpindi Paperwork Checklist', items: ['CNIC addresses checked against the actual residence', 'Cantonment Board or Union Council identified', 'Punjab’s 2026 minimum-age law confirmed (18)', 'Proof that any earlier marriage ended', 'Witness CNICs and the Wali’s details', 'Written authority if a representative will accept'] },
      { t: 'prose', h: 'Handled by Our Islamabad–Rawalpindi Panel', p: [
        'Rawalpindi matters are dealt with by advocates who handle both cities, Kashif Mumtaz and Muhammad Usman Bhatti, with this page reviewed by Fiaz Ahmed Khakh, Advocate Supreme Court. The ceremony is coordinated remotely; there is no separate Rawalpindi office.',
        'For marriages that will also need certificate or overseas planning, see [Online Marriage in Rawalpindi](/online-marriage/rawalpindi). Couples just across the boundary in the capital should read [Online Nikah in Islamabad](/online-nikah/islamabad).',
      ] },
    ],
    faqHeading: 'Online Nikah in Rawalpindi: More Questions',
    faqs: [
      ['Is Rawalpindi under Islamabad law?', 'No. Rawalpindi District is part of Punjab, so Punjab law applies.'],
      ['Who registers a Nikah in Westridge?', 'Westridge lies in a cantonment area, so registration usually goes through the Cantonment Board. We confirm from the address.'],
      ['Can the groom join from the UK?', 'Yes, by video or through a representative appointed in writing.'],
      ['Do you need my parents’ CNICs?', 'Usually only the Wali’s, where applicable, plus the witnesses’. We tell you exactly what is needed.'],
      ['What will I receive at the end?', 'A registered Nikahnama and the NADRA computerised certificate from the registering body.'],
    ],
    ctaLine: 'Rawalpindi family? Send us your area and we will confirm the registering body first.',
    official: [SOURCES.mflo, SOURCES.pcmra],
  },

  faisalabad: {
    keep: true,
    sections: [
      { t: 'steps', k: 'The Faisalabad route', h: 'How an Online Nikah Runs for Faisalabad Families', items: [
        ['First call', 'We learn where each party lives, often a groom abroad and a bride in Faisalabad or a nearby tehsil.'],
        ['Documents', 'CNICs, marital-status papers and witness details are reviewed.'],
        ['The Nikah', 'Held with the bride and witnesses together and the groom on video or represented.'],
        ['Registration', 'Entry by the Union Council Nikah Registrar, then the NADRA certificate.'],
      ] },
      { t: 'areas', h: 'Faisalabad Areas and Tehsils We Cover', items: [
        ['Peoples Colony and D Ground', 'Central city families.'],
        ['Madina Town', 'A frequent source of enquiries.'],
        ['Gulberg and Jinnah Colony', 'Established central neighbourhoods.'],
        ['Susan Road and Kohinoor City', 'Newer housing.'],
        ['Samanabad and Ghulam Muhammad Abad', 'Large residential areas.'],
        ['Jaranwala', 'A separate tehsil with its own councils.'],
        ['Samundri and Tandlianwala', 'Rural tehsils of the district.'],
        ['Chak Jhumra', 'Northern tehsil of the district.'],
      ] },
      { t: 'prose', h: 'Why Tehsil Matters in Faisalabad District', p: [
        'Faisalabad District has several tehsils, including Faisalabad City, Faisalabad Saddar, Jaranwala, Samundri, Tandlianwala and Chak Jhumra. A bride from a village near Jaranwala will be registered through a council in that tehsil, not one in the city, and the Nikah Registrar must be the one licensed for that council.',
        'Our Faisalabad partner, Advocate Rana Shafqat Rasool, practises at the Faisalabad district courts and helps where local checking is needed; the Nikah itself is coordinated remotely. Couples who need registration and certificate planning can also read [Online Marriage in Faisalabad](/online-marriage/faisalabad), and those who want a court-assisted marriage can see [Court Marriage in Faisalabad](/court-marriage/faisalabad).',
      ] },
      { t: 'qa', h: 'Faisalabad Families’ Questions', items: [
        ['Our son works in Italy. Can the Nikah happen while he is there?', 'Yes, in Islamic terms he can join by video or appoint a representative in writing. If he will later register the marriage in Italy, check first how the Italian authorities treat a marriage where he was not present.'],
        ['Does Punjab law set a minimum age?', 'Yes. Punjab’s 2026 child-marriage restraint law sets 18 as the minimum. We check both parties’ ages before agreeing a date.'],
      ] },
      { t: 'table', h: 'Common Faisalabad Scenarios', head: ['Scenario', 'What we focus on'], rows: [
        ['Groom in the Gulf, bride in the city', 'Attestation needs for the Gulf employer'],
        ['Groom in Europe, bride in a village tehsil', 'Correct tehsil council and European registry rules'],
        ['Both in Pakistan, families in different cities', 'Which council registers, and witness arrangements'],
        ['Second marriage proposed', 'Arbitration Council permission under section 6 of the 1961 Ordinance'],
      ] },
    ],
    faqHeading: 'Online Nikah in Faisalabad: More Answers',
    faqs: [
      ['Do you have an office in Faisalabad?', 'No walk-in office. Our partner advocate in Faisalabad assists locally and the Nikah is coordinated remotely.'],
      ['Which council registers a village Nikah?', 'The council for that village’s area within its tehsil. We confirm it before the ceremony.'],
      ['Who reviewed this page?', 'Fiaz Ahmed Khakh, Advocate Supreme Court.'],
      ['Can the Nikah be held at the bride’s home?', 'Yes. The bride, witnesses and Nikah Khawan attend and the groom joins remotely.'],
      ['How do I get started?', 'WhatsApp us with both parties’ locations and your preferred date.'],
    ],
    ctaLine: 'Faisalabad family with a groom abroad? Tell us the tehsil and we will plan the rest.',
    official: [SOURCES.mflo, SOURCES.pcmra],
  },

  hyderabad: {
    keep: true,
    sections: [
      { t: 'prose', k: 'Sindh, not Karachi', h: 'Online Nikah for Hyderabad Couples Under Sindh Law', p: [
        'Hyderabad is Sindh’s second city, and Sindh law governs every Nikah here. The Sindh Child Marriages Restraint Act 2013 sets 18 as the minimum age for both bride and groom, and registration runs through the local government bodies created by the Sindh Local Government Act 2013: Union Committees in the urban talukas and Union Councils in rural areas.',
        'Our Hyderabad matters are handled with the help of Advocate Akhtar Bhatti, our Hyderabad partner, and Advocate Shah Nawaz, who practises before the Sindh High Court at Karachi and Hyderabad. The ceremony is coordinated remotely; we do not claim a walk-in office in the city. For Karachi families, see [Online Nikah in Karachi](/online-nikah/karachi).',
      ] },
      { t: 'areas', h: 'Hyderabad Localities Our Clients Come From', items: [
        ['Latifabad', 'Units across the taluka; our most frequent Hyderabad source.'],
        ['Qasimabad', 'Residential taluka with many young families.'],
        ['Hirabad', 'Older central neighbourhood.'],
        ['Saddar and the Cantonment', 'Hyderabad Cantonment has its own board.'],
        ['Citizen Colony and Autobahn Road', 'Newer housing schemes.'],
        ['Paretabad and Hussainabad', 'Dense older areas.'],
        ['Tando Jam and Hyderabad Rural', 'Rural councils of the district.'],
        ['Kotri and Jamshoro', 'Across the Indus in Jamshoro District, so a different registration area.'],
      ] },
      { t: 'table', h: 'Sindh-Specific Checks for a Hyderabad Nikah', head: ['Check', 'Why it matters'], rows: [
        ['Age of both parties', 'Sindh’s 2013 Act sets 18 as the minimum'],
        ['Taluka of the bride’s residence', 'Latifabad, Qasimabad, City or Rural decide the council'],
        ['Cantonment address', 'Cantonment Board registration may apply'],
        ['Jamshoro District address', 'Kotri and Jamshoro are outside Hyderabad District'],
        ['Previous marriage', 'Talaq or khula records must be complete'],
      ] },
      { t: 'qa', h: 'Questions Hyderabad Families Ask', items: [
        ['The groom works in Karachi. Does the Nikah have to be there?', 'No. The Nikah can be held in Hyderabad with the groom on video or represented, or he can travel. Registration normally follows the place of solemnisation or the bride’s area in Hyderabad.'],
        ['Can relatives in the Gulf watch the Nikah?', 'Yes. Family members can join the video link. The two witnesses named on the Nikahnama must be clearly identified and able to follow the ceremony.'],
      ] },
      { t: 'note', h: 'Reviewed for Sindh Practice', p: ['This page has been reviewed by Mohsin Ali Shah, Consulting Lawyer and Chairman of Qanoon Group, for Sindh practice. Couples who also need the NADRA certificate for use abroad can read [Online Marriage in Hyderabad](/online-marriage/hyderabad). General information here does not replace advice on your own circumstances.'] },
    ],
    faqHeading: 'Online Nikah in Hyderabad: Further Questions',
    faqs: [
      ['Is Kotri part of Hyderabad for registration?', 'No. Kotri is in Jamshoro District, so a different local council registers the Nikah.'],
      ['What is the minimum age in Hyderabad?', '18 for both parties, under the Sindh Child Marriages Restraint Act 2013.'],
      ['Can the bride’s brother be a witness?', 'A brother can usually act as a witness if he meets the requirements and his CNIC details are recorded.'],
      ['Who handles Hyderabad matters?', 'Our Hyderabad partner, Advocate Akhtar Bhatti, with Advocate Shah Nawaz.'],
      ['What do we receive at the end?', 'The registered Nikahnama and the NADRA computerised certificate issued through the council.'],
    ],
    ctaLine: 'Hyderabad family? Tell us the taluka and the groom’s location and we will plan the Nikah.',
    official: [SOURCES.mflo, SOURCES.scmra],
  },
}
