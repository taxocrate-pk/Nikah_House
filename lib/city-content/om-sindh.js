import { SOURCES } from '../site'

// Online Marriage pages for Sindh divisional headquarters (Sukkur, Larkana, Mirpur Khas, Nawabshah).
export const omSindh = {
  sukkur: {
    description: 'Online Marriage for Sukkur couples: remote Nikah, correct Nikahnama, local registration and the Sindh 18-year marriage age law.',
    intro: `Sukkur is the headquarters of Sukkur Division, on the Indus beside Rohri. Couples here, and in nearby Khairpur and Ghotki, often have a partner working in Karachi, Punjab or the Gulf. We arrange the Nikah online and prepare the registration so it can be used later.`,
    sections: [
      { t: 'prose', h: 'A Nikah Across the Indus and Beyond', p: [
        `Sukkur and Rohri face each other across the river, joined by the Ayub Bridge and the older Lansdowne Bridge. For a marriage file the river matters less than the address: whether the bride lives on the Sukkur or the Rohri side, or in Khairpur, decides which council and which Nikah Registrar the paperwork goes to.`,
        `Sindhi is the common language of the division, and we can walk through the Nikahnama in Urdu or English so that both families understand mehr, conditions and witnesses before anything is signed.`,
      ] },
      { t: 'steps', h: 'Sukkur Online Marriage Step by Step', items: [
        ['Your details', 'Names, CNIC numbers and the bride’s address.'],
        ['Document review', 'We read CNICs and, if relevant, divorce or death papers.'],
        ['The Nikah', 'Held by video or through a Wakeel with two witnesses.'],
        ['Registration', 'The Nikah Registrar enters it under section 5 of the Muslim Family Laws Ordinance 1961.'],
        ['NADRA certificate', 'A later and separate application.'],
      ] },
      { t: 'note', h: 'Sindh Child Marriages Restraint Act 2013', p: [`Sindh sets 18 as the minimum age for both bride and groom under the Sindh Child Marriages Restraint Act 2013. We confirm age from the CNIC or B-Form before proceeding.`] },
      { t: 'qa', h: 'Sukkur Division Questions', items: [
        [`Do Khairpur and Ghotki Couples Count?`, `Yes. They belong to Sukkur Division, and we ask for the exact address to find the council.`],
        [`Can One Family Member Collect the Papers?`, `Often yes with authority and ID, but the office decides, so we confirm first.`],
      ] },
    ],
    faqHeading: 'Online Marriage in Sukkur: Plain Answers',
    faqs: [
      [`Is There a Sukkur Office?`, `No. Sukkur cases run online. Our Sindh office is in Karachi and Hyderabad. Visits by appointment only; book on WhatsApp first.`],
      [`Is a Video Nikah Valid?`, `Many scholars accept it when ijab and qubool happen in one session with a Wakeel and witnesses. Ask a qualified mufti about your own question.`],
      [`Can You Say How Long Registration Takes?`, `No, we do not promise timelines.`],
    ],
    ctaLine: 'Sukkur, Rohri, Khairpur or Ghotki? WhatsApp us your address.',
    official: [SOURCES.mflo, SOURCES.scmra, SOURCES.nadra],
  },

  larkana: {
    description: 'Online Marriage for Larkana couples: video Nikah, Nikahnama accuracy, registration and the Sindh minimum marriage age of 18.',
    intro: `Larkana is the headquarters of Larkana Division, which includes Kamber Shahdadkot, Jacobabad, Kashmore and Shikarpur, and the district holds the ruins of Mohenjo-daro. Our service lets Larkana families arrange a Nikah when one side is far away.`,
    sections: [
      { t: 'list', h: 'Districts Covered Under Larkana Division', intro: 'We ask which district the bride lives in:', items: ['Larkana', 'Kamber Shahdadkot', 'Jacobabad', 'Kashmore', 'Shikarpur'] },
      { t: 'prose', h: 'Planning a Larkana Nikah Remotely', p: [
        `Families in Larkana division frequently coordinate across several towns, and the groom may be in Karachi or abroad. The Nikah is held through a Wakeel or video link, with the bride’s side present together with two adult witnesses.`,
        `After the Nikah, the Nikahnama goes for registration. Because Sindh’s councils differ town by town, we do not guess; we identify the right one using the bride’s address.`,
      ] },
      { t: 'table', h: 'Papers Larkana Applicants Prepare', head: ['Paper', 'Reason'], rows: [
        ['CNIC of both parties', 'Identity and age'],
        ['Witness CNICs', 'Needed on the Nikahnama'],
        ['Proof of address', 'Identifies the registering council'],
        ['Earlier marriage papers', 'Only if a party was married before'],
      ] },
      { t: 'note', h: 'Sindh Law on Age', p: [`The Sindh Child Marriages Restraint Act 2013 makes 18 the minimum for both parties. Registration is required by section 5 of the Muslim Family Laws Ordinance 1961.`] },
    ],
    faqHeading: 'Online Marriage in Larkana: Frequently Raised Points',
    faqs: [
      [`Can a Jacobabad Couple Use the Larkana Page?`, `Yes, the process is the same, with the council chosen by address.`],
      [`Do You Have a Larkana Office?`, `No. Larkana matters are handled online.`],
      [`What If the Name on the CNIC Is Spelt Two Ways?`, `We flag it before the Nikahnama is signed so the registered record matches.`],
    ],
    ctaLine: 'Larkana family with a partner away? Send us the district and plan.',
    official: [SOURCES.mflo, SOURCES.scmra, SOURCES.nadra],
  },

  'mirpur-khas': {
    description: 'Online Marriage for Mirpur Khas couples: remote Nikah, council registration, NADRA certificate and the Sindh 18-year age rule.',
    intro: `Mirpur Khas is the headquarters of Mirpur Khas Division, together with Umerkot and Tharparkar, and the district is known for its mangoes. We help families here hold a Nikah remotely and register it correctly.`,
    sections: [
      { t: 'areas', h: 'Mirpur Khas Division Places in Our Enquiries', items: [
        ['Mirpur Khas city', 'Headquarters of the division.'],
        ['Umerkot', 'District in the division.'],
        ['Tharparkar', 'District of Mithi, in the Thar desert.'],
        ['Digri', 'Town in Mirpur Khas district.'],
        ['Kot Ghulam Muhammad', 'Town in the district.'],
        ['Jhuddo', 'Town in Mirpur Khas district.'],
      ] },
      { t: 'prose', h: 'Distance and Registration in the Thar Side of Sindh', p: [
        `Tharparkar and Umerkot cover wide areas, and families may be a long way from any council office. Online arrangements avoid unnecessary travel for the Nikah itself, though some registration steps may still need a representative to attend.`,
        `We will tell you whether the office near the bride’s address accepts a representative with proper authority. We do not promise that it will.`,
      ] },
      { t: 'steps', h: 'Mirpur Khas Marriage Record Steps', items: [
        ['Share the details', 'Send names, address and where the Nikah will take place.'],
        ['Check documents', 'CNICs and any earlier marriage proof.'],
        ['Nikah', 'Online or through a Wakeel.'],
        ['Register', 'The registrar of the bride’s ward records it.'],
      ] },
      { t: 'note', h: 'What Sindh Law Requires', p: [`The Sindh Child Marriages Restraint Act 2013 sets 18 for both parties.`] },
    ],
    faqHeading: 'Online Marriage in Mirpur Khas: Common Questions',
    faqs: [
      [`Does Registration Apply to a Nikah Held Online?`, `Yes. Section 5 of the Muslim Family Laws Ordinance 1961 applies to every Muslim marriage.`],
      [`Is There a Mirpur Khas Office?`, `No. Our nearest Sindh offices are Hyderabad and Karachi, by appointment, but Mirpur Khas cases run online.`],
      [`Do You Quote Government Fees?`, `No, the council tells you its own charges.`],
    ],
    ctaLine: 'Mirpur Khas, Umerkot or Tharparkar? Tell us your town on WhatsApp.',
    official: [SOURCES.mflo, SOURCES.scmra, SOURCES.nadra],
  },

  nawabshah: {
    description: 'Online Marriage for Nawabshah (Shaheed Benazirabad) couples: remote Nikah, registration, NADRA certificate and Sindh’s 18-year age law.',
    intro: `Nawabshah, officially Shaheed Benazirabad, is the headquarters of Shaheed Benazirabad Division, together with Sanghar and Naushahro Feroze. Families may call the town by either name, and we use whichever your documents show.`,
    sections: [
      { t: 'prose', h: 'Nawabshah or Shaheed Benazirabad on Your Papers', p: [
        `The division carries the Shaheed Benazirabad name, yet many people and older records say Nawabshah. If an address on a CNIC or Nikahnama uses one name and another document uses the other, a registrar may ask why. We write the address as the registering office uses it.`,
        `The Nikah itself can take place online through a Wakeel or video link with witnesses, and registration follows.`,
      ] },
      { t: 'qa', h: 'Questions From Shaheed Benazirabad Division', items: [
        [`Do Sanghar and Naushahro Feroze Couples Fit Here?`, `Yes. They are in the same division, and the right council is chosen from the bride’s address.`],
        [`Does Registration Change If the Nikah Was in Karachi?`, `It may. Registration depends on where the Nikah took place and where the parties live; we work out the correct office with you.`],
      ] },
      { t: 'list', h: 'Documents for Nawabshah Registration', intro: 'We usually ask for:', items: ['CNICs of the couple', 'CNICs of two witnesses', 'Address proof for the bride', 'Nikahnama details', 'Papers for any earlier marriage'] },
      { t: 'note', h: 'Age Under Sindh Law', p: [`Sindh’s Child Marriages Restraint Act 2013 sets 18 as the minimum age for both parties.`] },
    ],
    faqHeading: 'Online Marriage in Nawabshah: What Families Ask',
    faqs: [
      [`Is Nawabshah the Same as Shaheed Benazirabad?`, `Yes. Shaheed Benazirabad is the official name used for the district and division.`],
      [`Do You Have an Office Here?`, `No, we serve Nawabshah online.`],
      [`Can You Promise an Appointment Date at the Council?`, `No, offices set their own dates.`],
    ],
    ctaLine: 'Nawabshah couple? WhatsApp us the names and address as on the CNIC.',
    official: [SOURCES.mflo, SOURCES.scmra, SOURCES.nadra],
  },
}
