import { SOURCES } from './site'

// Nikah topic hub (first batch, 1 December 2026). Global guide pages live at /nikah/* and the
// marriage-contract cluster at /nikah/marriage-contract/* ("nikah nama" is kept out of slugs, titles and H1s
// because nikahnama.online owns those queries). Country editions can later sit at /{country}/...
// (e.g. /uk/, /uae/) and reuse these slugs, with hreflang pointing back to these global guides.
// Rules: Islamic content is information with sources, never a fatwa; no government fee figures;
// no timelines; max 1 network link and 2 non-official external links per page (official links free).

export const HUB_UPDATED = '1 December 2026'
export const HUB_UPDATED_ISO = '2026-12-01'
export const HUB_REVIEWER = { name: 'Mohsin Ali Shah', title: 'Advocate High Court; Consulting Lawyer; Chairman, Qanoon Group' }

const OFF = {
  mflo: SOURCES.mflo,
  nadra: SOURCES.nadra,
  scmra: SOURCES.scmra,
  pcmra: SOURCES.pcmra,
  ictcmra: SOURCES.ictcmra,
  cii: ['Council of Islamic Ideology, Pakistan', 'https://cii.gov.pk/'],
  ukMarriage: ['GOV.UK: Marriages and civil partnerships', 'https://www.gov.uk/marriages-civil-partnerships'],
  uae: ['The UAE Government Portal (u.ae)', 'https://u.ae/en'],
  mofa: ['Ministry of Foreign Affairs, Pakistan (attestation and apostille)', 'https://mofa.gov.pk/'],
}
const QURAN = 'https://quran.com'
const SUNNAH = 'https://sunnah.com'

const ALL = ['/nikah', '/nikah/marriage-contract', '/nikah/marriage-contract/official-record', '/nikah/marriage-contract/translation-for-overseas-use', '/nikah/marriage-contract/certified-copy', '/nikah/nikah-registrar', '/nikah/nikah-on-phone-virtual-nikah', '/nikah/second-nikah', '/nikah/simple-nikah-mosque']
const others = path => ALL.filter(p => p !== path)

const hubCrumb = ['Nikah Guide', '/nikah']
const namaCrumb = ['Marriage Contract', '/nikah/marriage-contract']

const pages = [
  // ───────────────────────── Pillar ─────────────────────────
  {
    path: '/nikah',
    short: 'Nikah in Islam: Complete Guide',
    blurb: 'Conditions, Sunnah, khutbah, procedure and registration, with the differences between schools.',
    crumbs: [],
    title: 'Nikah in Islam: A Complete Guide to Conditions and Procedure | Nikah House',
    description: 'What Nikah is, the conditions of a valid Nikah (offer and acceptance, witnesses, mahr, wali), the Sunnah and khutbah, and how registration works in Pakistan and abroad.',
    eyebrow: 'Nikah Guide · Islamic and legal',
    cta: 'WhatsApp: Plan Your Nikah Ceremony',
    h1: 'Nikah in Islam: The Complete Guide',
    intro: 'Nikah is the Islamic marriage contract. This guide explains what makes a Nikah valid, where the schools of Islamic law agree and differ, the Sunnah of the ceremony, the steps on the day, and the separate question of legal registration, set out in detail for Pakistan and in outline for other countries.',
    image: ['bride-groom-hands-mehndi', 'Bride and groom at a Nikah ceremony'],
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['What Nikah is', 'A contract (aqd) of marriage between a man and a woman, made by an offer and an acceptance'],
        ['What makes it valid', 'Free consent, offer and acceptance, witnesses and mahr; the role of the wali depends on the school followed'],
        ['What makes it official', 'Registration under the law of the country, which is a separate step and differs from country to country'],
      ] },
      { t: 'prose', k: 'Meaning', h: 'What Nikah Means', p: [
        'In Arabic, nikah means marriage, and in Islamic law it refers to the contract through which a man and a woman become husband and wife. The Quran calls marriage a "firm covenant" ([Quran 4:21](https://quran.com/4/21)) and describes spouses as a source of tranquillity, with "affection and mercy" between them (Quran 30:21). The words used differ across the Muslim world: aqd nikah or aqd al-zawaj in Arabic, katb al-kitab in Egypt and the Levant, akad nikah in Malaysia and Indonesia, and simply nikah in Pakistan, India, Bangladesh, Turkey and Central Asia. The contract is the same.',
        'Nikah is a civil contract with religious significance rather than a sacrament. No priesthood is needed: any Muslim who knows the procedure can conduct it, although families usually invite an imam, qazi or [Nikah Khawan](/nikah/nikah-registrar). Because it is a contract, its terms matter: the mahr, any conditions the parties agree, and, in Pakistan, the entries made on the [Nikah Nama](/nikah/marriage-contract).',
      ] },
      { t: 'table', k: 'Conditions', h: 'The Essential Elements of a Valid Nikah', intro: 'The four Sunni schools (Hanafi, Maliki, Shafi‘i and Hanbali) and the Ja‘fari (Shia) school agree on most elements, and differ on some details. The table summarises recognised positions; it is not a ruling for any individual case.', head: ['Element', 'Mainstream position', 'Where the schools differ'], rows: [
        ['Offer and acceptance (ijab and qabul)', 'One party offers marriage and the other accepts, in clear words, in the same sitting (majlis), before the witnesses.', 'Any language the parties and witnesses understand is accepted by most scholars; the Ja‘fari school prefers the Arabic formula where possible.'],
        ['Free consent', 'Both the man and the woman must consent. The Prophet ﷺ said a previously married woman is not to be married without her instruction, nor a virgin without her permission (Sahih al-Bukhari 5136).', 'Schools discuss how a shy bride’s consent may be expressed, but none permits a forced marriage.'],
        ['Witnesses', 'Two adult, sane Muslim witnesses who hear the offer and acceptance.', 'Hanafi: two men, or one man and two women. Maliki: public announcement before consummation is central. Ja‘fari: witnesses are recommended rather than required for Nikah.'],
        ['Wali (guardian of the bride)', 'The bride’s father or nearest male guardian is involved in the contract.', 'Maliki, Shafi‘i and Hanbali: the wali is a condition of validity, relying on the hadith "There is no Nikah without a wali" (Sunan Abi Dawud 2085; Jami‘ al-Tirmidhi 1101). Hanafi: an adult, sane woman may contract her own marriage, though the wali’s involvement is recommended.'],
        ['Mahr (dower)', 'A gift owed by the husband to the wife, which is her property (Quran 4:4 and 4:24). It may be prompt (mu‘ajjal) or deferred (muwajjal).', 'Shariah sets no fixed amount; the schools differ on a minimum. If no mahr is named, the wife is owed a customary mahr (mahr al-mithl).'],
        ['No legal impediment', 'The parties must not be within the prohibited degrees (Quran 4:23), and the woman must not be married to someone else or in her iddah.', 'Details such as foster relationships are discussed at length in each school.'],
      ] },
      { t: 'prose', k: 'Sunnah', h: 'The Sunnah of the Nikah Ceremony', p: [
        'The ceremony usually opens with the khutbat al-hajah, the sermon the Prophet ﷺ taught for occasions of need, which includes the recitation of Quran 4:1, 3:102 and 33:70–71 ([Sunan Abi Dawud 2118](https://sunnah.com/abudawud:2118); Jami‘ al-Tirmidhi 1105). The khutbah is Sunnah and not a condition of validity.',
        'Announcing the marriage is encouraged. A narration in Jami‘ al-Tirmidhi (1089) asks believers to announce marriages, hold them in mosques and beat the daff; many hadith scholars grade its chain as weak, yet holding a Nikah in a mosque is widely practised and permissible. After the contract it is Sunnah to pray for the couple with the words "Barakallahu laka, wa baraka ‘alaika, wa jama‘a bainakuma fi khair" (Sunan Abi Dawud 2130). The walimah, a meal given by the husband after the marriage, is an established Sunnah: the Prophet ﷺ told a companion to give one "even if with one sheep" (Sahih al-Bukhari 5167).',
        'Simplicity is a recurring theme in the Sunnah, and our page on [simple Nikah and Nikah in a mosque](/nikah/simple-nikah-mosque) covers it, together with the question of the best day for Nikah. In brief: no day or month is prohibited. ‘A’ishah (may Allah be pleased with her) said she was married in Shawwal, a month some people then regarded as unlucky (Sahih Muslim 1423). Some scholars prefer Friday; this is a preference, not a requirement.',
      ] },
      { t: 'steps', k: 'Procedure', h: 'The Nikah Ceremony: How It Is Usually Conducted', items: [
        ['Agreement', 'The families or the couple agree the marriage, the mahr and any special conditions, such as a delegated right of divorce.'],
        ['Capacity check', 'Identity, age, marital status and, for anyone married before, proof that the earlier marriage ended. For a married man in Pakistan, see [second Nikah](/nikah/second-nikah).'],
        ['The ceremony', 'Khutbah, the bride’s consent (often taken by her wakeel in front of two witnesses), then the offer and acceptance, and the dua.'],
        ['Signing and registration', 'The Nikah Nama or the local equivalent is signed and the marriage is registered under the law of the country.'],
      ] },
      { t: 'prose', k: 'Law', h: 'Registration: Where the Nikah Meets National Law', p: [
        'A Nikah that is valid in Islamic terms is not automatically a legal marriage everywhere. Each country decides how a marriage becomes legally recognised. In Pakistan, section 5 of the Muslim Family Laws Ordinance 1961 requires every marriage solemnised under Muslim law to be registered, through a Nikah Registrar licensed by the Union Council, using the prescribed Nikah Nama. The record then passes to the Union Council and, in most areas, into NADRA’s system, which produces the computerised marriage certificate explained in our [NADRA Nikah Nama guide](/nikah/marriage-contract/official-record).',
        'In the United Kingdom, a religious-only Nikah held in England and Wales is generally not a legally recognised marriage unless legal formalities are also met, which is why many couples also hold a civil ceremony; the [official GOV.UK guidance](https://www.gov.uk/marriages-civil-partnerships) explains the rules. In the UAE and the wider Gulf, Muslim marriages are registered through the courts or authorised marriage officials; see the [UAE Government Portal](https://u.ae/en). In Malaysia, Indonesia and many other Muslim-majority countries, state religious authorities register the akad nikah. Our country pages for the [UK](/online-nikah/united-kingdom), [Europe](/online-nikah/europe), [Canada](/online-nikah/canada), [Australia](/online-nikah/australia) and the [UAE and Middle East](/online-nikah/uae-middle-east) describe how couples connected with Pakistan usually combine the two.',
      ] },
      { t: 'table', k: 'Validity', h: 'Valid, Irregular and Void: Sahih, Fasid and Batil Nikah', intro: 'Hanafi law, which Pakistani courts generally apply to Sunni Muslims, sorts defective marriages into two groups. Other schools classify some cases differently.', head: ['Category', 'Meaning', 'Common examples', 'Effect'], rows: [
        ['Sahih (valid)', 'All conditions met', 'A properly witnessed Nikah between eligible parties', 'Full rights and duties of marriage'],
        ['Fasid (irregular)', 'A defect that can be removed', 'No witnesses; marrying a woman during her iddah; a fifth wife while four are married', 'Should be ended or regularised; if consummated, mahr and iddah are due and paternity is established'],
        ['Batil (void)', 'A permanent prohibition', 'Marrying a close relative within the prohibited degrees', 'No marriage comes into existence'],
      ] },
      { t: 'note', h: 'Tajdeed-e-Nikah and Interfaith Nikah in Brief', p: [
        'Tajdeed-e-Nikah means renewing the Nikah. Some families do it as a precaution, for example when a spouse fears that words spoken may have affected the marriage. Separately, after a revocable divorce, the couple may reconcile during the iddah without a new Nikah; once the iddah ends, a fresh Nikah with new mahr is needed. In Pakistan, a talaq also has a legal procedure under section 7 of the 1961 Ordinance, including notice to the Union Council Chairman, and that section allows the couple to remarry each other without an intervening marriage unless the termination is the third one. Whether a renewal is needed in your situation is a question for a qualified mufti.',
        'On interfaith marriage, the majority of scholars hold, on the basis of Quran 5:5, that a Muslim man may marry a chaste Christian or Jewish woman, while Quran 2:221 is read by all the schools as not permitting a Muslim woman to marry a non-Muslim man. Registration of an interfaith marriage raises separate legal questions in every country, so take advice before the ceremony.',
      ] },
      { t: 'note', h: 'Minimum Age: What the Law in Pakistan Says', p: [
        'Pakistan has provincial and federal laws on the minimum age of marriage. The Sindh Child Marriages Restraint Act 2013 sets 18 for both parties. The Islamabad Capital Territory Child Marriage Restraint Act 2025 sets 18 for both parties. The Punjab Child Marriage Restraint Act 2026 defines a child as anyone under 18 and bars a Nikah Registrar from registering a child marriage. Other provinces have their own legislation, so check the current text for the place of the Nikah.',
      ] },
    ],
    faqHeading: 'Nikah: Common Questions',
    faqs: [
      ['Is a Nikah valid without registration?', 'In Islamic terms a Nikah that meets the conditions is valid even before it is registered. In Pakistan, section 5 of the Muslim Family Laws Ordinance 1961 requires registration and treats a failure to register as an offence, although courts have generally held that non-registration does not by itself make the marriage void. Registration is what gives you an official record for NADRA, passports, visas and inheritance.'],
      ['Can a Nikah be done without the wali?', 'The schools differ. The Maliki, Shafi‘i and Hanbali schools treat the wali as a condition of validity. The Hanafi school allows an adult, sane woman to contract her own marriage, while recommending the wali’s involvement. In Pakistan, the Supreme Court has recognised the validity of an adult Muslim woman’s marriage contracted without her wali’s consent. Consult a qualified mufti about your own case.'],
      ['Is aqd nikah the same as Nikah?', 'Yes. Aqd means contract, so aqd nikah is the marriage contract itself. In some Arab countries the aqd is signed first and the wedding celebration follows later, but the contract is what creates the marriage.'],
      ['What is the minimum mahr?', 'Shariah does not fix an amount, and the schools differ on a minimum. The mahr should be something of value that the husband can actually pay. It belongs to the wife, and in Pakistan it is recorded in columns 13 to 16 of the Nikah Nama.'],
      ['Who can conduct a Nikah?', 'Any Muslim who knows the procedure can conduct it; families usually ask an imam, qazi or Nikah Khawan. In Pakistan the marriage must also be registered by a Nikah Registrar licensed by the Union Council, who is often the same person.'],
      ['What is the best day for Nikah in Islam?', 'No day or month is prohibited. Some scholars prefer Friday, and the Prophet’s marriage to ‘A’ishah in Shawwal is often cited to show that no month is unlucky. Choose a day that suits the families and the witnesses.'],
    ],
    ctaLine: 'Planning a Nikah in Pakistan or abroad? Tell us where each of you lives and we will explain the steps.',
    official: [OFF.mflo, OFF.cii, OFF.scmra, OFF.ictcmra, OFF.pcmra, OFF.ukMarriage, OFF.uae],
  },

  // ───────────────────────── Nikah Nama pillar ─────────────────────────
  {
    path: '/nikah/marriage-contract',
    short: 'Marriage Contract: Clauses Explained',
    blurb: 'All 25 columns of the Pakistani Nikah Nama in English, with an Urdu gist and why each one matters.',
    crumbs: [hubCrumb],
    title: 'Marriage Contract in Islam: Clauses Explained for Overseas Couples | Nikah House',
    description: 'The Islamic marriage contract as used in Pakistan, explained clause by clause for couples at home and overseas: all 25 columns in English with an Urdu gist, and why mahr and divorce clauses matter.',
    eyebrow: 'Marriage contract · Pakistan and overseas',
    h1: 'The Islamic Marriage Contract in Pakistan, Clause by Clause',
    intro: 'In Pakistan the written marriage contract is the Nikah Nama, the prescribed form used under the Muslim Family Laws Ordinance 1961. This guide walks through every column in English, gives the Urdu gist of each, and explains which entries most often cause problems later, from mahr and conditions to the delegated right of divorce.',
    image: ['framed-nikah-nama', 'A registered Nikah Nama'],
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['What it is', 'The prescribed Nikah Nama form (Form II) under the West Pakistan Rules made under the 1961 Ordinance'],
        ['Who fills it', 'The Nikah Registrar, from information given by the parties, their wakeels and the witnesses'],
        ['Language', 'Mainly Urdu; many printed versions carry English headings as well'],
      ] },
      { t: 'prose', k: 'The document', h: 'Why the Nikah Nama Matters', p: [
        'The Nikah Nama is the written record of the contract made at the [Nikah](/nikah). It is signed by the bride and groom (or their wakeels), the witnesses and the Nikah Registrar. The Registrar keeps the original in his bound register, gives copies to the parties and sends a copy to the Union Council, which in most areas then enters it into NADRA’s system and issues the [computerised marriage certificate](/nikah/marriage-contract/official-record).',
        'The form is short, but it fixes the wife’s mahr, records any special conditions, and states whether the husband has delegated a right of divorce to the wife. Courts read these entries closely in later disputes about dower, maintenance or dissolution, so blank or struck-out columns can matter years afterwards. If you only need to see a blank form, our sister site keeps a [Nikah Nama form](https://nikahnama.online/nikah-nama-is-a-social-and-legal-marriage-contract-nikah-nama-form-4/) for reference; this page explains what the entries mean.',
        'Some provinces have amended the law around the form. Punjab, for example, amended the Ordinance in 2015 to make it an offence for a Nikah Registrar to fill in the columns incompletely or incorrectly. The version your Registrar uses is the one that applies.',
      ] },
      { t: 'table', k: 'Clause by clause', h: 'All 25 Columns of the Nikah Nama', intro: 'Column wording varies slightly between printings. The Urdu gist is a short summary, not the exact printed text.', head: ['No.', 'What the column records', 'Urdu gist', 'Why it matters'], rows: [
        ['1', 'Ward, town and Union Council where the Nikah took place', 'وارڈ، ٹاؤن / یونین کونسل جہاں نکاح ہوا', 'Decides which Union Council holds the record'],
        ['2', 'Groom’s name, father’s name and residence', 'دولہا کا نام، ولدیت اور سکونت', 'Must match the CNIC, NICOP or passport exactly'],
        ['3', 'Groom’s age', 'دولہا کی عمر', 'Checked against the minimum-age law of the province'],
        ['4', 'Bride’s name, father’s name and residence', 'دلہن کا نام، ولدیت اور سکونت', 'Spelling errors here cause most later corrections'],
        ['5', 'Whether the bride is a maiden, widow or divorcee', 'دلہن کنواری، بیوہ یا مطلقہ', 'A previous marriage must be supported by a document'],
        ['6', 'Bride’s age', 'دلہن کی عمر', 'Checked against the minimum-age law of the province'],
        ['7', 'Bride’s wakeel (representative), if any', 'دلہن کا وکیل (اگر مقرر ہو)', 'Records who conveyed the bride’s consent'],
        ['8', 'Witnesses to the appointment of the bride’s wakeel', 'دلہن کے وکیل کی تقرری کے گواہ', 'Evidence that the bride herself appointed the wakeel'],
        ['9', 'Groom’s wakeel, if any', 'دولہا کا وکیل (اگر مقرر ہو)', 'Used when the groom is absent, as in a [proxy or phone Nikah](/nikah/nikah-on-phone-virtual-nikah)'],
        ['10', 'Witnesses to the appointment of the groom’s wakeel', 'دولہا کے وکیل کی تقرری کے گواہ', 'Supports the groom’s authority to his wakeel'],
        ['11', 'Witnesses to the marriage', 'نکاح کے گواہان', 'The two witnesses required for a valid Nikah'],
        ['12', 'Date of the marriage', 'تاریخِ نکاح', 'Used for every later certificate'],
        ['13', 'Amount of mahr', 'حق مہر کی رقم', 'The wife’s enforceable right; write it clearly'],
        ['14', 'How much mahr is prompt and how much deferred', 'مہر معجل اور مؤجل', 'Prompt mahr is payable on demand'],
        ['15', 'Mahr paid at the time of the Nikah, if any', 'نکاح کے وقت ادا شدہ مہر', 'Prevents later disputes about payment'],
        ['16', 'Property given in place of mahr, and its agreed value', 'مہر کے عوض جائیداد اور اس کی مالیت', 'Gold or property should be described precisely'],
        ['17', 'Special conditions', 'خصوصی شرائط', 'For example, the place of residence or a condition about another marriage'],
        ['18', 'Whether the husband has delegated a right of divorce to the wife, and on what conditions', 'حقِ طلاق کی تفویض اور اس کی شرائط', 'Talaq-e-tafweez: lets the wife pronounce divorce under the stated terms'],
        ['19', 'Whether the husband’s right of divorce is restricted in any way', 'شوہر کے حقِ طلاق پر کوئی پابندی', 'Rarely completed, but legally meaningful'],
        ['20', 'Any document drawn up about dower or maintenance', 'مہر یا نان و نفقہ سے متعلق دستاویز', 'Points to a separate agreement'],
        ['21', 'Whether the groom has an existing wife and has Arbitration Council permission', 'موجودہ بیوی اور ثالثی کونسل کی اجازت', 'Required for a [second Nikah](/nikah/second-nikah) under section 6'],
        ['22', 'Number and date of the Arbitration Council permission', 'ثالثی کونسل کی اجازت کا نمبر اور تاریخ', 'Without it, the Registrar should not register a further marriage'],
        ['23', 'Name of the person who solemnised the Nikah', 'نکاح پڑھانے والے کا نام، ولدیت اور سکونت', 'Identifies the [Nikah Khawan](/nikah/nikah-registrar)'],
        ['24', 'Date of registration', 'تاریخِ اندراج', 'Shows when the record entered the register'],
        ['25', 'Registration fee paid', 'ادا شدہ رجسٹریشن فیس', 'The official fee is set locally; ask the Registrar for a receipt'],
      ] },
      { t: 'qa', k: 'The clauses that matter most', h: 'Mahr, Conditions and the Right of Divorce', items: [
        ['Should column 18 be struck out?', 'Column 18 records whether the husband delegates a right of divorce (talaq-e-tafweez) to the wife. It is common for it to be crossed out without discussion. Whether to grant it is a choice for the couple, but it should be a conscious one, made after both understand what it means.'],
        ['Can we write the mahr in gold?', 'Yes. Mahr can be money, gold or property. Describe it so that it can be identified later, for example the weight and purity of gold, rather than a vague phrase.'],
        ['What kind of special conditions can go in column 17?', 'Families use it for terms such as where the couple will live, the wife continuing her studies or work, or a condition linked to another marriage. A condition that contradicts the basic purpose of marriage or Shariah may not be enforced.'],
        ['What if a column is left blank?', 'A blank column does not usually invalidate the Nikah, but it can leave a question open. Mistakes in names or dates are corrected through the Registrar and Union Council, and sometimes need a court order.'],
      ] },
    ],
    faqHeading: 'Nikah Nama: Common Questions',
    faqs: [
      ['Is the Nikah Nama a legal document in Pakistan?', 'Yes. It is the prescribed form under the Muslim Family Laws Ordinance 1961 and its rules, and it is the primary record of the marriage. Courts rely on its entries in disputes about mahr, maintenance and dissolution.'],
      ['What is the difference between the Nikah Nama and the NADRA marriage certificate?', 'The Nikah Nama is the contract signed at the ceremony and kept by the Nikah Registrar. The computerised marriage registration certificate is issued later by the Union Council through NADRA’s system, in English, and is the document most offices and embassies ask for first.'],
      ['Is there an English Nikah Nama?', 'Many printed Nikah Namas carry English headings alongside Urdu, but entries are usually handwritten in Urdu. For use abroad, people normally rely on the NADRA certificate, which is in English, or on a certified translation of the Nikah Nama.'],
      ['Can conditions be added after the Nikah?', 'The Nikah Nama records what was agreed at the time of the contract. Later agreements between spouses can be written up separately, but they are not inserted into the registered Nikah Nama.'],
      ['How many columns does the Nikah Nama have?', 'The standard Pakistani form has 25 numbered columns, followed by the signatures of the parties, wakeels, witnesses and the Nikah Registrar.'],
    ],
    ctaLine: 'Want your Nikah Nama checked before or after the ceremony? Send it to us on WhatsApp.',
    official: [OFF.mflo, OFF.nadra, OFF.pcmra],
  },

  // ───────────────────────── NADRA ─────────────────────────
  {
    path: '/nikah/marriage-contract/official-record',
    short: 'From Nikah to Official Record',
    blurb: 'How a handwritten Nikah Nama enters the Union Council and NADRA record, and how errors are fixed.',
    crumbs: [hubCrumb, namaCrumb],
    title: 'From Nikah to Official Record: Union Council and NADRA Entry | Nikah House',
    description: 'How a registered Nikah Nama moves from the Nikah Registrar to the Union Council and NADRA’s record, which document each office uses, and how common errors are corrected.',
    eyebrow: 'Marriage contract · Official record',
    h1: 'How a Nikah Enters the Official Record in Pakistan',
    intro: 'People often say "NADRA Nikah Nama" or "computerised Nikah Nama" when they mean the marriage registration certificate issued through NADRA’s system. This guide explains how the handwritten record becomes a computerised certificate, which document each office expects, and what to do when details are wrong.',
    image: ['mehndi-hands-nikah-nama', 'Bride completing the Nikah Nama before registration'],
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['The Nikah Nama', 'The contract signed at the ceremony and entered in the Nikah Registrar’s register'],
        ['The certificate', 'A computerised marriage registration certificate issued by the Union Council through NADRA’s system, in English'],
        ['In person', 'NADRA steps such as updating marital status on a CNIC need the person present for biometric verification'],
      ] },
      { t: 'steps', k: 'The chain of records', h: 'How a Nikah Becomes a Computerised Record', items: [
        ['Nikah and Nikah Nama', 'The [Nikah Registrar](/nikah/nikah-registrar) completes the Nikah Nama and enters it in his register.'],
        ['Copy to the Union Council', 'The Registrar sends the Union Council its copy, as the rules under the 1961 Ordinance require.'],
        ['Entry into NADRA’s system', 'The Union Council secretary enters the marriage into NADRA’s civil registration system.'],
        ['Certificate issued', 'The Union Council prints the computerised marriage registration certificate for the spouses.'],
      ] },
      { t: 'table', k: 'Which document for which office', h: 'Nikah Nama, Certificate and CNIC Record Compared', head: ['Document', 'Issued by', 'Language', 'Usually needed for'], rows: [
        ['Nikah Nama (copy)', 'Nikah Registrar', 'Urdu, often with English headings', 'Mahr and conditions; courts; correcting later records'],
        ['Computerised marriage registration certificate', 'Union Council, through NADRA’s system', 'English', 'Passports, visas, embassies, family registration'],
        ['Family registration and CNIC marital status', 'NADRA', 'English and Urdu', 'Showing the spouse in NADRA’s records; requires biometrics in person'],
        ['Attested or apostilled certificate', 'Ministry of Foreign Affairs', 'English', 'Use in another country, as the receiving authority requires'],
      ] },
      { t: 'list', k: 'Errors', h: 'Common Problems and How They Are Fixed', intro: 'Most problems come from a mismatch between the Nikah Nama and identity documents. Correction is made at the level where the error happened.', items: [
        'Name spelt differently from the CNIC or passport: corrected through the Registrar and Union Council, with supporting documents.',
        'Wrong date of birth or date of marriage: the Union Council checks the register; some cases need a court order.',
        'Marriage not yet entered in NADRA’s system: the Registrar’s copy must first reach the Union Council.',
        'Registrar retired or not traceable: the Union Council usually holds the deposited register; see [duplicate Nikah Nama](/nikah/marriage-contract/certified-copy).',
        'Nikah held abroad: registration follows the country where it took place, and Pakistani records are updated separately.',
      ] },
      { t: 'prose', k: 'Checking a record', h: 'Checking Whether a Nikah Is Registered', p: [
        'Many people want to confirm that their Nikah has entered the official system before they apply for a passport, visa or family registration. The reliable route is the Union Council that issued the certificate, or NADRA itself. Our sister site has a step-by-step page on [checking a NADRA marriage certificate](https://pakistanmarriage.com.pk/nadra-marriage-certificate/).',
        'For use abroad, the certificate is normally attested or apostilled by the Ministry of Foreign Affairs. Pakistan joined the Hague Apostille Convention, so for countries that are also parties an apostille can replace embassy legalisation. Some receiving authorities still ask for a translation of the Nikah Nama itself; our [English Nikah Nama guide](/nikah/marriage-contract/translation-for-overseas-use) covers that step.',
      ] },
    ],
    faqHeading: 'NADRA Nikah Nama: Common Questions',
    faqs: [
      ['Is the computerised Nikah Nama the same as the NADRA marriage certificate?', 'In everyday speech, yes. What people call a computerised or NADRA Nikah Nama is usually the marriage registration certificate issued by the Union Council through NADRA’s system. The handwritten Nikah Nama remains the underlying record.'],
      ['Can I get the NADRA marriage certificate without going in person?', 'Practice varies by Union Council, and some steps can be handled through an authorised representative. NADRA steps such as updating marital status on a CNIC or family registration require the person to attend for biometric verification. We do not promise any shortcut around that requirement.'],
      ['Why does my certificate show a different spelling?', 'The certificate is typed from the Nikah Nama. If the Nikah Nama used a different spelling from the CNIC, the certificate will repeat it. The fix starts with the Registrar and Union Council.'],
      ['Is the NADRA certificate accepted abroad?', 'It is the document most foreign authorities ask for first, usually after attestation or an apostille from the Ministry of Foreign Affairs. Each country sets its own rules, so check with the receiving authority.'],
      ['Do you charge for helping with the certificate?', 'Our firm’s fees depend on the work involved and are confirmed on WhatsApp before we start. Official charges are paid separately to the relevant office.'],
    ],
    ctaLine: 'Need your Nikah entered, corrected or certified for use abroad? Message us with your Union Council details.',
    official: [OFF.nadra, OFF.mflo, OFF.mofa],
  },

  // ───────────────────────── English ─────────────────────────
  {
    path: '/nikah/marriage-contract/translation-for-overseas-use',
    short: 'Translation for Overseas Use',
    blurb: 'What embassies and overseas authorities accept in English, and how translation and apostille fit together.',
    crumbs: [hubCrumb, namaCrumb],
    title: 'Marriage Contract Translation, Attestation and Apostille for Overseas Use | Nikah House',
    description: 'Is there an English Nikah Nama? What overseas authorities usually accept, how certified translation, MOFA attestation and apostille fit together, and how to avoid name mismatches.',
    eyebrow: 'Marriage contract · Overseas use',
    h1: 'Translating and Authenticating a Pakistani Marriage Contract for Use Abroad',
    intro: 'Couples who need their marriage recognised abroad often ask for an "English Nikah Nama". In most of Pakistan there is no separate English form. What overseas authorities usually accept is the NADRA certificate, which is already in English, a certified translation of the Nikah Nama, or both, attested or apostilled as required.',
    image: ['bride-signing-nikah-nama', 'Bride signing the Nikah Nama'],
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['Already in English', 'The computerised marriage registration certificate issued through NADRA’s system'],
        ['Needs translation', 'The handwritten Urdu entries of the Nikah Nama, when an authority asks for the full contract'],
        ['Authentication', 'Attestation or an apostille by the Ministry of Foreign Affairs, depending on the receiving country'],
      ] },
      { t: 'prose', k: 'The documents', h: 'What “English Nikah Nama” Usually Means', p: [
        'The printed [Nikah Nama](/nikah/marriage-contract) often has English headings, but the Registrar writes the entries in Urdu. When a visa office, embassy or foreign registry asks for an English marriage document, they usually mean one of three things: the [NADRA marriage certificate](/nikah/marriage-contract/official-record), a full certified translation of the Nikah Nama (needed where mahr, conditions or wakeels matter), or an authenticated copy of either.',
        'Translation should be complete and literal, including stamps and marginal notes, with the translator’s details and a statement that the translation is accurate. Names must be transliterated exactly as they appear in each person’s passport; "Muhammad" and "Mohammad" are different names to a computer system.',
      ] },
      { t: 'table', k: 'By destination', h: 'What Overseas Authorities Commonly Ask For', intro: 'Requirements change and depend on the purpose. Always confirm with the receiving authority; this table is a general guide only.', head: ['Destination', 'Usually expected', 'Notes'], rows: [
        ['United Kingdom', 'Marriage certificate with a full English translation that meets the authority’s rules', 'A religious-only Nikah held in England and Wales raises separate recognition questions; see [GOV.UK](https://www.gov.uk/marriages-civil-partnerships)'],
        ['United States and Canada', 'Certified English translation of every foreign-language document', 'Immigration authorities set their own translation and evidence rules'],
        ['Gulf states', 'Attested certificate, often with an Arabic translation', 'Embassy or consular steps may apply; see the [UAE Government Portal](https://u.ae/en)'],
        ['European countries', 'Apostilled certificate and a sworn translation into the local language', 'Each country decides whose translation it accepts'],
        ['Australia', 'Certificate with an accredited English translation where needed', 'Used mainly for immigration and civil records'],
      ] },
      { t: 'steps', k: 'Order of steps', h: 'Preparing a Nikah Nama for Use Abroad', items: [
        ['Register first', 'Make sure the Nikah is registered and entered at the Union Council.'],
        ['Get the certificate', 'Obtain the computerised marriage registration certificate.'],
        ['Translate', 'Have the Nikah Nama translated if the authority wants the full contract.'],
        ['Authenticate', 'Ministry of Foreign Affairs attestation, or an apostille for Apostille Convention countries ([HCCH](https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille)).'],
      ] },
      { t: 'note', h: 'Should Mahr Be Converted Into Another Currency?', p: ['No. The translation should state the mahr exactly as written, for example in Pakistani rupees or a stated weight of gold. Conversions belong in a separate note, if the authority wants one, so that the translation stays faithful to the contract.'] },
    ],
    faqHeading: 'English Nikah Nama: Common Questions',
    faqs: [
      ['Can I get my Nikah Nama issued in English?', 'In most provinces the form itself is not issued in a separate English version. The NADRA marriage registration certificate is in English, and a certified translation can be made of the Nikah Nama.'],
      ['Who can translate a Nikah Nama?', 'That depends on the receiving country. Some accept any competent translator who signs a statement of accuracy; others want a sworn, accredited or certified translator. Check before you order the translation.'],
      ['What is the difference between attestation and an apostille?', 'Attestation is a chain of signatures confirming a document, ending with the foreign embassy. An apostille is a single certificate under the Hague Apostille Convention that replaces that chain between member countries. Pakistan’s Ministry of Foreign Affairs handles both.'],
      ['My name is spelt differently in my passport. What should the translation show?', 'The translation should reproduce the Nikah Nama faithfully. If the Nikah Nama spelling differs from your passport, correct the record first or explain the difference with supporting documents, otherwise the authority may question it.'],
      ['Can you arrange the translation and attestation?', 'Yes, we can coordinate the documents. Our fees depend on the destination and documents and are confirmed on WhatsApp; official charges are separate.'],
    ],
    ctaLine: 'Need your Nikah Nama ready for a visa, embassy or foreign registry? Tell us the country.',
    official: [OFF.mofa, OFF.nadra, OFF.ukMarriage, OFF.uae],
  },

  // ───────────────────────── Duplicate ─────────────────────────
  {
    path: '/nikah/marriage-contract/certified-copy',
    short: 'Lost Contract: Certified Copy',
    blurb: 'Lost or damaged Nikah Nama? Where the record is kept and how a certified copy is obtained.',
    crumbs: [hubCrumb, namaCrumb],
    title: 'Lost Marriage Contract? Getting a Certified Copy in Pakistan | Nikah House',
    description: 'Lost or damaged Nikah Nama? Where the original record is kept, how to get a certified copy from the Nikah Registrar or Union Council, and what to do if no record can be found.',
    eyebrow: 'Marriage contract · Copies',
    h1: 'Lost Marriage Contract: Getting a Certified Copy of the Record',
    intro: 'A "duplicate Nikah Nama" is a certified copy of a marriage record that already exists. It is not a new document. This guide explains where the original is kept, who can issue a certified copy, and what options remain when the record cannot be traced.',
    image: ['online-shadi-service-office', 'Nikah House office reviewing marriage records'],
    team: ['mohsin', 'zaheer'],
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['Where the original is', 'In the Nikah Registrar’s bound register, with a copy at the Union Council'],
        ['Who issues a copy', 'The Nikah Registrar, or the Union Council where the register has been deposited'],
        ['What we never do', 'Create, back-date or alter a record. A duplicate is only a copy of an existing entry'],
      ] },
      { t: 'prose', k: 'Where records live', h: 'Where Your Nikah Nama Is Kept', p: [
        'Under the rules made under the Muslim Family Laws Ordinance 1961, the [Nikah Registrar](/nikah/nikah-registrar) records each marriage in a bound register, gives copies to the spouses and sends a copy to the Union Council. When a register is complete, or the Registrar stops working, it is deposited with the Union Council. In most areas the marriage has also been entered into NADRA’s system and a [computerised certificate](/nikah/marriage-contract/official-record) can be printed again.',
        'So there are usually three places to look: the Registrar, the Union Council and NADRA’s record. The rules allow a certified copy to be issued on payment of the prescribed fee, which is set locally.',
      ] },
      { t: 'steps', k: 'Process', h: 'How a Certified Copy Is Obtained', items: [
        ['Identify the record', 'Find the Union Council, the Registrar’s name and the date of the Nikah, from an old photocopy, photographs or family members.'],
        ['Ask the Registrar', 'Request a certified copy of the entry from his register.'],
        ['Ask the Union Council', 'If the Registrar is not traceable, the Union Council searches its copy or the deposited register.'],
        ['Reprint the certificate', 'Where the marriage is in NADRA’s system, the Union Council can issue the computerised certificate again.'],
      ] },
      { t: 'list', k: 'What to bring', h: 'Information That Speeds Up the Search', items: [
        'CNIC, NICOP or passport copies of both spouses',
        'Any old photocopy or photograph of the Nikah Nama',
        'The date and place of the Nikah and the Union Council area',
        'The Registrar’s or Nikah Khawan’s name, if known',
        'An authority letter or power of attorney if a representative applies for you',
      ] },
      { t: 'note', h: 'If No Record Can Be Found', p: ['Sometimes a Nikah was performed but never registered, or the register was lost. In that situation a lawyer reviews the evidence, such as witnesses and photographs, and the options, which may include registration with supporting evidence or a court declaration. The answer depends on the facts and the province, so take advice before acting. Overseas Pakistanis can usually act through a representative holding a power of attorney attested as the authority requires.'] },
    ],
    faqHeading: 'Duplicate Nikah Nama: Common Questions',
    faqs: [
      ['Is a duplicate Nikah Nama valid?', 'A certified copy issued by the Nikah Registrar or Union Council from the original register is a valid copy of the record. It carries the same entries as the original.'],
      ['The Nikah Registrar has died. Can I still get a copy?', 'Usually yes. Registers are meant to be deposited with the Union Council, which can search its records and issue a copy, or reprint the computerised certificate if the marriage is in NADRA’s system.'],
      ['Can someone else collect the copy for me?', 'Many offices accept a representative with an authority letter or power of attorney and copies of the spouses’ identity documents. Practice varies, so we confirm the local requirement first.'],
      ['Can you make a new Nikah Nama if mine is lost?', 'No. We help obtain a certified copy of the existing record. Where no record exists, we explain the lawful options; we never create or back-date a Nikah Nama.'],
      ['What are your fees for this?', 'Our firm’s fees depend on how much searching is involved and are confirmed on WhatsApp before we start. Official copy charges are paid separately.'],
    ],
    ctaLine: 'Lost your Nikah Nama? Send us the place and date of the Nikah and we will tell you where to start.',
    official: [OFF.mflo, OFF.nadra, OFF.mofa],
  },

  // ───────────────────────── Registrar ─────────────────────────
  {
    path: '/nikah/nikah-registrar',
    short: 'Nikah Registrar: Role and Licensing',
    blurb: 'Who conducts the Nikah, who registers it under the MFLO 1961, and how to find a licensed Registrar.',
    crumbs: [hubCrumb],
    title: 'Nikah Registrar: Role, Licensing and How to Find One | Nikah House',
    description: 'The difference between a Nikah Khawan and a Nikah Registrar, the Registrar’s duties under section 5 of the MFLO 1961, how to find a licensed Registrar near you, and the role abroad.',
    eyebrow: 'Nikah Guide · Who does what',
    h1: 'The Nikah Registrar: Role, Licensing and the Officiant’s Part',
    intro: 'The Nikah Khawan conducts the ceremony; the Nikah Registrar records it in law. In Pakistan they are often the same person, but the roles are different, and the difference matters when something goes wrong. This guide explains both roles, the Registrar’s legal duties and how to find a licensed Registrar.',
    image: ['nikah-khawan-complete-services-banner', 'Nikah Khawan and Nikah Registrar services'],
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['Nikah Khawan', 'Conducts the Nikah: khutbah, consent, offer and acceptance and dua. Also called imam, qazi or maulvi'],
        ['Nikah Registrar', 'Licensed by the Union Council under section 5 of the 1961 Ordinance to register marriages'],
        ['Often one person', 'Many Registrars also conduct the ceremony, but a mosque imam is not automatically a Registrar'],
      ] },
      { t: 'prose', k: 'The law in Pakistan', h: 'The Nikah Registrar Under the Muslim Family Laws Ordinance', p: [
        'Section 5 of the [Muslim Family Laws Ordinance 1961](https://pakistancode.gov.pk/pdffiles/administratordf5df7bd70945d88e28f6a85c1a9ef6b.pdf) requires every marriage solemnised under Muslim law to be registered. The Union Council grants licences to Nikah Registrars for this purpose. Where someone other than the Registrar solemnises the Nikah, that person must report it to the Registrar so that it is registered. Failing to register is an offence under the Ordinance.',
        'The rules require the Registrar to use the prescribed [Nikah Nama](/nikah/marriage-contract), keep a bound register, give copies to the parties and send a copy to the Union Council. Local government structures differ by province: in Sindh, urban areas have Union Committees and rural areas Union Councils; Punjab and Islamabad Capital Territory have their own local government bodies. The Registrar’s licence is tied to a particular area.',
      ] },
      { t: 'table', k: 'Roles', h: 'Everyone With a Role in a Nikah', head: ['Role', 'Islamic function', 'Legal function in Pakistan'], rows: [
        ['Nikah Khawan (imam, qazi)', 'Leads the khutbah and the offer and acceptance', 'Must report the Nikah to the Registrar if he is not one himself'],
        ['Nikah Registrar', 'Often also the Nikah Khawan', 'Completes and registers the Nikah Nama; keeps the register'],
        ['Wakeel', 'Conveys the consent of the bride or groom', 'Named in columns 7 to 10 of the Nikah Nama'],
        ['Witnesses', 'Hear the offer and acceptance', 'Named in column 11 and sign the Nikah Nama'],
        ['Union Council', 'None', 'Licenses Registrars, keeps copies, issues the computerised certificate'],
      ] },
      { t: 'list', k: 'Finding a Registrar', h: 'How to Find a Genuine Nikah Registrar Near You', intro: 'Searches for "Nikah Registrar near me" return many names. These checks help you choose a licensed one.', items: [
        'Ask the Union Council for the area of the Nikah which Registrars it has licensed.',
        'Ask the Registrar to show his licence and the area it covers.',
        'Check that he uses the official printed Nikah Nama with a serial number, not a photocopy.',
        'Make sure every column is filled in, and read columns 13 to 19 before signing.',
        'Collect your copies on the day and ask when the Union Council copy will be sent.',
        'Ask how the [computerised NADRA certificate](/nikah/marriage-contract/official-record) will be obtained.',
      ] },
      { t: 'qa', k: 'Imam for Nikah', h: 'Booking an Imam or Nikah Khawan: What to Ask', items: [
        ['Which school of thought does he follow?', 'Families usually want the Nikah conducted according to their own school, for example Hanafi, Shafi‘i or Ja‘fari. Ask in advance.'],
        ['Which languages will he use?', 'The khutbah is usually in Arabic. Ask whether he will explain the offer, acceptance and mahr in Urdu, English or the family’s language so the bride and groom understand.'],
        ['Is he also a licensed Registrar?', 'If not, confirm who will register the Nikah and when.'],
        ['Can he conduct a Nikah with a party abroad?', 'If one party is overseas, read our guide on [Nikah on phone and virtual Nikah](/nikah/nikah-on-phone-virtual-nikah) first, because the method matters.'],
      ] },
      { t: 'prose', k: 'Outside Pakistan', h: 'The Officiant and the Registrar in Other Countries', p: [
        'The split between religious officiant and legal registration exists everywhere, but it looks different. In Egypt a ma’zoun, a state-authorised marriage official, records Muslim marriages. In Malaysia and Indonesia, state religious authorities register the akad nikah. In the UK, an imam conducts the Nikah, while legal marriage requires the civil formalities described on [GOV.UK](https://www.gov.uk/marriages-civil-partnerships). In the UAE, Muslim marriages are registered through the courts or authorised officials. When a Nikah is held in Pakistan for a couple living abroad, the Pakistani Registrar handles the Pakistani record, and the receiving country decides recognition.',
        'We arrange a Nikah Khawan and registration in [Karachi](/online-nikah/karachi), [Lahore](/online-nikah/lahore), [Islamabad](/online-nikah/islamabad), [Rawalpindi](/online-nikah/rawalpindi), [Faisalabad](/online-nikah/faisalabad) and [Hyderabad](/online-nikah/hyderabad).',
      ] },
    ],
    faqHeading: 'Nikah Registrar and Nikah Khawan: Common Questions',
    faqs: [
      ['Is a Nikah Khawan the same as a Nikah Registrar?', 'Not necessarily. The Nikah Khawan conducts the ceremony; the Nikah Registrar is licensed by the Union Council to register it. One person often does both, but you should confirm that your Nikah Khawan holds a Registrar’s licence or that a licensed Registrar will register the Nikah.'],
      ['Can any Muslim conduct a Nikah?', 'In Islamic terms, yes, any Muslim who knows the procedure can conduct it. In Pakistan the Nikah must still be registered by a licensed Nikah Registrar.'],
      ['What if the Registrar does not register our Nikah?', 'Ask the Union Council whether it has received the copy. Failing to register is an offence under the 1961 Ordinance, and a lawyer can help you have the record regularised.'],
      ['Which Registrar should register our Nikah?', 'Usually a Registrar licensed for the area where the Nikah takes place. Local practice differs, so confirm with the Union Council.'],
      ['Do you provide a Nikah Khawan?', 'Yes. We arrange a Nikah Khawan and registration in the main cities of Pakistan, and coordinate Nikahs where one party is abroad. Message us on WhatsApp with the city and date.'],
    ],
    ctaLine: 'Need a Nikah Khawan and a licensed Registrar? Tell us your city and preferred date.',
    official: [OFF.mflo, OFF.nadra, OFF.ukMarriage, OFF.uae],
  },

  // ───────────────────────── Phone / virtual ─────────────────────────
  {
    path: '/nikah/nikah-on-phone-virtual-nikah',
    short: 'Nikah on Phone and Virtual Nikah',
    blurb: 'Phone, video and proxy (wakeel) Nikah: what scholars say and how such a Nikah is registered.',
    crumbs: [hubCrumb],
    title: 'Nikah on Phone and Virtual Nikah: Islamic View and Registration | Nikah House',
    description: 'Is a Nikah on phone or video valid? Scholarly positions, the wakeel (proxy) route most scholars accept, how a proxy Nikah appears on the Nikah Nama, and registration in Pakistan and abroad.',
    eyebrow: 'Nikah Guide · Distance',
    h1: 'Nikah on Phone and Virtual Nikah: What Scholars and the Law Say',
    intro: 'When the bride and groom are in different cities or countries, families ask whether the Nikah can be done by phone or video call. Scholars differ on a direct phone or video Nikah, and most accept a Nikah through a wakeel (proxy). This guide sets out the positions, the proxy method, and how such a Nikah is registered.',
    image: ['online-nikah-ceremony-video-link', 'A Nikah conducted with a party joining by video link'],
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['Direct phone or video Nikah', 'Scholars differ; many South Asian scholars do not accept a direct phone Nikah'],
        ['Through a wakeel', 'Widely accepted: the absent party appoints a proxy who accepts in the gathering before witnesses'],
        ['Registration', 'In Pakistan, the wakeels and witnesses are recorded on the Nikah Nama and the Nikah is registered normally'],
      ] },
      { t: 'prose', k: 'The Islamic question', h: 'Why a Phone Nikah Is Debated', p: [
        'The debate turns on two conditions of the [Nikah](/nikah): that offer and acceptance happen in one sitting (ittihad al-majlis), and that the witnesses hear both. With a phone call, the witnesses sit with one party and hear the other only through a device. In 1990 the International Islamic Fiqh Academy of the OIC, in its resolution on contracts made through modern means of communication, expressly excluded marriage from the contracts it permitted by instant communication, because of the witnessing requirement.',
        'Many South Asian Hanafi scholars therefore hold that a direct phone Nikah is not valid. Some contemporary scholars accept a live video Nikah where the witnesses can see and hear both parties clearly and identify them. Because positions differ, families should follow a qualified mufti of their own school, and most choose the proxy method below, which avoids the question.',
      ] },
      { t: 'table', k: 'Methods compared', h: 'Phone, Video and Proxy Nikah Compared', intro: 'A summary of common positions, not a ruling. Consult a qualified mufti about your own case.', head: ['Method', 'Common scholarly view', 'Practical point'], rows: [
        ['Direct phone call', 'Not accepted by many scholars, especially in South Asia', 'Witnesses cannot see the absent party'],
        ['Direct live video', 'Accepted by some contemporary scholars, disputed by others', 'Identity and clear hearing by the witnesses are essential'],
        ['Through a wakeel (tawkeel)', 'Widely accepted across the schools', 'The absent party appoints the wakeel; the wakeel accepts in the gathering'],
        ['Written proposal read to witnesses', 'Accepted in Hanafi law when the letter is read out and accepted before witnesses', 'Rarely used today; needs careful handling'],
      ] },
      { t: 'steps', k: 'The proxy method', h: 'How a Nikah Through a Wakeel Works', items: [
        ['Appoint the wakeel', 'The absent groom or bride appoints a trusted adult as wakeel, by phone or in writing, in front of two witnesses.'],
        ['Hold the gathering', 'The wakeel attends the Nikah with the other party and the witnesses.'],
        ['Offer and acceptance', 'The wakeel accepts (or offers) on behalf of the absent party, in the same sitting, before the witnesses.'],
        ['Record and register', 'The wakeel and the witnesses to his appointment are entered in columns 7 to 10 of the [Nikah Nama](/nikah/marriage-contract).'],
      ] },
      { t: 'prose', k: 'Precedent', h: 'A Proxy Nikah in the Sunnah', p: [
        'Marriage by proxy has a long precedent. The Prophet’s ﷺ marriage to Umm Habibah (may Allah be pleased with her) was contracted while she was in Abyssinia, with the Negus arranging it and paying her mahr on the Prophet’s behalf ([Sunan Abi Dawud 2107](https://sunnah.com/abudawud:2107)). Scholars cite it, among other evidence, for the validity of appointing a representative for Nikah.',
      ] },
      { t: 'prose', k: 'The law', h: 'Registering a Phone, Video or Proxy Nikah', p: [
        'In Pakistan, what makes the Nikah official is registration under section 5 of the Muslim Family Laws Ordinance 1961. A proxy Nikah is registered like any other: the Registrar records the wakeel and the witnesses to the wakeel’s appointment, and keeps a copy of the written authority. The absent party’s CNIC, NICOP or passport details must match exactly. Some later NADRA steps, such as updating marital status, require the person to attend in person for biometrics.',
        'Other countries take their own view. United States immigration law, for example, does not treat a marriage where the parties were not physically present together as a marriage for immigration purposes unless it was later consummated. UK and European authorities look at where the marriage was celebrated. Our service pages for [Online Nikah in Pakistan](/online-nikah/pakistan), the [United Kingdom](/online-nikah/united-kingdom), the [United States](/online-nikah/united-states) and the [UAE and Middle East](/online-nikah/uae-middle-east) explain the practical steps for each.',
      ] },
    ],
    faqHeading: 'Nikah on Phone: Common Questions',
    faqs: [
      ['Is a Nikah on phone valid in Islam?', 'Scholars differ. Many, particularly South Asian Hanafi scholars, do not accept a direct phone Nikah because the witnesses cannot properly witness both parties in one sitting. A Nikah in which the absent party appoints a wakeel who accepts in the gathering is widely accepted. Consult a qualified mufti for your case.'],
      ['Is a virtual Nikah on Zoom or WhatsApp video valid?', 'Some contemporary scholars accept a live video Nikah where the witnesses can see, hear and identify both parties; others do not. Many families therefore use a wakeel even when a video link is available, and use the video so the absent party can watch.'],
      ['Who can be a wakeel for Nikah?', 'Usually any adult, sane Muslim the absent party trusts, often a father, brother or close relative. The appointment should be made clearly in front of two witnesses, and preferably in writing.'],
      ['Can a phone or proxy Nikah be registered in Pakistan?', 'A Nikah through a wakeel is registered in the normal way, with the wakeel and the witnesses to his appointment entered on the Nikah Nama. The Registrar will want identity details for the absent party and a copy of the authority.'],
      ['Is there a fatwa on online Nikah?', 'Fatwa bodies and scholars have issued different answers. The International Islamic Fiqh Academy of the OIC excluded marriage from contracts that may be concluded by instant communication, and many South Asian Hanafi fatwas say a direct phone Nikah is not valid, while accepting a Nikah through a wakeel. Some contemporary scholars accept a live video Nikah with proper witnessing. We do not issue fatwas; ask a qualified mufti of your own school about your case.'],
      ['Can an online Nikah be free?', 'In Islamic terms no payment is needed for a Nikah to be valid, apart from the mahr owed to the wife, and anyone who knows the procedure may conduct it. Registration, certified copies and any professional help carry their own charges. Be careful with services that skip registration to look free.'],
      ['What happens if an online Nikah is not registered?', 'In Pakistan, section 5 of the Muslim Family Laws Ordinance 1961 requires registration and makes non-registration an offence. Without registration there is no Nikah Nama in the official register, no Union Council or NADRA record, and no computerised certificate, which makes it hard to prove the marriage for a CNIC update, passport, inheritance, maintenance or a spouse visa.'],
      ['How do I check whether my Nikah is registered by CNIC?', 'Ask the Union Council that holds the record, or check through NADRA, which keeps the computerised record once the Union Council has entered it. If the Nikah was never registered, no record will appear; the Registrar or a lawyer can then advise on regularising it.'],
      ['We live abroad. How do we appoint a wakeel or representative?', 'The absent party can appoint a wakeel for the Nikah itself in front of two witnesses. For paperwork in Pakistan, such as collecting copies or applying at the Union Council, offices often want a power of attorney signed before the Pakistani embassy or consulate, or notarised and then attested as the Ministry of Foreign Affairs requires. Foreign immigration authorities may look closely at proxy marriages, so take advice in the destination country.'],
      ['Will a proxy Nikah be accepted for a spouse visa?', 'That depends on the country. Some immigration systems have specific rules on marriages where the parties were not together, so take advice in the destination country before relying on a proxy Nikah for a visa.'],
    ],
    ctaLine: 'One of you abroad? Tell us both locations and we will explain the proxy route and registration.',
    official: [OFF.mflo, OFF.nadra, OFF.mofa, OFF.ukMarriage],
  },

  // ───────────────────────── Second Nikah ─────────────────────────
  {
    path: '/nikah/second-nikah',
    short: 'Second Nikah: Islamic and Legal Rules',
    blurb: 'Polygyny in Islam, section 6 of the MFLO 1961, the Arbitration Council and the first wife’s rights.',
    crumbs: [hubCrumb],
    title: 'Second Nikah (Second Marriage): Islamic Position and Pakistani Law | Nikah House',
    description: 'Second Nikah or second marriage explained: the Quranic condition of justice, section 6 of the Muslim Family Laws Ordinance 1961, Arbitration Council permission, the first wife’s rights, and the position abroad.',
    eyebrow: 'Nikah Guide · Second marriage',
    h1: 'Second Nikah: Islamic Rules and the Law in Pakistan',
    intro: 'A second Nikah, or second marriage, is permitted in Islam: Islam allows a man to have more than one wife subject to strict conditions, and Pakistani law adds a procedure: a married man needs prior written permission from the Arbitration Council before a further Nikah. This guide sets out the Islamic position, section 6 of the Muslim Family Laws Ordinance 1961 as it stands, and the rights of the existing wife.',
    image: ['signing-nikah-nama-close-up', 'Nikah Nama being signed'],
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['Islamic position', 'Permitted up to four wives, on the condition of justice between them (Quran 4:3)'],
        ['Pakistani law', 'Prior written permission of the Arbitration Council under section 6 of the 1961 Ordinance'],
        ['Without permission', 'The whole mahr of existing wives becomes payable at once, with criminal liability on complaint'],
      ] },
      { t: 'prose', k: 'Islamic position', h: 'What the Quran and Scholars Say', p: [
        'The Quran permits a man to marry up to four wives and immediately attaches a condition: "but if you fear that you will not be just, then marry only one" ([Quran 4:3](https://quran.com/4/3)). Another verse says that perfect fairness between wives, in the heart, is beyond human ability (Quran 4:129). Mainstream scholars across the schools read these verses together: a second marriage is permitted, not required, and the husband must be fair in maintenance, housing and time.',
        'A wife may protect her position in the contract. The Hanbali school in particular enforces a condition in the Nikah that the husband will not take another wife, giving the wife the right to end the marriage if he does; other schools treat such conditions differently. In Pakistan such terms are written into columns 17 and 18 of the [Nikah Nama](/nikah/marriage-contract).',
      ] },
      { t: 'prose', k: 'The law in Pakistan', h: 'Section 6 of the Muslim Family Laws Ordinance 1961', p: [
        'Section 6 provides that no man, during the subsistence of an existing marriage, shall contract another marriage except with the previous permission in writing of the Arbitration Council, and that a marriage contracted without that permission shall not be registered under the Ordinance. The application goes to the Chairman of the Union Council, with the prescribed fee, and must state the reasons for the proposed marriage and whether the consent of the existing wife or wives has been obtained.',
        'The Chairman asks the applicant and each existing wife to nominate a representative, and the Arbitration Council so formed may grant permission if it is satisfied that the proposed marriage is necessary and just, subject to any conditions it sets. A man who marries without permission must pay the entire mahr, prompt and deferred, due to his existing wife or wives immediately, and on complaint is liable to imprisonment, a fine, or both. Pakistani courts have generally treated the further marriage itself as valid, with the consequences being financial and penal.',
        'The existing wife has her own remedy. Under section 2(ii-a) of the Dissolution of Muslim Marriages Act 1939, she may seek dissolution of her marriage if her husband has taken an additional wife in contravention of the 1961 Ordinance. Columns 21 and 22 of the Nikah Nama ask whether the groom has an existing wife and for the number and date of the Arbitration Council’s permission.',
      ] },
      { t: 'note', h: 'The Council of Islamic Ideology’s View', p: ['The [Council of Islamic Ideology](https://cii.gov.pk/), which advises Pakistan’s Parliament on Islamic law, has in past recommendations questioned the requirement of the existing wife’s consent for a further marriage. Its recommendations are advisory. Section 6 remains in force and is applied by Union Councils and courts.'] },
      { t: 'steps', k: 'Procedure', h: 'Applying for Arbitration Council Permission', items: [
        ['Application', 'Written application to the Union Council Chairman, stating reasons and whether the existing wife consents.'],
        ['Representatives', 'The applicant and each existing wife nominate a representative.'],
        ['Hearing', 'The Arbitration Council hears both sides and considers whether the marriage is necessary and just.'],
        ['Decision', 'Permission is granted, with or without conditions, or refused. Its number and date go in columns 21 and 22.'],
      ] },
      { t: 'prose', k: 'Outside Pakistan', h: 'Second Marriage in Other Countries', p: [
        'Rules differ widely. Some Muslim-majority countries require a court’s permission, some prohibit polygamy altogether, and many non-Muslim countries treat a second marriage while the first subsists as bigamy, a criminal offence. A Nikah held in Pakistan does not override the law of the country where a couple lives. Anyone living abroad should take local legal advice before a second Nikah; our pages for the [UK](/online-nikah/united-kingdom), [Europe](/online-nikah/europe) and [Canada](/online-nikah/canada) explain how recognition generally works.',
      ] },
    ],
    faqHeading: 'Second Nikah: Common Questions',
    faqs: [
      ['Is the first wife’s permission required for a second Nikah in Pakistan?', 'Section 6 of the Muslim Family Laws Ordinance 1961 requires the prior written permission of the Arbitration Council. The application must state whether the existing wife consents, and she nominates a representative to the Council. Her consent is a major factor, but the decision belongs to the Arbitration Council.'],
      ['Can a second Nikah be registered without Arbitration Council permission?', 'No. Section 6 says a marriage contracted without that permission shall not be registered under the Ordinance, and the Nikah Nama asks for the number and date of the permission.'],
      ['What can the first wife do if her husband marries without permission?', 'The whole of her mahr becomes payable immediately, she can file a complaint under section 6, and she may seek dissolution of her marriage under section 2(ii-a) of the Dissolution of Muslim Marriages Act 1939.'],
      ['Is a secret second Nikah valid?', 'Islamic validity depends on the conditions of Nikah, including witnesses. In Pakistan, a second marriage without Arbitration Council permission exposes the husband to the legal consequences of section 6. Consult a qualified mufti on the religious question and a lawyer on the legal one.'],
      ['Can you help with an Arbitration Council application?', 'Yes, we can explain the procedure and prepare the application. Our fees are confirmed on WhatsApp after we understand the facts.'],
    ],
    ctaLine: 'Considering a second Nikah, or affected by one? Speak to us in confidence on WhatsApp.',
    official: [OFF.mflo, OFF.cii],
  },

  // ───────────────────────── Simple / mosque ─────────────────────────
  {
    path: '/nikah/simple-nikah-mosque',
    short: 'Simple Nikah and Nikah in a Mosque',
    blurb: 'The Sunnah of a simple Nikah, mosque Nikah, the best day for Nikah, and simple Nikah at our Karachi office.',
    crumbs: [hubCrumb],
    title: 'Simple Nikah and Nikah in a Mosque: Sunnah and Procedure | Nikah House',
    description: 'The Sunnah of a simple Nikah, holding a Nikah in a mosque, the best day for Nikah in Islam, and a simple Nikah at our Karachi office with the wali present, from PKR 7,000.',
    eyebrow: 'Nikah Guide · Simple Nikah',
    h1: 'Simple Nikah and Nikah in a Mosque',
    intro: 'A Nikah needs only a few things: consent, offer and acceptance, witnesses, mahr and, for most families, the bride’s wali. This guide explains the Sunnah of keeping a Nikah simple, holding it in a mosque, the question of the best day, and how a simple Nikah works at our Karachi office.',
    image: ['nikah-khawan-karachi-banner', 'Nikah Khawan conducting a simple Nikah in Karachi'],
    team: ['mohsin', 'zaheer'],
    cta: 'WhatsApp: Book a Simple Nikah',
    sections: [
      { t: 'summary', k: 'In brief', items: [
        ['Sunnah', 'A simple, announced Nikah with a walimah afterwards'],
        ['In a mosque', 'Widely practised and permissible; registration still has to follow'],
        ['At our office', 'Families and the bride’s wali present; Nikah Khawan and MFLO registration arranged; fees from PKR 7,000'],
      ] },
      { t: 'prose', k: 'The Sunnah of simplicity', h: 'Why Simplicity Is Part of the Sunnah', p: [
        '‘Abd al-Rahman ibn ‘Awf, a wealthy companion, married with so little ceremony that the Prophet ﷺ learned of it afterwards, and told him to give a walimah "even if with one sheep" ([Sahih al-Bukhari 5167](https://sunnah.com/bukhari:5167)). In another narration, the Prophet ﷺ married a woman to a poor companion for the mahr of the Quran he knew (Sahih al-Bukhari 5135). A narration in Musnad Ahmad describes the most blessed marriage as the one with the least burden.',
        'The essentials of the [Nikah](/nikah) are the same for a simple Nikah as for a large one. What is optional is the expense: the venue, the number of guests and the customs that families add. A simple Nikah does not mean an unregistered one. In Pakistan the Nikah still has to be registered by a [Nikah Registrar](/nikah/nikah-registrar).',
      ] },
      { t: 'prose', k: 'In a mosque', h: 'Holding the Nikah in a Mosque', p: [
        'A narration in Jami‘ al-Tirmidhi (1089) encourages holding marriages in mosques; many hadith scholars grade its chain as weak, but Nikah in a mosque is permissible and widely practised, often after Friday or another congregational prayer so that the marriage is announced. Practical points: ask the mosque committee in advance, confirm whether women can attend and where they will sit, respect the mosque’s rules on photography, and confirm whether the imam is a licensed Registrar. If he is not, arrange a Registrar to register the Nikah.',
      ] },
      { t: 'prose', k: 'Timing', h: 'The Best Day for Nikah in Islam', p: [
        'No day or month is forbidden for Nikah. ‘A’ishah (may Allah be pleased with her) said that she was married and her marriage began in Shawwal, a month that some Arabs at the time considered unlucky, and that no wife was more fortunate than she (Sahih Muslim 1423). Mainstream scholars use this to reject the idea of unlucky months. Some prefer Friday because of its blessing; that is a preference, not a condition. The best day is one when the wali, witnesses and families can attend.',
      ] },
      { t: 'prose', k: 'At our office', h: 'Simple Nikah at Our Karachi Office', p: [
        'For families who want a simple Nikah without a hall, we hold the Nikah at our office at Munir Mobile Mall, Block 17, Gulistan-e-Johar, Karachi. Both families attend and the bride’s wali, usually her father, is present. We arrange the Nikah Khawan and the registration of the Nikah under the Muslim Family Laws Ordinance 1961 on the official [Nikah Nama](/nikah/marriage-contract).',
        'Our firm’s fee for a simple office Nikah is from PKR 7,000. It covers the Nikah and the registration of the Nikah Nama with the Nikah Registrar; Union Council and NADRA charges for the computerised marriage certificate are separate. The ceremony itself is short; we do not promise dates for later documents such as the NADRA certificate, which depend on the Union Council and NADRA.',
        'Because the wali and both families are present and take part, no affidavit is needed, and we do not require photographs or thumb impressions on photographs. The law does not require them for a Nikah of this kind.',
      ] },
      { t: 'table', k: 'Why the procedure differs', h: 'Office Nikah With the Wali Compared With Court Marriage or Online Nikah Without the Wali', intro: 'The Islamic and legal essentials are the same. What changes is the evidence we keep, because disputes usually arise when a wali later files cases claiming the bride did not consent.', head: ['Point', 'Simple Nikah at our office (wali present)', 'Court marriage or online Nikah without the wali'], rows: [
        ['Who is present', 'Bride, groom, both families, the bride’s wali and witnesses', 'The couple and witnesses; the wali is absent'],
        ['Evidence of consent', 'The wali and families witness consent directly', 'Extra written and photographic evidence is kept'],
        ['Affidavit', 'Not needed', 'An affidavit of free consent is prepared'],
        ['Photographs and thumb impressions', 'Not required by law, so not taken', 'Bride’s and groom’s photographs, with thumb impressions placed half on the photograph and half on the Nikah Nama to confirm consent'],
        ['Registration', 'Under the 1961 Ordinance, on the Nikah Nama', 'Under the 1961 Ordinance, on the Nikah Nama'],
      ] },
      { t: 'note', h: 'About These Safeguards', p: ['The extra safeguards in a [court marriage](/court-marriage/karachi) or an [online Nikah](/online-nikah/pakistan) without the wali are a record of free consent. They help if the bride’s family later disputes the marriage, but no document can guarantee how a court case will end. Both adults must consent freely, and both must meet the minimum-age law of the province.'] },
      { t: 'list', k: 'What to bring', h: 'Documents for a Simple Nikah', items: [
        'Original CNIC (or NICOP or passport) of the bride, groom, the bride’s wali and two adult witnesses',
        'For anyone married before: the divorce certificate, khula decree or death certificate of the former spouse',
        'For a married man: the Arbitration Council permission required for a [second Nikah](/nikah/second-nikah)',
        'The agreed mahr, and any special conditions you want written on the Nikah Nama',
      ] },
    ],
    faqHeading: 'Simple Nikah: Common Questions',
    faqs: [
      ['Is a simple Nikah valid?', 'Yes. A Nikah with consent, offer and acceptance, witnesses and mahr, and the wali where the family’s school requires it, is complete. Size and expense have no effect on validity. In Pakistan it must also be registered by a Nikah Registrar.'],
      ['What are your fees for a simple Nikah at your office?', 'Our firm’s fee for a simple Nikah at our Karachi office is from PKR 7,000. It covers the Nikah and the registration of the Nikah Nama with the Nikah Registrar. Union Council and NADRA charges for the computerised marriage certificate are separate, and you may also apply for that certificate yourself at the Union Council.'],
      ['Why is no affidavit needed for an office Nikah?', 'Because the bride’s wali and both families are present and take part, consent is witnessed directly. The law does not require an affidavit, photographs or thumb impressions for such a Nikah. We use those safeguards for court marriage or online Nikah without the wali, where disputes are more likely.'],
      ['Can we hold the Nikah in a mosque and still register it?', 'Yes. If the imam is a licensed Nikah Registrar he can register it; if not, a Registrar must register it. We can arrange registration for a mosque Nikah.'],
      ['Is Friday the best day for Nikah?', 'Some scholars prefer Friday, but no day or month is required or forbidden. Choose a day when the wali, witnesses and families can attend.'],
      ['Where is your Karachi office?', 'Munir Mobile Mall, Block 17, Gulistan-e-Johar, Karachi. Message us on WhatsApp to fix a time; we share directions when the appointment is confirmed.'],
    ],
    ctaLine: 'Planning a simple Nikah in Karachi with both families? Message us to fix a time.',
    official: [OFF.mflo, OFF.scmra, OFF.nadra],
  },
]

export const HUB = pages
export const hubPaths = pages.map(p => p.path)
const byPath = Object.fromEntries(pages.map(p => [p.path, { ...p, related: p.related || others(p.path) }]))
export function hubPage(path) { return byPath[path] || null }
export const nikahTopics = pages.filter(p => p.path.split('/').length === 3 && p.path !== '/nikah/marriage-contract').map(p => p.path.split('/')[2])
export const contractTopics = pages.filter(p => p.path.startsWith('/nikah/marriage-contract/')).map(p => p.path.split('/')[3])
