import { SOURCES } from '../site'

// Online Marriage pages for Punjab divisional headquarters and Sialkot. Each page is written for its own city.
export const omPunjab = {
  multan: {
    description: 'Online Marriage for Multan families: remote Nikah, registration with the local council, the NADRA certificate and Punjab’s 18-year age rule.',
    intro: `Multan is the headquarters of Multan Division and a city where families often live in different towns, or abroad, at the time of the Nikah. Nikah House arranges the Nikah online, checks the Nikahnama and then guides the registration so the record is accepted later for a passport, a visa or a bank.`,
    sections: [
      { t: 'prose', h: 'Online Marriage in Multan Without Travelling', p: [
        `Multan is known as the City of Saints, and many local weddings still start with a family Nikah. Where the groom or bride is in another country, or in Lahore, Karachi or the Gulf, the Nikah can be held over a video link with a Wakeel and two witnesses present in the same session, according to the mainstream Hanafi position. Scholars differ on details, so a reader with a religious question should ask a qualified mufti.`,
        `We then turn to the paper side. The Nikahnama must be filled in correctly, with names exactly as on the CNICs, because the registered record is what the later NADRA certificate copies. Our role is coordination and checking, not a promise about how fast any office will act.`,
      ] },
      { t: 'areas', h: 'Multan Localities Our Enquiries Come From', intro: 'Registration depends on where the bride lives or where the Nikah was solemnised, so the locality matters.', items: [
        ['Multan Cantt', 'Part of the city falls under the cantonment authority rather than a Union Council.'],
        ['Gulgasht Colony', 'Large residential colony in the city.'],
        ['Bosan Road', 'Main road with housing societies on both sides.'],
        ['Shah Rukn-e-Alam Colony', 'Residential colony near the Multan Cantt side.'],
        ['Nawan Shehr', 'Busy neighbourhood within the old city limits.'],
        ['Mumtazabad', 'Residential area in the south of the city.'],
      ] },
      { t: 'note', h: 'Punjab Law on Marriage Age', p: [`The Punjab Child Marriage Restraint Act 2026 sets 18 as the minimum age for both parties in Punjab. We read the age from each person’s CNIC or B-Form before going further. Registration of the Nikah itself is governed by section 5 of the Muslim Family Laws Ordinance 1961.`] },
      { t: 'qa', h: 'Questions From Multan Families', items: [
        [`Does the Marriage Have to Be Registered in Multan?`, `Registration is made with the Nikah Registrar and Union Council that has jurisdiction, which depends on the Nikah’s place and the parties’ residence. We tell you which one applies once we know the address.`],
        [`Can Relatives in Multan Act for Us?`, `Often yes, with proper authority and identity documents. Whether an office accepts a representative is that office’s decision, so we ask first.`],
      ] },
    ],
    faqHeading: 'Online Marriage in Multan: Common Questions',
    faqs: [
      [`Is an Online Nikah Valid for a Couple Linked to Multan?`, `Many scholars accept a Nikah by Wakeel or video when ijab and qubool take place in one session before two witnesses. Registration under the Muslim Family Laws Ordinance 1961 is a separate legal step.`],
      [`Do You Have an Office in Multan?`, `No. Multan matters are handled online. Our offices are in other cities and meetings there are by appointment.`],
      [`Which Documents Do We Prepare?`, `CNIC or passport copies, witness CNICs, the Nikahnama details and, if there was an earlier marriage, proof that it ended.`],
      [`How Do We Start?`, `Send a WhatsApp message with your Multan locality and where the Nikah will be held.`],
    ],
    ctaLine: 'Planning a Nikah for a Multan family? Send us the locality and the plan.',
    official: [SOURCES.mflo, SOURCES.pcmra, SOURCES.nadra],
  },

  gujranwala: {
    description: 'Online Marriage for couples in Gujranwala: video Nikah, Nikahnama accuracy, local registration and the Punjab 18-year age law.',
    intro: `Gujranwala is the headquarters of Gujranwala Division, and a growing city where many families have a son or daughter working elsewhere. We run the Nikah remotely, then help you register it and prepare the certificate your next office will ask for.`,
    sections: [
      { t: 'steps', h: 'How an Online Marriage Runs for Gujranwala Couples', items: [
        ['Message on WhatsApp', 'Tell us the groom’s and bride’s locations and what the record is needed for.'],
        ['Check the papers', 'We compare CNICs and any earlier marriage records before a date is fixed.'],
        ['Hold the Nikah', 'Ijab and qubool, mehr and two witnesses, with the Wakeel or video link as agreed.'],
        ['Register it', 'The Nikahnama goes to the Nikah Registrar for entry in the Union Council register.'],
        ['Certificate', 'The NADRA marriage registration certificate is applied for afterwards, as a separate step.'],
      ] },
      { t: 'prose', h: 'Why Gujranwala Records Need Care', p: [
        `Many Gujranwala families spell names differently on old documents, school records and CNICs. A single mismatch in a father’s name or a date can hold up a passport or visa file later. We read every identity paper side by side before the Nikahnama is signed.`,
        `Parts of the city fall under Gujranwala Cantonment, where the cantonment authority, and not a Union Council, is the body to ask. Our checking includes which side of that line the address is on.`,
      ] },
      { t: 'list', h: 'What Gujranwala Applicants Usually Bring', intro: 'Typical items for a registration file:', items: ['CNIC of the bride and groom', 'Two witnesses with their CNICs', 'Proof of the bride’s present address', 'The Nikahnama or the details to fill in', 'Divorce or death papers if either party was married before'] },
      { t: 'note', h: 'Age and Registration Rules in Punjab', p: [`Under the Punjab Child Marriage Restraint Act 2026 the minimum marriage age is 18 for both. Section 5 of the Muslim Family Laws Ordinance 1961 requires every Muslim marriage to be registered, and it allows one licensed Nikah Registrar per ward.`] },
    ],
    faqHeading: 'Online Marriage in Gujranwala: Questions Answered',
    faqs: [
      [`Can the Groom Stay Abroad?`, `Yes, the Nikah can take place with the groom on video or through a Wakeel, as long as consent is clear and the required witnesses are present.`],
      [`Who Registers the Nikah?`, `The Nikah Registrar for the bride’s area, or the cantonment authority where the address is in a cantonment.`],
      [`Do You Promise a Date for the Certificate?`, `No. Government offices set their own pace and we do not promise a date.`],
      [`Is There a Gujranwala Office?`, `No. Gujranwala cases are handled online.`],
    ],
    ctaLine: 'Gujranwala couple with one partner away? WhatsApp us the details.',
    official: [SOURCES.mflo, SOURCES.pcmra, SOURCES.nadra],
  },

  sargodha: {
    description: 'Online Marriage for Sargodha couples: Nikah by video, registration with the right council and Punjab’s 18-year age rule explained.',
    intro: `Sargodha is the headquarters of Sargodha Division. Families here include students and workers in other cities, so many couples want the Nikah held remotely and the registration done properly at home.`,
    sections: [
      { t: 'table', h: 'Which Record Does Sargodha Paperwork Produce?', head: ['Record', 'Where it comes from', 'Why it is asked for'], rows: [
        ['Nikahnama', 'Nikah Registrar of the area', 'Basic proof of the Nikah'],
        ['Entry in the register', 'Union Council office', 'Registration under section 5 of the Muslim Family Laws Ordinance'],
        ['NADRA certificate', 'Issued through the council after registration', 'Passport, visa and CNIC records'],
      ] },
      { t: 'prose', h: 'Handling a Sargodha Nikah From Elsewhere', p: [
        `Sargodha district has several tehsils, among them Sargodha, Bhalwal, Bhera, Kot Momin, Sahiwal, Shahpur and Sillanwali. A bride living in one of them may be under a different council from a bride in the city, so we ask for the exact village or neighbourhood first.`,
        `Once that is clear, the Nikah is arranged online with a Wakeel and witnesses, and the Nikahnama is prepared for the registrar. Nothing is promised on how long the council will take.`,
      ] },
      { t: 'areas', h: 'Sargodha Areas We Ask About', items: [
        ['Satellite Town', 'Planned residential area.'],
        ['Sargodha Cantt', 'Cantonment area with its own local authority.'],
        ['University Road', 'Educational area of the city.'],
        ['Bhalwal', 'Tehsil town in the district.'],
        ['Bhera', 'Old town and tehsil.'],
        ['Shahpur', 'Tehsil in the district.'],
      ] },
      { t: 'qa', h: 'Practical Questions From Sargodha', items: [
        [`Which Age Law Applies?`, `Punjab’s Child Marriage Restraint Act 2026. Both parties must be at least 18.`],
        [`Can I Correct a Wrong Name on an Old Nikahnama?`, `Sometimes, through the registering council and with supporting documents. We look at the document before saying more.`],
      ] },
    ],
    faqHeading: 'Online Marriage in Sargodha: Quick Answers',
    faqs: [
      [`Do We Need to Travel to Sargodha?`, `Usually the Nikah can be held remotely. Some council steps may need a family member or the couple to attend; we tell you which.`],
      [`Is There a Sargodha Office?`, `No, the service is online.`],
      [`What Do You Need From Us?`, `Both CNICs, witness CNICs, address proof and any prior marriage papers.`],
    ],
    ctaLine: 'Sargodha tehsil unsure? Tell us the village and we will find the council.',
    official: [SOURCES.mflo, SOURCES.pcmra, SOURCES.nadra],
  },

  bahawalpur: {
    description: 'Online Marriage for Bahawalpur couples: remote Nikah, Nikahnama checks, council registration and the NADRA certificate under Punjab law.',
    intro: `Bahawalpur is the headquarters of Bahawalpur Division, which also covers Bahawalnagar and Rahim Yar Khan districts. We arrange the Nikah online for couples linked to this part of southern Punjab and guide the registration afterwards.`,
    sections: [
      { t: 'prose', h: 'Southern Punjab Couples and Online Nikah', p: [
        `Bahawalpur was once the capital of a princely state, and its families are spread across the division, with many working in Karachi, Lahore or abroad. Saraiki is widely spoken, and we can explain the Nikahnama clause by clause in Urdu or English so both families understand what is signed.`,
        `Where the couple cannot all be in one room, the Nikah can be held through video with a Wakeel and two witnesses, following the mainstream Hanafi view. The registered Nikahnama is the legal record that follows.`,
      ] },
      { t: 'list', h: 'Checks We Make for Bahawalpur Files', intro: 'Before registration we look at:', items: ['That each party is at least 18, as Punjab law requires', 'Names and father’s names on both CNICs', 'The correct council for the bride’s address', 'Two adult witnesses with CNICs', 'Proof that any earlier marriage has ended'] },
      { t: 'areas', h: 'Bahawalpur Division Places We Hear From', items: [
        ['Model Town A and B', 'Residential blocks in the city.'],
        ['Satellite Town', 'Housing area in Bahawalpur.'],
        ['Ahmedpur East', 'Tehsil town in Bahawalpur district.'],
        ['Hasilpur', 'Tehsil in Bahawalnagar district.'],
        ['Rahim Yar Khan', 'City in the same division.'],
        ['Yazman', 'Tehsil in Bahawalpur district.'],
      ] },
      { t: 'note', h: 'The Legal Basis for Registration', p: [`Section 5 of the Muslim Family Laws Ordinance 1961 requires registration of every Muslim marriage; a marriage not solemnised by the Nikah Registrar must be reported to him by whoever solemnised it. The Punjab Child Marriage Restraint Act 2026 sets the age at 18.`] },
    ],
    faqHeading: 'Online Marriage in Bahawalpur: What People Ask',
    faqs: [
      [`Can a Couple in Rahim Yar Khan Use This Page?`, `Yes. The process is the same, but the council differs by address, so we ask for it.`],
      [`Do You Offer a Bahawalpur Office Visit?`, `No. Meetings are by appointment at our offices in other cities; Bahawalpur cases run online.`],
      [`Will the Certificate Be Ready by a Set Date?`, `We cannot promise that.`],
    ],
    ctaLine: 'Bahawalpur family ready to begin? Message us your address and plan.',
    official: [SOURCES.mflo, SOURCES.pcmra, SOURCES.nadra],
  },

  'dera-ghazi-khan': {
    description: 'Online Marriage for Dera Ghazi Khan couples: video Nikah, correct Nikahnama, local registration and the Punjab 18-year law.',
    intro: `Dera Ghazi Khan is the headquarters of Dera Ghazi Khan Division, with Layyah, Muzaffargarh and Rajanpur among the districts around it. We arrange the Nikah online and take care that the record is registered at the right place.`,
    sections: [
      { t: 'qa', h: 'Questions DG Khan Families Raise First', items: [
        [`We Live Far From the City. Does That Matter?`, `It can. Registration follows the area of the bride’s residence or of the Nikah, so a family in a village near Taunsa or Jampur may deal with a different council from one in the city. We ask for the exact address.`],
        [`Can the Nikah Take Place Before Registration Starts?`, `Yes. The Nikah is the religious contract. Registration follows and is required by law under section 5 of the Muslim Family Laws Ordinance 1961.`],
      ] },
      { t: 'prose', h: 'Dera Ghazi Khan Online Nikah Planning', p: [
        `The division sits along the Indus on the west side of Punjab, and families often travel for work. When the bride’s family is in the city and the groom is elsewhere, we arrange the groom’s part by Wakeel or video, with two witnesses at the bride’s end.`,
        `We also read the Nikahnama’s columns on mehr, conditions and witnesses with both sides, because these are hard to change after signing.`,
      ] },
      { t: 'steps', h: 'From First Message to Registered Record', intro: 'A short outline of the stages:', items: [
        ['Details', 'Names, addresses and ages of both parties.'],
        ['Document check', 'CNICs and any divorce or death papers reviewed.'],
        ['Nikah', 'Held online or through a Wakeel with witnesses.'],
        ['Registration', 'Entered by the Nikah Registrar and council.'],
      ] },
      { t: 'note', h: 'Punjab Minimum Age', p: [`In Punjab both parties must be 18 under the Child Marriage Restraint Act 2026. We do not proceed where either party is under 18.`] },
    ],
    faqHeading: 'Online Marriage in Dera Ghazi Khan: More Answers',
    faqs: [
      [`Is There a Local Office?`, `No. Dera Ghazi Khan enquiries are served online.`],
      [`Is Video Nikah Accepted by Every Family?`, `Opinions among scholars vary. Many accept it with a Wakeel and witnesses in one session; ask a qualified mufti if your family has a doubt.`],
      [`Which Office Issues the NADRA Certificate?`, `It is issued through the registering council once the Nikahnama has been entered; we explain the steps for your address.`],
    ],
    ctaLine: 'DG Khan couple or family abroad? Tell us who is where.',
    official: [SOURCES.mflo, SOURCES.pcmra, SOURCES.nadra],
  },

  sahiwal: {
    description: 'Online Marriage for Sahiwal couples: Nikah by video, accurate Nikahnama, council registration and Punjab’s 18-year age rule.',
    intro: `Sahiwal is the headquarters of Sahiwal Division, which includes Okara and Pakpattan. Many agricultural families here have members in cities or overseas, so remote Nikah arrangements are common.`,
    sections: [
      { t: 'areas', h: 'Where Sahiwal Division Enquiries Come From', intro: 'The district matters for registration:', items: [
        ['Sahiwal city', 'Headquarters of the division.'],
        ['Okara', 'District in the same division.'],
        ['Pakpattan', 'District known for the shrine of Baba Farid.'],
        ['Chichawatni', 'Town in Sahiwal district.'],
        ['Depalpur', 'Tehsil in Okara district.'],
        ['Arifwala', 'Tehsil in Pakpattan district.'],
      ] },
      { t: 'prose', h: 'Rural and Urban Records in Sahiwal', p: [
        `A bride in Chichawatni or Arifwala may be registered under a different council from one living inside Sahiwal city. We start by identifying the council, because the Nikahnama is filed with the Nikah Registrar licensed there.`,
        `Section 5 of the Muslim Family Laws Ordinance 1961 allows only one licensed Nikah Registrar per ward, so there is one clear person to ask in each ward.`,
      ] },
      { t: 'table', h: 'What Each Document Does', head: ['Document', 'Purpose'], rows: [
        ['Nikahnama', 'Written marriage contract, signed by the parties and witnesses'],
        ['Registration entry', 'Legal record in the council register'],
        ['NADRA certificate', 'Computerised record used for passports and CNIC updates'],
      ] },
      { t: 'note', h: 'Law Applied in Punjab', p: [`The Punjab Child Marriage Restraint Act 2026 applies, with a minimum age of 18 for both parties.`] },
    ],
    faqHeading: 'Online Marriage in Sahiwal: Short Answers',
    faqs: [
      [`Can Okara or Pakpattan Couples Use This Service?`, `Yes, the service is online and we ask for the home address to find the right council.`],
      [`Do You Charge Government Fees?`, `We do not quote government fees. The office tells you what it charges.`],
      [`Where Is Your Office?`, `We have no Sahiwal office; enquiries are handled online.`],
    ],
    ctaLine: 'Sahiwal division family? Share your tehsil and we will guide the next step.',
    official: [SOURCES.mflo, SOURCES.pcmra, SOURCES.nadra],
  },

  sialkot: {
    description: 'Online Marriage for Sialkot couples: remote Nikah, registration, NADRA certificate and papers for use abroad, under Punjab’s 18-year age law.',
    intro: `Sialkot is a border city in northern Punjab and the birthplace of the poet Allama Iqbal. Because many families have relatives abroad, Sialkot enquiries often need a Nikah record that will be accepted by a foreign office.`,
    sections: [
      { t: 'prose', h: 'Sialkot Marriages Meant for Use Abroad', p: [
        `When a Sialkot bride is joining a spouse overseas, the first question is what the embassy or visa office will want. We ask for that list, then build the file around it: Nikahnama, registration, NADRA certificate and, if requested, translation and attestation.`,
        `We cannot say how a foreign authority will decide an application; each country applies its own rules.`,
      ] },
      { t: 'steps', h: 'Preparing a Sialkot Nikah Record for Overseas Use', items: [
        ['Read the requirements', 'Ask the embassy or office for its written list.'],
        ['Nikah', 'Held online or by Wakeel with witnesses.'],
        ['Registration', 'Entered by the Nikah Registrar; Sialkot Cantonment areas follow the cantonment authority.'],
        ['NADRA certificate', 'Applied for after registration.'],
        ['Translation and attestation', 'Only if the foreign office asks for them.'],
      ] },
      { t: 'areas', h: 'Sialkot District Places in Our Enquiries', items: [
        ['Sialkot Cantt', 'Area under the cantonment authority.'],
        ['Kashmir Road', 'Main road of the city.'],
        ['Paris Road', 'Commercial road.'],
        ['Daska', 'Tehsil in Sialkot district.'],
        ['Pasrur', 'Tehsil in Sialkot district.'],
        ['Sambrial', 'Tehsil in Sialkot district.'],
      ] },
      { t: 'note', h: 'Punjab Age Law and Registration', p: [`Punjab sets 18 as the minimum marriage age through the Child Marriage Restraint Act 2026. Every Muslim marriage must be registered under section 5 of the Muslim Family Laws Ordinance 1961.`] },
    ],
    faqHeading: 'Online Marriage in Sialkot: Your Questions',
    faqs: [
      [`Is the NADRA Certificate Accepted Abroad?`, `It is usually part of the evidence, but each country decides for itself what it needs.`],
      [`Do You Have a Sialkot Office?`, `No, Sialkot matters are handled online.`],
      [`Can We Start While the Groom Is Abroad?`, `Yes. The groom can take part by video or Wakeel, and we check his passport details match the Nikahnama.`],
    ],
    ctaLine: 'Sialkot family preparing papers for abroad? Tell us the country and purpose.',
    official: [SOURCES.mflo, SOURCES.pcmra, SOURCES.nadra],
  },

  gujrat: {
    description: 'Online Marriage for Gujrat couples: video Nikah, correct Nikahnama, council registration and Punjab’s 18-year marriage age.',
    intro: `Gujrat became Punjab’s tenth division in December 2024, with Hafizabad, Mandi Bahauddin and the new Wazirabad district alongside it. We serve couples across that area with remote Nikah arrangements and guided registration.`,
    sections: [
      { t: 'list', h: 'Gujrat Division Districts and Why They Matter', intro: 'The December 2024 notification put these districts in Gujrat Division:', items: ['Gujrat', 'Hafizabad', 'Mandi Bahauddin', 'Wazirabad, newly created as a district', 'Jalalpur Jattan and Kunjah, new tehsils of Gujrat district'] },
      { t: 'prose', h: 'Why the New Boundaries Affect Your File', p: [
        `Because tehsils and districts here were reorganised recently, older documents may show a different district from the one your address belongs to today. We write the address as the registrar will expect and flag differences before the Nikahnama is signed.`,
        `Gujrat is an industrial city known for fan and furniture manufacturing, and many families have members working elsewhere, so a remote Nikah with a Wakeel or video link is a practical option.`,
      ] },
      { t: 'qa', h: 'Registration Questions From Gujrat', items: [
        [`Which Council Registers a Nikah in Jalalpur Jattan?`, `The one with jurisdiction over the bride’s address or the Nikah’s place. We confirm it before you pay anyone.`],
        [`Does Section 5 Apply to Online Nikahs?`, `Yes. Every Muslim marriage must be registered, however the Nikah was held.`],
      ] },
      { t: 'note', h: 'Punjab Age Rule', p: [`The Punjab Child Marriage Restraint Act 2026 sets 18 for both parties.`] },
    ],
    faqHeading: 'Online Marriage in Gujrat: Common Queries',
    faqs: [
      [`Is Gujrat Still Under Gujranwala Division?`, `Gujrat was notified as a separate division in December 2024, following a Lahore High Court order.`],
      [`Do You Have a Gujrat Office?`, `No. The service is online.`],
      [`How Do We Begin?`, `WhatsApp us the groom’s and bride’s locations and the tehsil where the bride lives.`],
    ],
    ctaLine: 'In Gujrat, Hafizabad, Mandi Bahauddin or Wazirabad? Tell us your tehsil.',
    official: [SOURCES.mflo, SOURCES.pcmra, SOURCES.nadra],
  },
}
