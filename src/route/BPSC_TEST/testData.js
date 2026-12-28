/**
 * BPSC 72nd CCE (Pre) — Full-Length Mock Test 02 (GS), Booklet Series A.
 * Transcribed from "BPSC 72nd Mock Test 02 - Question Paper.pdf".
 *
 * The booklet came WITHOUT an answer key. `ans` values were worked out from
 * subject knowledge. Items with `verify: true` are current-affairs facts from
 * late 2026 or otherwise uncertain — cross-check them against the official key.
 *
 * Shape: { id, subject, question, options: [A, B, C, D], ans: "A"|"B"|"C"|"D", explanation, verify? }
 * Option (E) "Question not attempted" is added by the test UI.
 */

export const AR = [
  "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
  "Both (A) and (R) are true, but (R) is not the correct explanation of (A)",
  "(A) is true, but (R) is false",
  "(A) is false, but (R) is true",
];
export const TWO = ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"];
export const S3A = ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"];
export const S3B = ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"];
export const S3C = ["1 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"];
export const HM3 = ["Only one", "Only two", "All three", "None"];
export const HM4 = ["Only one", "Only two", "Only three", "All four"];

export const arQ = (a, r) =>
  `Assertion (A) : ${a}\nReason (R) : ${r}\n\nIn the context of the above two statements, which one of the following is correct?`;
export const stQ = (intro, items, tail = "Which of the statements given above is/are correct?") =>
  `${intro}\n${items.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n${tail}`;
export const HOWMANY = "How many of the statements given above are correct?";
export const matchQ = (intro, pairs) =>
  `${intro}\nList-I:\n${pairs.map(([l], i) => `   ${"abcd"[i]}. ${l}`).join("\n")}\nList-II:\n${pairs
    .map(([, r], i) => `   ${i + 1}. ${r}`)
    .join("\n")}`;

const RAW = [
  // 1
  ["Current Affairs", "Who was/were the chief guest(s) at India's 77th Republic Day parade on 26 January 2026?",
    ["Ursula von der Leyen", "António Costa", "Prabowo Subianto", "More than one of the above"], "D",
    "The EU's two top leaders — Commission President Ursula von der Leyen and European Council President António Costa — were joint chief guests. Prabowo Subianto was the chief guest in 2025."],
  // 2
  ["History · Medieval", arQ("Alauddin Khalji introduced strict control over the prices of grain and other goods in the markets of Delhi.", "He wanted to maintain a large standing army without having to raise the soldiers' salaries."),
    AR, "A", "Market control kept prices low so a large army could live on fixed, modest salaries (Barani). R explains A."],
  // 3
  ["Geography · Bihar", "Which of the following rivers joins the Ganga from the south (right bank) in Bihar?",
    ["Gandak", "Son", "Kosi", "More than one of the above"], "B",
    "Son is a south-bank tributary. Gandak and Kosi come from the Himalayas and join from the north."],
  // 4
  ["Mathematics · Data", stQ("The production of a company (in thousand units) was: 2021 – 120; 2022 – 150; 2023 – 135; 2024 – 180. Consider the following statements:",
    ["Production in 2024 was 50% more than in 2021.", "Production fell by 10% from 2022 to 2023.", "The average annual production over the four years was 150 thousand units."]),
    ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"], "B",
    "180/120 = 1.5 → +50% ✓. 150→135 = −15/150 = −10% ✓. Average = 585/4 = 146.25, not 150 ✗."],
  // 5
  ["Science · Tech", "Which of the following statements regarding Artificial Intelligence (AI) is/are correct?",
    ["Machine Learning is a subset of Artificial Intelligence.", "Deep Learning uses artificial neural networks with many layers.", "A Large Language Model (LLM) is trained on very large amounts of text data.", "More than one of the above"], "D",
    "All three statements are correct."],
  // 6
  ["Mathematics", "If the radius of a circle is increased by 10%, its area increases by:",
    ["20%", "10%", "11%", "None of the above"], "D",
    "Area ∝ r². 1.1² = 1.21 → 21% increase, which is not listed."],
  // 7
  ["Economy · Budget", stQ("Consider the following statements about the Union Budget 2026-27:",
    ["The fiscal deficit has been targeted at 4.3% of GDP.", "Capital expenditure has been budgeted at about ₹12.2 lakh crore.", "The revenue deficit has been targeted at 3% of GDP."]),
    S3A, "B", "Fiscal deficit 4.3% of GDP and capex about ₹12.2 lakh crore. The revenue deficit target is about 1.5% of GDP, not 3%.", true],
  // 8
  ["Bihar · Agriculture", stQ("Consider the following statements about Makhana (fox nut):",
    ["Makhana is the seed of Euryale ferox, an aquatic plant grown in ponds and wetlands.", "'Mithila Makhana' has received a Geographical Indication (GI) tag.", "The Union Budget 2025-26 announced the setting up of a Makhana Board in Bihar."]),
    ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "D",
    "All correct. Mithila Makhana got its GI tag in 2022, and Budget 2025-26 announced the Makhana Board."],
  // 9
  ["Bihar · Schemes", "In 2026 Bihar decided to implement the Pradhan Mantri Fasal Bima Yojana (PMFBY) again. Which State scheme had Bihar been running in its place since 2018?",
    ["Bihar Rajya Fasal Sahayata Yojana", "Mukhyamantri Kisan Bima Yojana", "Bihar Krishi Suraksha Kavach", "Jal-Jeevan-Hariyali Abhiyan"], "A",
    "Bihar left PMFBY in 2018 and ran the Bihar Rajya Fasal Sahayata Yojana in its place."],
  // 10
  ["Polity", stQ("Consider the following statements:",
    ["The Election Commission of India conducts elections to Panchayats and Municipalities.", "Article 324 vests the superintendence, direction and control of elections in the Election Commission of India.", "The Chief Election Commissioner can be removed from office only in the manner and on the grounds of a judge of the Supreme Court."]),
    S3A, "C", "Panchayat and municipal elections are run by the State Election Commissions (Arts 243K/243ZA), so 1 is wrong. 2 and 3 are correct."],
  // 11
  ["Environment", "Which of the following is/are greenhouse gas(es)?",
    ["Nitrogen", "Nitrous oxide", "Argon", "More than one of the above"], "B",
    "N₂O is a potent greenhouse gas. N₂ and Ar do not absorb infrared radiation."],
  // 12
  ["Geography · World", stQ("Consider the following statements:",
    ["The Bab-el-Mandeb strait connects the Red Sea with the Mediterranean Sea.", "The Strait of Malacca separates the Malay Peninsula from the island of Sumatra.", "The Strait of Hormuz connects the Persian Gulf with the Gulf of Oman."]),
    S3B, "B", "Bab-el-Mandeb connects the Red Sea with the Gulf of Aden; the Red Sea reaches the Mediterranean through the Suez Canal. 2 and 3 are correct."],
  // 13
  ["History · Ancient", arQ("Magadha emerged as the most powerful of the sixteen Mahajanapadas.", "Magadha had access to rich iron-ore deposits and fertile, well-watered land of the middle Gangetic plain."),
    AR, "A", "Iron for weapons and tools, plus a surplus-producing fertile plain, are classic reasons for Magadha's rise."],
  // 14
  ["Science · Biology", stQ("Consider the following statements:",
    ["Insulin is secreted by the alpha cells of the islets of Langerhans.", "Diabetes insipidus is caused by deficiency of the antidiuretic hormone (ADH, vasopressin)."]),
    TWO, "B", "Insulin comes from beta cells; alpha cells secrete glucagon. Statement 2 is correct."],
  // 15
  ["Economy", stQ("Consider the following statements:",
    ["The Consumer Price Index (CPI) in India is compiled by the National Statistics Office (NSO) under MoSPI.", "The Wholesale Price Index (WPI) is compiled by the Office of the Economic Adviser, DPIIT.", "Under the flexible inflation targeting framework, the RBI targets CPI inflation of 4% with a tolerance band of ±2%."]),
    S3A, "D", "All three are correct."],
  // 16
  ["Reasoning", "If PATNA is coded as QBUOB, then how is GAYA coded in the same language?",
    ["IBZB", "HBYB", "HBZB", "HCZB"], "C",
    "Each letter moves +1: G→H, A→B, Y→Z, A→B = HBZB."],
  // 17
  ["Polity", arQ("The Directive Principles of State Policy cannot be enforced by any court.", "The Directive Principles are contained in Part IV of the Constitution."),
    AR, "B", "Both are true, but non-justiciability comes from the express bar in Article 37, not merely from their placement in Part IV.", true],
  // 18
  ["Current Affairs", stQ("Consider the following statements about the Census 2027:",
    ["It will include enumeration of castes.", "The reference date for most of the country is 00:00 hours of 1 March 2027.", "It will be India's first digital census, with data collected through mobile applications."], HOWMANY),
    HM3, "C", "All three are correct. Snow-bound areas use 1 October 2026 as the reference date."],
  // 19
  ["Science · Biology", arQ("Deficiency of vitamin K delays the clotting of blood.", "Vitamin K is needed by the liver for the synthesis of prothrombin and other clotting factors."),
    AR, "A", "Vitamin K is needed to make prothrombin and factors VII, IX and X, so a deficiency delays clotting."],
  // 20
  ["Bihar · GI tags", "Consider the following pairs (GI product of Bihar : District/Region):\n1. Shahi Litchi : Muzaffarpur\n2. Katarni rice : Bhagalpur\n3. Silao Khaja : Nalanda\n4. Jardalu mango : Darbhanga\nHow many of the pairs given above are correctly matched?",
    HM4, "C", "Jardalu mango belongs to Bhagalpur, not Darbhanga. The other three pairs are correct."],
  // 21
  ["Science · Biology", "Which of the following are endocrine (ductless) glands?",
    ["Thyroid", "Pituitary", "Salivary gland", "More than one of the above"], "D",
    "Thyroid and pituitary are endocrine glands. The salivary gland is exocrine because it has ducts."],
  // 22
  ["History · Modern", arQ("Mahatma Gandhi withdrew the Non-Cooperation Movement in February 1922.", "A violent mob set fire to a police station at Chauri Chaura, killing 22 policemen."),
    AR, "A", "The Chauri Chaura violence of 5 February 1922 led Gandhi to call off the movement (Bardoli, 12 February 1922)."],
  // 23
  ["Geography · Climate", "Which of the following statements about the Indian monsoon is/are correct?",
    ["The south-west monsoon normally sets in over Kerala around 1 June.", "The Tamil Nadu coast receives most of its annual rainfall during June–September.", "La Niña years are generally associated with below-normal monsoon rainfall in India.", "More than one of the above"], "A",
    "Tamil Nadu gets most of its rain from the north-east monsoon (Oct–Dec). La Niña usually brings above-normal rain; it is El Niño that brings below-normal rain. Only (A) is correct."],
  // 24
  ["Science · Biology", "Which of the following statements about DNA is/are correct?",
    ["It has a double-helix structure.", "Adenine pairs with thymine.", "It contains ribose sugar.", "More than one of the above"], "D",
    "(A) and (B) are correct. DNA contains deoxyribose; RNA contains ribose."],
  // 25
  ["History · Modern", stQ("Consider the following statements about the Government of India Act, 1935:",
    ["It abolished separate electorates.", "It provided for an All-India Federation, which never came into existence.", "It introduced provincial autonomy and ended dyarchy in the provinces."]),
    S3A, "C", "The Act extended separate electorates (to depressed classes, women and labour) rather than abolishing them. 2 and 3 are correct."],
  // 26
  ["Current Affairs · Defence", "Which of the following statements about 'Operation Sindoor' is/are correct?",
    ["It was launched by India in May 2025.", "It was a response to the terror attack at Pahalgam in April 2025.", "It targeted terrorist infrastructure in Pakistan and Pakistan-occupied Kashmir.", "More than one of the above"], "D",
    "All three are correct (strikes of 7 May 2025)."],
  // 27
  ["Art & Culture", stQ("Consider the following statements:",
    ["According to tradition, Kabir was a disciple of Ramananda.", "Chaitanya Mahaprabhu popularised 'sankirtan' (congregational singing of the Lord's name) in Bengal."]),
    TWO, "C", "Both are correct."],
  // 28
  ["Polity · Bihar", stQ("Consider the following statements:",
    ["Bihar was the first State to provide 50% reservation for women in Panchayati Raj Institutions.", "The 73rd Constitutional Amendment Act added Part IX to the Constitution.", "The 73rd Amendment requires that not less than one-third of the seats in Panchayats be reserved for women."]),
    ["1 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "D",
    "Bihar introduced 50% reservation in 2006, the first State to do so. Part IX and the one-third reservation (Art 243D) are also correct."],
  // 29
  ["Geography · India", matchQ("Match List-I (River) with List-II (Place of origin):", [["Godavari", "Amarkantak"], ["Narmada", "Talakaveri (Brahmagiri hills)"], ["Mahanadi", "Trimbakeshwar (Nashik)"], ["Kaveri", "Sihawa (Dhamtari)"]]),
    ["a-1, b-3, c-4, d-2", "a-3, b-2, c-4, d-1", "a-3, b-1, c-4, d-2", "a-1, b-4, c-2, d-3"], "C",
    "Godavari–Trimbakeshwar (3), Narmada–Amarkantak (1), Mahanadi–Sihawa (4), Kaveri–Talakaveri (2)."],
  // 30
  ["Bihar · Culture", "Which of the following works was written by Bhikhari Thakur, the Bhojpuri playwright and folk artist of Bihar?",
    ["Bidesiya", "Maila Anchal", "Rashmirathi", "More than one of the above"], "A",
    "Bidesiya is by Bhikhari Thakur. Maila Anchal is by Phanishwar Nath Renu and Rashmirathi by Ramdhari Singh Dinkar."],
  // 31
  ["Economy · Banking", stQ("Consider the following statements:",
    ["Regional Rural Banks are owned by the Central Government, the sponsor bank and the State Government in the ratio 50 : 35 : 15.", "NABARD was set up in 1982 on the recommendation of the B. Sivaraman Committee.", "The first Regional Rural Bank, 'Prathama Bank', was set up at Moradabad in Uttar Pradesh."], HOWMANY),
    HM3, "C", "All three are correct. NABARD came from the CRAFICARD committee chaired by B. Sivaraman."],
  // 32
  ["Mathematics", "By selling an article for ₹1,140, a shopkeeper loses 5%. At what price should he sell it to gain 5%?",
    ["₹1,200", "₹1,250", "₹1,260", "₹1,280"], "C",
    "CP = 1140/0.95 = 1200. SP for a 5% gain = 1200 × 1.05 = ₹1,260."],
  // 33
  ["Polity", "Which of the following States has/have a Legislative Council (Vidhan Parishad)?",
    ["Bihar", "West Bengal", "Rajasthan", "More than one of the above"], "A",
    "Only Bihar has one. West Bengal abolished its council in 1969, and Rajasthan's proposal has not been enacted."],
  // 34
  ["Current Affairs · Sports", stQ("Consider the following statements about the 20th Asian Games (2026):",
    ["The Games were held in Aichi-Nagoya, Japan.", "India finished fourth in the medal table with 85 medals.", "India's medal tally was higher than its record haul of 106 medals at Hangzhou (2022)."]),
    S3A, "B", "Aichi-Nagoya hosted the Games. If India won 85 medals, that is below the 106 won at Hangzhou, so 3 is wrong. Check India's final tally and rank.", true],
  // 35
  ["History · Medieval", stQ("Consider the following statements about Sher Shah Suri:",
    ["He issued a silver coin called the 'Rupiya'.", "He defeated Humayun at Chausa (1539) and at Kannauj/Bilgram (1540).", "His tomb is located at Sasaram in present-day Rohtas district of Bihar."], HOWMANY),
    HM3, "C", "All three are correct."],
  // 36
  ["Geography · Physical", arQ("Places on the Equator have nearly equal days and nights throughout the year.", "The Earth's axis is inclined at an angle of 66½° to the plane of its orbit."),
    AR, "B", "Both are true. Days and nights stay equal at the Equator because the circle of illumination always bisects it. The tilt explains why day length varies at other latitudes, not the equality at the Equator."],
  // 37
  ["Environment", matchQ("Match List-I (Protected area) with List-II (Known for):", [["Kaziranga National Park", "Snow leopard"], ["Gir National Park", "Asiatic lion"], ["Hemis National Park", "One-horned rhinoceros"], ["Keoladeo National Park", "Migratory water birds"]]),
    ["a-3, b-1, c-2, d-4", "a-3, b-4, c-1, d-2", "a-3, b-2, c-1, d-4", "a-2, b-1, c-4, d-3"], "C",
    "Kaziranga–rhino (3), Gir–lion (2), Hemis–snow leopard (1), Keoladeo–birds (4)."],
  // 38
  ["Science · Chemistry", "Liquefied Petroleum Gas (LPG) used as domestic cooking fuel mainly consists of:",
    ["Methane and ethane", "Carbon monoxide and hydrogen", "Ethylene and acetylene", "Butane and propane"], "D",
    "LPG is mostly butane and propane. CNG is mostly methane."],
  // 39
  ["History · Modern", stQ("Consider the following statements about 'Vande Mataram', which completed 150 years:",
    ["It was written by Bankim Chandra Chattopadhyay.", "It forms part of his novel 'Anandamath'.", "It was adopted as the National Anthem of India on 24 January 1950."]),
    S3A, "B", "On 24 January 1950 it was adopted as the National Song. The National Anthem adopted that day was Jana Gana Mana."],
  // 40
  ["Bihar · Freedom struggle", "Swami Sahajanand Saraswati is associated with which of the following?",
    ["Formation of the Bihar Provincial Kisan Sabha (1929)", "Presiding over the first session of the All India Kisan Sabha at Lucknow (1936)", "The Bakasht land struggle in Bihar", "More than one of the above"], "D",
    "He is associated with all three."],
  // 41
  ["Bihar · Current Affairs", stQ("Consider the following statements about developments in Bihar in 2026:",
    ["With the launch of the Patna Water Metro, Patna became the second city in India after Kochi to have a water metro service.", "The Bihar Cabinet approved a Silt Management Policy in November 2026.", "A Centre of Excellence in Artificial Intelligence was set up at IIT Patna."]),
    S3A, "B", "The water-metro and silt-policy statements match 2026 reports. The AI Centre of Excellence at IIT Patna is doubtful (earlier AI CoEs went to other IITs). Check this against the official key.", true],
  // 42
  ["Science · Physics", arQ("Sound cannot travel through a vacuum.", "Sound waves are transverse waves."),
    AR, "C", "Sound needs a medium, so A is true. In air, sound waves are longitudinal, so R is false."],
  // 43
  ["Mathematics", "The LCM of two numbers is 180 and their HCF is 6. If one of the numbers is 30, the other number is:",
    ["24", "30", "42", "36"], "D", "LCM × HCF = product of the numbers, so the other number = 180 × 6 / 30 = 36."],
  // 44
  ["Geography · India", stQ("Consider the following statements about the Himalayas:",
    ["The Shiwaliks form the outermost range of the Himalayas.", "Longitudinal valleys called 'Duns', such as Dehradun, lie between the Lesser Himalaya and the Shiwaliks.", "The core of the Greater Himalaya (Himadri) is composed of granite."], HOWMANY),
    HM3, "C", "All three are correct (NCERT)."],
  // 45
  ["History · Modern", "Consider the following events:\n1. Gandhi–Irwin Pact\n2. Communal Award\n3. Arrival of the Simon Commission in India\n4. Lahore session of the Congress (Purna Swaraj resolution)\nSelect the correct chronological order (earliest first):",
    ["3, 4, 1, 2", "1, 4, 3, 2", "3, 4, 2, 1", "4, 1, 2, 3"], "A",
    "Simon Commission (1928) → Lahore session (December 1929) → Gandhi–Irwin Pact (March 1931) → Communal Award (August 1932)."],
  // 46
  ["Science · Chemistry", stQ("Consider the following statements:",
    ["Rusting of iron requires the presence of both oxygen (air) and water (moisture).", "Galvanisation is the process of coating iron or steel with a thin layer of zinc."]),
    TWO, "C", "Both are correct."],
  // 47
  ["Polity", "Consider the following pairs (Schedule : Subject):\n1. Eighth Schedule : Languages\n2. Tenth Schedule : Anti-defection\n3. Sixth Schedule : Administration of tribal areas in Assam, Meghalaya, Tripura and Mizoram\n4. Eleventh Schedule : Municipalities\nWhich of the pairs given above is/are correctly matched?",
    ["1 and 2 only", "1, 2 and 3 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "B",
    "The Eleventh Schedule covers Panchayats. Municipalities are in the Twelfth Schedule."],
  // 48
  ["Bihar · Current Affairs", "Who became the first Chief Minister of Bihar from the Bharatiya Janata Party in April 2026?",
    ["Giriraj Singh", "Vijay Kumar Sinha", "Samrat Choudhary", "Nityanand Rai"], "C",
    "Samrat Choudhary took over after Nitish Kumar moved to the Rajya Sabha.", true],
  // 49
  ["Economy", matchQ("Match List-I (Committee) with List-II (Subject):", [["M. Narasimham Committee", "Tax reforms"], ["Raja J. Chelliah Committee", "Measurement of poverty"], ["C. Rangarajan Expert Group (2014)", "Banking sector reforms"], ["Urjit Patel Committee (2014)", "Monetary policy framework"]]),
    ["a-2, b-1, c-3, d-4", "a-3, b-4, c-2, d-1", "a-1, b-2, c-4, d-3", "a-3, b-1, c-2, d-4"], "D",
    "Narasimham–banking (3), Chelliah–tax (1), Rangarajan–poverty (2), Urjit Patel–monetary policy (4)."],
  // 50
  ["Bihar · Ancient", "Which of the following Chinese travellers stayed and studied at Nalanda Mahavihara?",
    ["Hiuen Tsang (Xuanzang)", "I-tsing (Yijing)", "Fa-Hien (Faxian)", "More than one of the above"], "D",
    "Xuanzang and I-tsing both studied at Nalanda. Fa-Hien came earlier (around 400 CE), before Nalanda became a major centre of learning."],
  // 51
  ["Reasoning", "What is the angle between the hour hand and the minute hand of a clock at 3 : 40?",
    ["120°", "130°", "140°", "125°"], "B", "|30×3 − 5.5×40| = |90 − 220| = 130°."],
  // 52
  ["Geography · India", stQ("Consider the following statements about Indian soils:",
    ["Black soil is generally rich in iron, lime and magnesium but poor in phosphorus.", "The 'bhangar' alluvium is newer than the 'khadar' alluvium.", "Laterite soil develops under high temperature and heavy rainfall with alternate wet and dry seasons, as a result of intense leaching."]),
    S3B, "C", "Bhangar is the older alluvium; khadar is the newer flood-plain alluvium. 1 and 3 are correct."],
  // 53
  ["Science · Space", stQ("Consider the following statements:",
    ["The Vikram lander of Chandrayaan-3 landed near the south pole of the Moon on 23 August 2023.", "The landing site of Vikram has been named 'Shiv Shakti Point'.", "Aditya-L1, India's solar mission, has been placed in a halo orbit around the Lagrange point L2."]),
    S3A, "B", "Aditya-L1 orbits Lagrange point L1, not L2. 1 and 2 are correct."],
  // 54
  ["Polity", stQ("Consider the following statements about a National Emergency under Article 352:",
    ["It can be declared on the grounds of war, external aggression or armed rebellion.", "The words 'armed rebellion' replaced 'internal disturbance' through the 44th Amendment Act, 1978.", "The proclamation must be approved by both Houses of Parliament within two months."], HOWMANY),
    HM3, "B", "Since the 44th Amendment, approval is needed within one month (it was two months earlier). 1 and 2 are correct."],
  // 55
  ["Bihar · Economy", stQ("According to the Bihar Economic Survey 2025-26, consider the following statements:",
    ["Bihar's per capita GSDP at current prices in 2024-25 was ₹76,490.", "Bihar's GSDP grew by 8.6% at constant prices in 2024-25.", "Bihar's per capita NSDP is more than half of the all-India average."]),
    S3B, "A", "Bihar's per capita income is only about one-third of the national average, so 3 is wrong.", true],
  // 56
  ["Bihar · Culture", stQ("Consider the following statements about festivals of Bihar:",
    ["Chhath is dedicated to the Sun God (Surya) and Chhathi Maiya.", "Sama-Chakeva is a festival of the Mithila region celebrating the bond between brothers and sisters.", "During the Shravani Mela, devotees carry Ganga water from Sultanganj to Baba Baidyanath Dham at Deoghar."]),
    S3B, "D", "All three are correct."],
  // 57
  ["Geography · India", "Which is the highest peak of the Western Ghats and of peninsular India?",
    ["Doddabetta", "Dhupgarh", "Mahendragiri", "Anamudi"], "D", "Anamudi (2,695 m) is in Kerala."],
  // 58
  ["Current Affairs · Defence", "'Project Kusha', whose system was tested in July 2026, relates to India's indigenous:",
    ["Long-range surface-to-air missile (LR-SAM) system", "Hypersonic glide vehicle", "Nuclear-powered attack submarine", "Fighter aircraft engine"], "A",
    "Project Kusha is DRDO's long-range air-defence (LR-SAM) programme."],
  // 59
  ["Bihar · 1857", stQ("Consider the following statements about the Revolt of 1857 in Bihar:",
    ["Kunwar Singh was captured by the British and died in captivity at Allahabad.", "Kunwar Singh of Jagdishpur led the revolt in the Shahabad region.", "Peer Ali, a bookseller of Patna, was hanged on the orders of Commissioner William Tayler."]),
    S3B, "B", "Kunwar Singh was never captured. He died a free man at Jagdishpur in April 1858, after recapturing it. 2 and 3 are correct."],
  // 60
  ["Science · Chemistry", "The Bhopal gas tragedy of December 1984 was caused by the leakage of:",
    ["Mustard gas", "Phosgene", "Hydrogen sulphide", "Methyl isocyanate"], "D", "Methyl isocyanate (MIC) leaked from the Union Carbide plant."],
  // 61
  ["Mathematics", "A train 240 m long crosses an electric pole in 12 seconds. What is the speed of the train?",
    ["72 km/h", "60 km/h", "80 km/h", "54 km/h"], "A", "240/12 = 20 m/s; 20 × 18/5 = 72 km/h."],
  // 62
  ["Environment", stQ("Consider the following statements:",
    ["The Montreal Protocol is mainly concerned with reducing emissions of carbon dioxide.", "The Kyoto Protocol was adopted in 1997.", "The Paris Agreement aims to hold the rise in global average temperature to well below 2 °C above pre-industrial levels."]),
    S3B, "B", "The Montreal Protocol phases out ozone-depleting substances such as CFCs, not CO₂. 2 and 3 are correct."],
  // 63
  ["History · Ancient", stQ("With reference to the inscriptions of Ashoka, consider the following statements:",
    ["The name 'Ashoka' appears in the Maski and Gujarra minor rock edicts.", "Most of Ashoka's inscriptions are in the Prakrit language and written in the Brahmi script.", "The Rummindei pillar inscription records that the village of Lumbini was exempted from 'bali' and had to pay only one-eighth share as 'bhaga'."]),
    S3B, "D", "All three are correct."],
  // 64
  ["Science · Chemistry", "Which of the following are allotropes of carbon?",
    ["Graphene", "Fullerene", "Diamond", "More than one of the above"], "D", "All three are allotropes of carbon."],
  // 65
  ["Geography · World", "Which of the following is the deepest known point of the Earth's oceans?",
    ["Challenger Deep", "Java (Sunda) Trench", "Puerto Rico Trench", "Tonga Trench"], "A", "Challenger Deep in the Mariana Trench is about 10.9 km deep."],
  // 66
  ["Bihar · Current Affairs", stQ("Consider the following statements about the Bihar Legislative Assembly election held in November 2025:",
    ["The NDA won 202 of the 243 seats.", "The BJP emerged as the single largest party with 89 seats.", "Polling was held in a single phase across the State."], HOWMANY),
    HM3, "B", "Polling was held in two phases (6 and 11 November 2025). 1 and 2 are correct."],
  // 67
  ["Polity", "Which Article of the Constitution provides for the Comptroller and Auditor General of India?",
    ["Article 148", "Article 280", "Article 315", "Article 324"], "A", "Art 148 is the CAG. Art 280 is the Finance Commission, Art 315 the PSCs and Art 324 the Election Commission."],
  // 68
  ["Mathematics", "The average of five numbers is 28. If one number is removed, the average of the remaining four numbers becomes 25. Which number was removed?",
    ["43", "35", "38", "40"], "D", "5×28 − 4×25 = 140 − 100 = 40."],
  // 69
  ["Bihar · Freedom struggle", arQ("The Champaran Satyagraha (1917) was Mahatma Gandhi's first satyagraha in India.", "It was launched against the 'tinkathia' system imposed on peasants by European indigo planters."),
    AR, "B", "Both are true. R says why the satyagraha was launched, not why it was Gandhi's first in India."],
  // 70
  ["Current Affairs · Reports", "In UNDP's Human Development Report 2026, India's rank in the Human Development Index is:",
    ["121st", "130th", "127th", "134th"], "B", "India was 130th in HDR 2025. Check the 2026 rank against the official key.", true],
  // 71
  ["Bihar · History", "Consider the following events:\n1. Establishment of Patna University\n2. Separation of Orissa from Bihar\n3. Creation of the province of Bihar and Orissa\n4. Creation of Jharkhand\nSelect the correct chronological order (earliest first):",
    ["4, 1, 2, 3", "3, 1, 4, 2", "3, 1, 2, 4", "1, 2, 4, 3"], "C",
    "Bihar and Orissa province (1912) → Patna University (1917) → Orissa separated (1936) → Jharkhand (2000)."],
  // 72
  ["Economy · Schemes", "Which of the following schemes provides a guaranteed monthly pension, mainly to workers in the unorganised sector?",
    ["Pradhan Mantri Jeevan Jyoti Bima Yojana", "Atal Pension Yojana", "Pradhan Mantri Suraksha Bima Yojana", "More than one of the above"], "B",
    "Atal Pension Yojana gives a guaranteed ₹1,000–5,000 a month from age 60. PMJJBY and PMSBY are insurance schemes."],
  // 73
  ["Geography · Society", "Consider the following pairs (Tribe : State where mainly found):\n1. Toda : Tamil Nadu\n2. Bhil : Rajasthan\n3. Chenchu : Assam\n4. Tharu : Bihar\nWhich of the pairs given above is/are correctly matched?",
    ["1, 2 and 4 only", "2 and 3 only", "1, 3 and 4 only", "1, 2, 3 and 4"], "A",
    "The Chenchus live in Andhra Pradesh and Telangana (Nallamala hills), not Assam."],
  // 74
  ["Science · Biology", stQ("Consider the following statements:",
    ["A person with blood group O is known as a universal donor.", "Blood group AB has both A and B antigens on the red blood cells and no anti-A or anti-B antibodies in the plasma.", "The Rh factor was first discovered in rhesus monkeys."]),
    S3B, "D", "All three are correct."],
  // 75
  ["Geography · Bihar", stQ("Consider the following statements about Bihar:",
    ["Bihar is a landlocked state that shares an international border with Nepal.", "The Tropic of Cancer passes through Bihar.", "Bihar shares its boundaries with Uttar Pradesh, Jharkhand and West Bengal."]),
    S3B, "C", "The Tropic of Cancer passes through Jharkhand, south of Bihar. 1 and 3 are correct."],
  // 76
  ["Science · Chemistry", matchQ("Match List-I (Common name) with List-II (Chemical formula):", [["Baking soda", "NaHCO₃"], ["Washing soda", "CaOCl₂"], ["Plaster of Paris", "Na₂CO₃·10H₂O"], ["Bleaching powder", "CaSO₄·½H₂O"]]),
    ["a-4, b-3, c-1, d-2", "a-1, b-3, c-4, d-2", "a-1, b-2, c-4, d-3", "a-3, b-4, c-2, d-1"], "B",
    "Baking soda NaHCO₃ (1), washing soda Na₂CO₃·10H₂O (3), POP CaSO₄·½H₂O (4), bleaching powder CaOCl₂ (2)."],
  // 77
  ["Polity · Bihar", "Who presided over the first meeting of the Constituent Assembly on 9 December 1946 as its temporary (provisional) Chairman?",
    ["Dr. Rajendra Prasad", "Dr. Sachchidananda Sinha", "Dr. B.R. Ambedkar", "More than one of the above"], "B",
    "Dr. Sachchidananda Sinha, the oldest member, was provisional Chairman. Dr. Rajendra Prasad was elected permanent President on 11 December 1946."],
  // 78
  ["Reasoning", "Ravi walks 5 km towards the north, turns right and walks 3 km, then turns right again and walks 9 km. How far and in which direction is he now from his starting point?",
    ["4 km, South", "5 km, North-East", "5 km, South-East", "7 km, South-West"], "C",
    "Net position: 3 km east and 4 km south. Distance = √(9+16) = 5 km, to the south-east."],
  // 79
  ["Polity", matchQ("Match List-I (Article) with List-II (Subject):", [["Article 32", "Uniform Civil Code"], ["Article 44", "Right to Constitutional Remedies"], ["Article 51A", "Financial Emergency"], ["Article 360", "Fundamental Duties"]]),
    ["a-2, b-1, c-4, d-3", "a-2, b-3, c-4, d-1", "a-4, b-1, c-2, d-3", "a-1, b-4, c-3, d-2"], "A",
    "Art 32 Constitutional Remedies (2), Art 44 UCC (1), Art 51A Fundamental Duties (4), Art 360 Financial Emergency (3)."],
  // 80
  ["Current Affairs · Sports", stQ("Consider the following statements about the FIFA World Cup 2026:",
    ["It was jointly hosted by the United States, Canada and Mexico.", "Kylian Mbappé won the Golden Ball as the best player of the tournament.", "Spain won the title by defeating Argentina in the final."]),
    S3B, "C", "Co-hosting by the USA, Canada and Mexico is certain. The final result and the Golden Ball winner come from July 2026 — check both.", true],
  // 81
  ["Environment", arQ("Ozone present in the stratosphere is beneficial for life on the Earth.", "Stratospheric ozone absorbs most of the harmful ultraviolet (UV-B and UV-C) radiation coming from the Sun."),
    AR, "A", "R directly explains why stratospheric ozone is beneficial."],
  // 82
  ["Bihar · Ancient", stQ("Consider the following statements regarding Buddhist councils:",
    ["The Second Buddhist Council was held at Vaishali during the reign of Kalashoka.", "The Fourth Buddhist Council was held at Rajagriha under the patronage of Kanishka.", "The Third Buddhist Council was held at Pataliputra under the presidency of Moggaliputta Tissa."]),
    S3C, "B", "The Fourth Council was held at Kundalvana in Kashmir. Rajagriha hosted the First Council (under Ajatashatru). 1 and 3 are correct."],
  // 83
  ["Science · Physics", stQ("Consider the following statements:",
    ["A rainbow is formed by dispersion, refraction and internal reflection of sunlight in raindrops.", "The twinkling of stars is due to total internal reflection of starlight.", "Optical fibres work on the principle of total internal reflection."]),
    S3C, "B", "Stars twinkle because of atmospheric refraction, not total internal reflection. 1 and 3 are correct."],
  // 84
  ["Polity", "Which of the following statements about the Rajya Sabha is/are correct?",
    ["It is a permanent House and is not subject to dissolution.", "Its members are directly elected by the people of the States.", "A Money Bill can be introduced in the Rajya Sabha.", "More than one of the above"], "A",
    "Rajya Sabha members are elected indirectly by MLAs, and Money Bills can be introduced only in the Lok Sabha. Only (A) is correct."],
  // 85
  ["Current Affairs · IR", stQ("Consider the following statements:",
    ["India holds the chairship of BRICS in 2026.", "The G20 presidency for 2026 is held by the United States of America."]),
    TWO, "C", "Both are correct. India chairs BRICS in 2026, and the USA holds the G20 presidency after South Africa (2025)."],
  // 86
  ["Bihar · Economy", "The total size of the Bihar Budget for 2026-27 presented in the Bihar Legislative Assembly is approximately:",
    ["₹2.79 lakh crore", "₹3.17 lakh crore", "₹4.12 lakh crore", "₹3.48 lakh crore"], "D",
    "₹3.17 lakh crore was the size of the 2025-26 budget; 2026-27 is about ₹3.48 lakh crore.", true],
  // 87
  ["Science · Biology", matchQ("Match List-I (Disease) with List-II (Causative organism):", [["Typhoid", "Fungus"], ["Malaria", "Bacterium"], ["Ringworm", "Virus"], ["Poliomyelitis", "Protozoan"]]),
    ["a-4, b-1, c-3, d-2", "a-2, b-3, c-1, d-4", "a-1, b-4, c-2, d-3", "a-2, b-4, c-1, d-3"], "D",
    "Typhoid is bacterial (2), malaria protozoan (4), ringworm fungal (1), polio viral (3)."],
  // 88
  ["Geography · India", stQ("Consider the following statements about Indian ports:",
    ["Deendayal Port (Kandla) in Gujarat is a tidal port.", "Kamarajar Port (Ennore) was India's first corporatised major port.", "Paradip Port is located in Andhra Pradesh."]),
    S3A, "B", "Paradip is in Odisha. 1 and 2 are correct."],
  // 89
  ["History · Ancient", "Consider the following events of ancient Indian history:\n1. Mahaparinirvana of the Buddha\n2. Invasion of north-west India by Alexander\n3. Kalinga war fought by Ashoka\n4. Shifting of the Magadhan capital to Pataliputra by Udayin\nSelect the correct chronological order (earliest first):",
    ["1, 4, 3, 2", "2, 4, 1, 3", "1, 4, 2, 3", "4, 2, 3, 1"], "C",
    "Buddha (about 483 BCE) → Udayin moves the capital (about 460 BCE) → Alexander (326 BCE) → Kalinga war (about 261 BCE)."],
  // 90
  ["Science · Physics", "Which of the following is/are vector quantity/quantities?",
    ["Work", "Momentum", "Energy", "More than one of the above"], "B", "Work and energy are scalars. Momentum (mv) is a vector."],
  // 91
  ["Current Affairs · Sports", "At the Commonwealth Games 2026 held in Glasgow, India finished at which position in the medal table?",
    ["Fourth", "Third", "Second", "Fifth"], "A", "India finished fourth in 2022. The Glasgow 2026 position is not confirmed here — check the official key.", true],
  // 92
  ["Bihar · Personalities", "Which leader of Bihar is popularly known as 'Bihar Kesari'?",
    ["Dr. Rajendra Prasad", "Anugrah Narayan Sinha", "Jayaprakash Narayan", "Shri Krishna Sinha"], "D",
    "Shri Krishna Sinha, Bihar's first Chief Minister, was called Bihar Kesari. Anugrah Narayan Sinha was 'Bihar Vibhuti'."],
  // 93
  ["Mathematics", "The price of sugar rises by 25%. By what percentage must a family reduce its consumption of sugar so that its expenditure on sugar does not change?",
    ["22.5%", "25%", "20%", "15%"], "C", "Reduction = 25/125 × 100 = 20%."],
  // 94
  ["History · Medieval", "Consider the following battles:\n1. Battle of Talikota\n2. Battle of Khanwa\n3. Second Battle of Panipat\n4. Battle of Chandawar\nSelect the correct chronological order (earliest first):",
    ["4, 2, 3, 1", "4, 2, 1, 3", "3, 2, 4, 1", "2, 3, 1, 4"], "A",
    "Chandawar (1194) → Khanwa (1527) → Second Panipat (1556) → Talikota (1565)."],
  // 95
  ["Mathematics", "A sum of ₹7,200 is divided among A, B and C in the ratio 2 : 3 : 4. By how much does C's share exceed A's share?",
    ["₹800", "₹1,600", "₹2,400", "₹1,200"], "B", "One part = 7200/9 = 800. C − A = (4 − 2) × 800 = ₹1,600."],
  // 96
  ["Economy · Current", stQ("Consider the following statements about the Monetary Policy Committee (MPC) meeting of the RBI held on 2–4 December 2026:",
    ["It was the second consecutive cut in the repo rate.", "It raised the policy repo rate by 50 basis points to 6.00%.", "It retained a 'calibrated tightening' stance."]),
    ["2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "A",
    "Statements 1 and 2 contradict each other; Q120 also says the RBI raised the rate. 'Retained' a tightening stance looks wrong because the earlier stance was neutral. Check against the official key.", true],
  // 97
  ["Science · Physics", arQ("In very cold regions, lakes and ponds freeze from the top downwards, which allows aquatic life to survive in the water below.", "Water has its maximum density at 4 °C."),
    AR, "A", "Because of water's anomalous expansion, water at 4 °C sinks and ice forms on top, insulating the water below."],
  // 98
  ["Geography · India", stQ("Consider the following statements:",
    ["The Eight Degree Channel separates the Andaman Islands from the Nicobar Islands.", "Barren Island, India's only active volcano, lies in the Andaman Sea.", "The Lakshadweep islands are of coral origin."]),
    S3B, "B", "The Ten Degree Channel separates the Andamans from the Nicobars. The Eight Degree Channel separates Minicoy from the Maldives. 2 and 3 are correct."],
  // 99
  ["Polity", "Consider the following events:\n1. Adoption of the Constitution by the Constituent Assembly\n2. First meeting of the Constituent Assembly\n3. Adoption of the Objectives Resolution\n4. Adoption of the National Flag by the Constituent Assembly\nSelect the correct chronological order (earliest first):",
    ["2, 3, 4, 1", "2, 3, 1, 4", "2, 1, 4, 3", "3, 4, 1, 2"], "A",
    "9 December 1946 → 22 January 1947 → 22 July 1947 → 26 November 1949."],
  // 100
  ["Science · Physics", "A body of mass 2 kg is moving with a velocity of 5 m/s. Its kinetic energy is:",
    ["25 J", "10 J", "50 J", "5 J"], "A", "KE = ½mv² = ½ × 2 × 25 = 25 J."],
  // 101
  ["History · Ancient", "Which of the following is/are correct about the Gupta period?",
    ["Aryabhata wrote the 'Aryabhatiya' during this period.", "The Iron Pillar at Mehrauli (Delhi) belongs to this period.", "Kalidasa is traditionally associated with the court of Chandragupta II.", "More than one of the above"], "D",
    "All three are correct."],
  // 102
  ["Bihar · Current Affairs", "Syed Ata Hasnain, who was sworn in as the Governor of Bihar in March 2026, is a retired:",
    ["Air Marshal of the Indian Air Force", "Lieutenant General of the Indian Army", "Indian Police Service officer", "Judge of the Supreme Court"], "B",
    "Lt Gen Syed Ata Hasnain (retd), a former GOC of 15 Corps."],
  // 103
  ["Bihar · Environment", stQ("Consider the following statements about Ramsar sites in Bihar:",
    ["Kanwar Jheel (Kabartal) in Begusarai was the first Ramsar site of Bihar.", "Gokul Jalashay (Buxar) and Udaipur Jheel (West Champaran), both oxbow lakes, were added to the Ramsar list in 2025.", "With Gogabil Lake (Katihar), Bihar now has six Ramsar sites."], HOWMANY),
    HM3, "C", "Bihar's sites: Kanwar (2020), Nagi and Nakti (2024), Gokul and Udaipur (2025), and Gogabil, making six.", true],
  // 104
  ["Polity", stQ("Consider the following statements about the impeachment of the President of India:",
    ["The President can be impeached only for 'violation of the Constitution'.", "Elected members of the State Legislative Assemblies take part in the impeachment process.", "The impeachment charges can be initiated in either House of Parliament."]),
    S3C, "B", "MLAs take part in electing the President but not in impeachment. 1 and 3 are correct."],
  // 105
  ["Science", matchQ("Match List-I (Instrument) with List-II (Used to measure):", [["Hygrometer", "Very high temperatures"], ["Pyrometer", "Earthquake waves"], ["Seismograph", "Purity (density) of milk"], ["Lactometer", "Relative humidity"]]),
    ["a-4, b-3, c-2, d-1", "a-4, b-1, c-2, d-3", "a-2, b-1, c-4, d-3", "a-1, b-2, c-3, d-4"], "B",
    "Hygrometer–humidity (4), pyrometer–high temperature (1), seismograph–earthquakes (2), lactometer–milk (3)."],
  // 106
  ["Current Affairs · Sports", stQ("Consider the following statements about the ICC Men's T20 World Cup 2026:",
    ["It was co-hosted by India and Sri Lanka.", "India defeated New Zealand in the final.", "Sanju Samson was named the Player of the Tournament."], HOWMANY),
    HM3, "C", "India and Sri Lanka co-hosted, and India beat New Zealand in the final. Check the Player of the Tournament against the official key.", true],
  // 107
  ["History · Medieval", matchQ("Match List-I (Book) with List-II (Author):", [["Akbarnama", "Badauni"], ["Tuzuk-i-Babri (Baburnama)", "Gulbadan Begum"], ["Humayun-nama", "Abul Fazl"], ["Muntakhab-ut-Tawarikh", "Babur"]]),
    ["a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1", "a-3, b-4, c-1, d-2", "a-4, b-2, c-1, d-3"], "A",
    "Akbarnama–Abul Fazl (3), Baburnama–Babur (4), Humayun-nama–Gulbadan Begum (2), Muntakhab–Badauni (1)."],
  // 108
  ["Economy", "Which of the following is/are direct taxes in India?",
    ["Corporation tax", "Customs duty", "Goods and Services Tax (GST)", "More than one of the above"], "A",
    "Customs duty and GST are indirect taxes. Only corporation tax is direct."],
  // 109
  ["Geography · India", arQ("The Thar Desert receives very little rainfall from the south-west monsoon.", "The Aravalli range lies parallel to the direction of the Arabian Sea branch of the south-west monsoon winds."),
    AR, "A", "Because the Aravallis run parallel to the winds, they do not block them and there is little orographic rain over Rajasthan."],
  // 110
  ["Reasoning", "Find the next number in the series: 3, 7, 15, 31, 63, ?",
    ["129", "125", "126", "127"], "D", "Each term is ×2 + 1: 63 × 2 + 1 = 127."],
  // 111
  ["History · Modern", "Which one of the following pairs (Congress session : President) is NOT correctly matched?",
    ["1885 Bombay : W.C. Bonnerjee", "1912 Bankipore (Patna) : R.N. Mudholkar", "1929 Lahore : Motilal Nehru", "1922 Gaya : C.R. Das"], "C",
    "Jawaharlal Nehru presided over the 1929 Lahore session. Motilal Nehru presided in 1919 (Amritsar) and 1928 (Calcutta)."],
  // 112
  ["Environment", arQ("Methane is a greenhouse gas.", "Methane is released from flooded paddy fields under anaerobic conditions."),
    AR, "B", "Both are true. R gives a source of methane, not the reason it is a greenhouse gas (absorbing infrared radiation)."],
  // 113
  ["Current Affairs · Reports", stQ("According to the National Family Health Survey-6 (NFHS-6), consider the following statements:",
    ["The Total Fertility Rate (TFR) of Bihar has declined to 2.7.", "India's Total Fertility Rate is 2.0, below the replacement level of 2.1."]),
    TWO, "A", "NFHS-5 figures were India 2.0 and Bihar 3.0. NFHS-6 reportedly puts Bihar at 2.7 and India below 2.0. Check against the official key.", true],
  // 114
  ["Economy", arQ("Financing a budget deficit by borrowing from the Reserve Bank of India (monetisation of deficit) can be inflationary.", "Such borrowing increases the reserve money (high-powered money) in the economy."),
    AR, "A", "Monetisation expands reserve money and, through the money multiplier, the money supply, which can cause inflation."],
  // 115
  ["Science · Chemistry", stQ("Consider the following statements:",
    ["Human blood is slightly alkaline, with a pH of about 7.4.", "Rain water with a pH below 5.6 is called acid rain.", "Milk of magnesia is used as an antacid because it is basic in nature."], HOWMANY),
    HM3, "C", "All three are correct."],
  // 116
  ["Bihar · Freedom struggle", "Under the 'tinkathia' system in Champaran, peasants were compelled to cultivate indigo on what part of their land?",
    ["3/20", "1/3", "3/10", "None of the above"], "A", "3 kathas per bigha of 20 kathas = 3/20."],
  // 117
  ["Polity", stQ("Consider the following statements about the Governor of a State:",
    ["The Governor is appointed by the President by warrant under his hand and seal.", "A person must have completed 35 years of age to be appointed Governor.", "The same person can be appointed Governor of two or more States."], HOWMANY),
    HM3, "C", "All three are correct: Art 155, Art 157 and the 7th Amendment (1956)."],
  // 118
  ["Mathematics", "What is the difference between the compound interest and the simple interest on ₹8,000 for 2 years at 10% per annum?",
    ["₹40", "₹80", "₹160", "₹100"], "B", "For 2 years, CI − SI = P(r/100)² = 8000 × 0.01 = ₹80."],
  // 119
  ["Geography · India", matchQ("Match List-I (Project) with List-II (River):", [["Bhakra Nangal", "Krishna"], ["Hirakud", "Bhagirathi"], ["Nagarjuna Sagar", "Sutlej"], ["Tehri", "Mahanadi"]]),
    ["a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2", "a-4, b-1, c-2, d-3"], "A",
    "Bhakra–Sutlej (3), Hirakud–Mahanadi (4), Nagarjuna Sagar–Krishna (1), Tehri–Bhagirathi (2)."],
  // 120
  ["Economy · Current", arQ("The Reserve Bank of India raised the repo rate in December 2026.", "Retail (CPI) inflation had risen above the upper tolerance limit of 6%."),
    AR, "A", "This assumes the December 2026 hike was a response to CPI inflation above 6%. Check against the official key.", true],
  // 121
  ["Bihar · Art", matchQ("Match List-I (Art form) with List-II (Region of Bihar associated):", [["Madhubani painting", "Mithila"], ["Manjusha art", "Patna"], ["Tikuli art", "Anga (Bhagalpur)"], ["Sujani embroidery", "Muzaffarpur"]]),
    ["a-1, b-3, c-2, d-4", "a-4, b-3, c-2, d-1", "a-1, b-2, c-3, d-4", "a-3, b-2, c-4, d-1"], "A",
    "Madhubani–Mithila (1), Manjusha–Bhagalpur (3), Tikuli–Patna (2), Sujani–Muzaffarpur (4)."],
  // 122
  ["Science · Biology", "Consider the following pairs (Vitamin : Deficiency disease):\n1. Vitamin C : Scurvy\n2. Vitamin D : Rickets\n3. Vitamin B1 (thiamine) : Beri-beri\n4. Vitamin A : Pellagra\nHow many of the pairs given above are correctly matched?",
    HM4, "C", "Pellagra is caused by a lack of B3 (niacin); vitamin A deficiency causes night blindness."],
  // 123
  ["Bihar · Current Affairs", "The Bihar Economic Survey 2025-26 was presented in the Bihar Legislative Assembly in February 2026 by Finance Minister:",
    ["Tarkishore Prasad", "Samrat Choudhary", "Bijendra Prasad Yadav", "Vijay Kumar Choudhary"], "C",
    "Bijendra Prasad Yadav held Finance in the NDA government formed in November 2025.", true],
  // 124
  ["History · Modern", matchQ("Match List-I (Newspaper) with List-II (Person associated):", [["The Bengalee", "M.K. Gandhi"], ["Kesari", "Abul Kalam Azad"], ["Al-Hilal", "Bal Gangadhar Tilak"], ["Young India", "Surendranath Banerjee"]]),
    ["a-1, b-3, c-2, d-4", "a-4, b-1, c-2, d-3", "a-4, b-3, c-2, d-1", "a-3, b-2, c-1, d-4"], "C",
    "Bengalee–Surendranath (4), Kesari–Tilak (3), Al-Hilal–Azad (2), Young India–Gandhi (1)."],
  // 125
  ["Science · Biology", "Which part of the human brain mainly controls balance, posture and coordination of voluntary movements?",
    ["Cerebellum", "Medulla oblongata", "Cerebrum", "Hypothalamus"], "A", "The cerebellum."],
  // 126
  ["Reasoning", "Statements: All pens are books. Some books are tables.\nConclusions: I. Some pens are tables. II. Some tables are books.\nWhich of the conclusions follow(s)?",
    ["Only conclusion I follows", "Only conclusion II follows", "Both I and II follow", "Neither I nor II follows"], "B",
    "'Some books are tables' converts to 'some tables are books', so II follows. The tables need not overlap with pens, so I does not follow."],
  // 127
  ["Geography · World", matchQ("Match List-I (Grassland) with List-II (Region):", [["Pampas", "South Africa"], ["Steppes", "Eurasia"], ["Veld", "Australia"], ["Downs", "Argentina"]]),
    ["a-2, b-1, c-3, d-4", "a-2, b-4, c-1, d-3", "a-4, b-1, c-2, d-3", "a-4, b-2, c-1, d-3"], "D",
    "Pampas–Argentina (4), Steppes–Eurasia (2), Veld–South Africa (1), Downs–Australia (3)."],
  // 128
  ["Bihar · Culture", "Makhdum Sharafuddin Ahmad Yahya Maneri, whose dargah is at Bihar Sharif, belonged to which Sufi silsila?",
    ["Chishti", "Firdausi", "Suhrawardi", "Naqshbandi"], "B", "He was the leading saint of the Firdausi order in Bihar."],
  // 129
  ["Polity", stQ("Consider the following statements:",
    ["Article 17 abolishes 'untouchability' and forbids its practice in any form.", "Article 21A provides for free and compulsory education to all children of 6 to 14 years.", "The right to property is a Fundamental Right under Article 31."]),
    S3B, "A", "The right to property was removed as a Fundamental Right by the 44th Amendment (1978). It is now a legal right under Art 300A."],
  // 130
  ["Geography · Agriculture", "Which of the following is/are kharif crop(s)?",
    ["Mustard", "Cotton", "Gram", "More than one of the above"], "B", "Mustard and gram are rabi crops. Cotton is kharif."],
  // 131
  ["Science · Physics", stQ("Consider the following statements:",
    ["The SI unit of electric charge is the coulomb.", "The electron-volt (eV) is a unit of electric potential difference.", "One kilowatt-hour (kWh) is equal to 3.6 × 10⁶ joules."]),
    S3B, "C", "The electron-volt is a unit of energy (1.6 × 10⁻¹⁹ J), not of potential difference. 1 and 3 are correct."],
  // 132
  ["Bihar · Environment", stQ("Consider the following statements about the Valmiki Tiger Reserve:",
    ["It is located in West Champaran district of Bihar.", "It shares its boundary with Chitwan National Park of Nepal."]),
    TWO, "C", "Both are correct."],
  // 133
  ["Current Affairs · Sports", "Who became the first Indian woman to win an individual recurve archery gold medal at the Asian Games, at Aichi-Nagoya 2026?",
    ["Deepika Kumari", "Kumkum Anil Mohod", "Ankita Bhakat", "Jyothi Surekha Vennam"], "A",
    "Jyothi Surekha Vennam competes in compound, not recurve, so D is out. Check this against the official key.", true],
  // 134
  ["Reasoning", "Pointing to a man, Rita said, \"He is the son of the only son of my grandfather.\" How is the man related to Rita?",
    ["Uncle", "Cousin", "Brother", "Nephew"], "C", "The only son of her grandfather is her father, so his son is her brother."],
  // 135
  ["Polity", arQ("The Speaker of the Lok Sabha does not vacate office when the Lok Sabha is dissolved.", "The Speaker continues in office until immediately before the first meeting of the newly elected Lok Sabha."),
    AR, "A", "Article 94 says so directly."],
  // 136
  ["Science · Chemistry", stQ("Consider the following statements about noble gases:",
    ["They have completely filled valence shells and are chemically very unreactive.", "Helium is used to fill balloons because it is light and non-inflammable.", "Argon is the most abundant noble gas in the Earth's atmosphere."]),
    S3A, "D", "All three are correct. Argon makes up about 0.93% of the atmosphere."],
  // 137
  ["Economy", arQ("An increase in the Cash Reserve Ratio (CRR) reduces the lending capacity of commercial banks.", "CRR is the share of a bank's net demand and time liabilities that must be kept as cash balance with the Reserve Bank of India."),
    AR, "A", "A higher CRR locks more deposits with the RBI, so banks have less to lend."],
  // 138
  ["History · Ancient", "Consider the following pairs (Harappan site : River):\n1. Harappa : Ravi\n2. Lothal : Bhogava\n3. Ropar : Beas\n4. Kalibangan : Ghaggar\nHow many of the pairs given above are correctly matched?",
    HM4, "C", "Ropar is on the Sutlej, not the Beas."],
  // 139
  ["Geography · Bihar", matchQ("Match List-I (Place) with List-II (District/Location):", [["Brahmakund (hot spring)", "West Champaran"], ["Sitakund (hot spring)", "Munger"], ["Kakolat waterfall", "Nawada"], ["Valmiki Tiger Reserve", "Rajgir (Nalanda)"]]),
    ["a-4, b-2, c-3, d-1", "a-2, b-4, c-3, d-1", "a-4, b-1, c-3, d-2", "a-2, b-3, c-1, d-4"], "A",
    "Brahmakund–Rajgir (4), Sitakund–Munger (2), Kakolat–Nawada (3), VTR–West Champaran (1)."],
  // 140
  ["Polity", "Which of the following are constitutional bodies?",
    ["Finance Commission", "Election Commission of India", "NITI Aayog", "More than one of the above"], "D",
    "The Finance Commission (Art 280) and Election Commission (Art 324) are constitutional bodies. NITI Aayog was set up by executive resolution."],
  // 141
  ["Bihar · Freedom struggle", stQ("Consider the following statements about the Quit India Movement in Bihar:",
    ["On 11 August 1942, seven students were shot dead while trying to hoist the national flag on the Patna Secretariat.", "Jayaprakash Narayan escaped from Hazaribagh Central Jail in November 1942.", "The Shaheed Smarak (Martyrs' Memorial) in front of the Patna Secretariat was sculpted by Devi Prasad Roy Chowdhury."]),
    S3A, "D", "All three are correct. JP escaped on Diwali night, 9 November 1942."],
  // 142
  ["Science · Chemistry", arQ("Diamond is a good conductor of electricity.", "In diamond, each carbon atom is covalently bonded to four other carbon atoms."),
    AR, "D", "All four valence electrons are used in bonding, so there are no free electrons. Diamond is an insulator, so A is false and R is true."],
  // 143
  ["Current Affairs · Sports", "India won its first ICC Women's ODI World Cup title in November 2025 by defeating which team in the final?",
    ["South Africa", "England", "Australia", "New Zealand"], "A", "India beat South Africa in the final at Navi Mumbai on 2 November 2025."],
  // 144
  ["Mathematics", "A can finish a piece of work in 12 days and B can finish it in 18 days. Working together, in how many days will they finish it?",
    ["15 days", "7.5 days", "6 days", "7.2 days"], "D", "1/12 + 1/18 = 5/36, so 36/5 = 7.2 days."],
  // 145
  ["Economy", "Who is the Chairman of the Sixteenth Finance Commission of India?",
    ["N.K. Singh", "Ashok Lahiri", "Y.V. Reddy", "Arvind Panagariya"], "D",
    "Arvind Panagariya. N.K. Singh chaired the 15th Finance Commission and Y.V. Reddy the 14th."],
  // 146
  ["Geography · Bihar", "The Kaimur plateau in the south-west of Bihar is an extension of the:",
    ["Vindhyan range", "Satpura range", "Rajmahal hills", "Aravalli range"], "A", "The Kaimur range is the eastern part of the Vindhyas."],
  // 147
  ["Bihar · Education", stQ("Consider the following statements:",
    ["The present Nalanda University was established under the Nalanda University Act, 2010.", "The new campus of Nalanda University at Rajgir was inaugurated by the Prime Minister in June 2024.", "The archaeological site of Nalanda Mahavihara is a UNESCO World Heritage Site."]),
    S3B, "D", "All three are correct. Nalanda became a World Heritage Site in 2016."],
  // 148
  ["Current Affairs · Awards", matchQ("Match List-I (Award) with List-II (Winner):", [["Nobel Peace Prize 2026", "Taiwan Travelogue"], ["Nobel Prize in Literature 2026", "One Battle After Another"], ["International Booker Prize 2026", "Anne Carson"], ["Oscar for Best Picture (2026)", "Navi Pillay"]]),
    ["a-3, b-1, c-2, d-4", "a-2, b-3, c-1, d-4", "a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2"], "D",
    "International Booker 2026: Taiwan Travelogue (1). Best Picture: One Battle After Another (2). Only option D has c-1 and d-2, which gives Peace–Navi Pillay and Literature–Anne Carson.", true],
  // 149
  ["Science · Physics", "Which of the following is used as a moderator in many nuclear reactors?",
    ["Enriched uranium", "Cadmium rods", "Liquid sodium", "Heavy water"], "D",
    "Heavy water slows neutrons down. Cadmium rods are control rods, liquid sodium is a coolant and uranium is the fuel."],
  // 150
  ["History · Ancient", matchQ("Match List-I (Work) with List-II (Author):", [["Mrichchhakatika", "Banabhatta"], ["Mudrarakshasa", "Shudraka"], ["Kavyamimamsa", "Rajashekhara"], ["Kadambari", "Vishakhadatta"]]),
    ["a-2, b-1, c-3, d-4", "a-1, b-4, c-3, d-2", "a-2, b-4, c-3, d-1", "a-4, b-3, c-1, d-2"], "C",
    "Mrichchhakatika–Shudraka (2), Mudrarakshasa–Vishakhadatta (4), Kavyamimamsa–Rajashekhara (3), Kadambari–Banabhatta (1)."],
];

export const TEST = {
  id: "bpsc72-mt02",
  title: "BPSC 72nd CCE (Pre) · Mock Test 02",
  subtitle: "General Studies · Booklet Series A · 150 questions · 150 marks",
  durationMin: 120,
  questions: RAW.map(([subject, question, options, ans, explanation, verify], i) => ({
    id: i + 1,
    subject,
    question,
    options,
    ans,
    explanation,
    verify: !!verify,
  })),
};

export default TEST;
