import { SOURCES } from '../site'

// Online Marriage pages for Khyber Pakhtunkhwa divisional headquarters.
// Marriage age in KP is changing (draft 18-year law awaiting promulgation, Dec 2026). No age figure is stated on these pages;
// the age note says only that we check the law in force on the day. Re-verify before adding a number.
const KP_AGE = 'Khyber Pakhtunkhwa’s rules on the minimum age of marriage are being revised. We check the law in force on the day of your enquiry and read each party’s age from the CNIC or B-Form, and we do not proceed with a marriage that the law of that day does not allow.'

export const omKp = {
  peshawar: {
    description: 'Online Marriage for Peshawar couples: remote Nikah, Nikahnama checks, registration and the NADRA certificate.',
    intro: `Peshawar is the capital of Khyber Pakhtunkhwa and the headquarters of Peshawar Division. Many Peshawar families have members in the Gulf or Europe, so the Nikah is often held with someone far away. We arrange it online and guide the registration.`,
    sections: [
      { t: 'prose', h: 'Peshawar Families and Remote Nikah', p: [
        `Peshawar families commonly speak Pashto or Hindko at home, while the Nikahnama is in Urdu. We explain each column, including mehr and conditions, in plain Urdu or English before it is signed.`,
        `The Nikah may be held by video or through a Wakeel in one session before two witnesses. The mainstream Hanafi position accepts this, though scholars differ on some details, and a qualified mufti should be asked about any personal religious question.`,
      ] },
      { t: 'areas', h: 'Peshawar Places We Hear From', items: [
        ['Hayatabad', 'Large planned township.'],
        ['University Town', 'Area near the University of Peshawar.'],
        ['Peshawar Cantt', 'Under the cantonment authority.'],
        ['Saddar', 'Central commercial area.'],
        ['Ring Road', 'Road with housing societies along it.'],
        ['Charsadda Road', 'Corridor running north-east.'],
      ] },
      { t: 'note', h: 'Marriage Age in Khyber Pakhtunkhwa', p: [KP_AGE] },
      { t: 'qa', h: 'Peshawar Registration Questions', items: [
        [`Which Office Registers a Peshawar Nikah?`, `The Nikah Registrar and council with jurisdiction over the area, or the cantonment authority in cantonment areas. We confirm from the address.`],
        [`Does the Peshawar High Court Matter Here?`, `Only if a dispute reaches court. Registration itself is an office process under section 5 of the Muslim Family Laws Ordinance 1961.`],
      ] },
    ],
    faqHeading: 'Online Marriage in Peshawar: Frequently Asked Points',
    faqs: [
      [`Can Peshawar Women Take Part Without Travelling?`, `Yes, the Nikah can be arranged online with the bride’s side present together with witnesses, with her free consent clearly recorded.`],
      [`Do You Have a Peshawar Office?`, `No. Peshawar cases are online; our nearer offices are in Islamabad and Rawalpindi. Visits by appointment only; book on WhatsApp first.`],
      [`Do You Give a Timeline?`, `No, we do not promise timelines for government steps.`],
    ],
    ctaLine: 'Peshawar family planning a Nikah? Send us your locality.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  mardan: {
    description: 'Online Marriage for Mardan couples: remote Nikah, registration with the correct council and NADRA certificate guidance.',
    intro: `Mardan is the headquarters of Mardan Division, which also includes Swabi. The division has Takht-i-Bahi, a Buddhist site on the UNESCO World Heritage list, within its borders. We handle marriage paperwork for families from here who need a Nikah arranged at a distance.`,
    sections: [
      { t: 'steps', h: 'Mardan Online Marriage in Four Steps', items: [
        ['Talk to us', 'Tell us who is where and what the record is for.'],
        ['Papers', 'We check CNICs and any earlier marriage records.'],
        ['Nikah', 'Video or Wakeel, with witnesses.'],
        ['Record', 'Registration, then the NADRA certificate as a separate step.'],
      ] },
      { t: 'prose', h: 'Mardan and Swabi Addresses', p: [
        `A bride in Takht Bhai or Rustam may sit under a different council from one in Mardan city, and Swabi has its own offices. The exact village or neighbourhood decides where the Nikahnama is filed, so we ask for it first.`,
        `Where the groom is working in Karachi or abroad, the Nikah can still be held through a Wakeel with the bride’s guardian and witnesses present.`,
      ] },
      { t: 'list', h: 'Places in the Division Mentioned by Clients', intro: 'Locations we are regularly asked about:', items: ['Mardan city', 'Takht Bhai', 'Rustam', 'Katlang', 'Swabi'] },
      { t: 'note', h: 'Age Rule Position in Khyber Pakhtunkhwa', p: [KP_AGE] },
    ],
    faqHeading: 'Online Marriage in Mardan: Short Replies',
    faqs: [
      [`Is a Swabi Couple Covered?`, `Yes. Swabi is in the same division; we ask for the village to choose the council.`],
      [`Is There a Mardan Office?`, `No. Mardan enquiries are online.`],
      [`Can Someone Collect Documents for Us?`, `Sometimes, with authority and ID; the office decides.`],
    ],
    ctaLine: 'Mardan or Swabi couple? Message us the village and your plan.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  abbottabad: {
    description: 'Online Marriage for Abbottabad and Hazara couples: remote Nikah, registration and certificate guidance, with Hindko-speaking families in mind.',
    intro: `Abbottabad is the headquarters of Hazara Division, which includes Haripur, Mansehra, Battagram and the Kohistan districts. Hindko is widely spoken here, and the Pakistan Military Academy at Kakul sits near the city. We run Nikah arrangements online for Hazara families.`,
    sections: [
      { t: 'prose', h: 'Hazara Division and the Hills Beyond the City', p: [
        `Families in Galiyat, Mansehra or Battagram can be far from the council that will register the Nikah. Roads close in winter and heavy rain, so we avoid planning steps that depend on a single day of travel. Online arrangements let the Nikah itself take place wherever the parties are.`,
        `We then identify the registering council from the bride’s address. We cannot promise that every office will accept a representative.`,
      ] },
      { t: 'areas', h: 'Abbottabad and Hazara Places We Often See', items: [
        ['Mandian', 'Residential area of Abbottabad.'],
        ['Nawan Shehr', 'Area of the city.'],
        ['Abbottabad Cantt', 'Cantonment area.'],
        ['Kakul', 'Home of the Pakistan Military Academy.'],
        ['Havelian', 'Town in Abbottabad district.'],
        ['Nathia Gali', 'Hill town in Galiyat.'],
        ['Mansehra', 'City and district in the division.'],
        ['Haripur', 'City and district in the division.'],
      ] },
      { t: 'table', h: 'Hazara Marriage Papers at a Glance', head: ['Paper', 'Used for'], rows: [
        ['Nikahnama', 'Basic record of the Nikah'],
        ['Council register entry', 'Registration required by law'],
        ['NADRA certificate', 'Passport and CNIC use'],
      ] },
      { t: 'note', h: 'Age in Khyber Pakhtunkhwa', p: [KP_AGE] },
    ],
    faqHeading: 'Online Marriage in Abbottabad: Typical Questions',
    faqs: [
      [`Do You Work With Hindko Speakers?`, `We discuss the Nikahnama in Urdu or English; we do not claim a Hindko-speaking team.`],
      [`Is Mansehra Included?`, `Yes, couples from anywhere in Hazara can use the online service.`],
      [`Is There an Abbottabad Office?`, `No. Our nearer offices are in Islamabad and Rawalpindi. Visits by appointment only; book on WhatsApp first.`],
    ],
    ctaLine: 'Abbottabad or Hazara family? Send your town and a short plan.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  kohat: {
    description: 'Online Marriage for Kohat couples: Nikah by video or Wakeel, correct Nikahnama, local registration and NADRA certificate guidance.',
    intro: `Kohat is the headquarters of Kohat Division, which includes Hangu and Karak and sits on the road between Peshawar and Bannu through the Kohat Tunnel. We arrange Nikahs for Kohat families whose members are in other cities or abroad.`,
    sections: [
      { t: 'qa', h: 'What Kohat Families Ask First', items: [
        [`We Live in Karak or Hangu. Is Kohat’s Council Ours?`, `Not necessarily. The council depends on the bride’s address or the Nikah’s place, so Karak and Hangu families deal with their own.`],
        [`Can We Hold the Nikah First and Register Later?`, `Yes, but section 5 of the Muslim Family Laws Ordinance 1961 requires registration, and a Nikah not solemnised by the registrar must be reported to him by the person who solemnised it.`],
      ] },
      { t: 'prose', h: 'Handling Kohat Records From a Distance', p: [
        `Many Kohat men work in the Gulf, and a Nikah may need to take place before leave is granted. A Wakeel can accept on the groom’s behalf, with the bride’s consent given in the same session, in front of two witnesses.`,
        `We check that the groom’s passport and CNIC details agree, because the registered record copies whatever is written on the Nikahnama.`,
      ] },
      { t: 'areas', h: 'Kohat Division Locations We Know', items: [
        ['Kohat Cantt', 'Cantonment area.'],
        ['Kohat city', 'Headquarters of the division.'],
        ['Hangu', 'District in the division.'],
        ['Karak', 'District in the division.'],
        ['Lachi', 'Tehsil in Kohat district.'],
      ] },
      { t: 'note', h: 'Age Rule in Khyber Pakhtunkhwa', p: [KP_AGE] },
    ],
    faqHeading: 'Online Marriage in Kohat: Common Questions',
    faqs: [
      [`Do You Operate in Kohat?`, `No office there; the service is online.`],
      [`Does the Groom Need to Attend in Person?`, `Not necessarily; a Wakeel or video link is possible.`],
      [`Do You Quote Fees for the Council?`, `No; the council states its own.`],
    ],
    ctaLine: 'Kohat, Hangu or Karak? WhatsApp us where the bride lives.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  bannu: {
    description: 'Online Marriage for Bannu couples: remote Nikah, Nikahnama accuracy, registration and NADRA certificate guidance.',
    intro: `Bannu is the headquarters of Bannu Division, which includes Lakki Marwat. We provide an online Nikah and records service for families here, particularly where the groom or relatives live outside the city.`,
    sections: [
      { t: 'prose', h: 'Bannu Nikah Planning From a Distance', p: [
        `Bannu families are widely spread: many members work in other provinces or overseas. When all principals cannot meet, the Nikah can be held through a Wakeel or by video, with the bride’s guardian and two witnesses together with her.`,
        `We write down who the Wakeel is and how authority was given, so there is a clear record behind the Nikahnama.`,
      ] },
      { t: 'list', h: 'Items to Gather Before a Bannu Nikah', intro: 'A short checklist:', items: ['Bride’s and groom’s CNICs', 'Names of two adult witnesses', 'Details for mehr and any conditions', 'Wakeel’s CNIC if one is used', 'Papers for any earlier marriage'] },
      { t: 'steps', h: 'Registration After the Nikah', items: [
        ['Fill the Nikahnama', 'Names and dates exactly as on the CNICs.'],
        ['Submit to the registrar', 'The Nikah Registrar of the relevant area enters it.'],
        ['Collect the record', 'Copies come from the council office.'],
      ] },
      { t: 'note', h: 'Khyber Pakhtunkhwa Age Law', p: [KP_AGE] },
    ],
    faqHeading: 'Online Marriage in Bannu: Short Answers',
    faqs: [
      [`Is Lakki Marwat Covered?`, `Yes, couples from the division can use the service.`],
      [`Do You Have a Bannu Office?`, `No, the service is online.`],
      [`Do You Promise a Date for the Certificate?`, `No.`],
    ],
    ctaLine: 'Bannu family planning a Nikah? Tell us where everyone is.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  'dera-ismail-khan': {
    description: 'Online Marriage for Dera Ismail Khan couples: video or Wakeel Nikah, registration and NADRA certificate guidance.',
    intro: `Dera Ismail Khan is the headquarters of Dera Ismail Khan Division, which includes Tank. The city lies on the Indus and is home to Gomal University. Families may speak Saraiki, Pashto or Urdu, and we handle the Nikah paperwork remotely.`,
    sections: [
      { t: 'areas', h: 'Dera Ismail Khan Locations in Our Enquiries', items: [
        ['DI Khan city', 'Headquarters of the division.'],
        ['DI Khan Cantt', 'Cantonment area.'],
        ['Tank', 'District in the division.'],
        ['Kulachi', 'Tehsil in DI Khan district.'],
        ['Paharpur', 'Tehsil in DI Khan district.'],
      ] },
      { t: 'prose', h: 'Languages and the Nikahnama', p: [
        `The Nikahnama is a printed Urdu form. For a family that speaks Saraiki or Pashto at home, we go through it clause by clause in Urdu, so both sides know what the mehr and conditions say before anyone signs.`,
        `The Nikah can then be held online or with a Wakeel and witnesses, and the registration follows under section 5 of the Muslim Family Laws Ordinance 1961.`,
      ] },
      { t: 'qa', h: 'Dera Ismail Khan Questions', items: [
        [`Which Council Registers Our Nikah?`, `The one covering the bride’s address, or the cantonment authority in a cantonment address.`],
        [`Can a Representative Collect the Certificate?`, `Sometimes, with authority; we ask the office first.`],
      ] },
      { t: 'note', h: 'Age Position in Khyber Pakhtunkhwa', p: [KP_AGE] },
    ],
    faqHeading: 'Online Marriage in Dera Ismail Khan: FAQs',
    faqs: [
      [`Is There an Office in Dera Ismail Khan?`, `No. The service is online.`],
      [`Is Tank Covered?`, `Yes, Tank is in the same division.`],
      [`Can You Prepare Papers for Overseas Use?`, `Yes, if the foreign office gives us its written list; each country decides for itself.`],
    ],
    ctaLine: 'DI Khan or Tank family? Send your locality on WhatsApp.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },

  'saidu-sharif': {
    description: 'Online Marriage for Swat and Malakand couples: remote Nikah, registration and NADRA certificate guidance from Saidu Sharif.',
    intro: `Saidu Sharif is the headquarters of Malakand Division and adjoins Mingora, the main city of Swat. The division spreads over Swat, Malakand, Buner, Shangla, the Dir districts and Chitral, so families can be far apart. We arrange Nikahs online across it.`,
    sections: [
      { t: 'prose', h: 'Swat Valley Families and Online Nikah', p: [
        `Winter snow and landslides can cut upper Swat, Dir and Chitral off from the plains. An online Nikah removes the need to travel for the ceremony, and a Wakeel can act for a groom who is working elsewhere.`,
        `Registration still needs an office, so we find out early whether the bride’s council accepts a representative, rather than leaving that to the last day.`,
      ] },
      { t: 'list', h: 'Malakand Division Districts Our Clients Come From', intro: 'Districts include:', items: ['Swat', 'Malakand', 'Buner', 'Shangla', 'Lower Dir', 'Upper Dir', 'Chitral'] },
      { t: 'areas', h: 'Swat and Saidu Sharif Locations', items: [
        ['Saidu Sharif', 'Divisional headquarters.'],
        ['Mingora', 'Largest city of Swat.'],
        ['Kalam', 'Upper Swat valley.'],
        ['Barikot', 'Town in lower Swat.'],
        ['Matta', 'Tehsil in Swat district.'],
      ] },
      { t: 'note', h: 'Khyber Pakhtunkhwa Age Position', p: [KP_AGE] },
    ],
    faqHeading: 'Online Marriage in Saidu Sharif and Swat: Questions',
    faqs: [
      [`Does This Page Cover Mingora?`, `Yes. Mingora and Saidu Sharif are neighbouring towns in Swat.`],
      [`Do You Have a Swat Office?`, `No. The service is online.`],
      [`Can Chitral Couples Use It?`, `Yes, we serve the whole division online.`],
    ],
    ctaLine: 'Swat, Dir or Malakand family? Tell us your tehsil.',
    official: [SOURCES.mflo, SOURCES.nadra],
  },
}
