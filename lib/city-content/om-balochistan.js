import { SOURCES } from '../site'

// Online Marriage pages for Balochistan divisional headquarters, as notified in July 2026
// (Kalat Division was abolished and replaced by Khuzdar and Lasbela; Pishin and Loralai are separate divisions).
export const omBalochistan = {
  quetta: {
    description: 'Online Marriage for Quetta couples: remote Nikah, Nikahnama checks, registration and NADRA certificate under Balochistan’s 18-year law.',
    intro: `Quetta is the capital of Balochistan and the headquarters of Quetta Division. Families here speak Pashto, Brahui, Balochi, Hazaragi and Urdu, and many have members in other provinces or abroad. We arrange the Nikah online and guide registration.`,
    sections: [
      { t: 'prose', h: 'Quetta Online Nikah for Mixed Language Families', p: [
        `A Quetta marriage can bring together families that speak different mother tongues. The Nikahnama is a printed Urdu form, so we explain it in Urdu or English, and the two families agree the mehr and conditions in words both can follow before anything is signed.`,
        `The Nikah itself can be held online through a Wakeel or video link, with two witnesses together with the bride, following the mainstream Hanafi view. Scholars differ on details, so a qualified mufti should answer any personal religious question.`,
      ] },
      { t: 'areas', h: 'Quetta Areas Our Enquiries Mention', items: [
        ['Satellite Town', 'Residential area in the city.'],
        ['Jinnah Town', 'Residential area.'],
        ['Brewery Road', 'Main road on the western side.'],
        ['Sariab Road', 'Road running south of the city centre.'],
        ['Hazar Ganji', 'Area on the Chaman side.'],
        ['Quetta Cantt', 'Under the cantonment authority.'],
      ] },
      { t: 'note', h: 'Balochistan Child Marriages Restraint Act 2025', p: [`The Act passed on 14 November 2025 defines a child as anyone under 18 and repeals the 1929 Act in Balochistan. Both parties must be at least 18. Registration of the Nikah is a separate duty under section 5 of the Muslim Family Laws Ordinance 1961.`] },
      { t: 'qa', h: 'Quetta Questions in Short', items: [
        [`Was Quetta District Split in 2026?`, `Reports say Quetta was divided into two districts, East and West, in the 2026 restructuring. We write the address as the registrar uses it today.`],
        [`Can Mastung Couples Apply Here?`, `Mastung is listed in Quetta Division, so the online service applies; we confirm the council from the address.`],
      ] },
    ],
    faqHeading: 'Online Marriage in Quetta: Common Questions',
    faqs: [
      [`Do You Have a Quetta Office?`, `No. Quetta cases are online. Meetings at our offices elsewhere are by appointment.`],
      [`Is the Age Rule the Same as in Other Provinces?`, `Balochistan, Sindh, Punjab and Islamabad all use 18 now, but each has its own Act, and we apply the one for your address.`],
      [`Can We Choose the Language?`, `We work in Urdu and English.`],
    ],
    ctaLine: 'Quetta family arranging a Nikah? Send your locality and plan.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.nadra],
  },

  khuzdar: {
    description: 'Online Marriage for Khuzdar and Kalat couples: remote Nikah, registration and certificates under Balochistan’s 18-year law.',
    intro: `Khuzdar is the headquarters of Khuzdar Division, created in the July 2026 restructuring when Kalat Division was abolished. The division now holds Khuzdar, Kalat, Surab and the new Wadh district. Brahui is widely spoken here, and Kalat was the seat of the old Khanate of Kalat.`,
    sections: [
      { t: 'list', h: 'Khuzdar Division After the 2026 Changes', intro: 'The division’s districts as reported:', items: ['Khuzdar', 'Kalat', 'Surab', 'Wadh, newly created from Khuzdar district'] },
      { t: 'prose', h: 'Why Kalat Couples Now Look to Khuzdar', p: [
        `Older documents may refer to Kalat Division. Since the 2026 notification, Kalat is a district inside Khuzdar Division, and Wadh did not exist as a district before. We note the address in the way the registrar now expects.`,
        `With long distances between towns, an online Nikah through a Wakeel or video link with two witnesses present is often easier than asking everyone to travel.`,
      ] },
      { t: 'steps', h: 'Khuzdar Marriage File in Order', items: [
        ['Identity', 'CNICs of both parties and witnesses.'],
        ['Age check', 'Both must be 18 under the Balochistan Act.'],
        ['Nikah', 'Online or by Wakeel.'],
        ['Registration', 'Entered by the Nikah Registrar of the bride’s area.'],
      ] },
      { t: 'note', h: 'The Balochistan Act', p: [`The Balochistan Child Marriages Restraint Act 2025 treats anyone under 18 as a child and applies from the day it was assented to, 14 November 2025.`] },
    ],
    faqHeading: 'Online Marriage in Khuzdar: What People Ask',
    faqs: [
      [`Is Kalat Still a Division?`, `No. Reports of the July 2026 notification say Kalat Division was abolished and replaced by Khuzdar and Lasbela divisions.`],
      [`Do You Have an Office in Khuzdar?`, `No. The service is online.`],
      [`Can You Say How Long Registration Takes?`, `No.`],
    ],
    ctaLine: 'Khuzdar, Kalat, Surab or Wadh? Tell us your district.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.nadra],
  },

  kalat: {
    description: 'Online Marriage for Kalat couples: remote Nikah, Nikahnama accuracy, registration and the Balochistan 18-year marriage age law.',
    intro: `Kalat is a historic town and district of Balochistan, the old seat of the Khanate of Kalat, where Brahui is widely spoken. Families here often live far from other towns, so we arrange the Nikah online and guide the registration afterwards.`,
    sections: [
      { t: 'prose', h: 'Arranging a Nikah for Kalat Families', p: [
        `Kalat lies on the highland road between Quetta and Khuzdar, and many families have members working in other cities or abroad. When the groom cannot travel, a Wakeel or a video link can carry the Nikah, with two adult witnesses present with the bride and her guardian.`,
        `We go through the Nikahnama in Urdu or English, because it is a printed Urdu form even where the family speaks Brahui at home. Names are written exactly as the CNICs show them.`,
      ] },
      { t: 'list', h: 'Neighbouring Districts We Are Asked About', intro: 'Couples from nearby places often write to us too:', items: ['Khuzdar', 'Surab', 'Wadh', 'Mastung'] },
      { t: 'qa', h: 'Registration Questions From Kalat', items: [
        [`Which Office Registers a Kalat Nikah?`, `The Nikah Registrar and council with jurisdiction over the bride’s address or the place of the Nikah. We confirm it from the address you send.`],
        [`Must a Nikah Be Registered If It Was Held Online?`, `Yes. Section 5 of the Muslim Family Laws Ordinance 1961 requires every Muslim marriage to be registered, however it was solemnised.`],
      ] },
      { t: 'note', h: 'Balochistan Age Rule for Kalat', p: [`The Balochistan Child Marriages Restraint Act 2025 treats anyone under 18 as a child, so both parties must be at least 18.`] },
    ],
    faqHeading: 'Online Marriage in Kalat: Common Questions',
    faqs: [
      [`Do You Have an Office in Kalat?`, `No. Kalat cases are handled online.`],
      [`Can a Representative Collect Documents?`, `Sometimes, with proper authority and ID; the office decides, so we ask first.`],
      [`Do You Promise a Date for the Certificate?`, `No.`],
    ],
    ctaLine: 'Kalat family planning a Nikah? Send the bride’s address and your plan.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.nadra],
  },

  zhob: {
    description: 'Online Marriage for Zhob couples: remote Nikah, Nikahnama accuracy, registration and the Balochistan 18-year marriage age.',
    intro: `Zhob is the headquarters of Zhob Division, which includes Killa Saifullah and Sherani. The town was once called Fort Sandeman. Pashto is the main language of the area, and we help families here arrange Nikahs from a distance.`,
    sections: [
      { t: 'table', h: 'Zhob Division at a Glance', head: ['District', 'Note'], rows: [
        ['Zhob', 'Headquarters of the division'],
        ['Killa Saifullah', 'District in the division'],
        ['Sherani', 'District in the division'],
      ] },
      { t: 'prose', h: 'Arranging a Zhob Nikah Without Long Journeys', p: [
        `Journeys from Zhob to Quetta or beyond can take a long time. An online Nikah with a Wakeel or video link lets the ceremony proceed with the family at home, and the registration papers can be prepared in the meantime.`,
        `We write names the way the CNICs show them. Pashto names have more than one common spelling in Urdu and English, and a mismatch causes trouble later.`,
      ] },
      { t: 'qa', h: 'Zhob Registration Questions', items: [
        [`Is the Zhob Cantonment Relevant?`, `A cantonment exists at Zhob, and an address inside it follows the cantonment authority, not the council.`],
        [`Does a Registered Nikah Help in Court Later?`, `Section 23 of the West Pakistan Family Courts Act 1964 says a Family Court shall not question the validity of a marriage registered under the Muslim Family Laws Ordinance 1961.`],
      ] },
      { t: 'note', h: 'Balochistan Age Rule', p: [`The Balochistan Child Marriages Restraint Act 2025 sets 18 as the minimum age for both parties.`] },
    ],
    faqHeading: 'Online Marriage in Zhob: Common Replies',
    faqs: [
      [`Do You Have a Zhob Office?`, `No. We serve Zhob online.`],
      [`Can Relatives in Zhob Sign for Us?`, `Relatives can act as witnesses if adult. A Wakeel needs proper authority.`],
      [`Do You Offer Pashto Service?`, `We work in Urdu and English.`],
    ],
    ctaLine: 'Zhob family with someone away? WhatsApp us the details.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.fca, SOURCES.nadra],
  },

  sibi: {
    description: 'Online Marriage for Sibi couples: remote Nikah, registration, NADRA certificate and the Balochistan 18-year age law.',
    intro: `Sibi is the headquarters of Sibi Division, which includes Kachhi, Dera Bugti and Harnai. The town hosts the annual Sibi Mela and lies on the route toward the Bolan Pass. We arrange Nikahs online for families here.`,
    sections: [
      { t: 'steps', h: 'From a Sibi Family Message to a Registered Nikah', items: [
        ['First message', 'Names, addresses and where each person is.'],
        ['Papers read', 'CNICs, B-Forms and earlier marriage records.'],
        ['Nikah held', 'Video or Wakeel with witnesses.'],
        ['Record filed', 'The registrar enters it; NADRA certificate follows as a separate step.'],
      ] },
      { t: 'prose', h: 'Distances Between Sibi Division Towns', p: [
        `Division towns lie far apart, and a family in Kachhi may be a day from the nearest office. We therefore ask early who can attend the council in person and whether a representative may do it, because that shapes the plan more than the Nikah itself.`,
        `The Nikah is held by a Wakeel or video link; scholars differ on details, so ask a qualified mufti about any doubt.`,
      ] },
      { t: 'list', h: 'Documents for Sibi Applicants', intro: 'Typical needs:', items: ['CNICs of the couple', 'Two adult witnesses with CNICs', 'Bride’s address proof', 'Details of mehr and conditions'] },
      { t: 'note', h: 'Law Applied in Balochistan', p: [`The Balochistan Child Marriages Restraint Act 2025 applies with 18 as the minimum age. The Muslim Family Laws Ordinance 1961 requires registration.`] },
    ],
    faqHeading: 'Online Marriage in Sibi: Short Answers',
    faqs: [
      [`Is a Sibi Cantonment Involved?`, `A cantonment is listed at Sibi in some lists; if your address is inside one, the cantonment authority applies. We check on the address.`],
      [`Do You Have a Sibi Office?`, `No, service online.`],
      [`Is Harnai Covered?`, `Yes, Harnai is in Sibi Division.`],
    ],
    ctaLine: 'Sibi, Kachhi or Harnai? Tell us where the bride lives.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.nadra],
  },

  naseerabad: {
    description: 'Online Marriage for Dera Murad Jamali and Naseerabad couples: remote Nikah, registration and the Balochistan 18-year law.',
    intro: `Dera Murad Jamali is the headquarters of Naseerabad Division, which includes Jaffarabad, Jhal Magsi, Sohbatpur and Usta Muhammad. It sits in the Kachhi plain on the edge of Balochistan, close to Sindh, and we serve its families online.`,
    sections: [
      { t: 'list', h: 'Naseerabad Division Districts', intro: 'Districts we are asked about:', items: ['Naseerabad (Nasirabad)', 'Jaffarabad', 'Jhal Magsi', 'Sohbatpur', 'Usta Muhammad'] },
      { t: 'prose', h: 'A Border Region and Its Paperwork', p: [
        `Families here have strong ties across the provincial border with Sindh, and the Nikah may take place in one province while the bride lives in another. In that case we work out whether the Nikah’s place or the bride’s residence decides the registering council.`,
        `Marriage age differs by province in law, so we apply the Act for the bride’s and the Nikah’s location and do not assume one rule fits both.`,
      ] },
      { t: 'qa', h: 'Cross Border Marriage Questions', items: [
        [`The Nikah Was in Sindh but We Live in Dera Murad Jamali. Where Do We Register?`, `It depends on the facts. We review the Nikahnama and addresses and tell you which council to approach.`],
        [`Does a Nikah Reported by the Cleric Need to Go to the Registrar?`, `Yes. A marriage not solemnised by the registrar must be reported to him by the person who solemnised it, under section 5(3) of the Ordinance.`],
      ] },
      { t: 'note', h: 'Balochistan Act on Age', p: [`The Balochistan Child Marriages Restraint Act 2025 sets 18 as the minimum age for both parties.`] },
    ],
    faqHeading: 'Online Marriage in Naseerabad: Questions People Ask',
    faqs: [
      [`Is This Page for Dera Murad Jamali?`, `Yes. Dera Murad Jamali is the headquarters of Naseerabad Division.`],
      [`Do You Have a Local Office?`, `No. Naseerabad matters are handled online.`],
      [`What If One Party Lives in Sindh?`, `We apply Sindh’s Child Marriages Restraint Act 2013 for the Sindh side and the Balochistan Act for the Balochistan side, and both require 18.`],
    ],
    ctaLine: 'Naseerabad family with ties across the border? Tell us the addresses.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.scmra, SOURCES.nadra],
  },

  turbat: {
    description: 'Online Marriage for Turbat and Makran couples: remote Nikah, registration, NADRA certificate and Balochistan’s 18-year law.',
    intro: `Turbat is the headquarters of Makran Division and the main city of Kech district. The division includes Gwadar and Panjgur, and Balochi is the common language. Many Makran families have members working in the Gulf, so remote Nikahs are frequent.`,
    sections: [
      { t: 'prose', h: 'Makran Families With Members in the Gulf', p: [
        `Makran is close to Oman and the UAE by sea and air, and many families have a groom there. A Nikah by Wakeel or video link with two witnesses at the bride’s end can be held during the groom’s leave or earlier, and registration is planned from the Turbat address.`,
        `We check passport, CNIC and, where relevant, Gulf residence details so they match the Nikahnama.`,
      ] },
      { t: 'areas', h: 'Makran Places in Our Enquiries', items: [
        ['Turbat', 'Divisional headquarters in Kech district.'],
        ['Gwadar', 'Port city in the division.'],
        ['Panjgur', 'District in the division.'],
        ['Tump', 'Listed as a district of Makran Division.'],
      ] },
      { t: 'table', h: 'Gulf Related Papers We Check', head: ['Paper', 'Why'], rows: [
        ['Passport copy', 'To match the groom’s name and number'],
        ['CNIC or NICOP', 'Identity for registration'],
        ['Visa or residence copy', 'Only if the foreign office asks'],
      ] },
      { t: 'note', h: 'Age Under the Balochistan Act', p: [`The Balochistan Child Marriages Restraint Act 2025 sets 18 as the minimum age for both parties.`] },
    ],
    faqHeading: 'Online Marriage in Turbat: Frequently Asked Questions',
    faqs: [
      [`Is There a Turbat Office?`, `No, we serve Makran online.`],
      [`Is the Division Called Makran or Makuran?`, `Sources use both spellings; the 2026 notification reportedly adopted Makuran.`],
      [`Can Gwadar Couples Use This Page?`, `Yes, Gwadar is in the same division.`],
    ],
    ctaLine: 'Turbat, Gwadar or Panjgur? WhatsApp us your district.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.nadra],
  },

  loralai: {
    description: 'Online Marriage for Loralai couples: remote Nikah, registration, NADRA certificate and the Balochistan 18-year age law.',
    intro: `Loralai is the headquarters of Loralai Division, which includes Ziarat, Musakhel and Duki. Ziarat is known for the Quaid-e-Azam Residency and its juniper forest. We serve Loralai division families online.`,
    sections: [
      { t: 'steps', h: 'Loralai Marriage Steps', items: [
        ['Details', 'Send names, addresses and age proof.'],
        ['Review', 'We check CNICs and earlier marriage papers.'],
        ['Nikah', 'Held by Wakeel or video link.'],
        ['Registration', 'Entered by the Nikah Registrar.'],
      ] },
      { t: 'prose', h: 'Division Created in 2021', p: [
        `Loralai Division was created in June 2021 from Zhob Division. A few older papers may still show Zhob. The registrar will use the current district, so we align the address on the Nikahnama with it.`,
        `Winters can make mountain roads hard in places like Ziarat, so planning the online Nikah first and the office visit later is often more practical.`,
      ] },
      { t: 'list', h: 'Districts in Loralai Division', intro: 'Per the current list:', items: ['Loralai', 'Ziarat', 'Musakhel', 'Duki'] },
      { t: 'note', h: 'Balochistan Age Rule', p: [`The Balochistan Child Marriages Restraint Act 2025 sets 18 for both parties.`] },
    ],
    faqHeading: 'Online Marriage in Loralai: Common Replies',
    faqs: [
      [`Do You Have a Loralai Office?`, `No.`],
      [`Is Ziarat Covered?`, `Yes, in the same division.`],
      [`Do You Promise Timelines?`, `No.`],
    ],
    ctaLine: 'Loralai or Ziarat family? WhatsApp us the address.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.nadra],
  },

  pishin: {
    description: 'Online Marriage for Pishin and Chaman couples: remote Nikah, registration and certificates under Balochistan’s 18-year law.',
    intro: `Pishin is the headquarters of Pishin Division, formed in 2026 from part of Quetta Division. It includes Killa Abdullah, Chaman and the new Barshore district. Pashto is the main language, and we serve families online.`,
    sections: [
      { t: 'prose', h: 'Why Pishin Addresses Need Fresh Checking', p: [
        `Pishin Division is new, and Barshore did not exist as a district before 2026. Documents from before the change may name Quetta Division, so we confirm how the registrar writes the address today.`,
        `Chaman is a border town with a crossing into Afghanistan. Where a party is not a Pakistani citizen, the file needs extra care, and we will say honestly whether we can handle it.`,
      ] },
      { t: 'list', h: 'Pishin Division Districts', intro: 'As reported for 2026:', items: ['Pishin', 'Killa Abdullah', 'Chaman', 'Barshore'] },
      { t: 'qa', h: 'Pishin Questions in Brief', items: [
        [`Can We Hold the Nikah Online?`, `Yes, through a Wakeel or video link with two witnesses, subject to the family’s own view on the matter.`],
        [`What Happens After the Nikah?`, `Registration, then the NADRA certificate as a separate step.`],
      ] },
      { t: 'note', h: 'Balochistan Law', p: [`The Balochistan Child Marriages Restraint Act 2025 sets 18 as the minimum age.`] },
    ],
    faqHeading: 'Online Marriage in Pishin: Frequently Raised Points',
    faqs: [
      [`Do You Have a Pishin Office?`, `No, service is online.`],
      [`Is Chaman Included?`, `Yes, Chaman is in Pishin Division.`],
      [`Do You Quote Government Fees?`, `No.`],
    ],
    ctaLine: 'Pishin, Chaman or Killa Abdullah? Tell us the district.',
    official: [SOURCES.mflo, SOURCES.bcmra, SOURCES.nadra],
  },
}
