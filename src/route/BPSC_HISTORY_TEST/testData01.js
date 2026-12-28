/**
 * BPSC 72nd CCE (Pre) — history test series: four tests of 25 questions.
 * Transcribed from "72nd BPSC prelims History test series (4 tests, 100 questions).pdf"
 * (27 Dec 2026), including its answer key and explanations.
 *
 * Row: [question, options A–D, ans, explanation, verify?]
 * Unlike the other papers, (E) is a real option here ("None of the above/More than
 * one of the above"). buildQuestions() adds it as a fifth option, which is how the
 * test page recognises such a paper. Question ids are the numbers in the PDF.
 */

export const OPTION_E = "None of the above/More than one of the above";

/** `subjectOf` gets the question's number in the PDF; `firstId` is the first one. */
export const buildQuestions = (rows, firstId, subjectOf) =>
  rows.map(([question, options, ans, explanation, verify], i) => ({
    id: firstId + i,
    no: i + 1,
    subject: subjectOf(firstId + i),
    question,
    options: [...options, OPTION_E],
    ans,
    explanation,
    verify: !!verify,
  }));

export const KEY_TEXT =
  "Answers and explanations are from the answer key supplied with this practice set. It is not an official BPSC key.";

const ANCIENT = [
  // 1
  ["Match the Harappan site with its most distinctive evidence:\nList I: (a) Kalibangan, (b) Lothal, (c) Dholavira, (d) Mohenjo-daro\nList II: (1) A dockyard, (2) Furrows of a ploughed field, (3) The Great Bath, (4) Large stone reservoirs and a three-part town plan",
    ["a-2, b-1, c-4, d-3", "a-2, b-4, c-1, d-3", "a-4, b-1, c-2, d-3", "a-2, b-1, c-3, d-4"], "A",
    "Dholavira is known for reservoirs; the Great Bath is at Mohenjo-daro"],
  // 2
  ["Consider the following statements about Harappan sites in India:\n(i) Kalibangan is in Rajasthan, on the dry bed of the Ghaggar.\n(ii) Lothal is in Gujarat, near the Gulf of Khambhat.\n(iii) Rakhigarhi, one of the largest sites, is in the state of Punjab.\nWhich are correct?",
    ["(ii) and (iii) only", "(i) and (ii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "B",
    "Rakhigarhi is in Haryana, not Punjab"],
  // 3
  ["Which statement about the Harappan civilisation is incorrect?",
    ["Its cubical weights were mostly made of chert", "Most of its seals were made of steatite", "Its script has been read and is accepted as an early form of Brahmi", "Its people grew and used cotton"], "C",
    "The Harappan script has not been deciphered"],
  // 4
  ["Which of the following is/are named as a composer of hymns in the Rigveda?",
    ["Ghosha", "Gargi", "Apala", "Maitreyi"], "E",
    "A and C are both correct; Gargi and Maitreyi appear in the later Upanishads"],
  // 5
  ["Which Mahajanapada is not correctly matched with its capital?",
    ["Anga: Champa", "Vatsa: Kaushambi", "Kosala: Shravasti", "Avanti: Mithila"], "D",
    "Avanti’s capitals were Ujjayini and Mahishmati; Mithila was the capital of Videha"],
  // 6
  ["The correct chronological order of the dynasties that ruled Magadha is",
    ["Haryanka, Shishunaga, Nanda, Maurya, Shunga, Kanva", "Haryanka, Nanda, Shishunaga, Maurya, Kanva, Shunga", "Shishunaga, Haryanka, Nanda, Maurya, Shunga, Kanva", "Haryanka, Shishunaga, Nanda, Maurya, Kanva, Shunga"], "A",
    "Shunga came before Kanva, and Shishunaga before Nanda"],
  // 7
  ["Consider the following statements about the Haryanka rulers of Magadha:\n(i) Bimbisara annexed Anga.\n(ii) Ajatashatru fought the Vajji confederacy and had a fort built at Pataligrama.\n(iii) Udayin moved the capital from Rajagriha to Pataliputra.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 8
  ["Match the Buddhist Council (place and royal patron) with the monk who presided:\nList I: (a) First: Rajagriha, Ajatashatru, (b) Second: Vaishali, Kalashoka, (c) Third: Pataliputra, Ashoka, (d) Fourth: Kashmir, Kanishka\nList II: (1) Vasumitra, (2) Mahakassapa, (3) Moggaliputta Tissa, (4) Sabbakami",
    ["a-2, b-3, c-4, d-1", "a-2, b-4, c-3, d-1", "a-4, b-2, c-3, d-1", "a-2, b-4, c-1, d-3"], "B",
    "Sabbakami is linked with the Second Council and Moggaliputta Tissa with the Third"],
  // 9
  ["Match the event in the Buddha’s life with its symbol:\nList I: (a) Birth, (b) Great Departure, (c) Enlightenment, (d) First Sermon\nList II: (1) Wheel, (2) Horse, (3) Lotus, (4) Bodhi tree",
    ["a-3, b-1, c-4, d-2", "a-4, b-2, c-3, d-1", "a-3, b-2, c-4, d-1", "a-2, b-3, c-4, d-1"], "C",
    "The horse stands for leaving home, and the wheel for the First Sermon"],
  // 10
  ["Which statement about Jainism is incorrect?",
    ["Mahavira was the 24th Tirthankara", "Parshvanatha taught five vows, and Mahavira reduced them to four", "Mahavira is believed to have attained nirvana at Pavapuri", "The Triratna are right faith, right knowledge and right conduct"], "B",
    "It is the reverse: Parshvanatha taught four vows and Mahavira added celibacy"],
  // 11
  ["Match the school of philosophy with its traditional founder:\nList I: (a) Vaisheshika, (b) Nyaya, (c) Samkhya, (d) Purva Mimamsa\nList II: (1) Kapila, (2) Jaimini, (3) Kanada, (4) Gautama",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2"], "D",
    "Kanada’s Vaisheshika school is known for its atomic theory"],
  // 12
  ["Consider the following statements about the Ajivika sect:\n(i) Makkhali Gosala was its leading teacher.\n(ii) Ashoka gave it caves in the Barabar hills of Bihar.\n(iii) It taught that human effort alone decides a person’s future.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "The Ajivikas believed in fate (niyati), not effort"],
  // 13
  ["Which of the following scripts was/were used in Ashoka’s inscriptions?",
    ["Brahmi", "Kharosthi", "Devanagari", "Sharada"], "E",
    "A and B are both correct; Greek and Aramaic were also used in the north-west"],
  // 14
  ["Which of Ashoka’s Major Rock Edicts is correctly matched with its content?",
    ["Rock Edict I: the Kalinga war and Ashoka’s remorse", "Rock Edict XIII: the ban on animal sacrifice", "Rock Edict XIII: the Kalinga war and Ashoka’s remorse", "Rock Edict V: Ashoka’s acceptance of Jainism"], "C",
    "Rock Edict I deals with animal sacrifice"],
  // 15
  ["The correct history of Sudarshana Lake in Gujarat is that it was",
    ["built by Rudradaman I and repaired under Chandragupta Maurya and Skandagupta", "built under Chandragupta Maurya and repaired under Rudradaman I and later Skandagupta", "built under Ashoka and repaired under Kanishka and later Samudragupta", "built under Chandragupta Maurya and repaired under Skandagupta and later Rudradaman I"], "B",
    "Mauryan first, then Rudradaman I (about 150 CE), then Skandagupta (5th century CE)"],
  // 16
  ["Which statement about Megasthenes is incorrect?",
    ["He was sent by Seleucus Nicator to the court of Chandragupta Maurya", "He described Indian society as divided into seven classes", "He described the city administration of Pataliputra", "His Indica survives complete in the original Greek"], "D",
    "Indica is lost and is known only from quotations by later writers"],
  // 17
  ["Match the foreign visitor with the ruler of the time or patron:\nList I: (a) Megasthenes, (b) Fa-Hien, (c) Hiuen Tsang, (d) Al-Biruni\nList II: (1) Harsha, (2) Mahmud of Ghazni, (3) Chandragupta Maurya, (4) Chandragupta II",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-1, c-4, d-2", "a-3, b-4, c-2, d-1"], "A",
    "Fa-Hien came in the time of Chandragupta II, and Hiuen Tsang in the time of Harsha"],
  // 18
  ["Consider the following statements about Samudragupta:\n(i) His conquests are listed in the Allahabad Pillar Inscription.\n(ii) Meghavarman of Sri Lanka sought his permission to build a monastery at Bodh Gaya.\n(iii) The Allahabad Pillar Inscription was composed by Kalidasa.\nWhich are correct?",
    ["(i) and (iii) only", "(ii) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "The inscription was composed by Harishena"],
  // 19
  ["Which author is not correctly matched with the work?",
    ["Varahamihira: Brihatsamhita", "Vishakhadatta: Mrichchhakatika", "Brahmagupta: Brahmasphutasiddhanta", "Aryabhata: Aryabhatiya"], "B",
    "Mrichchhakatika is by Shudraka; Vishakhadatta wrote Mudrarakshasa"],
  // 20
  ["Match the temple with the dynasty:\nList I: (a) Dashavatara Temple, Deogarh, (b) Kailasa Temple, Ellora, (c) Brihadeeswara Temple, Thanjavur, (d) Sun Temple, Konark\nList II: (1) Eastern Ganga, (2) Gupta, (3) Chola, (4) Rashtrakuta",
    ["a-4, b-2, c-3, d-1", "a-2, b-3, c-4, d-1", "a-2, b-4, c-1, d-3", "a-2, b-4, c-3, d-1"], "D",
    "Deogarh is Gupta art, and Ellora’s Kailasa Temple is Rashtrakuta"],
  // 21
  ["Which of the following plays or books is/are credited to King Harsha?",
    ["Ratnavali", "Nagananda", "Harshacharita", "Kadambari"], "E",
    "A and B are both correct; C and D are by Banabhatta"],
  // 22
  ["The best evidence for village self-government under the Cholas, including the choice of committee members by drawing lots (kudavolai), comes from the",
    ["Uttaramerur inscriptions of Parantaka I", "Aihole inscription of Pulakeshin II", "Uttaramerur inscriptions of Rajendra I", "Thanjavur inscriptions of Parantaka I"], "A",
    "The trap is the ruler: Parantaka I, not Rajendra I"],
  // 23
  ["Assertion: Rajendra I took the title Gangaikonda and built the city of Gangaikondacholapuram.\nReason: His army marched to the Ganga and defeated the Pala ruler Mahipala I.",
    ["Both are true and the Reason explains the Assertion", "Both are true but the Reason does not explain the Assertion", "The Assertion is true but the Reason is false", "The Assertion is false but the Reason is true"], "A",
    "The title means “the Chola who took the Ganga”"],
  // 24
  ["The correct order of these eras, from the earliest starting year to the latest, is",
    ["Saka, Vikrama, Gupta, Harsha", "Vikrama, Gupta, Saka, Harsha", "Vikrama, Saka, Gupta, Harsha", "Saka, Vikrama, Harsha, Gupta"], "C",
    "57 BCE, 78 CE, about 319 CE and 606 CE"],
  // 25
  ["Match the work with its author:\nList I: (a) Kiratarjuniya, (b) Nitisara, (c) Mrichchhakatika, (d) Shishupalavadha\nList II: (1) Shudraka, (2) Magha, (3) Bharavi, (4) Kamandaka",
    ["a-2, b-4, c-1, d-3", "a-3, b-4, c-1, d-2", "a-3, b-1, c-4, d-2", "a-4, b-3, c-1, d-2"], "B",
    "Bharavi wrote Kiratarjuniya, and Magha wrote Shishupalavadha"],
];

const MEDIEVAL = [
  // 26
  ["The correct chronological order of the dynasties of the Delhi Sultanate is",
    ["Mamluk, Tughlaq, Khalji, Sayyid, Lodi", "Mamluk, Khalji, Tughlaq, Sayyid, Lodi", "Khalji, Mamluk, Tughlaq, Lodi, Sayyid", "Mamluk, Khalji, Tughlaq, Lodi, Sayyid"], "B",
    "The Sayyids came before the Lodis"],
  // 27
  ["The Qutub Minar was begun, then completed, and later repaired after lightning damage by, in order,",
    ["Iltutmish, Aibak and Firuz Shah Tughlaq", "Aibak, Balban and Alauddin Khalji", "Aibak, Alauddin Khalji and Firuz Shah Tughlaq", "Aibak, Iltutmish and Firuz Shah Tughlaq"], "D",
    "Iltutmish completed it; Firuz Shah Tughlaq repaired the top"],
  // 28
  ["Consider the following statements about Iltutmish:\n(i) He introduced the silver tanka and the copper jital.\n(ii) He organised the iqta system.\n(iii) He broke the power of the group of forty Turkish nobles (Chalisa).\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "Balban, not Iltutmish, broke the power of the Forty"],
  // 29
  ["Which of the following is not linked with Balban?",
    ["The policy of ‘blood and iron’", "The celebration of the Persian festival of Nauroz at court", "Fixing the market prices of grain and cloth in Delhi", "The title Zil-i-Ilahi (shadow of God)"], "C",
    "Market control was the work of Alauddin Khalji"],
  // 30
  ["Which of the following was/were introduced or enforced by Alauddin Khalji?",
    ["Branding of horses (dagh) and descriptive rolls of soldiers (huliya)", "Control of market prices", "Token currency of copper and brass", "Shifting the capital to Daulatabad"], "E",
    "A and B are both correct; C and D belong to Muhammad bin Tughlaq"],
  // 31
  ["Match the Sultan with the department he is linked with:\nList I: (a) Balban, (b) Alauddin Khalji, (c) Muhammad bin Tughlaq, (d) Firuz Shah Tughlaq\nList II: (1) Diwan-i-Kohi (agriculture), (2) Diwan-i-Khairat (charity), (3) Diwan-i-Arz (military), (4) Diwan-i-Riyasat (markets)",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2"], "B",
    "Diwan-i-Kohi was for agriculture and Diwan-i-Khairat for charity"],
  // 32
  ["Consider the following statements about Firuz Shah Tughlaq:\n(i) He moved two Ashokan pillars, from Topra and Meerut, to Delhi.\n(ii) He built a network of irrigation canals.\n(iii) He made Brahmins pay the jizya.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 33
  ["A history titled Tarikh-i-Firuz Shahi was written by",
    ["Ziauddin Barani", "Shams Siraj Afif", "Minhaj-us-Siraj", "Isami"], "E",
    "Barani and Afif each wrote a book with this title"],
  // 34
  ["Which set correctly gives Ibn Battuta’s homeland, the Sultan who made him a qazi, and his travel account?",
    ["Morocco; Muhammad bin Tughlaq; Rihla", "Persia; Muhammad bin Tughlaq; Rihla", "Morocco; Firuz Shah Tughlaq; Kitab-ul-Hind", "Morocco; Alauddin Khalji; Rihla"], "A",
    "Kitab-ul-Hind is by Al-Biruni"],
  // 35
  ["Match the official with the role:\nList I: (a) Muqaddam, (b) Patwari, (c) Amil, (d) Qazi\nList II: (1) Judge, (2) Village headman, (3) Village accountant, (4) Revenue collector",
    ["a-3, b-2, c-4, d-1", "a-2, b-4, c-3, d-1", "a-2, b-3, c-4, d-1", "a-4, b-3, c-2, d-1"], "C",
    "The muqaddam was the headman; the patwari kept accounts"],
  // 36
  ["Harihara and Bukka founded the Vijayanagara Empire in 1336. The correct order of its dynasties is",
    ["Sangama, Saluva, Tuluva, Aravidu", "Saluva, Sangama, Tuluva, Aravidu", "Sangama, Tuluva, Saluva, Aravidu", "Sangama, Saluva, Aravidu, Tuluva"], "A",
    "Krishnadevaraya belonged to the third dynasty, the Tuluva"],
  // 37
  ["Which statement about Krishnadevaraya is incorrect?",
    ["He wrote Amuktamalyada in Telugu", "His court was known for eight poets, the Ashtadiggajas", "He founded the township of Nagalapuram near Vijayanagara in memory of his mother", "He was killed in the Battle of Talikota in 1565"], "D",
    "He died in 1529; Rama Raya was killed at Talikota"],
  // 38
  ["The Battle of Talikota (1565) was fought between",
    ["Krishnadevaraya and the Bahmani Sultan", "Rama Raya of Vijayanagara and an alliance of Deccan sultanates", "Rama Raya of Vijayanagara and the Mughal army of Akbar", "Achyuta Deva Raya and the Portuguese"], "B",
    "The Bahmani Sultanate had already broken up"],
  // 39
  ["Match the Bhakti saint with the region of main influence:\nList I: (a) Namdev, (b) Shankaradeva, (c) Narsinh Mehta, (d) Chaitanya\nList II: (1) Gujarat, (2) Bengal, (3) Maharashtra, (4) Assam",
    ["a-1, b-4, c-3, d-2", "a-3, b-2, c-1, d-4", "a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2"], "C",
    "Shankaradeva: Assam; Narsinh Mehta: Gujarat"],
  // 40
  ["Which Sufi saint is not correctly matched with his order (silsila)?",
    ["Khwaja Moinuddin Chishti: Chishti", "Nizamuddin Auliya: Suhrawardi", "Sharfuddin Yahya Maneri: Firdausi", "Khwaja Baqi Billah: Naqshbandi"], "B",
    "Nizamuddin Auliya was a Chishti saint"],
  // 41
  ["The correct chronological order of Babur’s battles in India is",
    ["Panipat, Khanwa, Chanderi, Ghaghra", "Panipat, Chanderi, Khanwa, Ghaghra", "Khanwa, Panipat, Chanderi, Ghaghra", "Panipat, Khanwa, Ghaghra, Chanderi"], "A",
    "1526, 1527, 1528 and 1529"],
  // 42
  ["Which battle is not correctly matched with its opponents?",
    ["First Battle of Panipat, 1526: Babur and Ibrahim Lodi", "Second Battle of Panipat, 1556: Akbar’s army and Hemu", "Battle of Haldighati, 1576: Maharana Pratap and Akbar’s army", "Third Battle of Panipat, 1761: Nadir Shah and the Marathas"], "D",
    "The Marathas fought Ahmad Shah Abdali; Nadir Shah invaded in 1739"],
  // 43
  ["Consider the following statements about Sher Shah:\n(i) He defeated Humayun at Chausa (1539) and Kannauj (1540).\n(ii) He issued a silver coin called the rupiya.\n(iii) He was fatally injured during the siege of Kalinjar in 1545.\nWhich are correct?",
    ["(i) and (ii) only", "(i) and (iii) only", "(i), (ii) and (iii)", "(ii) and (iii) only"], "C",
    "All three statements are correct"],
  // 44
  ["Match the Mughal chronicle with its author:\nList I: (a) Akbarnama, (b) Muntakhab-ut-Tawarikh, (c) Tabaqat-i-Akbari, (d) Humayunnama\nList II: (1) Nizamuddin Ahmad, (2) Gulbadan Begum, (3) Abul Fazl, (4) Badauni",
    ["a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1"], "B",
    "Badauni wrote Muntakhab-ut-Tawarikh; Nizamuddin Ahmad wrote Tabaqat-i-Akbari"],
  // 45
  ["The correct chronological order of these steps by Akbar is",
    ["abolition of jizya, building of the Ibadat Khana, the Mahzar, Din-i-Ilahi", "building of the Ibadat Khana, abolition of jizya, the Mahzar, Din-i-Ilahi", "abolition of jizya, the Mahzar, building of the Ibadat Khana, Din-i-Ilahi", "abolition of jizya, building of the Ibadat Khana, Din-i-Ilahi, the Mahzar"], "A",
    "1564, 1575, 1579 and 1582"],
  // 46
  ["In the Mughal mansabdari system, the terms zat and sawar mostly indicated, in order,",
    ["the number of cavalry to be kept; personal rank and salary", "hereditary land; revenue-free land", "personal rank and salary; the number of infantry and elephants to be kept", "personal rank and salary; the number of cavalry to be kept"], "D",
    "Option A reverses the two terms"],
  // 47
  ["Which English visitor(s) came to the court of Jahangir?",
    ["William Hawkins", "Sir Thomas Roe", "Ralph Fitch", "Sir William Norris"], "E",
    "A and B are both correct; Fitch came in Akbar’s reign and Norris in Aurangzeb’s"],
  // 48
  ["Which monument is not correctly matched with its builder?",
    ["Tomb of Itmad-ud-Daulah, Agra: Nur Jahan", "Kabuli Bagh Mosque, Panipat: Babur", "Buland Darwaza, Fatehpur Sikri: Shah Jahan", "Moti Masjid, Red Fort, Delhi: Aurangzeb"], "C",
    "Akbar built the Buland Darwaza"],
  // 49
  ["Match the minister in Shivaji’s Ashtapradhan with the charge:\nList I: (a) Peshwa, (b) Amatya, (c) Sachiv, (d) Sumant\nList II: (1) Foreign affairs, (2) General administration, as chief minister, (3) Royal correspondence, (4) Finance and revenue",
    ["a-2, b-3, c-4, d-1", "a-4, b-2, c-3, d-1", "a-2, b-4, c-1, d-3", "a-2, b-4, c-3, d-1"], "D",
    "Amatya: finance; Sumant: foreign affairs"],
  // 50
  ["The Maratha levies chauth and sardeshmukhi were, in order,",
    ["one-fourth and an additional one-tenth of the revenue", "one-tenth and an additional one-fourth of the revenue", "one-fourth and an additional one-sixth of the revenue", "one-third and an additional one-tenth of the revenue"], "A",
    "Chauth was one-fourth; sardeshmukhi was one-tenth on top of it"],
];

const MODERN = [
  // 51
  ["The correct order in which these East India Companies were founded is",
    ["Dutch, English, French, Danish", "English, French, Dutch, Danish", "English, Dutch, Danish, French", "Dutch, English, Danish, French"], "C",
    "1600, 1602, 1616 and 1664"],
  // 52
  ["The correct chronological order of these battles is",
    ["Plassey, Buxar, Wandiwash, Third Panipat", "Plassey, Wandiwash, Third Panipat, Buxar", "Wandiwash, Plassey, Third Panipat, Buxar", "Plassey, Third Panipat, Wandiwash, Buxar"], "B",
    "1757, 1760, 1761 and 1764"],
  // 53
  ["Which statement about the Battle of Buxar (1764) and its results is incorrect?",
    ["Mir Jafar, Shuja-ud-Daula and Shah Alam II fought together against the Company", "Hector Munro commanded the Company’s army", "The Treaty of Allahabad followed in 1765", "The Company gained the Diwani of Bengal, Bihar and Orissa"], "A",
    "It was Mir Qasim, not Mir Jafar"],
  // 54
  ["The Dual System of government in Bengal was introduced and later ended by, in order,",
    ["Warren Hastings (1765) and Lord Cornwallis (1786)", "Robert Clive (1757) and Warren Hastings (1773)", "Robert Clive (1765) and Lord Cornwallis (1793)", "Robert Clive (1765) and Warren Hastings (1772)"], "D",
    "It began after the Diwani grant of 1765"],
  // 55
  ["Match the land revenue system with the person and the party that paid the revenue:\nList I: (a) Permanent Settlement, (b) Ryotwari, (c) Mahalwari\nList II: (1) Thomas Munro; individual cultivator, (2) Holt Mackenzie; village community, (3) Lord Cornwallis; zamindar",
    ["a-3, b-2, c-1", "a-3, b-1, c-2", "a-1, b-3, c-2", "a-2, b-1, c-3"], "B",
    "Ryotwari was settled directly with the cultivator"],
  // 56
  ["Match the Act with its provision:\nList I: (a) Regulating Act, 1773, (b) Pitt’s India Act, 1784, (c) Charter Act, 1813, (d) Charter Act, 1833\nList II: (1) Board of Control, (2) Governor-General of India, (3) One lakh rupees a year for education, (4) Supreme Court at Calcutta",
    ["a-1, b-4, c-3, d-2", "a-4, b-1, c-2, d-3", "a-4, b-1, c-3, d-2", "a-2, b-1, c-3, d-4"], "C",
    "The 1773 Act created the Governor-General of Bengal; the 1833 Act, that of India"],
  // 57
  ["Which state was annexed on the ground of misgovernment and not under the Doctrine of Lapse?",
    ["Satara", "Sambalpur", "Nagpur", "Awadh"], "D",
    "Awadh was annexed in 1856 for alleged misgovernment"],
  // 58
  ["The correct chronological order of these uprisings is",
    ["Kol, Santhal, Revolt of 1857, Munda Ulgulan", "Santhal, Kol, Revolt of 1857, Munda Ulgulan", "Kol, Revolt of 1857, Santhal, Munda Ulgulan", "Kol, Santhal, Munda Ulgulan, Revolt of 1857"], "A",
    "1831, 1855, 1857 and 1899–1900"],
  // 59
  ["Match the leader of the Revolt of 1857 with the centre:\nList I: (a) Kunwar Singh, (b) Begum Hazrat Mahal, (c) Khan Bahadur Khan, (d) Maulavi Ahmadullah\nList II: (1) Bareilly, (2) Faizabad, (3) Jagdishpur, (4) Lucknow",
    ["a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-3, b-1, c-4, d-2", "a-1, b-4, c-3, d-2"], "B",
    "Khan Bahadur Khan: Bareilly; Maulavi Ahmadullah: Faizabad"],
  // 60
  ["Which author is not correctly matched with a work on 1857?",
    ["V. D. Savarkar: The Indian War of Independence, 1857", "S. B. Chaudhuri: Civil Rebellion in the Indian Mutinies", "Eric Stokes: Eighteen Fifty-Seven", "R. C. Majumdar: The Sepoy Mutiny and the Revolt of 1857"], "C",
    "Eighteen Fifty-Seven is by S. N. Sen; Stokes wrote The Peasant and the Raj"],
  // 61
  ["Consider the following results of the Government of India Act, 1858:\n(i) The Court of Directors and the Board of Control were abolished.\n(ii) A Secretary of State for India was appointed, helped by a council of 15 members.\n(iii) The Governor-General also became the Viceroy, representing the Crown.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 62
  ["Which organisation is not correctly matched with its founder?",
    ["Satyashodhak Samaj: Jyotiba Phule", "Atmiya Sabha: Debendranath Tagore", "Servants of India Society: Gopal Krishna Gokhale", "Ramakrishna Mission: Swami Vivekananda"], "B",
    "Raja Rammohan Roy founded the Atmiya Sabha; Debendranath founded the Tattwabodhini Sabha"],
  // 63
  ["Which of the following belong(s) to the viceroyalty of Lord Lytton?",
    ["The Vernacular Press Act", "The Arms Act of 1878", "The Ilbert Bill", "The Hunter Commission on education"], "E",
    "A and B are both correct; C and D belong to Lord Ripon"],
  // 64
  ["Which statement about presidents of the Indian National Congress is incorrect?",
    ["Sarojini Naidu, at Kanpur in 1925, was the first woman president", "W. C. Bonnerjee presided over the first session, at Bombay in 1885", "Badruddin Tyabji, at Madras in 1887, was the first Muslim president", "George Yule, at Allahabad in 1888, was the first English president"], "A",
    "Annie Besant (Calcutta, 1917) was the first woman; Naidu was the first Indian woman"],
  // 65
  ["Which option about the Partition of Bengal is correct?",
    ["Made under Curzon in 1905 and annulled in 1911 under Minto", "Made under Minto in 1905 and annulled in 1911 under Hardinge", "Made under Curzon in 1905 and annulled in 1911 under Hardinge", "Made under Curzon in 1905 and annulled in 1916 under Chelmsford"], "C",
    "The annulment was announced at the Delhi Durbar of 1911"],
  // 66
  ["The correct chronological order is",
    ["Morley-Minto Reforms, Surat Split, Home Rule Leagues, Kheda Satyagraha", "Surat Split, Home Rule Leagues, Morley-Minto Reforms, Kheda Satyagraha", "Surat Split, Morley-Minto Reforms, Kheda Satyagraha, Home Rule Leagues", "Surat Split, Morley-Minto Reforms, Home Rule Leagues, Kheda Satyagraha"], "D",
    "1907, 1909, 1916 and 1918"],
  // 67
  ["Which statement about constitutional reform is incorrect?",
    ["The Act of 1909 introduced separate electorates for Muslims", "The Act of 1935 introduced dyarchy in the provinces", "The Act of 1919 introduced a two-house legislature at the centre", "The Act of 1935 provided for an all-India federation, which never came into being"], "B",
    "Provincial dyarchy came in 1919; the 1935 Act replaced it with provincial autonomy"],
  // 68
  ["Match the revolutionary organisation with the person:\nList I: (a) Ghadar Party, (b) Hindustan Republican Association, (c) Abhinav Bharat, (d) Indian Republican Army, Chittagong\nList II: (1) Surya Sen, (2) Lala Har Dayal, (3) V. D. Savarkar, (4) Sachindra Nath Sanyal",
    ["a-2, b-4, c-3, d-1", "a-4, b-2, c-3, d-1", "a-2, b-1, c-3, d-4", "a-2, b-4, c-1, d-3"], "A",
    "Sachindra Nath Sanyal helped found the HRA in 1924"],
  // 69
  ["Match Gandhi’s movement with its description:\nList I: (a) Champaran, 1917, (b) Ahmedabad, 1918, (c) Kheda, 1918, (d) Rowlatt Satyagraha, 1919\nList II: (1) First all-India mass protest, (2) First civil disobedience in India, (3) First hunger strike in India, (4) First non-cooperation, with revenue withheld",
    ["a-2, b-4, c-3, d-1", "a-3, b-2, c-4, d-1", "a-2, b-3, c-1, d-4", "a-2, b-3, c-4, d-1"], "D",
    "The first hunger strike was at Ahmedabad"],
  // 70
  ["Which description of the Swaraj Party (1923) is correct?",
    ["Motilal Nehru was president and C. R. Das secretary; it boycotted the councils", "C. R. Das was president and Motilal Nehru secretary; it boycotted the councils", "C. R. Das was president and Motilal Nehru secretary; it entered the councils to obstruct them from within", "C. R. Das was president and C. Rajagopalachari secretary; it entered the councils to support the government"], "C",
    "Its members were “pro-changers”, who wanted council entry"],
  // 71
  ["Consider the following statements about the Salt Satyagraha of 1930:\n(i) The march to Dandi began at Sabarmati Ashram on 12 March.\n(ii) It took about 24 days, and Gandhi broke the salt law on 6 April.\n(iii) K. Kamaraj led the parallel salt march to Vedaranyam in Tamil Nadu.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "C. Rajagopalachari led the Vedaranyam march"],
  // 72
  ["Who attended all three Round Table Conferences?",
    ["B. R. Ambedkar", "Tej Bahadur Sapru", "Mahatma Gandhi", "Madan Mohan Malaviya"], "E",
    "A and B both attended all three; Gandhi attended only the second"],
  // 73
  ["The correct chronological order is",
    ["Quit India Resolution, Cripps Mission, Wavell becomes Viceroy, Cabinet Mission", "Cripps Mission, Quit India Resolution, Wavell becomes Viceroy, Cabinet Mission", "Cripps Mission, Wavell becomes Viceroy, Quit India Resolution, Cabinet Mission", "Cripps Mission, Quit India Resolution, Cabinet Mission, Wavell becomes Viceroy"], "B",
    "March 1942, August 1942, October 1943 and March 1946"],
  // 74
  ["Which statement about the Indian National Army (INA) is incorrect?",
    ["Captain Mohan Singh was linked with its first formation", "Subhas Chandra Bose announced a provisional government at Singapore in October 1943", "Bhulabhai Desai defended the INA officers at the Red Fort trial", "S. A. Dange was one of the three officers in the first Red Fort trial"], "D",
    "The three were Shah Nawaz Khan, P. K. Sahgal and G. S. Dhillon"],
  // 75
  ["Match the member of the Interim Government (1946) with the portfolio:\nList I: (a) Vallabhbhai Patel, (b) Rajendra Prasad, (c) Liaquat Ali Khan, (d) Baldev Singh\nList II: (1) Finance, (2) Food and Agriculture, (3) Home, (4) Defence",
    ["a-4, b-2, c-1, d-3", "a-3, b-1, c-2, d-4", "a-3, b-2, c-1, d-4", "a-3, b-2, c-4, d-1"], "C",
    "Rajendra Prasad held Food and Agriculture"],
];

const BIHAR = [
  // 76
  ["Consider the following statements about Vikramshila:\n(i) It was founded by the Pala ruler Dharmapala.\n(ii) Its remains are at Antichak in Bhagalpur district.\n(iii) It was a leading centre of Vajrayana (Tantric) Buddhism.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 77
  ["Which statement about Nalanda Mahavihara is incorrect?",
    ["Its foundation is usually credited to Kumaragupta I", "Shilabhadra was its head when Hiuen Tsang studied there", "Kautilya was one of its best-known teachers", "Its destruction is usually linked with Bakhtiyar Khalji"], "C",
    "Kautilya lived about 700 years before Nalanda was founded"],
  // 78
  ["Match the centre of learning with the ruler credited with founding it:\nList I: (a) Nalanda, (b) Odantapuri, (c) Vikramshila\nList II: (1) Dharmapala, (2) Kumaragupta I, (3) Gopala",
    ["a-2, b-3, c-1", "a-2, b-1, c-3", "a-3, b-2, c-1", "a-1, b-3, c-2"], "A",
    "Gopala: Odantapuri; his son Dharmapala: Vikramshila"],
  // 79
  ["The Sufi saint Sharfuddin Yahya Maneri is linked with which order and town?",
    ["Chishti; Biharsharif", "Firdausi; Biharsharif", "Firdausi; Sasaram", "Suhrawardi; Maner"], "B",
    "The Firdausi order had its main centre in Bihar"],
  // 80
  ["Which statement about Sher Shah is incorrect?",
    ["His original name was Farid", "His father, Hasan Khan Sur, held the jagir of Sasaram", "His tomb at Sasaram stands in the middle of an artificial lake", "He was killed in the Battle of Chausa while fighting Humayun"], "D",
    "He won at Chausa in 1539 and died at Kalinjar in 1545"],
  // 81
  ["The European companies were drawn to trade at Patna mainly by",
    ["saltpetre", "opium", "coffee", "diamonds"], "E",
    "A and B are both correct"],
  // 82
  ["To escape the Company’s interference, Mir Qasim moved his capital",
    ["from Murshidabad to Munger", "from Munger to Murshidabad", "from Patna to Murshidabad", "from Murshidabad to Patna"], "A",
    "Munger was farther from Calcutta"],
  // 83
  ["Which statement about Kunwar Singh is incorrect?",
    ["He was the zamindar of Jagdishpur, near Arrah", "He led the sepoys who had risen at Danapur", "He was captured and hanged at Patna in 1857", "His brother Amar Singh carried on the fight after his death"], "C",
    "He died in April 1858 of wounds, soon after retaking Jagdishpur"],
  // 84
  ["Peer Ali Khan, who was hanged in July 1857 for leading a rising at Patna, was by occupation a",
    ["sepoy", "bookseller", "zamindar", "newspaper editor"], "B",
    "He used his bookshop as cover for planning the revolt"],
  // 85
  ["Match the tribal movement with its leader(s):\nList I: (a) Kol uprising, (b) Santhal Hul, (c) Munda Ulgulan, (d) Tana Bhagat movement\nList II: (1) Jatra Bhagat, (2) Birsa Munda, (3) Buddhu Bhagat, (4) Sidhu and Kanhu",
    ["a-1, b-4, c-2, d-3", "a-3, b-2, c-4, d-1", "a-4, b-3, c-2, d-1", "a-3, b-4, c-2, d-1"], "D",
    "Buddhu Bhagat: Kol; Jatra Bhagat: Tana Bhagat"],
  // 86
  ["Which set of years is correct for (1) the separation of Bihar and Orissa from Bengal, (2) the separation of Orissa from Bihar and (3) the creation of Jharkhand?",
    ["1912, 1936 and 2000", "1911, 1935 and 2000", "1912, 1935 and 2001", "1905, 1936 and 2000"], "A",
    "The 1911 announcement took effect in 1912"],
  // 87
  ["Match the Congress session with its president (all three places were then in Bihar):\nList I: (a) Bankipore, 1912, (b) Gaya, 1922, (c) Ramgarh, 1940\nList II: (1) Maulana Abul Kalam Azad, (2) R. N. Mudholkar, (3) C. R. Das",
    ["a-3, b-2, c-1", "a-2, b-1, c-3", "a-2, b-3, c-1", "a-1, b-3, c-2"], "C",
    "Ramgarh is now in Jharkhand"],
  // 88
  ["Which statement about the Champaran Satyagraha is incorrect?",
    ["Raj Kumar Shukla urged Gandhi to visit Champaran", "The tinkathia system made peasants grow indigo on one-third of their land", "Gandhi was a member of the Champaran Agrarian Committee", "The Champaran Agrarian Act of 1918 abolished the tinkathia system"], "B",
    "It was 3 kathas in every 20, that is 3/20 of the land"],
  // 89
  ["Who worked with Gandhi during the Champaran Satyagraha of 1917?",
    ["Rajendra Prasad", "J. B. Kripalani", "Ram Manohar Lohia", "Jagjivan Ram"], "E",
    "A and B are both correct"],
  // 90
  ["Batak Mian is remembered for",
    ["refusing to poison Gandhi during the Champaran Satyagraha", "inviting Gandhi to Champaran from the Lucknow Congress", "founding the Bihar Provincial Kisan Sabha", "leading the 1857 rising at Patna"], "A",
    "He was the cook who warned Gandhi"],
  // 91
  ["Consider the following statements about Swami Sahajanand Saraswati:\n(i) He founded the Bihar Provincial Kisan Sabha in 1929.\n(ii) He was the first president of the All India Kisan Sabha, formed at Lucknow in 1936.\n(iii) He was a leading figure in the Bakasht movement of the late 1930s.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 92
  ["Who founded Sadaqat Ashram at Patna and the weekly The Motherland?",
    ["Rajendra Prasad", "Anugrah Narayan Sinha", "Mazharul Haque", "Sachchidananda Sinha"], "C",
    "Mazharul Haque set it up during the Non-Cooperation Movement"],
  // 93
  ["During the Civil Disobedience Movement, the people of Bihar added to the salt protest by refusing to pay which tax?",
    ["Pilgrim tax", "Chaukidari tax", "Income tax", "Water tax"], "B",
    "This was the tax for the village watchman"],
  // 94
  ["Which account of Bihar’s ministries under the Act of 1935 is correct?",
    ["Shri Krishna Singh was the first premier in April 1937, followed by Mohammad Yunus", "Mohammad Yunus was the first premier and led a Congress ministry", "Shri Krishna Singh resigned in February 1938 over the Second World War", "Mohammad Yunus was premier first; Shri Krishna Singh followed in July 1937, resigned in February 1938 over political prisoners and left office in October 1939 over the war"], "D",
    "The two resignations had different causes: prisoners in 1938, the war in 1939"],
  // 95
  ["Which description of the founding meeting of the Congress Socialist Party is correct?",
    ["Patna, 1934; Acharya Narendra Dev presided and Jayaprakash Narayan became organising secretary", "Patna, 1934; Jayaprakash Narayan presided and Subhas Chandra Bose became organising secretary", "Gaya, 1931; Acharya Narendra Dev presided and Jayaprakash Narayan became organising secretary", "Bombay, 1939; Ram Manohar Lohia presided and Jayaprakash Narayan became organising secretary"], "A",
    "The Bihar Socialist Party of 1931 was a separate, earlier body"],
  // 96
  ["Consider the following statements about the Quit India Movement in Bihar:\n(i) Seven students were shot dead near the Patna Secretariat on 11 August 1942.\n(ii) Jayaprakash Narayan escaped from Hazaribagh Jail in November 1942.\n(iii) He then organised the Azad Dasta from a base in Burma.\nWhich are correct?",
    ["(ii) and (iii) only", "(i) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "The Azad Dasta was organised from Nepal"],
  // 97
  ["In the Individual Satyagraha of 1940, the first satyagrahi, the second satyagrahi and the first satyagrahi from Bihar were, in order,",
    ["Jawaharlal Nehru, Vinoba Bhave and Shri Krishna Singh", "Vinoba Bhave, Jawaharlal Nehru and Shri Krishna Singh", "Vinoba Bhave, Jawaharlal Nehru and Rajendra Prasad", "Vinoba Bhave, Brahma Dutt and Anugrah Narayan Sinha"], "B",
    "Brahma Dutt was the third satyagrahi"],
  // 98
  ["Match the title with the leader:\nList I: (a) Bihar Kesari, (b) Bihar Vibhuti, (c) Lok Nayak, (d) Desh Ratna\nList II: (1) Jayaprakash Narayan, (2) Rajendra Prasad, (3) Anugrah Narayan Sinha, (4) Shri Krishna Singh",
    ["a-3, b-4, c-1, d-2", "a-4, b-2, c-1, d-3", "a-4, b-3, c-2, d-1", "a-4, b-3, c-1, d-2"], "D",
    "Kesari: Shri Krishna Singh; Vibhuti: Anugrah Narayan Sinha"],
  // 99
  ["Which work is not correctly matched with its author?",
    ["Neel Darpan: Rabindranath Tagore", "Satyagraha in Champaran: Rajendra Prasad", "Unhappy India: Lala Lajpat Rai", "Gulamgiri: Jyotiba Phule"], "A",
    "Neel Darpan is by Dinabandhu Mitra"],
  // 100
  ["The correct chronological order of these events in Bihar is",
    ["Champaran Satyagraha, Bankipore Congress, Gaya Congress, founding of the Bihar Provincial Kisan Sabha, Patna Secretariat firing", "Bankipore Congress, Champaran Satyagraha, founding of the Bihar Provincial Kisan Sabha, Gaya Congress, Patna Secretariat firing", "Bankipore Congress, Champaran Satyagraha, Gaya Congress, founding of the Bihar Provincial Kisan Sabha, Patna Secretariat firing", "Bankipore Congress, Gaya Congress, Champaran Satyagraha, founding of the Bihar Provincial Kisan Sabha, Patna Secretariat firing"], "C",
    "1912, 1917, 1922, 1929 and 1942"],
];

const makeTest = (n, name, rows) => ({
  id: `bpsc72-hist01-${n}`,
  title: `BPSC 72nd CCE (Pre) · History Test ${n} · ${name}`,
  subtitle: `${name} · 25 questions · 25 marks`,
  durationMin: 20,
  keyText: KEY_TEXT,
  questions: buildQuestions(rows, (n - 1) * 25 + 1, () => name),
});

const HISTORY_TESTS = [
  makeTest(1, "Ancient India", ANCIENT),
  makeTest(2, "Medieval India", MEDIEVAL),
  makeTest(3, "Modern India", MODERN),
  makeTest(4, "History of Bihar", BIHAR),
];

export default HISTORY_TESTS;
