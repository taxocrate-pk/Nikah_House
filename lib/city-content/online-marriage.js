import { SOURCES } from '../site'

// Online Marriage pages focus on the whole marriage record: Nikah, registration, NADRA certificate and later use.
export const onlineMarriageContent = {
  karachi: {
    keep: false,
    intro: 'Nikah House helps Karachi couples who need more than a ceremony: a remote Nikah, a properly registered Nikahnama and the NADRA marriage registration certificate that banks, passport offices and embassies ask for. We work remotely and plan every stage around the use the couple has in mind for the record.',
    sections: [
      { t: 'summary', k: 'Online marriage in Karachi, in short', items: [['Starting point', 'What the marriage record will be used for: a passport, a visa, a bank or family records'], ['Karachi registration', 'Union Committee, Union Council or Cantonment Board, depending on the locality'], ['End result', 'Registered Nikahnama and NADRA computerised certificate']] },
      { t: 'prose', k: 'What Karachi couples usually need', h: 'Online Marriage in Karachi: From Nikah to Certificate', p: [
        'Online marriage in Karachi usually means an Islamic Nikah in which one partner takes part remotely, followed by registration of the Nikahnama and issue of the NADRA computerised marriage registration certificate. The certificate, in English, is what most offices actually ask to see.',
        'Many couples who contact us are already married by Nikah but never registered it, or registered it with spelling mistakes that now block a passport or visa. Others are planning the Nikah and want the paperwork right first time. Both are common in a city of Karachi’s size, where the registering body changes from one neighbourhood to the next. If you only need the ceremony itself, see [Online Nikah in Karachi](/online-nikah/karachi).',
      ] },
      { t: 'qa', h: 'Karachi Registration Questions', items: [
        ['Our Nikah was never registered. Can it be registered now?', 'Often it can, through the council for the area where the Nikah took place, with the original Nikahnama and the parties’ identity documents. Late registration can raise questions, so we review the papers first and tell you honestly what the council is likely to ask for.'],
        ['The Nikahnama has a spelling mistake. What can be done?', 'A correction may be possible through the registering council, sometimes with supporting affidavits. It depends on what the error is and which documents prove the correct details. We check this before applying for the NADRA certificate, because the certificate copies the register.'],
      ] },
      { t: 'areas', h: 'Karachi Areas We Help With', items: [
        ['Clifton and DHA', 'Clifton Cantonment Board area.'],
        ['Gulshan-e-Iqbal', 'District East Union Committees.'],
        ['Nazimabad and North Nazimabad', 'District Central.'],
        ['Shah Faisal Colony', 'Near the airport, with Faisal Cantonment nearby.'],
        ['Korangi', 'District Korangi.'],
        ['Orangi Town', 'District West.'],
        ['Lyari', 'District South.'],
        ['Scheme 33 and Gulzar-e-Hijri', 'Fast-growing housing schemes.'],
      ] },
      { t: 'list', h: 'Documents for a Karachi Marriage File', items: ['Both parties’ CNICs, NICOPs or passports', 'The original Nikahnama, if the Nikah has already happened', 'Witnesses’ CNIC copies', 'Proof that any earlier marriage ended', 'Details of where the record will be used', 'Proof of the bride’s current residence, to identify the right council'], intro: 'Couples marrying by free will without family involvement may prefer [Court Marriage in Karachi](/court-marriage/karachi). For a registration file, this is what we usually ask for:' },
      { t: 'note', h: 'Sindh Law Applies', p: ['Karachi marriages are governed by Sindh’s provincial laws alongside the Muslim Family Laws Ordinance 1961. The Sindh Child Marriages Restraint Act 2013 sets 18 as the minimum age for both parties, and we confirm age before any step is taken.'] },
    ],
    faqHeading: 'Online Marriage in Karachi: Frequently Asked',
    faqs: [
      ['What is the difference between the Nikahnama and the NADRA certificate?', 'The Nikahnama is the primary marriage record, usually in Urdu. The NADRA certificate is a computerised English certificate issued by the council once the Nikahnama is registered.'],
      ['Can you get the certificate without the couple visiting Karachi?', 'In many cases a family member or authorised person can deal with the council. We confirm what that council requires.'],
      ['Do you have a Karachi office?', 'Karachi matters are handled by our panel advocates and coordinated remotely; there is no walk-in counter.'],
      ['Will the certificate work for a UK or Canadian visa?', 'It is usually part of the evidence, but each country applies its own rules and decides the application.'],
      ['How do we start?', 'Send a WhatsApp with your Karachi area and what you need the record for.'],
    ],
    ctaLine: 'Need your Karachi marriage registered properly? Tell us where the Nikah took place.',
    official: [SOURCES.mflo, SOURCES.scmra],
  },

  lahore: {
    keep: true,
    sections: [
      { t: 'table', k: 'Which record for which purpose', h: 'Lahore Marriage Records and What Each Is Used For', head: ['Record', 'Issued by', 'Typically used for'], rows: [
        ['Nikahnama', 'Nikah Registrar, entered in the Union Council register', 'Proof of the Nikah itself and family matters'],
        ['NADRA marriage registration certificate', 'Union Council through NADRA’s system', 'Passports, CNIC updates, visas and embassies'],
        ['Translated and attested copies', 'Translator; attestation or apostille through the proper office', 'Use before foreign authorities'],
        ['Updated family record', 'NADRA', 'Adding a spouse to family records'],
      ] },
      { t: 'areas', h: 'Lahore Localities Our Clients Come From', items: [
        ['Faisal Town', 'South-central Lahore families.'],
        ['Garden Town', 'Established residential area.'],
        ['Wapda Town', 'Large housing society.'],
        ['Cantt and Walton', 'Cantonment Board areas.'],
        ['Valencia and Thokar Niaz Baig', 'Western edge of the city.'],
        ['Shahdara', 'Across the Ravi.'],
        ['Mughalpura and Harbanspura', 'East Lahore.'],
        ['Ichhra and Mozang', 'Older central neighbourhoods.'],
      ] },
      { t: 'qa', h: 'Questions We Hear From Lahore Couples', items: [
        ['We need the marriage on our CNICs. Where do we begin?', 'Begin with registration. NADRA updates marital status and family records from the registered marriage, so the Nikahnama must first be entered with the Union Council or Cantonment Board and the computerised certificate issued.'],
        ['Our Nikah was in Lahore but we now live in Dubai. Can we still register?', 'Usually the Lahore council where the Nikah took place handles it, and an authorised relative can often deal with the paperwork. We confirm the council’s practice before anyone travels.'],
      ] },
      { t: 'prose', h: 'Planning Lahore Records for Use Abroad', p: [
        'Most Lahore couples who search for online marriage are thinking of a future abroad: a spouse visa, a residence permit, or simply updating records with an employer overseas. The record is only as strong as its weakest detail, so we check that names, dates of birth and CNIC numbers match across the Nikahnama, the certificate and the passports.',
        'Punjab’s 2026 child-marriage restraint law sets 18 as the minimum marriage age, and that is confirmed for both parties at the start. Couples who only need the ceremony can read [Online Nikah in Lahore](/online-nikah/lahore); those who want a lawyer-assisted, free-will marriage can see [Court Marriage in Lahore](/court-marriage/lahore).',
      ] },
    ],
    faqHeading: 'Online Marriage in Lahore: More Answers',
    faqs: [
      ['Is the NADRA certificate in English?', 'Yes. It is a computerised certificate in English, issued from the registered Nikahnama.'],
      ['Can a Lahore Nikah be registered in another city?', 'Registration normally happens with the council for the place where the Nikah was solemnised or the bride’s area. We check your case.'],
      ['Who handles Lahore matters?', 'Advocate Muhammad Junaid Kahloon, with this page reviewed by Fiaz Ahmed Khakh, Advocate Supreme Court.'],
      ['Do you translate documents?', 'We can arrange translation once you know which translator the receiving authority accepts.'],
      ['What if our names are spelled differently on our passports?', 'Tell us before registration. It is much easier to record names correctly than to correct them later.'],
    ],
    ctaLine: 'Lahore couple planning for life abroad? Let us get the marriage record right first.',
    official: [SOURCES.mflo, SOURCES.pcmra],
  },

  islamabad: {
    keep: false,
    intro: 'Nikah House helps couples in Islamabad Capital Territory obtain a complete marriage record: a remote or in-person Nikah, registration with the ICT Union Council, and the NADRA computerised certificate for passports, embassies and foreign authorities. Everything is coordinated remotely.',
    sections: [
      { t: 'summary', k: 'Islamabad in short', items: [['Who asks most', 'Couples dealing with embassies or foreign employers'], ['Law', 'Muslim Family Laws Ordinance 1961 and the ICT Child Marriage Restraint Act 2025'], ['Registration', 'Union Councils of Islamabad Capital Territory']] },
      { t: 'prose', k: 'The capital’s typical case', h: 'Online Marriage in Islamabad for Embassy and Overseas Use', p: [
        'Islamabad is where the embassies are, so couples here often arrive with a list of documents a consulate has asked for. Online marriage in Islamabad therefore usually means building a record that will satisfy a foreign authority: a registered Nikahnama, the NADRA certificate, and translated or apostilled copies where requested.',
        'Because Islamabad is federal territory, it has its own legislation, including the Islamabad Capital Territory Child Marriage Restraint Act 2025, which sets 18 as the minimum age. A Rawalpindi address falls under Punjab instead; compare [Online Marriage in Rawalpindi](/online-marriage/rawalpindi). For the ceremony alone, see [Online Nikah in Islamabad](/online-nikah/islamabad).',
      ] },
      { t: 'areas', h: 'Islamabad Areas Our Clients Live In', items: [
        ['G-6 and G-7', 'Older central sectors.'],
        ['G-13 and G-15', 'Newer sectors to the west.'],
        ['H-13 and the university belt', 'Students and young professionals.'],
        ['I-10', 'Families and government employees.'],
        ['F-8', 'Near the old district courts.'],
        ['Tarlai and Koral', 'Peri-urban ICT.'],
        ['Shahzad Town', 'Near Park Road.'],
        ['Gulberg Greens', 'Private housing in the ICT.'],
      ] },
      { t: 'steps', h: 'Building an Embassy-Ready Record', items: [
        ['Read the embassy list', 'We start from what the embassy or foreign body has asked for.'],
        ['Nikah and registration', 'The Nikahnama is completed and entered with the ICT council.'],
        ['NADRA certificate', 'Issued through the council once registration is complete.'],
        ['Translation and apostille', 'Only where requested; Pakistan issues apostilles as a Hague Convention member.'],
      ] },
      { t: 'table', h: 'Common Embassy Requests and How We Prepare', head: ['Request', 'Our preparation'], rows: [
        ['Registered marriage certificate', 'NADRA computerised certificate obtained from the ICT council'],
        ['Copy of the Nikahnama', 'Certified copy from the register, with translation if asked'],
        ['Proof of origin', 'Apostille or attestation, according to the embassy’s written list'],
        ['Matching identity', 'Names and dates checked against both passports before registration'],
        ['Previous marital status', 'Divorce or death records reviewed and translated'],
      ] },
      { t: 'qa', h: 'Questions Islamabad Couples Ask', items: [
        ['Does every embassy want an apostille?', 'No. Some accept the NADRA certificate with a translation, some want an apostille, and some still ask for their own attestation. Ask the embassy for its written list and we will prepare the Pakistani documents to match it.'],
        ['My spouse is a foreign national. Is the record different?', 'The process is the same, but the foreign passport details must be recorded exactly, and the foreign partner may need documents from their own country, such as proof of single status. We review those before the Nikah.'],
      ] },
    ],
    faqHeading: 'Online Marriage in Islamabad: Frequently Asked',
    faqs: [
      ['Is Islamabad under Punjab law?', 'No. Islamabad Capital Territory has its own laws, including the 2025 Act on minimum marriage age.'],
      ['Can you deal with the embassy for us?', 'No. We prepare the Pakistani marriage documents; embassy applications remain with the couple.'],
      ['Who reviews Islamabad pages?', 'Fiaz Ahmed Khakh, Advocate Supreme Court, Islamabad principal seat.'],
      ['Can the Nikah be online and the registration in Islamabad?', 'Yes, where the Nikah is solemnised in the ICT or the bride lives there. We confirm the council.'],
      ['Do you have an Islamabad office?', 'Matters are coordinated remotely; in-person meetings are arranged only where needed.'],
    ],
    ctaLine: 'Have an embassy document list? Send it to us with your Islamabad sector.',
    official: [SOURCES.mflo, SOURCES.ictcmra],
  },

  rawalpindi: {
    keep: false,
    intro: 'Nikah House helps Rawalpindi couples with the full marriage record, from a remote Nikah to registration with the right local body and the NADRA certificate. In Rawalpindi that body may be a Cantonment Board rather than a Union Council, and we confirm which applies before anything else.',
    sections: [
      { t: 'summary', k: 'Rawalpindi in short', items: [['Main trap', 'Cantonment Board versus Union Council registration'], ['Province', 'Punjab, even beside the Islamabad boundary'], ['Age law', 'Punjab’s 2026 child-marriage law: 18']] },
      { t: 'note', h: 'Two Registering Systems in One City', p: [
        'Rawalpindi is unusual: much of it lies within the Rawalpindi Cantonment Board and the Chaklala Cantonment Board, while the rest is served by Punjab Union Councils. Civil registration, including marriage registration, follows the body that serves the address.',
        'Online marriage in Rawalpindi therefore starts with one question: which body registers the Nikahnama? Getting this wrong can mean a refused application and a second round of paperwork. For the ceremony itself, see [Online Nikah in Rawalpindi](/online-nikah/rawalpindi); for a lawyer-assisted free-will marriage, see [Court Marriage in Rawalpindi](/court-marriage/rawalpindi).',
      ] },
      { t: 'areas', h: 'Rawalpindi Areas and Their Usual Registering Body', intro: 'This is a general guide; we always confirm from the exact address.', items: [
        ['Saddar and Lalkurti', 'Cantonment area.'],
        ['Chaklala Scheme III', 'Chaklala Cantonment Board.'],
        ['Tench Bhatta', 'Cantonment area.'],
        ['Dhok Kala Khan and Khayaban-e-Sir Syed', 'Union Council areas.'],
        ['Committee Chowk and the old city', 'Union Council areas.'],
        ['Morgah', 'Southern Rawalpindi.'],
        ['Taxila', 'A separate tehsil of the district.'],
        ['Kahuta and Kallar Syedan', 'Eastern tehsils.'],
      ] },
      { t: 'prose', k: 'What the term means here', h: 'Online Marriage in Rawalpindi, Defined', p: [
        'Online marriage in Rawalpindi means a Nikah in which a participant may join remotely, followed by registration with the Cantonment Board or Union Council for the area and issue of the NADRA computerised certificate. The ceremony is only the first step; the registered record is what passport offices, employers and embassies rely on.',
        'Many Rawalpindi families have members in Britain or the Gulf, so the record often has to work abroad as well. We check names and dates against every passport before registration, because correcting a register entry later is slow and not always possible.',
      ] },
      { t: 'list', h: 'Before Anyone Visits the Registering Body', items: [
        'Confirm whether the address is in a cantonment or a Union Council area',
        'Carry original CNICs of the couple and the witnesses',
        'Bring the original Nikahnama signed by the Nikah Registrar',
        'Take an authority letter if a relative is applying on the couple’s behalf',
      ] },
      { t: 'table', h: 'What Each Rawalpindi Record Does', head: ['Record', 'Purpose'], rows: [
        ['Registered Nikahnama', 'Primary proof of the marriage'],
        ['NADRA computerised certificate', 'Passports, CNIC updates and most foreign authorities'],
        ['Cantonment or council copy', 'Proof of registration where a certified copy is requested'],
        ['Translated copy', 'Only where a foreign body asks for it'],
      ] },
      { t: 'qa', h: 'Rawalpindi Couples Ask', items: [
        ['We married in Islamabad but live in Rawalpindi. Where do we register?', 'Normally where the Nikah was solemnised, so an Islamabad Nikah goes to the ICT council for that sector. We look at the Nikahnama and the addresses and confirm before you apply.'],
        ['Our families are in Gujar Khan and the UK. Can we manage this remotely?', 'Yes. Most steps can be coordinated remotely, and an authorised relative can usually deal with the registering body. We tell you exactly what that body expects.'],
      ] },
    ],
    faqHeading: 'Online Marriage in Rawalpindi: Frequently Asked',
    faqs: [
      ['Is Rawalpindi covered by Islamabad law?', 'No. Rawalpindi District is in Punjab, so Punjab law applies.'],
      ['How do I know if my address is in a cantonment?', 'Your CNIC address and local knowledge usually show it; we confirm before applying.'],
      ['Who reviews Rawalpindi pages?', 'Fiaz Ahmed Khakh, Advocate Supreme Court.'],
      ['What is the minimum age in Rawalpindi?', '18, under Punjab’s 2026 child-marriage restraint law.'],
      ['Do you have a Rawalpindi office?', 'No separate office. Matters are handled by our Islamabad–Rawalpindi panel and coordinated remotely.'],
    ],
    ctaLine: 'Rawalpindi address? Let us confirm the registering body before you apply.',
    official: [SOURCES.mflo, SOURCES.pcmra],
  },

  faisalabad: {
    keep: true,
    sections: [
      { t: 'qa', k: 'Faisalabad questions', h: 'What Faisalabad Couples Ask About Online Marriage', items: [
        ['Our Nikah was held in a village near Samundri. Who registers it?', 'The council licensed for that village, within Samundri tehsil, through its Nikah Registrar. The city councils of Faisalabad cannot register a Nikah solemnised in another tehsil. We confirm the council from the Nikahnama and the address. If the Nikah has not yet happened, see [Online Nikah in Faisalabad](/online-nikah/faisalabad).'],
        ['We need the marriage certificate for a European residence permit. What matters most?', 'Accurate names and dates, a NADRA certificate, and the translation and apostille the European office asks for. Check that country’s view of remote ceremonies before the Nikah if one partner will join by video.'],
        ['Can a married man register a second marriage?', 'Only after addressing section 6 of the Muslim Family Laws Ordinance 1961, which requires written permission from the Arbitration Council. We do not register a further marriage without that step.'],
      ] },
      { t: 'areas', h: 'Faisalabad Localities and Nearby Towns', items: [
        ['Batala Colony', 'Eastern Faisalabad.'],
        ['Millat Town', 'Large residential area.'],
        ['Eden Valley and Canal Road', 'Newer housing.'],
        ['Mansoorabad', 'Older industrial neighbourhood.'],
        ['Sitara Colony', 'Off Sargodha Road.'],
        ['Faisalabad Saddar', 'Rural tehsil around the city.'],
        ['Jaranwala', 'Separate tehsil and councils.'],
        ['Samundri', 'Southern tehsil.'],
      ] },
      { t: 'list', h: 'Records Faisalabad Couples Usually Need', items: ['Registered Nikahnama from the correct tehsil council', 'NADRA computerised marriage registration certificate', 'Updated family record with NADRA', 'Translated copies for use abroad', 'An apostille, where the receiving country asks for one'] },
      { t: 'steps', h: 'How We Handle a Faisalabad File', items: [
        ['Purpose', 'We confirm what the record is for: passport, visa, or family records.'],
        ['Council', 'We identify the tehsil and council from the address.'],
        ['Registration', 'The Nikahnama is entered and the certificate obtained.'],
        ['Local help', 'Our partner advocate, Rana Shafqat Rasool, assists where local checking is needed; for a free-will marriage see [Court Marriage in Faisalabad](/court-marriage/faisalabad).'],
      ] },
    ],
    faqHeading: 'Online Marriage in Faisalabad: More Questions',
    faqs: [
      ['Is Faisalabad under Punjab law?', 'Yes. Punjab’s 2026 child-marriage restraint law sets 18 as the minimum age, alongside the 1961 Ordinance.'],
      ['Do you have a Faisalabad office?', 'No walk-in office. Our partner advocate in Faisalabad helps locally and the rest is coordinated remotely.'],
      ['Who reviewed this page?', 'Fiaz Ahmed Khakh, Advocate Supreme Court.'],
      ['Can the groom be abroad during the Nikah?', 'Yes, by video or through a written authority. Check how the destination country treats such marriages.'],
      ['How do I start?', 'Message us on WhatsApp with your tehsil and what you need the record for. Our Online Nikah in Faisalabad page covers the ceremony itself.'],
    ],
    ctaLine: 'Faisalabad marriage record needed? Tell us the tehsil and the purpose.',
    official: [SOURCES.mflo, SOURCES.pcmra],
  },

  hyderabad: {
    keep: true,
    sections: [
      { t: 'areas', k: 'Hyderabad localities', h: 'Hyderabad Areas Our Couples Come From', intro: 'Hyderabad District is made up of Hyderabad City, Latifabad, Qasimabad and Hyderabad Rural talukas. The taluka decides which council registers the Nikahnama.', items: [
        ['Latifabad Unit 6 to 12', 'Dense residential units.'],
        ['Qasimabad and Naseem Nagar', 'Western Hyderabad.'],
        ['Hyderabad City', 'Old city neighbourhoods around the Pakka Qila area.'],
        ['Heerabad and Market', 'Central bazaar areas.'],
        ['Wadhu Wah Road', 'Growing housing schemes.'],
        ['Hala Naka', 'Northern approach.'],
        ['Hyderabad Rural', 'Village councils of the district.'],
      ] },
      { t: 'prose', h: 'Registration and the NADRA Certificate in Hyderabad', p: [
        'Under the Sindh Local Government Act 2013, urban parts of Hyderabad are served by Union Committees and rural parts by Union Councils. Either way, the Nikahnama is entered by a licensed Nikah Registrar and the NADRA computerised certificate is then issued from that registration.',
        'Many Hyderabad couples come to us after the Nikah, when a passport office or embassy rejects a document because of a spelling difference or a missing registration. We trace the record back to the council, check what can be corrected, and tell the couple plainly what is possible. Hyderabad matters are handled with our partner, Advocate Akhtar Bhatti, and Advocate Shah Nawaz. For the ceremony itself, see [Online Nikah in Hyderabad](/online-nikah/hyderabad); for a lawyer-assisted free-will marriage, see [Court Marriage in Hyderabad](/court-marriage/hyderabad).',
      ] },
      { t: 'qa', h: 'Hyderabad Couples’ Questions', items: [
        ['Our Nikah happened in Kotri. Is that Hyderabad?', 'No. Kotri is in Jamshoro District, so the Nikahnama is registered with a council there, not in Hyderabad. The NADRA certificate then comes from that council.'],
        ['What age rule applies in Hyderabad?', 'The Sindh Child Marriages Restraint Act 2013 sets 18 as the minimum age for both parties. We confirm age from the CNIC or birth certificate before taking any step.'],
      ] },
      { t: 'table', h: 'Fixing Common Hyderabad Record Problems', head: ['Problem', 'Usual first step'], rows: [
        ['Nikah never registered', 'Approach the council for the place of solemnisation with the original Nikahnama'],
        ['Name spelled differently from the CNIC', 'Check with the council whether a correction is possible and on what evidence'],
        ['Certificate shows the wrong council', 'Trace the original register entry'],
        ['Earlier divorce not documented', 'Obtain the divorce effectiveness record before remarriage'],
      ] },
    ],
    faqHeading: 'Online Marriage in Hyderabad: Further Answers',
    faqs: [
      ['Can the groom be in Karachi or abroad?', 'Yes. He can join by video or through a written authority, with registration in Hyderabad.'],
      ['Who handles Hyderabad matters?', 'Our Hyderabad partner, Advocate Akhtar Bhatti, with Advocate Shah Nawaz. This page is reviewed by Mohsin Ali Shah.'],
      ['Is the NADRA certificate accepted abroad?', 'It is widely requested, but each foreign authority applies its own rules.'],
      ['Do you have a Hyderabad office?', 'No walk-in office; matters are coordinated remotely with our partner advocates.'],
      ['What should I send first?', 'Both CNICs, the Nikahnama if you have one, and what the record is needed for.'],
    ],
    ctaLine: 'Hyderabad marriage record causing problems? Send us the details and we will trace it.',
    official: [SOURCES.mflo, SOURCES.scmra],
  },
}
