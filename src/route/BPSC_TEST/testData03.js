/**
 * BPSC 72nd CCE (Pre) — Full-Length Mock Test 03 (GS), Booklet Series A.
 * Transcribed from "BPSC 72nd Mock Test 03 - Question Paper.pdf".
 *
 * Answers and explanations are from "BPSC 72nd Mock Test 03 - Answer Key and
 * Explanations.pdf", the key supplied with this mock (not an official BPSC key).
 *
 * Same question shape as testData.js.
 */
import { AR, TWO, S3A, S3B, S3C, HM3, HM4, arQ, stQ, HOWMANY, matchQ } from "./testData";

const S3D = ["1 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"];
const HOWMANY_PAIRS = "How many of the pairs given above are correctly matched?";
const ORDER_TAIL = "Select the correct chronological order (earliest first) using the code given below:";

const RAW = [
  // 1
  ["Current Affairs · Bihar", "Which of the following statements about developments in Bihar in December 2026 is/are correct?",
    ["The Bihar State Cooperative Policy, 2026 was unveiled.", "'Bharat Taxi', a cooperative-run taxi service, was launched in five cities of Bihar.", "'Bharat Taxi' is operated by the Indian Railways.", "More than one of the above"], "D",
    "(A) and (B) are correct, so the answer is 'More than one of the above'. Union Home and Cooperation Minister Amit Shah unveiled the policy and launched Bharat Taxi in five Bihar cities in December 2026. (C) is wrong: Bharat Taxi is a cooperative (driver-owned) platform under the Ministry of Cooperation's 'Sahkar se Samriddhi' vision, not a railway service.\nExaminer's angle: The examiner adds one plausible but false 'operator' to a true news item."],
  // 2
  ["Polity", stQ("Consider the following statements:",
    ["Under Article 200, the Governor can reserve a Bill passed by the State Legislature for the consideration of the President.", "The Governor's power to promulgate ordinances is provided in Article 213."]),
    TWO, "C",
    "Both are correct. Under Article 200 the Governor may give assent, withhold assent, return a non-Money Bill for reconsideration, or reserve it for the President (compulsory if it endangers the High Court's position). Article 213 allows ordinances when the legislature is not in session; like the President's ordinances (Article 123), they must be approved within six weeks of the House reassembling.\nExaminer's angle: Article numbers paired with powers; Governors' assent to Bills was much in the news in 2025."],
  // 3
  ["Reasoning", "If BIHAR is coded as AHGZQ, how is GAYA coded in the same language?",
    ["FZYZ", "HBZB", "EZXZ", "FZXZ"], "D",
    "Each letter is replaced by the previous letter (−1): B→A, I→H, H→G, A→Z, R→Q. So G→F, A→Z, Y→X, A→Z gives FZXZ. HBZB would be the +1 code.\nExaminer's angle: The reverse (+1) code is placed as a distractor."],
  // 4
  ["Geography · World", matchQ("Match List-I (Desert) with List-II (Country where mainly located):", [["Atacama", "Botswana"], ["Kalahari", "Australia"], ["Gobi", "Chile"], ["Great Victoria", "Mongolia"]]),
    ["a-1, b-3, c-4, d-2", "a-3, b-1, c-4, d-2", "a-3, b-1, c-2, d-4", "a-1, b-4, c-2, d-3"], "B",
    "Atacama – Chile (one of the driest places on Earth, due to the cold Humboldt current and rain shadow); Kalahari – Botswana (also Namibia, South Africa); Gobi – Mongolia and northern China (a cold desert); Great Victoria – Australia (its largest desert).\nExaminer's angle: World geography in BPSC is mostly map-based matches like this."],
  // 5
  ["Bihar · History", stQ("Consider the following statements:",
    ["The Tana Bhagat movement was led by Birsa Munda.", "Patna (Sadiqpur) was a major centre of the Wahabi movement in the 19th century.", "The Santhal Hul (1855–56) was led by Sidhu and Kanhu Murmu."]),
    S3B, "B",
    "Statements 2 and 3 are correct. The Wahabi movement inspired by Syed Ahmad of Rae Bareli had its headquarters at Patna under Wilayat Ali and Inayat Ali; it was crushed in the Patna trials of the 1860s. Sidhu and Kanhu led the Santhal rebellion of 1855–56 in the Rajmahal hills (Damin-i-Koh). Statement 1 is wrong: the Tana Bhagat movement (1914) of the Oraons was led by Jatra Bhagat; Birsa Munda led the Munda 'Ulgulan' (1899–1900).\nExaminer's angle: Old Bihar (including today's Jharkhand) tribal movements are a BPSC staple; leaders are swapped between movements."],
  // 6
  ["Bihar · Culture", "Takht Sri Harmandir Ji, Patna Sahib, the birthplace of Guru Gobind Singh, was built by:",
    ["Mughal emperor Akbar", "Guru Tegh Bahadur", "Maharaja Ranjit Singh", "Banda Singh Bahadur"], "C",
    "Maharaja Ranjit Singh built the gurdwara at the birthplace of Guru Gobind Singh (born at Patna in 1666); it is one of the five Takhts of Sikhism. Guru Tegh Bahadur, his father, was in Assam at the time of his birth.\nExaminer's angle: Patna Sahib appears frequently, often with the 350th Prakash Parv link."],
  // 7
  ["Science · Biology", arQ("Antibiotics are effective in treating viral infections such as the common cold.", "Antibiotics act on bacterial structures such as the cell wall or bacterial ribosomes."),
    AR, "D",
    "A is false, but R is true. Antibiotics target structures found only in bacteria (cell walls, 70S ribosomes, bacterial enzymes); viruses have none of these, so antibiotics do not work against colds, flu or dengue. Misuse of antibiotics drives antimicrobial resistance (AMR), a growing public-health threat.\nExaminer's angle: A common misconception is placed as the Assertion; AMR is a frequent theme in recent papers."],
  // 8
  ["Bihar · Economy", "According to the Bihar Budget 2026-27 (as analysed by PRS), Bihar's GSDP at current prices for 2026-27 is projected at about:",
    ["₹9.9 lakh crore", "₹11.0 lakh crore", "₹15.2 lakh crore", "₹13.1 lakh crore"], "D",
    "Bihar's GSDP for 2026-27 is projected at about ₹13.1 lakh crore, a growth of 15% over 2025-26. For 2024-25 the Economic Survey estimated GSDP at about ₹9.92 lakh crore at current prices. The Budget size is about ₹3.48 lakh crore and the fiscal deficit target is 3% of GSDP.\nExaminer's angle: Bihar budget and GSDP figures are the most likely source of 'number' questions in the 72nd."],
  // 9
  ["Current Affairs · Schemes", "The PM-SETU scheme, launched in October 2025 with Bihar among its early beneficiaries, is mainly concerned with:",
    ["building rural bridges", "upgrading Industrial Training Institutes (ITIs)", "setting up river ports", "digitising land records"], "B",
    "PM-SETU (Pradhan Mantri Skilling and Employability Transformation through Upgraded ITIs) aims to upgrade about 1,000 government ITIs in a hub-and-spoke model with industry partners; in Bihar, 75 ITIs are to be upgraded into modern training centres.\nExaminer's angle: Acronym schemes are easy to frame as 'mainly concerned with' questions."],
  // 10
  ["Science · Biology", "Which blood cells are called the 'soldiers of the body'?",
    ["White blood cells", "Red blood cells", "Platelets", "Plasma proteins"], "A",
    "White blood cells (leucocytes) fight infection – neutrophils and monocytes engulf germs, lymphocytes make antibodies. Red cells carry oxygen with haemoglobin, and platelets help in clotting.\nExaminer's angle: Easy recall item."],
  // 11
  ["Current Affairs · Sports", "India won the men's Asia Cup cricket title in September 2025 (T20 format, played in the UAE) by defeating which team in the final?",
    ["Pakistan", "Bangladesh", "Sri Lanka", "Afghanistan"], "A",
    "India beat Pakistan by five wickets in the final at Dubai on 28 September 2025 to win the Asia Cup for the ninth time. The tournament was held in T20 format ahead of the 2026 T20 World Cup, which India also won.\nExaminer's angle: Major cricket finals involving India are reliable questions."],
  // 12
  ["Environment", stQ("Consider the following statements:",
    ["COP30 of the UNFCCC was held at Belém, Brazil, in November 2025.", "COP31 was hosted by Türkiye at Antalya in November 2026, with Australia leading the negotiations as 'President of Negotiations'."]),
    TWO, "C",
    "Both are correct. COP30 in the Amazon city of Belém focused on implementation, adaptation and forests. After a long dispute over hosting COP31 within the 'Western Europe and Others' group, a compromise made Türkiye the host and COP President (Murat Kurum) while Australia's Chris Bowen led negotiations; the pre-COP was held in Fiji. COP31 (9–22 November 2026) launched the second Global Stocktake and became the longest COP ever.\nExaminer's angle: The unusual shared presidency of COP31 is exactly the kind of novelty examiners like."],
  // 13
  ["Geography · World", "The 'Ninety East Ridge' is located in the:",
    ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], "C",
    "The Ninety East Ridge is a long, nearly straight submarine ridge running north–south along the 90°E meridian in the Indian Ocean, from the Bay of Bengal towards the south, formed as the Indian plate moved over a hotspot.\nExaminer's angle: Ocean-floor features linked to the Indian Ocean appear because they connect to India's geography."],
  // 14
  ["History · Ancient", stQ("Arrange the following rulers of Magadha in chronological order:",
    ["Mahapadma Nanda", "Bimbisara", "Chandragupta Maurya", "Shishunaga"], ORDER_TAIL),
    ["2, 4, 1, 3", "2, 1, 4, 3", "2, 3, 1, 4", "4, 1, 3, 2"], "A",
    "Bimbisara (Haryanka dynasty, c. 544–492 BCE) → Shishunaga (founder of the Shishunaga dynasty, who shifted the capital to Vaishali for a time) → Mahapadma Nanda (founder of the Nanda dynasty, called 'Ekarat' and 'Sarvakshatrantaka') → Chandragupta Maurya (c. 321 BCE, with Chanakya's help).\nExaminer's angle: Magadha's dynasties are Bihar's own history; order questions punish students who know names but not sequence."],
  // 15
  ["Current Affairs · International", "The 25th meeting of the SCO Council of Heads of State, attended by the Indian Prime Minister in 2025, was held at:",
    ["Astana", "Qingdao", "Bishkek", "Tianjin"], "D",
    "The SCO summit was held at Tianjin, China, on 31 August–1 September 2025. Astana (Kazakhstan) hosted in 2024; Qingdao hosted in 2018. The SCO, founded in 2001 at Shanghai, has ten members including India (since 2017) and Belarus (since 2024).\nExaminer's angle: Venues of summits India attends are asked in rotation – SCO, BRICS, G20, QUAD."],
  // 16
  ["Bihar · Personalities", matchQ("Match List-I (Personality of Bihar) with List-II (Popular title):", [["Vidyapati", "Jananayak"], ["Ramdhari Singh 'Dinkar'", "Maithil Kokil"], ["Karpoori Thakur", "Lok Nayak"], ["Jayaprakash Narayan", "Rashtrakavi"]]),
    ["a-2, b-4, c-1, d-3", "a-2, b-3, c-1, d-4", "a-2, b-4, c-3, d-1", "a-4, b-1, c-3, d-2"], "A",
    "Vidyapati (14th–15th century Maithili poet, Padavali) – 'Maithil Kokil'; Ramdhari Singh Dinkar of Simaria (Begusarai) – 'Rashtrakavi'; Karpoori Thakur, twice CM, Bharat Ratna 2024 – 'Jananayak'; Jayaprakash Narayan of Sitabdiara – 'Lok Nayak'.\nExaminer's angle: Titles of Bihar personalities are asked almost every year."],
  // 17
  ["History · Medieval", arQ("Muhammad bin Tughlaq's token currency experiment failed.", "The state could not prevent large-scale forgery of the bronze and copper tokens."),
    AR, "A",
    "Both are true and R explains A. Token coins of bronze/copper were given the value of silver tankas, but since the state had no monopoly over minting, people made counterfeit tokens at home. The market was flooded with fake coins and the sultan had to withdraw them, exchanging them for silver and gold coins at great loss.\nExaminer's angle: A straight cause-and-effect pair; examiners include a few 'easy (A)' items so that guessing (B) every time fails."],
  // 18
  ["Polity", stQ("Consider the following statements about the office of the Vice-President of India:",
    ["The Vice-President is elected by the members of both Houses of Parliament, including nominated members.", "C.P. Radhakrishnan was elected Vice-President in September 2025 after Jagdeep Dhankhar resigned.", "The Vice-President can be removed by a resolution of the Rajya Sabha passed by a majority of all its then members and agreed to by the Lok Sabha."], HOWMANY),
    HM3, "C",
    "All three are correct. The electoral college for the Vice-President (Article 66) has both elected and nominated MPs but no MLAs. Jagdeep Dhankhar resigned on 21 July 2025 on health grounds; C.P. Radhakrishnan (former Governor of Maharashtra) defeated B. Sudershan Reddy on 9 September 2025 to become the 15th Vice-President. Removal is under Article 67(b), and no formal impeachment is needed.\nExaminer's angle: A current event (2025 Vice-President election) wrapped around static polity – a typical 'linked' question."],
  // 19
  ["Current Affairs · Bihar", "Which of the following statements about the Patna Metro is/are correct?",
    ["Its first stretch on the priority corridor was inaugurated on 6 October 2025.", "The first operational stretch runs entirely underground.", "The first operational stretch connects Patna Junction with Gandhi Maidan.", "More than one of the above"], "A",
    "Only (A) is correct, so 'More than one of the above' is a trap. The first stretch is elevated and links ISBT, Zero Mile and Bhoothnath; Patna Junction will be on the underground section still under construction (DMRC is the project consultant). CM Nitish Kumar inaugurated the elevated priority corridor (on the Blue Line) on 6 October 2025, hours before the Assembly election schedule was announced; public service began on 7 October. Patna became about the 24th Indian city with a metro. The full first phase has two corridors with 24 stations, partly underground.\nExaminer's angle: New infrastructure 'firsts' in Bihar are a reliable source of questions."],
  // 20
  ["Science · Chemistry", arQ("Common salt is mixed with crushed ice to make a freezing mixture.", "Salt lowers the freezing point of water."),
    AR, "A",
    "Both are true and R explains A. Dissolved salt depresses the freezing point, so the ice melts by taking heat from its surroundings and the mixture can fall to about −20 °C. The same principle is used to spread salt on icy roads.\nExaminer's angle: Straight A–R from daily life."],
  // 21
  ["Current Affairs · Bihar", "In 2025 the Bihar Cabinet approved seven new government medical colleges. Which one of the following districts was NOT among them?",
    ["Darbhanga", "Sheohar", "Arwal", "Kishanganj"], "A",
    "The seven districts were Kishanganj, Katihar, Rohtas, Sheohar, Lakhisarai, Arwal and Sheikhpura. Darbhanga already has the Darbhanga Medical College and Hospital (DMCH, 1946), and an AIIMS is being set up there.\nExaminer's angle: 'Which is NOT' questions on district lists – a well-known district (Darbhanga) is the odd one out."],
  // 22
  ["Current Affairs · Economy", "Which of the following statements about the India–UK Comprehensive Economic and Trade Agreement (CETA) is/are correct?",
    ["It was signed in July 2025 during the Indian Prime Minister's visit to the United Kingdom.", "It gives duty-free access in the UK to about 99% of India's tariff lines.", "It is India's first free trade agreement with any European country.", "More than one of the above"], "D",
    "(A) and (B) are correct, so the answer is 'More than one of the above'. CETA was signed on 24 July 2025. (C) is wrong: India's Trade and Economic Partnership Agreement with the four EFTA countries (Switzerland, Norway, Iceland, Liechtenstein) was signed in March 2024 and came into force on 1 October 2025.\nExaminer's angle: A 'first' claim inside a trade deal question – the examiner knows most students forget EFTA."],
  // 23
  ["Mathematics", "A number is first increased by 20% and then decreased by 20%. What is the net change?",
    ["4% decrease", "No change", "4% increase", "2% decrease"], "A",
    "Net change = a + b + ab/100 = 20 − 20 + (20 × −20)/100 = −4%, i.e. a 4% decrease. Check with 100: 100 → 120 → 96.\nExaminer's angle: The 'no change' option catches students who simply add +20 and −20."],
  // 24
  ["Science · Biology", stQ("Consider the following statements:",
    ["Deficiency of iodine causes goitre.", "Deficiency of vitamin B₁₂ causes scurvy."]),
    TWO, "A",
    "Only statement 1 is correct. Iodine is needed for thyroxine; its lack enlarges the thyroid (goitre), which is why iodised salt is promoted. Statement 2 is wrong: vitamin B₁₂ deficiency causes pernicious anaemia; scurvy is due to lack of vitamin C.\nExaminer's angle: One deficiency correct, the other matched to the wrong disease."],
  // 25
  ["Geography · World", arQ("The western coasts of continents between about 40° and 60° latitude receive rain throughout the year.", "These coasts lie in the belt of the westerlies, which blow onshore from the oceans."),
    AR, "A",
    "Both are true and R explains A. The westerlies bring moist air from the oceans all year to places such as the British Isles, Norway, British Columbia and southern Chile (the cool temperate west-margin or 'British type' climate), so rainfall is spread across the year with a winter maximum.\nExaminer's angle: Climate-type questions reward understanding of wind belts rather than memorisation."],
  // 26
  ["Polity", stQ("Consider the following statements about the anti-defection law:",
    ["The decision of the presiding officer on disqualification is final and cannot be examined by any court.", "The Tenth Schedule was added by the 52nd Constitutional Amendment Act, 1985.", "The 91st Constitutional Amendment Act, 2003 removed the exception for a 'split' in a party."]),
    S3D, "B",
    "Statements 2 and 3 are correct. The 91st Amendment deleted the 'split' (one-third) exception, keeping only 'merger' (two-thirds), and also capped the size of ministries at 15% of the House. Statement 1 is wrong: in Kihoto Hollohan (1992) the Supreme Court held that the presiding officer acts as a tribunal and his decision is subject to judicial review.\nExaminer's angle: The famous 'finality' clause was read down by the Court – a favourite twist."],
  // 27
  ["Bihar · History", stQ("Consider the following statements:",
    ["Bakhtiyar Khalji's raids at the end of the 12th century are associated with the destruction of the monasteries of Odantapuri and Nalanda.", "Patna was renamed 'Azimabad' after Prince Azim-us-Shan, a grandson of Aurangzeb."]),
    TWO, "C",
    "Both are correct. Bakhtiyar Khalji, a general of Qutbuddin Aibak, sacked Odantapuri (Bihar Sharif) around 1193 and the decline of Nalanda is linked with these raids. Azim-us-Shan, son of Bahadur Shah I and governor of Bengal and Bihar, renamed Patna 'Azimabad' in 1704.\nExaminer's angle: Medieval Bihar facts are asked in nearly every BPSC paper; two-statement codes test both parts."],
  // 28
  ["Current Affairs · Bihar", "Who was elected the Speaker of the 18th Bihar Legislative Assembly in December 2025?",
    ["Nand Kishore Yadav", "Prem Kumar", "Narendra Narayan Yadav", "Vijay Kumar Sinha"], "B",
    "Veteran BJP MLA Dr. Prem Kumar, elected from Gaya Town (Gayaji) for a record ninth time, was elected Speaker unopposed on 2 December 2025 – the first unopposed election of a Speaker since 2015. JD(U)'s Narendra Narayan Yadav, who was pro tem Speaker, was elected Deputy Speaker. Nand Kishore Yadav was Speaker of the previous (17th) Assembly from 2024.\nExaminer's angle: Constitutional offices in Bihar after the new Assembly – Speaker, Deputy Speaker, pro tem Speaker."],
  // 29
  ["Economy", "The Sixteenth Finance Commission, chaired by Arvind Panagariya, submitted its report to the President in:",
    ["November 2025", "January 2027", "March 2026", "October 2024"], "A",
    "The 16th Finance Commission submitted its report in November 2025; its recommendations on sharing of central taxes between the Centre and the States and grants cover 2026-27 to 2030-31; the report was tabled in Parliament on 1 February 2026 under Article 281. The Commission is set up under Article 280 of the Constitution every five years.\nExaminer's angle: Constitutional body + recent milestone – a 'linked' question both static and current readers can answer."],
  // 30
  ["Environment", matchQ("Match List-I (Convention) with List-II (Subject):", [["Ramsar Convention", "Hazardous wastes"], ["CITES", "Persistent organic pollutants"], ["Basel Convention", "Trade in endangered species"], ["Stockholm Convention", "Wetlands"]]),
    ["a-4, b-1, c-3, d-2", "a-4, b-2, c-1, d-3", "a-4, b-3, c-1, d-2", "a-3, b-1, c-2, d-4"], "C",
    "Ramsar (1971) – wetlands of international importance (Bihar now has six Ramsar sites); CITES (1973) – international trade in endangered wild animals and plants; Basel (1989) – transboundary movement of hazardous wastes; Stockholm (2001) – persistent organic pollutants such as DDT. The Rotterdam Convention deals with prior informed consent for hazardous chemicals.\nExaminer's angle: Convention–subject matches are a standing favourite; the Bihar Ramsar link raises the odds."],
  // 31
  ["Bihar · Culture", stQ("Consider the following statements about the Barabar group of caves:",
    ["The Lomas Rishi cave has an entrance carved to look like the gable of a wooden hut.", "The Barabar caves are located in Nalanda district.", "The nearby Nagarjuni caves were dedicated to the Ajivikas by Dasharatha, a grandson of Ashoka."]),
    S3C, "B",
    "Statements 1 and 3 are correct. The Barabar caves, the oldest surviving rock-cut caves in India, were cut in hard granite and polished, and were given by Ashoka to the Ajivika sect. The Lomas Rishi cave's arched doorway copies wooden architecture. Statement 2 is wrong: the caves are in the Barabar hills of Jehanabad district (earlier part of Gaya district), not Nalanda.\nExaminer's angle: A Bihar monument from Mauryan art; the examiner changes only the district name to trap rote learners."],
  // 32
  ["Bihar · Literature", stQ("Consider the following statements:",
    ["Phanishwar Nath Renu wrote the novel 'Maila Anchal'.", "Ramdhari Singh 'Dinkar' received the Jnanpith Award for 'Urvashi'.", "Baba Nagarjun wrote in Maithili under the pen name 'Yatri'."]),
    S3A, "D",
    "All three are correct. Renu's 'Maila Anchal' (1954), set in Purnia, is the classic 'anchalik' (regional) novel. Dinkar received the Jnanpith in 1972 for 'Urvashi'; 'Rashmirathi' and 'Kurukshetra' are his other famous works. Nagarjun (Vaidyanath Mishra) wrote Hindi as Nagarjun and Maithili as 'Yatri'; he won the Sahitya Akademi Award for his Maithili collection 'Patrahin Nagna Gachh'.\nExaminer's angle: Bihar's Hindi–Maithili writers and their works are a perennial question."],
  // 33
  ["Current Affairs · Sports", "Neeraj Chopra crossed the 90-metre mark in javelin for the first time in May 2025 at the:",
    ["Paris Diamond League", "Doha Diamond League", "Lausanne Diamond League", "Zurich Diamond League final"], "B",
    "Neeraj Chopra threw 90.23 m at the Doha Diamond League on 16 May 2025, a new national record, though he finished second behind Germany's Julian Weber. He is India's Olympic champion of 2020 (Tokyo) and silver medallist of 2024 (Paris).\nExaminer's angle: Milestones of India's best-known athletes are favourite one-liners."],
  // 34
  ["Bihar · Places", matchQ("Match List-I (Place) with List-II (District):", [["Telhar Kund", "West Champaran"], ["Manjhar Kund", "East Champaran"], ["Kesaria Stupa", "Rohtas"], ["Lauriya Nandangarh pillar", "Kaimur"]]),
    ["a-4, b-1, c-2, d-3", "a-4, b-3, c-2, d-1", "a-1, b-3, c-2, d-4", "a-3, b-2, c-1, d-4"], "B",
    "Telhar Kund waterfall – Kaimur; Manjhar Kund waterfall – Rohtas (near Sasaram); Kesaria Stupa, one of the tallest Buddhist stupas – East Champaran; Lauriya Nandangarh Ashokan lion pillar – West Champaran.\nExaminer's angle: District-level matching of tourist sites is a Bihar-special signature of BPSC."],
  // 35
  ["Current Affairs · International", "The 17th BRICS summit, held in July 2025, took place at:",
    ["New Delhi", "Kazan", "Johannesburg", "Rio de Janeiro"], "D",
    "Brazil hosted the 17th BRICS summit at Rio de Janeiro on 6–7 July 2025; Kazan (Russia) hosted in 2024 and Johannesburg in 2023. India holds the BRICS chairship in 2026, and Indonesia joined as a full member in January 2025.\nExaminer's angle: Summit venues in consecutive years are used as each other's distractors."],
  // 36
  ["Science · Space", "CMS-03, the heaviest communication satellite launched from Indian soil (November 2025), was placed in orbit by:",
    ["PSLV", "GSLV Mk II", "SSLV", "LVM3"], "D",
    "LVM3 (earlier GSLV Mk III), ISRO's heaviest rocket, launched the roughly 4,400 kg CMS-03 on 2 November 2025 from Sriharikota. LVM3 also launched Chandrayaan-3 (2023) and is the rocket chosen for the human-rated Gaganyaan missions.\nExaminer's angle: Matching a record launch to its rocket; PSLV is the familiar but wrong choice."],
  // 37
  ["Polity", stQ("Consider the following statements:",
    ["The pro tem Speaker of the Lok Sabha is appointed by the President.", "The Speaker of the Lok Sabha submits his resignation to the President."]),
    TWO, "A",
    "Only statement 1 is correct. After a general election the President appoints a senior member as pro tem Speaker, who administers the oath to new members and presides over the election of the Speaker. Statement 2 is wrong: the Speaker resigns by writing to the Deputy Speaker (and the Deputy Speaker to the Speaker). In Bihar too, a pro tem Speaker (Narendra Narayan Yadav) presided until Prem Kumar was elected Speaker in December 2025.\nExaminer's angle: Resignation addressees (President vs Deputy Speaker) are an old favourite trap."],
  // 38
  ["Reasoning", "If 15 August 2025 was a Friday, what day of the week was 26 January 2026?",
    ["Monday", "Sunday", "Tuesday", "Saturday"], "A",
    "Days after 15 August: August 16 + September 30 + October 31 + November 30 + December 31 + January 26 = 164 days. 164 = 7 × 23 + 3, so the day moves 3 ahead: Friday → Monday. (Republic Day 2026 was indeed a Monday.)\nExaminer's angle: Calendar questions on national days connect reasoning with current affairs."],
  // 39
  ["Current Affairs · Polity", "The Promotion and Regulation of Online Gaming Act, 2025 prohibits:",
    ["E-sports", "Online social games", "Online money games", "More than one of the above"], "C",
    "The Act bans online money games (where users deposit money expecting winnings) and their advertising and payment processing, while it promotes e-sports and online social/educational games. Only (C) is correct, so 'More than one of the above' is a trap.\nExaminer's angle: The Act both bans and promotes – the examiner checks which category is banned."],
  // 40
  ["Geography · World", stQ("Consider the following statements:",
    ["The Amazon carries the largest volume of water of any river in the world.", "The Nile drains into the Mediterranean Sea.", "The Danube drains into the Black Sea."]),
    S3A, "D",
    "All three are correct. The Amazon has by far the largest discharge (about one-fifth of all river water reaching the oceans); the Nile, generally taken as the longest river, flows north into the Mediterranean through a delta in Egypt; the Danube, which flows through ten countries and four capitals, empties into the Black Sea in Romania/Ukraine.\nExaminer's angle: Sometimes every statement is true; students who expect a trap in every question lose marks here."],
  // 41
  ["Current Affairs · Bihar", stQ("Consider the following statements:",
    ["Nitish Kumar was sworn in as Chief Minister of Bihar for the tenth time in November 2025.", "Nitish Kumar was elected to the Rajya Sabha in March 2026 and resigned as Chief Minister in April 2026.", "Samrat Choudhary was sworn in as Chief Minister on 15 April 2026 by Governor Syed Ata Hasnain."]),
    S3A, "D",
    "All three are correct. After the NDA won 202 of 243 seats, Nitish Kumar took oath for a record tenth time on 20 November 2025. He entered the Rajya Sabha and resigned on 14 April 2026; Samrat Choudhary became Bihar's first BJP Chief Minister the next day at Lok Bhavan, Patna, with JD(U)'s Vijay Kumar Choudhary and Bijendra Prasad Yadav as Deputy Chief Ministers.\nExaminer's angle: The biggest Bihar political event of 2026 – dates and offices will be tested."],
  // 42
  ["History · Modern", arQ("The Indian National Congress split into Moderates and Extremists at the Surat session of 1907.", "The two groups differed over methods of struggle and over the choice of the session's president."),
    AR, "A",
    "Both are true and R explains A. The Extremists (Tilak, Lajpat Rai, Bipin Chandra Pal) wanted boycott and swadeshi extended beyond Bengal and Lala Lajpat Rai as president; the Moderates backed Rash Behari Ghosh and wanted to dilute the 1906 Calcutta resolutions. The session broke up in chaos and the Congress split until the Lucknow session of 1916.\nExaminer's angle: Cause-and-effect A–R from NCERT; tests whether you know why, not just when."],
  // 43
  ["Science · Space", stQ("Consider the following statements about Group Captain Shubhanshu Shukla:",
    ["He was the first Indian to travel to space.", "He flew to space on the Axiom Mission-4 (Ax-4) launched in June 2025.", "He became the first Indian to visit the International Space Station (ISS)."]),
    S3B, "B",
    "Statements 2 and 3 are correct. Ax-4 was launched on 25 June 2025 on a SpaceX Falcon 9; Shukla spent about 18 days aboard the ISS, carried out Indian experiments and returned on 15 July 2025. His experience feeds into India's Gaganyaan programme. Statement 1 is wrong: Rakesh Sharma (1984, Soviet Soyuz T-11) was the first Indian in space.\nExaminer's angle: 'First Indian in space' vs 'first Indian on the ISS' – exactly the distinction an examiner tests."],
  // 44
  ["Current Affairs · Polity", "Which of the following statements about the SHANTI Act, 2025 is/are correct?",
    ["It repealed the Atomic Energy Act, 1962 and the Civil Liability for Nuclear Damage Act, 2010.", "It allows private companies to take part in nuclear power generation under licence.", "It gives statutory status to the Atomic Energy Regulatory Board.", "More than one of the above"], "D",
    "All three are correct, so the answer is 'More than one of the above'. The Sustainable Harnessing and Advancement of Nuclear Energy for Transforming India (SHANTI) Act was passed in December 2025 and received assent on 20 December 2025. It ends NPCIL's monopoly on nuclear power and supports the target of 100 GW nuclear capacity by 2047.\nExaminer's angle: A law that repeals two older laws – the examiner checks which ones."],
  // 45
  ["Bihar · Culture", stQ("Consider the following statements about the Vishnupad temple:",
    ["It stands on the bank of the Phalgu river at Gaya.", "The present temple was built by Raja Man Singh of Amber."]),
    TWO, "A",
    "Only statement 1 is correct. The temple enshrines a 40 cm footprint of Lord Vishnu in basalt, and Gaya is the main centre for 'pind daan'. Statement 2 is wrong: the present temple was built in 1787 by Ahilyabai Holkar, the Maratha queen of Indore.\nExaminer's angle: Builder swap with another famous patron – an easy-to-generate distractor."],
  // 46
  ["Mathematics", "The present ages of A and B are in the ratio 3 : 5. After 6 years, the ratio will be 3 : 4. What is B's present age?",
    ["15 years", "10 years", "20 years", "12 years"], "B",
    "Let the ages be 3x and 5x. (3x + 6)/(5x + 6) = 3/4 ⇒ 12x + 24 = 15x + 18 ⇒ x = 2. B = 5 × 2 = 10 years (A = 6). Check: after 6 years, 12 : 16 = 3 : 4.\nExaminer's angle: A two-step ratio problem; checking the answer takes ten seconds."],
  // 47
  ["Economy", arQ("An increase in the repo rate generally makes bank loans costlier.", "The repo rate is the rate at which commercial banks park their surplus funds with the RBI."),
    AR, "C",
    "A is true, but R is false. The repo rate is the rate at which the RBI lends short-term money to banks against government securities; a higher repo rate raises banks' cost of funds and therefore lending rates. The rate at which banks park surplus funds with the RBI is the Standing Deposit Facility (SDF) rate (earlier the reverse repo rate).\nExaminer's angle: The definitions of repo and reverse repo/SDF are swapped – a favourite trap, especially with the RBI raising rates in 2026."],
  // 48
  ["Science · Biology", "Which of the following diseases is/are caused by bacteria?",
    ["Chickenpox", "Measles", "Tuberculosis", "More than one of the above"], "C",
    "Only tuberculosis (Mycobacterium tuberculosis) is bacterial here, so 'More than one of the above' is a trap. Chickenpox (varicella-zoster virus) and measles are viral diseases. Cholera and typhoid are other bacterial diseases. India's target is to eliminate TB (TB Mukt Bharat).\nExaminer's angle: Two viral diseases surround one bacterial disease – test each option, never assume (D)."],
  // 49
  ["Current Affairs · International", "Which of the following statements is/are correct?",
    ["Sanae Takaichi became Japan's first woman Prime Minister in October 2025.", "Sushila Karki became the first woman (interim) Prime Minister of Nepal in September 2025.", "Sushila Karki had earlier been Nepal's first woman Chief Justice.", "More than one of the above"], "D",
    "All three are correct, so the answer is 'More than one of the above'. Sushila Karki was appointed interim Prime Minister after the 'Gen Z' protests of September 2025 forced K.P. Sharma Oli to resign; she had been Chief Justice of Nepal in 2016–17. Sanae Takaichi became Prime Minister of Japan on 21 October 2025.\nExaminer's angle: Neighbourhood politics (Nepal borders Bihar) plus a global 'first'."],
  // 50
  ["History · Ancient", arQ("Mauryan pillars are monolithic and have a mirror-like polish.", "Most Mauryan pillars were made of Chunar sandstone."),
    AR, "B",
    "Both statements are true, but R does not explain A. Each pillar shaft was carved from a single block (monolithic), mostly of buff-coloured sandstone quarried at Chunar near Varanasi. The famous gloss, called 'Mauryan polish', came from a special finishing technique, not from the choice of stone. Examples in Bihar: Lauriya Nandangarh, Lauriya Araraj, Rampurva and the Vaishali (Kolhua) lion pillar.\nExaminer's angle: Assertion–Reason where both parts are true facts about the same topic but not cause and effect – the classic trap."],
  // 51
  ["Bihar · Environment", stQ("Consider the following statements:",
    ["The Vikramshila Gangetic Dolphin Sanctuary is located in Bhagalpur district.", "The sanctuary covers the stretch of the Ganga between Sultanganj and Kahalgaon.", "The National Dolphin Research Centre has been set up at Patna."]),
    S3A, "D",
    "All three are correct. Declared in 1991, the Vikramshila sanctuary (about 60 km of the Ganga) is India's only sanctuary for the Gangetic dolphin. The National Dolphin Research Centre, India's first, was set up on the bank of the Ganga at Patna (Patna University) and inaugurated in 2024. 'Project Dolphin' was announced in 2020.\nExaminer's angle: Bihar environment questions mostly come from protected areas and Ramsar sites."],
  // 52
  ["Polity", stQ("Arrange the following Constitutional Amendments in chronological order of their enactment:",
    ["101st Amendment (GST)", "73rd Amendment (Panchayati Raj)", "52nd Amendment (Anti-defection)", "61st Amendment (Voting age reduced to 18)"], ORDER_TAIL),
    ["3, 4, 2, 1", "3, 2, 4, 1", "4, 3, 2, 1", "4, 2, 1, 3"], "A",
    "52nd Amendment – 1985 (Tenth Schedule) → 61st Amendment – 1988, in force 1989 (voting age 21 to 18) → 73rd Amendment – 1992, in force 1993 (Panchayats, Part IX) → 101st Amendment – 2016 (GST, Article 246A and the GST Council under Article 279A).\nExaminer's angle: Amendment numbers rise with time, so the order is quick if you remember the numbers – the subject labels are the test."],
  // 53
  ["Geography · Bihar", stQ("Consider the following statements:",
    ["The Phalgu river at Gaya is formed by the union of the Niranjana (Lilajan) and the Mohana.", "Bodh Gaya lies on the bank of the Niranjana river.", "The Karmanasa river forms part of the boundary between Bihar and Uttar Pradesh."]),
    S3A, "D",
    "All three are correct. The Niranjana (Lilajan) and Mohana meet near Bodh Gaya to form the Phalgu, on whose bank stands the Vishnupad temple of Gaya; the Buddha is said to have bathed in the Niranjana before enlightenment. The Karmanasa, a tributary of the Ganga, forms the boundary between Kaimur/Buxar (Bihar) and Uttar Pradesh.\nExaminer's angle: South Bihar's rivers and pilgrim towns are a favourite Bihar geography combination."],
  // 54
  ["Science · Chemistry", "Which element is used in the vulcanisation of rubber?",
    ["Carbon", "Chlorine", "Phosphorus", "Sulphur"], "D",
    "In vulcanisation (Charles Goodyear, 1839), natural rubber is heated with sulphur, which forms cross-links between polymer chains and makes the rubber harder, more elastic and less sticky – needed for tyres.\nExaminer's angle: A pure recall question."],
  // 55
  ["History · Ancient", "Which of the following statements about the Pala dynasty is/are correct?",
    ["Dharmapala founded the Vikramshila Mahavihara.", "Gopala, the founder of the dynasty, is said to have been chosen king by the people to end anarchy (matsyanyaya).", "The Pala rulers were followers of Jainism.", "More than one of the above"], "D",
    "(A) and (B) are correct, so the answer is 'More than one of the above'. Gopala (8th century) was elected to end 'matsyanyaya' (the rule of the fish, i.e. chaos), as recorded in the Khalimpur inscription of Dharmapala. Dharmapala founded Vikramshila (Antichak, Bhagalpur). (C) is wrong: the Palas were great patrons of Mahayana Buddhism; they also supported Nalanda and Odantapuri.\nExaminer's angle: Pala history links Bengal and Bihar; one false option hides among two true ones."],
  // 56
  ["Current Affairs · International", stQ("Consider the following statements:",
    ["The G20 Leaders' Summit of 2025 was held at Johannesburg, the first on African soil.", "The African Union became a permanent member of the G20 at the New Delhi summit in 2023."]),
    TWO, "C",
    "Both are correct. South Africa's G20 presidency (2025) ended with the Johannesburg summit on 22–23 November 2025; the United States holds the presidency in 2026. The African Union was admitted as a permanent member during India's presidency, at the New Delhi summit of September 2023.\nExaminer's angle: A 'first' (first G20 in Africa) linked to India's own 2023 achievement."],
  // 57
  ["Mathematics", "A sum of money doubles itself in 8 years at simple interest. What is the rate of interest per annum?",
    ["15%", "10%", "8%", "12.5%"], "D",
    "Doubling means SI = P, so P = P × R × 8/100, giving R = 100/8 = 12.5% per annum.\nExaminer's angle: Standard BPSC arithmetic."],
  // 58
  ["Bihar · History", stQ("Arrange the following events related to Bihar in chronological order:",
    ["Jayaprakash Narayan's call for Total Revolution", "Ramgarh session of the Congress", "Founding of the Bihar Vidyapith", "Champaran Satyagraha"], ORDER_TAIL),
    ["1, 3, 2, 4", "4, 3, 2, 1", "2, 3, 4, 1", "3, 2, 1, 4"], "B",
    "Champaran Satyagraha (1917) → founding of the Bihar Vidyapith at Patna, inaugurated by Gandhi (February 1921, during Non-Cooperation) → Ramgarh session under Maulana Azad (1940) → JP's call for Total Revolution (5 June 1974).\nExaminer's angle: A 60-year sweep of Bihar's history in one order question."],
  // 59
  ["Current Affairs · Awards", stQ("Consider the following statements about the Nobel Prizes of 2026:",
    ["The Physics prize was awarded for the first direct detection of gravitational waves.", "The Medicine prize was awarded to Karl Deisseroth, Peter Hegemann and Georg Nagel for discoveries concerning light-gated ion channels and optogenetics.", "The Chemistry prize was awarded to Henri B. Kagan and Kenso Soai for work on non-linear effects and autocatalysis in asymmetric synthesis."]),
    S3B, "B",
    "Statements 2 and 3 are correct. Statement 1 is wrong: the 2026 Physics prize was for decisive contributions to the IceCube Neutrino Observatory and the discovery of high-energy neutrinos from space (gravitational waves were honoured in 2017). The Economics prize 2026 went to Robert E. Hall and Michael Woodford; Peace to Navi Pillay and Literature to Anne Carson.\nExaminer's angle: An old Nobel topic (gravitational waves, 2017) is planted as the false statement."],
  // 60
  ["Science · Chemistry", matchQ("Match List-I (Source) with List-II (Acid present):", [["Tamarind", "Tartaric acid"], ["Curd", "Oxalic acid"], ["Ant sting", "Lactic acid"], ["Tomato", "Formic acid"]]),
    ["a-4, b-3, c-1, d-2", "a-2, b-3, c-4, d-1", "a-1, b-3, c-4, d-2", "a-3, b-4, c-2, d-1"], "C",
    "Tamarind – tartaric acid; curd/sour milk – lactic acid; ant sting (and nettle) – formic (methanoic) acid; tomato – oxalic acid. Vinegar contains acetic acid and citrus fruits contain citric acid.\nExaminer's angle: A favourite match in all state PCS papers."],
  // 61
  ["Economy", "Which of the following is/are recorded in the capital account of India's balance of payments?",
    ["Foreign Direct Investment (FDI)", "Export of software services", "Remittances sent home by Indians working abroad", "More than one of the above"], "A",
    "Only FDI is a capital account item here, so 'More than one of the above' is a trap. Software exports are trade in services and remittances by workers are 'secondary income' in the current account; India is the world's largest recipient of remittances. Both are in the current account, which also includes trade in goods and primary income such as interest and dividends. External commercial borrowings, FPI and NRI deposits are other capital account items.\nExaminer's angle: Remittances and software exports look like capital flows but are current account items – a concept trap."],
  // 62
  ["Polity", "The 'basic structure' doctrine of the Constitution was propounded by the Supreme Court in:",
    ["Golaknath case (1967)", "Kesavananda Bharati case (1973)", "Minerva Mills case (1980)", "More than one of the above"], "B",
    "The 13-judge bench in Kesavananda Bharati (1973) held that Parliament can amend any part of the Constitution but cannot alter its basic structure. Golaknath (1967) had held that Parliament could not amend Fundamental Rights; Minerva Mills (1980) applied and strengthened the doctrine (balance between FRs and DPSPs, limited amending power). Only one case propounded it, so (D) is a trap.\nExaminer's angle: 'Propounded' vs 'applied' – the examiner tests precise reading."],
  // 63
  ["Science · Chemistry", "The gas popularly called 'laughing gas' is:",
    ["Nitrous oxide", "Nitric oxide", "Nitrogen dioxide", "None of the above"], "A",
    "Nitrous oxide (N₂O) causes mild euphoria and is used with oxygen as an anaesthetic in dentistry; it is also a greenhouse gas. Nitric oxide (NO) and nitrogen dioxide (NO₂) are air pollutants that contribute to smog and acid rain.\nExaminer's angle: Three similar names; 'None of the above' tempts the unsure."],
  // 64
  ["History · Ancient", "The capital of the Mahajanapada of Anga was:",
    ["Champa", "Rajagriha", "Vaishali", "More than one of the above"], "A",
    "Champa, near present-day Bhagalpur, was the capital of Anga; Bimbisara of Magadha annexed Anga. Rajagriha (Girivraja) was the early capital of Magadha and Vaishali the capital of the Vajji confederacy, so only (A) is correct and 'More than one of the above' is a trap.\nExaminer's angle: All three options are real Bihar capitals – the examiner checks exact pairing, not just recognition."],
  // 65
  ["Current Affairs · Bihar", stQ("Consider the following decisions of the Bihar government in 2025:",
    ["Domestic consumers get 125 units of electricity free every month from 1 August 2025.", "The monthly social security pension for the elderly, widows and persons with disabilities was raised from ₹400 to ₹1,100.", "35% of State government jobs are reserved for women who are domiciles of Bihar."], "Which of the decisions given above is/are correct?"),
    S3A, "D",
    "All three are correct. Free electricity of 125 units benefits about 1.67 crore households; the pension increase took effect from July 2025; the July 2025 Cabinet limited the 35% reservation for women in direct recruitment to Bihar domiciles. A Bihar Youth Commission was also set up in 2025.\nExaminer's angle: Pre-election welfare decisions are high-probability because they are easy to frame and verify."],
  // 66
  ["Geography · India", "Which of the following is the southernmost point of mainland India?",
    ["Kanniyakumari", "Point Calimere", "Rameswaram", "Indira Point"], "A",
    "Kanniyakumari (Cape Comorin) in Tamil Nadu is the southern tip of the mainland. Indira Point on Great Nicobar Island is the southernmost point of the whole country. The word 'mainland' is the key to the question.\nExaminer's angle: One word ('mainland') decides the answer – read the stem slowly."],
  // 67
  ["Current Affairs · Sports", "India won the Men's Hockey Asia Cup 2025, held at Rajgir (Bihar), by defeating which team in the final?",
    ["China", "South Korea", "Malaysia", "Japan"], "B",
    "India beat defending champions South Korea 4–1 in the final at the Rajgir Sports Complex on 7 September 2025, winning their fourth Asia Cup title and qualifying directly for the 2026 FIH Men's World Cup (Belgium and the Netherlands). Rajgir also hosted the Women's Asian Champions Trophy in 2024.\nExaminer's angle: International sport hosted in Bihar is almost certain to be asked."],
  // 68
  ["Environment", arQ("The Gangetic river dolphin is a marine mammal.", "The Gangetic river dolphin is the National Aquatic Animal of India."),
    AR, "D",
    "A is false, but R is true. The Gangetic dolphin (Platanista gangetica, 'susu') is a freshwater mammal of the Ganga–Brahmaputra–Meghna system; it is almost blind and finds its way by echolocation. It was declared the National Aquatic Animal in 2009 and is listed as Endangered by IUCN. Bihar has the largest population.\nExaminer's angle: Bihar's iconic species; 'marine' vs 'freshwater' is the single-word trap."],
  // 69
  ["Geography · Bihar", "Which of the following districts of Bihar share(s) a border with Nepal?",
    ["Kishanganj", "Araria", "Gopalganj", "More than one of the above"], "D",
    "Kishanganj and Araria both touch Nepal, so the answer is 'More than one of the above'. Seven districts of Bihar border Nepal: West Champaran, East Champaran, Sitamarhi, Madhubani, Supaul, Araria and Kishanganj. Gopalganj borders Uttar Pradesh, not Nepal.\nExaminer's angle: A district list question where two of three options are correct – D is right here."],
  // 70
  ["Economy", stQ("Consider the following statements about the Income-tax Act, 2025:",
    ["It replaces the Income-tax Act, 1961.", "It came into force on 1 April 2026.", "It introduces a single 'tax year' in place of the separate 'previous year' and 'assessment year'."]),
    S3A, "D",
    "All three are correct. Passed in August 2025, the new Act simplifies the language and structure of the 1961 law without major changes in tax rates; it applies from 1 April 2026. The concept of 'tax year' (the financial year in which income is earned and assessed) replaces the confusing pair of previous year and assessment year.\nExaminer's angle: A new law replacing a 60-year-old one is a near-certain question; the 'tax year' change is its signature."],
  // 71
  ["Current Affairs · Polity", "Who became the 53rd Chief Justice of India in November 2025?",
    ["Justice B.R. Gavai", "Justice Surya Kant", "Justice Vikram Nath", "Justice Sanjiv Khanna"], "B",
    "Justice Surya Kant took oath on 24 November 2025 as the 53rd CJI, succeeding Justice B.R. Gavai (52nd, May–November 2025, the first Buddhist CJI). Justice Sanjiv Khanna was the 51st CJI. The CJI is appointed by the President under Article 124.\nExaminer's angle: Holders of top constitutional posts are asked every year."],
  // 72
  ["Polity", "Which Article of the Constitution provides for the establishment of an Inter-State Council?",
    ["Article 280", "Article 262", "Article 312", "Article 263"], "D",
    "Article 263 lets the President set up an Inter-State Council; one was established in 1990 on the Sarkaria Commission's recommendation. Article 262 deals with inter-state river water disputes, Article 280 with the Finance Commission and Article 312 with the All-India Services.\nExaminer's angle: Neighbouring Article numbers are the distractors."],
  // 73
  ["Science · Physics", "A car starts from rest and accelerates uniformly to reach a velocity of 20 m/s in 5 seconds. Its acceleration is:",
    ["2 m/s²", "4 m/s²", "5 m/s²", "100 m/s²"], "B",
    "a = (v − u)/t = (20 − 0)/5 = 4 m/s². The distance covered is s = ut + ½at² = 0 + ½ × 4 × 25 = 50 m.\nExaminer's angle: A one-step numerical; the distractor 100 comes from multiplying instead of dividing."],
  // 74
  ["Bihar · Agriculture", stQ("Consider the following statements:",
    ["The ICAR National Research Centre on Litchi is located at Muzaffarpur.", "Dr. Rajendra Prasad Central Agricultural University is located at Pusa in Samastipur district.", "An ICAR research centre for makhana is located at Darbhanga."]),
    S3A, "D",
    "All three are correct. The NRC on Litchi is at Mushahari, Muzaffarpur. Pusa was home to the Imperial Agricultural Research Institute until the 1934 earthquake shifted it to Delhi; the university there became a central university in 2016. The makhana research centre at Darbhanga works under ICAR's Research Complex for the Eastern Region, Patna.\nExaminer's angle: Institutions tied to Bihar's GI crops (litchi, makhana) – high probability after the Makhana Board."],
  // 75
  ["History · Modern", "Which of the following statements about the Quit India Movement is/are correct?",
    ["It was launched at the Gowalia Tank Maidan, Bombay, on 8 August 1942.", "Mahatma Gandhi gave the slogan 'Do or Die' at its launch.", "The All-India Muslim League supported the movement.", "More than one of the above"], "D",
    "(A) and (B) are correct, so the answer is 'More than one of the above'. The Quit India resolution was passed by the AICC at Bombay on 8 August 1942, where Gandhi said 'Do or Die'; leaders were arrested on 9 August (now August Kranti Divas). (C) is wrong: the Muslim League kept away from the movement, as did the Communist Party, which supported the war effort.\nExaminer's angle: A familiar topic set in the 71st-style format – each option must be judged separately."],
  // 76
  ["Current Affairs · Bihar", "In September 2026 the Bihar Cabinet approved a new university named after Ramdhari Singh 'Dinkar'. Where will it be set up?",
    ["Patna", "Begusarai", "Munger", "Gaya"], "B",
    "On 23 September 2026 the Cabinet approved Ramdhari Singh Dinkar University in Begusarai (Dinkar was born at Simaria, Begusarai) under the Bihar Special University Act, 2026, along with Maa Sita Women's University in Patna and a new sugar mill at Warisaliganj (Nawada).\nExaminer's angle: Universities named after Bihar icons combine culture and current affairs."],
  // 77
  ["Mathematics", "Pipe A can fill a tank in 10 hours and pipe B can empty the full tank in 15 hours. If both are opened together on an empty tank, in how many hours will it be full?",
    ["30 hours", "25 hours", "6 hours", "12 hours"], "A",
    "Net filling per hour = 1/10 − 1/15 = (3 − 2)/30 = 1/30, so the tank fills in 30 hours. The distractor 6 hours comes from wrongly adding both rates.\nExaminer's angle: Sign error (adding instead of subtracting) is the built-in trap."],
  // 78
  ["Geography · India", stQ("Consider the following pairs (Hills : State):",
    ["Garo hills : Meghalaya", "Mikir hills : Assam", "Nallamala hills : Andhra Pradesh", "Cardamom hills : Karnataka"], "Which of the pairs given above is/are correctly matched?"),
    ["1, 2 and 3 only", "2 and 4 only", "1, 3 and 4 only", "1, 2, 3 and 4"], "A",
    "Pairs 1, 2 and 3 are correct. The Garo, Khasi and Jaintia hills are in Meghalaya; the Mikir (Karbi Anglong) hills are in Assam; the Nallamala hills of the Eastern Ghats are in Andhra Pradesh (and Telangana). The Cardamom hills lie on the Kerala–Tamil Nadu border, south of the Palghat gap, not in Karnataka.\nExaminer's angle: One pair moved to a neighbouring state – a near-miss distractor."],
  // 79
  ["Current Affairs · Bihar", "In December 2026 the Bihar Cabinet approved a policy to promote vehicles that run on:",
    ["Compressed natural gas", "High ethanol blends (E-85/E-100)", "Liquefied natural gas", "Green hydrogen"], "B",
    "The Bihar Ethanol E-85 or E-100 Vehicle Promotion Policy 2026 was approved on 11 December 2026 among 50 agenda items. Bihar was the first state to bring an ethanol production policy (2021) and has many grain- and molasses-based ethanol plants.\nExaminer's angle: Energy-transition policies are likely; Bihar's ethanol story makes this the obvious choice."],
  // 80
  ["History · Modern", stQ("Consider the following pairs (Governor-General/Viceroy : Event):",
    ["Lord Dalhousie : Doctrine of Lapse", "Lord Lytton : Vernacular Press Act", "Lord Ripon : Resolution on local self-government", "Lord Curzon : Ilbert Bill controversy"], HOWMANY_PAIRS),
    HM4, "C",
    "Three pairs are correct. The Ilbert Bill (1883), which allowed Indian judges to try Europeans, belongs to Lord Ripon's time, not Curzon's. Dalhousie applied the Doctrine of Lapse (Satara, Jhansi, Nagpur); Lytton passed the Vernacular Press Act (1878); Ripon's resolution of 1882 is called the Magna Carta of local self-government. Curzon is known for the Partition of Bengal (1905) and the Indian Universities Act (1904).\nExaminer's angle: 'How many pairs' makes students check every pair; one famous event is shifted to the wrong viceroy."],
  // 81
  ["Polity", "Which of the following statements about the Attorney General of India is/are correct?",
    ["He is appointed by the President.", "He has the right to speak in either House of Parliament, but not to vote.", "He must be a member of Parliament.", "More than one of the above"], "D",
    "(A) and (B) are correct, so the answer is 'More than one of the above'. Under Article 76 the President appoints a person qualified to be a Supreme Court judge as Attorney General, the highest law officer of India. Article 88 lets him speak and take part in proceedings of either House, without a vote. (C) is wrong: he is not a member of Parliament or of the Cabinet.\nExaminer's angle: Rights 'without vote' and 'not a member' are paired to confuse."],
  // 82
  ["Current Affairs · Bihar", "The National Makhana Board was launched by the Prime Minister in September 2025 at:",
    ["Purnea", "Darbhanga", "Madhubani", "Katihar"], "A",
    "On 15 September 2025, at Purnea (Purnia), the Prime Minister launched the National Makhana Board (announced in the Union Budget 2025-26) and inaugurated the new terminal of Purnea airport. Darbhanga has the ICAR makhana research centre, which makes it the trap option.\nExaminer's angle: Budget announcement → launch in Bihar: a predictable 'where' question with Darbhanga as the trap."],
  // 83
  ["Economy", stQ("Consider the following statements about the GST reforms of 2025:",
    ["The GST Council is a statutory body set up under the CGST Act, 2017.", "From 22 September 2025, most goods and services moved to two main GST slabs of 5% and 18%.", "A special rate of 40% applies to a small group of luxury and 'sin' goods."]),
    S3D, "B",
    "Statements 2 and 3 are correct. The 56th GST Council meeting (3 September 2025) replaced the four main slabs (5, 12, 18, 28%) with two – 5% ('merit') and 18% ('standard') – plus 40% for items such as pan masala, tobacco and luxury cars, effective from Navratri, 22 September 2025 ('GST 2.0'). Statement 1 is wrong: the GST Council is a constitutional body under Article 279A (101st Amendment), chaired by the Union Finance Minister.\nExaminer's angle: The biggest tax change of 2025 combined with a static fact on the GST Council's legal status."],
  // 84
  ["Bihar · Culture", stQ("Consider the following pairs (Folk dance : Region/Origin):",
    ["Jat-Jatin : Mithila", "Jhijhiya : Mithila", "Bidesiya : Bhojpur region", "Chhau : Mithila"], HOWMANY_PAIRS),
    HM4, "C",
    "Three pairs are correct. Jat-Jatin is a duet dance-drama of Mithila (north Bihar) about a separated couple; Jhijhiya is performed by women of Mithila during Dussehra, carrying earthen pots with lamps on their heads; Bidesiya, created by Bhikhari Thakur, belongs to the Bhojpuri region. Chhau is a masked martial dance of Jharkhand (Seraikela), Odisha (Mayurbhanj) and West Bengal (Purulia), not Mithila.\nExaminer's angle: A neighbouring state's dance is slipped in as a Bihar dance."],
  // 85
  ["Environment", "World Environment Day 2025, with the theme of ending plastic pollution, was hosted by:",
    ["Saudi Arabia", "Republic of Korea", "Côte d'Ivoire", "India"], "B",
    "The Republic of Korea (Jeju) hosted World Environment Day on 5 June 2025 with the theme #BeatPlasticPollution. Saudi Arabia hosted in 2024 (land restoration), Côte d'Ivoire in 2023 (plastic pollution) and India in 2018 ('Beat Plastic Pollution').\nExaminer's angle: Recent hosts are used as distractors – only the year differs."],
  // 86
  ["History · Modern", stQ("Arrange the following events in chronological order:",
    ["Lucknow Pact between the Congress and the Muslim League", "Passing of the Rowlatt Act", "Formation of the All-India Muslim League", "Appointment of the Simon Commission"], ORDER_TAIL),
    ["3, 1, 2, 4", "3, 2, 1, 4", "3, 4, 2, 1", "1, 2, 4, 3"], "A",
    "Formation of the Muslim League at Dacca (December 1906) → Lucknow Pact (December 1916) → Rowlatt Act (March 1919) → appointment of the all-white Simon Commission (November 1927; it arrived in February 1928).\nExaminer's angle: Order questions on 1906–1927 test the backbone of the freedom struggle."],
  // 87
  ["Current Affairs · Sports", stQ("Consider the following statements about the Khelo India Youth Games 2025:",
    ["It was the first time that Bihar hosted the Khelo India Youth Games.", "Host Bihar finished among the top five states in the medal table.", "Maharashtra topped the medal table with 158 medals."]),
    S3B, "C",
    "Statements 1 and 3 are correct. The 7th KIYG was held from 4 to 15 May 2025 in five cities of Bihar – Patna, Rajgir, Gaya, Bhagalpur and Begusarai (gymnastics, shooting and cycling were held in New Delhi). Maharashtra won 158 medals (58 gold) for a hat-trick of titles, followed by Haryana and Rajasthan. Statement 2 is wrong: Bihar finished 15th with 36 medals (7 gold), its best ever.\nExaminer's angle: Bihar's first national multi-sport event; the examiner flips the host state's rank."],
  // 88
  ["History · Medieval", "Who founded the Lodi dynasty of the Delhi Sultanate?",
    ["Sikandar Lodi", "Bahlul Lodi", "Ibrahim Lodi", "Daulat Khan Lodi"], "B",
    "Bahlul Lodi founded the Lodi dynasty in 1451, the first Afghan dynasty of Delhi. His son Sikandar Lodi founded Agra (1504) and introduced the 'gaz-i-Sikandari'. Ibrahim Lodi lost to Babur at the First Battle of Panipat (1526). Daulat Khan Lodi, governor of Punjab, had invited Babur.\nExaminer's angle: A quick factual question; BPSC keeps 15–20% such items to reward basic reading."],
  // 89
  ["Geography · India", matchQ("Match List-I (Lake) with List-II (State/UT):", [["Wular", "Manipur"], ["Loktak", "Rajasthan"], ["Sambhar", "Andhra Pradesh"], ["Kolleru", "Jammu and Kashmir"]]),
    ["a-4, b-3, c-2, d-1", "a-3, b-1, c-2, d-4", "a-4, b-1, c-2, d-3", "a-1, b-2, c-3, d-4"], "C",
    "Wular – Jammu and Kashmir (largest freshwater lake of India, formed by the Jhelum); Loktak – Manipur (famous for floating 'phumdis' and Keibul Lamjao, the only floating national park); Sambhar – Rajasthan (largest inland saline lake); Kolleru – Andhra Pradesh (freshwater lake between the Godavari and Krishna deltas).\nExaminer's angle: State–feature matches are cheap to set and are a favourite of AI-assisted question banks."],
  // 90
  ["Polity", arQ("A Money Bill can be introduced only in the Lok Sabha.", "The Rajya Sabha can withhold a Money Bill for a maximum of 14 days."),
    AR, "B",
    "Both statements are true, but R does not explain A. Article 109 says a Money Bill cannot be introduced in the Rajya Sabha because the Constitution gives control over finance to the directly elected House, to which the Council of Ministers is responsible. The 14-day limit on the Rajya Sabha is a separate rule about what happens after the Bill is passed by the Lok Sabha.\nExaminer's angle: Two true rules about Money Bills; R is a consequence, not the reason."],
  // 91
  ["Science · Biology", matchQ("Match List-I (Plant hormone) with List-II (Main function):", [["Auxin", "Promotes cell division"], ["Gibberellin", "Bolting / stem elongation"], ["Cytokinin", "Phototropism and apical dominance"], ["Abscisic acid", "Stress hormone that closes stomata"]]),
    ["a-3, b-2, c-1, d-4", "a-3, b-1, c-2, d-4", "a-3, b-4, c-1, d-2", "a-2, b-1, c-4, d-3"], "A",
    "Auxin (IAA) – phototropism, apical dominance, rooting of cuttings; Gibberellin – stem elongation, bolting in rosette plants, breaking seed dormancy; Cytokinin – cell division and delaying ageing; Abscisic acid – 'stress hormone' that closes stomata and induces dormancy. Ethylene ripens fruits.\nExaminer's angle: NCERT plant-physiology match; distractor codes swap growth-promoting hormones."],
  // 92
  ["Current Affairs · Schemes", stQ("Consider the following statements about the Viksit Bharat – Guarantee for Rozgar and Ajeevika Mission (Gramin) Act, 2025:",
    ["It replaced the Mahatma Gandhi National Rural Employment Guarantee Act, 2005.", "It guarantees 150 days of wage employment to every rural household in a year.", "It came into force across rural India on 1 July 2026."]),
    S3C, "B",
    "Statements 1 and 3 are correct. The Act received Presidential assent on 20 December 2025 and replaced MGNREGA from 1 July 2026. Statement 2 is wrong: it guarantees 125 days (up from 100) of wage employment per rural household, with 'normative allocation' of funds to States and Viksit Gram Panchayat Plans. Bihar's Cabinet approved its rollout in 2026.\nExaminer's angle: Replacement of MGNREGA is the biggest rural-policy change in two decades; '125 days' is the key number."],
  // 93
  ["Science · Physics", arQ("A spoon dipped in a glass of water appears bent at the water surface.", "Light travels faster in water than in air."),
    AR, "C",
    "A is true, but R is false. The spoon looks bent because light from the immersed part bends (refracts) as it passes from water into air. Light actually travels slower in water (about 2.25 × 10⁸ m/s) than in air (about 3 × 10⁸ m/s), since water is optically denser (refractive index about 1.33).\nExaminer's angle: A true everyday observation paired with a reversed fact – judge R on its own."],
  // 94
  ["Mathematics", "A boat goes at 15 km/h in still water and the speed of the stream is 3 km/h. How long will it take to go 36 km downstream and come back?",
    ["4.8 hours", "6 hours", "5 hours", "4.5 hours"], "C",
    "Downstream speed = 15 + 3 = 18 km/h, time = 36/18 = 2 h. Upstream speed = 15 − 3 = 12 km/h, time = 36/12 = 3 h. Total = 5 hours.\nExaminer's angle: Students who use 15 km/h both ways get 4.8 h – the planted distractor."],
  // 95
  ["Current Affairs · Schemes", "The Pradhan Mantri Viksit Bharat Rozgar Yojana, announced on Independence Day 2025, aims to help create about how many jobs over two years?",
    ["5 crore", "2 crore", "1 crore", "3.5 crore"], "D",
    "The scheme, with an outlay of about ₹1 lakh crore, aims to help create about 3.5 crore jobs. First-time employees in the formal sector registered with EPFO get up to ₹15,000 in two instalments, and employers get incentives for additional hiring, especially in manufacturing.\nExaminer's angle: Independence Day 2025 announcements (Rozgar Yojana, Sudarshan Chakra) are high-probability items."],
  // 96
  ["Current Affairs · Science & Tech", stQ("Consider the following statements:",
    ["India hosted the AI Impact Summit in New Delhi in February 2026.", "The previous summit in the series, the AI Action Summit of February 2025, was held in Paris and co-chaired by India."]),
    TWO, "C",
    "Both are correct. The series began with the AI Safety Summit at Bletchley Park (UK, 2023) and continued in Seoul (2024) and Paris (2025, co-chaired by France and India). India's AI Impact Summit (16–20 February 2026, Bharat Mandapam), the first in the Global South, was built on three 'sutras' – People, Planet and Progress – and adopted the New Delhi Declaration on AI Impact. Under the IndiaAI Mission (2024), India is building shared GPU computing and its own foundation models.\nExaminer's angle: With AI itself in the news (and in how papers are set), an AI-governance question is very likely."],
  // 97
  ["Bihar · Places", "Agam Kuan, an ancient well associated with legends of Emperor Ashoka, is located in:",
    ["Gaya", "Patna", "Vaishali", "Rajgir"], "B",
    "Agam Kuan ('unfathomable well') is in Patna near Gulzarbagh, among the Mauryan-period remains of Pataliputra along with Kumhrar (the 80-pillared hall). Legend links it with Ashoka's 'hell' of torture before his conversion.\nExaminer's angle: Pataliputra's archaeological sites are asked in rotation – Kumhrar, Agam Kuan, Bulandi Bagh."],
  // 98
  ["Bihar · Agriculture", stQ("Consider the following statements about Bihar's agriculture:",
    ["Bihar is the largest producer of litchi in India.", "Bihar is the largest producer of makhana (fox nut) in India."]),
    TWO, "C",
    "Both are correct. Bihar produces the biggest share of India's litchi (mainly Muzaffarpur, Vaishali, East Champaran, Samastipur) and around 85–90% of its makhana (Darbhanga, Madhubani, Purnia, Katihar and other Mithila/Kosi districts). The National Research Centre on Litchi is at Muzaffarpur.\nExaminer's angle: Bihar's 'number one' crops are an easy pick for Bihar Special questions."],
  // 99
  ["Current Affairs · Economy", "The India–EFTA Trade and Economic Partnership Agreement (TEPA) came into force on:",
    ["1 October 2025", "26 January 2026", "1 January 2026", "1 April 2024"], "A",
    "TEPA, signed in March 2024 with Switzerland, Norway, Iceland and Liechtenstein, came into force on 1 October 2025. It is the first Indian FTA with a binding commitment on investment – EFTA countries aim to invest USD 100 billion and create 10 lakh jobs in India over 15 years.\nExaminer's angle: Trade deals of 2025 (UK CETA, EFTA TEPA) are a pair the examiner can mix."],
  // 100
  ["Mathematics", "The area of a square whose diagonal is 10 cm is:",
    ["100 cm²", "25 cm²", "40 cm²", "None of the above"], "D",
    "Area of a square = d²/2 = 100/2 = 50 cm². Since 50 cm² is not among (A)–(C), the answer is 'None of the above'. (Side = 10/√2 ≈ 7.07 cm.)\nExaminer's angle: The right number is left out on purpose – BPSC uses 'None of the above' this way."],
  // 101
  ["History · Modern", matchQ("Match List-I (Organisation) with List-II (Founder):", [["Servants of India Society", "V.D. Savarkar"], ["Indian Association", "Gopal Krishna Gokhale"], ["Khudai Khidmatgar", "Khan Abdul Ghaffar Khan"], ["Abhinav Bharat", "Surendranath Banerjee and Anandamohan Bose"]]),
    ["a-4, b-2, c-3, d-1", "a-2, b-4, c-3, d-1", "a-2, b-4, c-1, d-3", "a-4, b-3, c-1, d-2"], "B",
    "Servants of India Society (1905) – G.K. Gokhale; Indian Association (1876) – Surendranath Banerjee and Anandamohan Bose; Khudai Khidmatgar ('Red Shirts', 1929) – Khan Abdul Ghaffar Khan; Abhinav Bharat (1904) – V.D. Savarkar and his brother Ganesh.\nExaminer's angle: Founder-organisation matches appear almost every year; distractor codes differ by one swap."],
  // 102
  ["Science · Physics", stQ("Consider the following statements:",
    ["The SI unit of power is the watt.", "The kilowatt-hour is a unit of power.", "One horsepower is equal to about 746 watts."]),
    S3B, "C",
    "Statements 1 and 3 are correct. Power is the rate of doing work (1 W = 1 J/s) and 1 hp ≈ 746 W. Statement 2 is wrong: the kilowatt-hour is a unit of energy (1 kWh = 3.6 × 10⁶ J), the 'unit' on an electricity bill – relevant to Bihar's free 125 units.\nExaminer's angle: Power vs energy units are confused by many; a current link (125 free units in Bihar) makes it likely."],
  // 103
  ["Economy", arQ("The RBI cut the Cash Reserve Ratio (CRR) to 3% in its June 2025 policy.", "The cut was meant to release durable liquidity into the banking system to support credit growth."),
    AR, "A",
    "Both are true and R explains A. In June 2025 the MPC cut the repo rate by 50 bps to 5.50% and the RBI cut the CRR by 100 bps to 3% in four tranches (September–November 2025), releasing about ₹2.5 lakh crore. In 2026, with inflation rising, the RBI reversed course and raised the repo rate to 6.00% by December 2026.\nExaminer's angle: The 2025 easing and the 2026 tightening are likely to be asked together."],
  // 104
  ["Bihar · Culture", stQ("Consider the following statements about the Mundeshwari temple:",
    ["It is located in Kaimur district of Bihar.", "It is regarded as one of the oldest functional Hindu temples in India.", "It is built on an octagonal plan."], HOWMANY),
    HM3, "C",
    "All three are correct. The stone temple on the Mundeshwari (Pawra) hill near Bhabua is dedicated to Devi Mundeshwari and a four-faced Shiva linga; an inscription dates it to at least the early 7th century CE (some date it earlier). Its octagonal plan is rare among early temples. Worship has continued without break.\nExaminer's angle: Bihar heritage beyond Nalanda and Bodh Gaya is now commonly asked."],
  // 105
  ["Environment", stQ("Consider the following statements:",
    ["Mission LiFE (Lifestyle for Environment) was launched by India in 2022.", "India has set 2050 as its target year for achieving net-zero emissions."]),
    TWO, "A",
    "Only statement 1 is correct. Mission LiFE was launched in October 2022 at Kevadia (Gujarat) to promote sustainable lifestyles. Statement 2 is wrong: at COP26 (Glasgow, 2021) India announced 2070 as its net-zero target (the 'Panchamrit'), along with 500 GW of non-fossil capacity by 2030.\nExaminer's angle: A year swap (2050 vs 2070) – a small edit typical of machine-generated distractors."],
  // 106
  ["Geography · Bihar", "Amjhore in Rohtas district of Bihar is known for deposits of:",
    ["Mica", "Copper", "Bauxite", "Pyrite"], "D",
    "Amjhore (Rohtas) has India's main deposits of iron pyrite, used to make sulphuric acid; Pyrites, Phosphates and Chemicals Ltd worked them. After the separation of Jharkhand, Bihar was left with few minerals – mainly limestone and pyrite in Rohtas and Kaimur, and mica in parts of Nawada and Jamui.\nExaminer's angle: Post-2000 Bihar has few minerals, so the ones it has (pyrite, limestone) are asked repeatedly."],
  // 107
  ["Polity", stQ("Consider the following statements about the Preamble of the Constitution of India:",
    ["The words 'Socialist', 'Secular' and 'Integrity' were added by the 42nd Amendment Act, 1976.", "The Preamble has been amended only once so far.", "In the Kesavananda Bharati case, the Supreme Court held that the Preamble is a part of the Constitution."]),
    S3A, "D",
    "All three are correct. The 42nd Amendment added 'Socialist', 'Secular' and 'Integrity'; no other amendment has touched the Preamble. In Berubari (1960) the Court said the Preamble was not part of the Constitution, but Kesavananda Bharati (1973) reversed this; it is part of the Constitution but not a source of power or limitation by itself.\nExaminer's angle: Berubari vs Kesavananda is the hidden trap; a student who mixes them marks the wrong code."],
  // 108
  ["Economy", stQ("Consider the following statements about India's labour codes:",
    ["The four labour codes came into force on 21 November 2025.", "Together they subsume 29 central labour laws.", "The Code on Social Security, 2020 is one of the four codes."], HOWMANY),
    HM3, "C",
    "All three are correct. The four codes – the Code on Wages (2019), the Industrial Relations Code (2020), the Code on Social Security (2020) and the Occupational Safety, Health and Working Conditions Code (2020) – were notified with effect from 21 November 2025, replacing 29 central laws. They extend social security to gig and platform workers and require appointment letters for all workers.\nExaminer's angle: A landmark 2025 reform; the examiner asks the number of laws subsumed and the date."],
  // 109
  ["Science · Chemistry", stQ("Consider the following statements:",
    ["Gold is the best conductor of electricity among metals.", "Sodium is stored in kerosene.", "Aluminium is the most abundant metal in the Earth's crust."]),
    S3B, "B",
    "Statements 2 and 3 are correct. Sodium reacts violently with air and water, so it is kept under kerosene. Aluminium (about 8%) is the most abundant metal in the crust; oxygen and silicon are the most abundant elements. Statement 1 is wrong: silver is the best conductor, followed by copper and gold.\nExaminer's angle: A 'best/most' superlative is the planted error."],
  // 110
  ["Current Affairs · Awards", matchQ("Match List-I (Award) with List-II (Recipient):", [["Dadasaheb Phalke Award (for 2023, conferred in 2025)", "Vinod Kumar Shukla"], ["59th Jnanpith Award", "Banu Mushtaq"], ["Booker Prize 2025", "David Szalay"], ["International Booker Prize 2025", "Mohanlal"]]),
    ["a-1, b-3, c-2, d-4", "a-2, b-1, c-3, d-4", "a-1, b-4, c-3, d-2", "a-4, b-1, c-3, d-2"], "D",
    "Dadasaheb Phalke Award – Malayalam actor Mohanlal; 59th Jnanpith (for 2024) – Hindi writer Vinod Kumar Shukla, the first from Chhattisgarh; Booker Prize 2025 – David Szalay for 'Flesh'; International Booker Prize 2025 – Kannada writer Banu Mushtaq for 'Heart Lamp' (translated by Deepa Bhasthi; asked in the 71st BPSC).\nExaminer's angle: Awards are cheap, verifiable questions – a match format covers four at once."],
  // 111
  ["Bihar · History", stQ("Consider the following statements about the JP Movement:",
    ["Jayaprakash Narayan gave the call for 'Sampoorna Kranti' (Total Revolution) at Gandhi Maidan, Patna, on 5 June 1974.", "The movement grew out of a students' agitation led by the Bihar Chhatra Sangharsh Samiti."]),
    TWO, "C",
    "Both are correct. The student agitation of early 1974 against corruption, unemployment and price rise invited JP to lead it. On 5 June 1974 JP called for Total Revolution – political, economic, social, cultural, educational, intellectual and spiritual. The movement spread nationally and was followed by the Emergency (June 1975).\nExaminer's angle: Post-independence Bihar history is asked more often now; the JP Movement fits both history and polity."],
  // 112
  ["Current Affairs · Bihar", stQ("Consider the following statements:",
    ["The Election Commission of India carried out a Special Intensive Revision (SIR) of electoral rolls in Bihar in 2025, before the Assembly election.", "The previous intensive revision of electoral rolls in Bihar had been carried out in 2003."]),
    TWO, "C",
    "Both are correct. Under the SIR (June–September 2025), booth-level officers verified every elector house to house; the final roll was published on 30 September 2025. The ECI cited 2003 as the year of the last intensive revision in Bihar and later extended the SIR to other states. The exercise was examined by the Supreme Court.\nExaminer's angle: An election-process topic linked to Article 324; asked neutrally as facts."],
  // 113
  ["Polity", stQ("Consider the following pairs (Article : Body):",
    ["Article 315 : Union Public Service Commission", "Article 338 : National Commission for Scheduled Castes", "Article 338A : National Commission for Scheduled Tribes", "Article 338B : National Commission for Backward Classes"], HOWMANY_PAIRS),
    HM4, "D",
    "All four pairs are correct. Article 315 provides Public Service Commissions for the Union and States; Article 338A (89th Amendment, 2003) created a separate commission for STs; Article 338B (102nd Amendment, 2018) gave constitutional status to the National Commission for Backward Classes.\nExaminer's angle: When all pairs are right, 'All four' is correct – students who expect a trap every time lose here."],
  // 114
  ["Geography · India", stQ("Consider the following statements about peninsular rivers:",
    ["The Mahanadi, Godavari, Krishna and Kaveri form deltas on the east coast.", "The Krishna is the longest peninsular river.", "The Narmada and the Tapi flow through rift valleys and form estuaries."]),
    S3B, "C",
    "Statements 1 and 3 are correct. The east-flowing rivers drop their silt on the gentle eastern slope and build deltas, while the west-flowing Narmada and Tapi run through faulted (rift) valleys over hard rock and form estuaries. Statement 2 is wrong: the Godavari (about 1,465 km), called 'Dakshin Ganga', is the longest peninsular river.\nExaminer's angle: One wrong superlative ('longest') inside two true NCERT facts."],
  // 115
  ["Reasoning", "Find the next term in the series: A, C, F, J, O, ?",
    ["U", "T", "V", "S"], "A",
    "Positions are 1, 3, 6, 10, 15 – the gaps increase by one (+2, +3, +4, +5). The next gap is +6, so 15 + 6 = 21 = U.\nExaminer's angle: Increasing-gap series are the most common reasoning type in BPSC."],
  // 116
  ["Current Affairs · Polity", "In 2025 the official residences of Governors, earlier called 'Raj Bhavan', including the one in Patna, were renamed:",
    ["Jan Bhavan", "Seva Bhavan", "Rashtra Bhavan", "Lok Bhavan"], "D",
    "Following a Ministry of Home Affairs communication of 25 November 2025, Raj Bhavans were renamed 'Lok Bhavan' (and the Lieutenant Governors' Raj Niwas 'Lok Niwas') to drop a colonial-era name; the idea was first mooted in 2022 by Rajendra Arlekar when he was Governor of Bihar, and recommended at the Conference of Governors in August 2024. Samrat Choudhary took oath as Chief Minister at Lok Bhavan, Patna, in April 2026.\nExaminer's angle: Renaming of institutions (Rajpath → Kartavya Path, Raj Bhavan → Lok Bhavan) is a fresh favourite."],
  // 117
  ["Economy", stQ("Consider the following statements:",
    ["'Stagflation' refers to high inflation along with stagnant output and high unemployment.", "'Disinflation' means a negative rate of inflation.", "'Deflation' is a sustained fall in the general price level."], HOWMANY),
    HM3, "B",
    "Only statements 1 and 3 are correct. Statement 2 is wrong: disinflation is a fall in the rate of inflation (prices still rise, but more slowly – e.g. from 6% to 4%); a negative rate of inflation is deflation. Stagflation was seen in many countries after the oil shocks of the 1970s.\nExaminer's angle: Look-alike terms (disinflation/deflation) are a standard concept trap."],
  // 118
  ["Science · Physics", "Electric current in a circuit is measured with a(n):",
    ["Voltmeter", "Ohmmeter", "Ammeter", "Galvanometer"], "C",
    "An ammeter, connected in series and having very low resistance, measures current in amperes. A voltmeter is connected in parallel and has very high resistance; a galvanometer only detects small currents; an ohmmeter measures resistance.\nExaminer's angle: A simple question kept for balance; BPSC papers always include some."],
  // 119
  ["History · Medieval", matchQ("Match List-I (Monument) with List-II (Built by):", [["Buland Darwaza (Fatehpur Sikri)", "Shah Jahan"], ["Tomb of Itimad-ud-Daula (Agra)", "Azam Shah"], ["Moti Masjid (Agra Fort)", "Akbar"], ["Bibi ka Maqbara (Aurangabad)", "Nur Jahan"]]),
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-4, b-1, c-2, d-3"], "C",
    "Buland Darwaza – Akbar (to commemorate the Gujarat victory); Tomb of Itimad-ud-Daula – Nur Jahan, for her father (first Mughal building fully faced with white marble and pietra dura); Moti Masjid in Agra Fort – Shah Jahan (the Moti Masjid in Delhi's Red Fort was built by Aurangzeb – a trap); Bibi ka Maqbara – Azam Shah, son of Aurangzeb, in memory of his mother Dilras Banu Begum.\nExaminer's angle: The two Moti Masjids and the 'mini Taj' are standard traps in monument matches."],
  // 120
  ["Current Affairs · Bihar", "The Bihar government chose which place as the venue of the International Buddhist Conference 2026, with delegates from 22 countries?",
    ["Nalanda", "Rajgir", "Bodh Gaya", "Vaishali"], "D",
    "Vaishali, where the Buddha preached often and where the Second Buddhist Council was held, was the venue announced for the International Buddhist Conference 2026. The Buddha Samyak Darshan Museum and Memorial Stupa at Vaishali, holding the Buddha's relics, was inaugurated in 2025.\nExaminer's angle: All four options are Buddhist sites in Bihar; only the news tells which one."],
  // 121
  ["Bihar · Environment", stQ("Consider the following statements about protected areas of Bihar:",
    ["Kaimur Wildlife Sanctuary is the largest wildlife sanctuary of Bihar.", "Bhimbandh Wildlife Sanctuary, known for its hot springs, is in Munger district.", "Gautam Buddha Wildlife Sanctuary is in Gaya district."], HOWMANY),
    HM3, "C",
    "All three are correct. Kaimur Wildlife Sanctuary (over 1,300 km²) on the Kaimur plateau is the largest in Bihar. Bhimbandh in the Kharagpur hills of Munger has hot springs. Gautam Buddha Wildlife Sanctuary lies on the Bihar–Jharkhand border in Gaya district. Valmiki (West Champaran) is Bihar's tiger reserve.\nExaminer's angle: District–sanctuary links are a Bihar-special staple."],
  // 122
  ["Science · Physics", stQ("Consider the following statements:",
    ["Water boils at a lower temperature at high altitudes.", "A pressure cooker cooks food faster because the higher pressure inside raises the boiling point of water."]),
    TWO, "C",
    "Both are correct. Boiling point falls as atmospheric pressure falls, so at high altitudes water boils below 100 °C and food takes longer to cook. In a pressure cooker the trapped steam raises the pressure, so water boils at about 120 °C and food cooks faster.\nExaminer's angle: Daily-life science is the most common type of BPSC science question."],
  // 123
  ["Bihar · History", "Who presided over the Ramgarh session of the Indian National Congress held in 1940?",
    ["Maulana Abul Kalam Azad", "Dr. Rajendra Prasad", "Subhas Chandra Bose", "More than one of the above"], "A",
    "Maulana Abul Kalam Azad presided over the Ramgarh session (March 1940, then in Bihar, now in Jharkhand). Subhas Chandra Bose held a parallel 'Anti-Compromise Conference' at Ramgarh at the same time – this is the trap. Rajendra Prasad presided over the Bombay (1934) session and the 1939 session after Bose's resignation.\nExaminer's angle: Bose's parallel conference at the same place is exactly the kind of near-miss an examiner (or an AI) builds."],
  // 124
  ["Bihar · Culture", "Which of the following statements about the music traditions of Bihar is/are correct?",
    ["Darbhanga is associated with a well-known Dhrupad gharana.", "Ustad Bismillah Khan, the shehnai maestro, was born at Dumraon in Buxar district.", "Bettiah has a Dhrupad gharana of its own.", "More than one of the above"], "D",
    "All three are correct, so the answer is 'More than one of the above'. The Darbhanga gharana (the Mallick family) and the Bettiah gharana are among the oldest Dhrupad traditions. Bismillah Khan (Bharat Ratna 2001) was born at Dumraon in 1916 and later lived in Varanasi.\nExaminer's angle: Lesser-known Bihar culture facts are used to separate serious Bihar-special readers."],
  // 125
  ["Current Affairs · Awards", matchQ("Match List-I (Prize) with List-II (Laureate):", [["Nobel Peace Prize 2025", "Kitagawa, Robson and Yaghi"], ["Nobel Prize in Literature 2025", "László Krasznahorkai"], ["Nobel Prize in Economics 2025", "Mokyr, Aghion and Howitt"], ["Nobel Prize in Chemistry 2025", "María Corina Machado"]]),
    ["a-2, b-4, c-3, d-1", "a-4, b-2, c-3, d-1", "a-1, b-2, c-3, d-4", "a-2, b-3, c-1, d-4"], "B",
    "Peace 2025 – María Corina Machado of Venezuela, for her struggle for democracy; Literature – Hungarian writer László Krasznahorkai; Economics – Joel Mokyr, Philippe Aghion and Peter Howitt, for explaining innovation-driven growth; Chemistry – Susumu Kitagawa, Richard Robson and Omar Yaghi, for metal–organic frameworks (MOFs). Physics 2025 went to John Clarke, Michel Devoret and John Martinis for macroscopic quantum tunnelling in electric circuits.\nExaminer's angle: Nobel prizes of the exam year and the previous year are both in range."],
  // 126
  ["History · Medieval", "Which one of the following pairs (Foreign traveller : Ruler whose reign he visited) is NOT correctly matched?",
    ["Sir Thomas Roe : Jahangir", "Abdur Razzaq : Krishnadeva Raya", "Francois Bernier : Aurangzeb", "Ibn Battuta : Muhammad bin Tughlaq"], "B",
    "Abdur Razzaq, the Persian envoy of Shah Rukh, visited Vijayanagara in 1443 during the reign of Deva Raya II, not Krishnadeva Raya; Domingo Paes and Fernao Nuniz described Krishnadeva Raya's time. The others are correct: Ibn Battuta served as qazi of Delhi under Muhammad bin Tughlaq; Thomas Roe was James I's ambassador to Jahangir (1615–19); Bernier stayed in India during Aurangzeb's early reign.\nExaminer's angle: 'NOT correctly matched' format: the examiner picks one pair that is 'nearly right' (right empire, wrong king)."],
  // 127
  ["Polity", arQ("The Rajya Sabha can authorise Parliament to make laws on a subject in the State List in the national interest.", "The Rajya Sabha represents the States in the federal structure of India."),
    AR, "A",
    "Both are true and R explains A. Under Article 249 a resolution of the Rajya Sabha, supported by two-thirds of the members present and voting, lets Parliament legislate on a State List subject for up to one year at a time. This power is given to the Rajya Sabha precisely because it is the council of States, so the States' own House consents to the intrusion into their field.\nExaminer's angle: The examiner checks whether you know why a special power is given to a particular House."],
  // 128
  ["Current Affairs · Bihar", stQ("Consider the following statements about the Mukhyamantri Mahila Rojgar Yojana of Bihar:",
    ["It was launched by the Prime Minister on 26 September 2025.", "Under it, ₹10,000 was transferred to each of 75 lakh women as the first instalment.", "Beneficiaries can later receive additional support of up to ₹2 lakh for their enterprise."], HOWMANY),
    HM3, "C",
    "All three are correct. The scheme gives one woman in every family ₹10,000 to start a self-employment venture, with further help of up to ₹2 lakh depending on the venture's progress; the first transfer was ₹7,500 crore. It works through JEEViKA self-help groups and is linked with the Jeevika Nidhi Credit Cooperative Society.\nExaminer's angle: The flagship Bihar scheme of 2025; expect its amount, date and beneficiary count."],
  // 129
  ["Geography · Bihar", arQ("North Bihar is highly prone to floods.", "Himalayan rivers such as the Kosi carry a heavy silt load and frequently change their course."),
    AR, "A",
    "Both are true and R explains A. Bihar is India's most flood-prone state, with nearly three-fourths of its area flood-affected, mostly in the north. The Kosi has shifted westwards by over 100 km in the last 250 years; silt raises the riverbed, embankments breach (as at Kusaha in 2008), and the flat plains flood easily. Bihar's Silt Management Policy (2026) targets this problem.\nExaminer's angle: Linking a static Bihar fact to the new Silt Management Policy is a likely 72nd question."],
  // 130
  ["Geography · India", stQ("Consider the following statements about local weather phenomena of India:",
    ["'Mango showers' are pre-monsoon showers in Kerala and coastal Karnataka.", "'Kalbaisakhi' are cold winter winds of Punjab.", "'Loo' is a hot, dry wind that blows over the northern plains in May–June."], HOWMANY),
    HM3, "B",
    "Only statements 1 and 3 are correct. Statement 2 is wrong: Kalbaisakhi ('calamity of Baisakh') are violent evening thunderstorms with hail in West Bengal and Assam in April–May; they help tea, jute and rice. Mango showers help the ripening of mangoes; 'Loo' can cause heatstroke. Western Disturbances bring winter rain to Punjab.\nExaminer's angle: Swapping the region and season of a familiar term is a common AI-style alteration."],
  // 131
  ["Reasoning", "Statement: \"The Bihar government has decided to develop new industrial areas in five districts to create jobs.\"\nAssumptions:\nI. New industrial areas can help create jobs.\nII. There are no industries in Bihar at present.\nWhich of the assumptions is/are implicit in the statement?",
    ["Only assumption I is implicit", "Only assumption II is implicit", "Both I and II are implicit", "Neither I nor II is implicit"], "A",
    "The decision makes sense only if industrial areas can create jobs, so I is implicit. II is an extreme assumption – the plan to add new areas does not suggest that no industry exists (Bihar already has BIADA industrial areas), so II is not implicit.\nExaminer's angle: Analytical items built on a Bihar news line – a style closely associated with AI-assisted setting."],
  // 132
  ["Current Affairs · International", "In May 2025 the World Health Assembly adopted the:",
    ["International Health Regulations", "Framework Convention on Tobacco Control", "WHO Pandemic Agreement", "Global Treaty on Antimicrobial Resistance"], "C",
    "The 78th World Health Assembly adopted the WHO Pandemic Agreement on 20 May 2025 after three years of negotiation following COVID-19; it covers prevention, preparedness, technology transfer and fair sharing of vaccines. The FCTC dates from 2003 and the International Health Regulations from 2005.\nExaminer's angle: Global health governance after COVID-19 is a likely international question."],
  // 133
  ["Environment", "Which of the following is/are renewable source(s) of energy?",
    ["Natural gas", "Geothermal energy", "Coal", "More than one of the above"], "B",
    "Only geothermal energy is renewable here; natural gas and coal are fossil fuels, so 'More than one of the above' is a trap. Tidal, solar, wind and biomass energy are other renewables. India's first geothermal project site is at Puga valley (Ladakh); tidal potential exists in the Gulf of Khambhat, the Gulf of Kachchh and the Sundarbans.\nExaminer's angle: Energy questions are rising with India's 500 GW non-fossil target; fossil fuel is the odd one out."],
  // 134
  ["Geography · India", "Which of the following statements about the Tropic of Cancer is/are correct?",
    ["It passes through Jharkhand.", "It passes through Manipur.", "It passes through Bihar.", "More than one of the above"], "A",
    "Only (A) is correct, so 'More than one of the above' is a trap. The Tropic of Cancer (23½°N) passes through eight states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram. It does not pass through Manipur (it crosses Tripura and Mizoram instead), and it passes south of Bihar, whose southern boundary is at about 24°20′N.\nExaminer's angle: Two plausible states (Bihar, Manipur) are planted next to the one correct state."],
  // 135
  ["Economy", "Which of the following is/are qualitative (selective) methods of credit control used by the RBI?",
    ["Cash Reserve Ratio", "Statutory Liquidity Ratio", "Moral suasion", "More than one of the above"], "C",
    "Only moral suasion is a qualitative tool here, so 'More than one of the above' is a trap. Qualitative tools direct credit to or away from particular uses (also margin requirements, credit rationing and direct action). The CRR, SLR, repo rate and open market operations are quantitative tools that change the total volume of credit.\nExaminer's angle: Two quantitative tools are placed around one qualitative tool."],
  // 136
  ["Current Affairs · Defence", "'Mission Sudarshan Chakra', announced by the Prime Minister on Independence Day 2025, aims to:",
    ["send an Indian astronaut to the Moon", "build an indigenous national security and air-defence shield by 2035", "set up semiconductor fabs in every state", "lay a national 6G network"], "B",
    "Mission Sudarshan Chakra aims to create a comprehensive, indigenous security shield to protect strategic and civilian sites from aerial threats, and to develop counter-strike capability, by 2035. Air defence was highlighted after Operation Sindoor (May 2025).\nExaminer's angle: Independence Day announcements are a classic BPSC current-affairs source."],
  // 137
  ["Polity", stQ("Which of the following are Fundamental Duties under Article 51A? Consider:",
    ["To protect and improve the natural environment.", "To develop the scientific temper, humanism and the spirit of inquiry and reform.", "To pay taxes honestly."], "How many of the above are Fundamental Duties?"),
    HM3, "B",
    "Only the first two are Fundamental Duties. There are 11 duties in Article 51A (10 added by the 42nd Amendment on the Swaran Singh Committee's advice and the 11th – education of children aged 6–14 – by the 86th Amendment). Paying taxes was suggested by the Swaran Singh Committee but was not included.\nExaminer's angle: A plausible-sounding duty that is not in the Constitution is the trap."],
  // 138
  ["Science · Space", "Which of the following statements about the NISAR satellite is/are correct?",
    ["It is a joint Earth-observation mission of NASA and ISRO.", "It carries L-band and S-band synthetic aperture radars.", "It was launched by PSLV-C61.", "More than one of the above"], "D",
    "(A) and (B) are correct, so the answer is 'More than one of the above'. NISAR (NASA–ISRO Synthetic Aperture Radar) was launched on 30 July 2025 by GSLV-F16 from Sriharikota; NASA provided the L-band radar and ISRO the S-band radar. It maps Earth's land and ice surfaces, helping to track earthquakes, floods, glaciers and crops. (C) is wrong.\nExaminer's angle: The launch vehicle is the planted error; space missions of 2025 are high-probability."],
  // 139
  ["Current Affairs · Sports", "Who won the FIDE Women's World Cup 2025 at Batumi (Georgia) and became a Grandmaster?",
    ["Koneru Humpy", "Harika Dronavalli", "Divya Deshmukh", "R. Vaishali"], "C",
    "Nineteen-year-old Divya Deshmukh of Nagpur beat Koneru Humpy in an all-Indian final in July 2025, becoming India's 88th Grandmaster and the fourth Indian woman GM. Both qualified for the Women's Candidates tournament.\nExaminer's angle: An all-Indian final makes the runner-up the perfect distractor."],
  // 140
  ["History · Ancient", stQ("Consider the following statements about Jainism:",
    ["Mahavira was born at Kundagrama near Vaishali.", "Mahavira attained nirvana at Pavapuri in present-day Nalanda district.", "The first Jain council was held at Pataliputra."], HOWMANY),
    HM3, "C",
    "All three are correct. Mahavira, the 24th Tirthankara, was born at Kundagrama (Vaishali) to Siddhartha and Trishala and attained nirvana at Pavapuri (c. 527 BCE by tradition). The first council, at Pataliputra around 300 BCE, was presided over by Sthulabhadra; the second, at Vallabhi (5th century CE), was presided over by Devardhi Kshamashramana.\nExaminer's angle: Three Bihar places in one question; 'How many' format means there is no elimination shortcut."],
  // 141
  ["Mathematics · Data", stQ("A student's marks were: Hindi 72, English 65, Mathematics 88, Science 79, General Studies 71. Consider the following statements:",
    ["The average mark is 75.", "The marks in Mathematics are more than 40% higher than the marks in English.", "The difference between the highest and the lowest mark is 23."]),
    S3C, "B",
    "Statements 1 and 3 are correct. (1) Total = 72 + 65 + 88 + 79 + 71 = 375, average = 75. (2) (88 − 65)/65 × 100 ≈ 35.4%, not more than 40%. (3) 88 − 65 = 23.\nExaminer's angle: Data questions are now framed as statements to check – a hallmark of newer papers."],
  // 142
  ["Current Affairs · International", "Cardinal Robert Francis Prevost, elected Pope in May 2025, took the name:",
    ["Francis II", "Leo XIV", "Pius XIII", "John Paul III"], "B",
    "Pope Leo XIV, elected on 8 May 2025 after the death of Pope Francis, is the first pope from the United States; he also holds Peruvian citizenship and belongs to the Augustinian order.\nExaminer's angle: Heads of global institutions are standard one-liners."],
  // 143
  ["Bihar · Personalities", "Folk singer Sharda Sinha, known as 'Bihar Kokila', was honoured posthumously in 2025 with the:",
    ["Padma Shri", "Padma Bhushan", "Padma Vibhushan", "None of the above"], "C",
    "Sharda Sinha, famous for Chhath and Maithili–Bhojpuri folk songs, received the Padma Vibhushan (posthumously) in the Padma awards of 2025; she died on 5 November 2024, during Chhath. She had earlier received the Padma Shri (1991) and the Padma Bhushan (2018).\nExaminer's angle: She held all three Padma awards at different times – the examiner tests which one was given posthumously."],
  // 144
  ["Science · Biology", stQ("Consider the following statements about the human body:",
    ["The skin is the largest organ of the body.", "The femur (thigh bone) is the longest bone.", "The stapes in the middle ear is the smallest bone."], HOWMANY),
    HM3, "C",
    "All three are correct. The skin weighs about 15% of body weight; the liver is the largest internal organ and largest gland. The femur is the longest and strongest bone, and the stapes (stirrup) is the smallest. An adult has 206 bones.\nExaminer's angle: 'Largest/longest/smallest' facts are reliable marks."],
  // 145
  ["History · Ancient", matchQ("Match List-I (Scholar) with List-II (Work):", [["Aryabhata", "Brihat Samhita"], ["Varahamihira", "Aryabhatiya"], ["Brahmagupta", "Sushruta Samhita"], ["Sushruta", "Brahmasphutasiddhanta"]]),
    ["a-2, b-1, c-4, d-3", "a-1, b-2, c-4, d-3", "a-3, b-1, c-4, d-2", "a-1, b-4, c-3, d-2"], "A",
    "Aryabhata – Aryabhatiya (499 CE; tradition links him with Kusumapura/Pataliputra); Varahamihira – Brihat Samhita (an encyclopaedic work on astronomy, astrology and many other subjects); Brahmagupta – Brahmasphutasiddhanta (628 CE, rules for zero and negative numbers); Sushruta – Sushruta Samhita (the classic text on surgery).\nExaminer's angle: Classical-age science is a steady favourite; the Bihar link through Aryabhata makes it more likely."],
  // 146
  ["Environment", "Which of the following is mainly responsible for the depletion of the stratospheric ozone layer?",
    ["Methane", "Carbon dioxide", "Chlorofluorocarbons (CFCs)", "Nitrogen"], "C",
    "CFCs release chlorine atoms in the stratosphere under UV light; one chlorine atom can destroy thousands of ozone molecules. The Montreal Protocol (1987) phased out CFCs, and the ozone layer is expected to recover by around the 2060s. CO₂ and methane are greenhouse gases.\nExaminer's angle: Separates ozone depletion from global warming – two issues students often mix up."],
  // 147
  ["Economy", matchQ("Match List-I (Report) with List-II (Published by):", [["Human Development Report", "UNCTAD"], ["World Economic Outlook", "World Economic Forum"], ["Global Gender Gap Report", "UNDP"], ["World Investment Report", "International Monetary Fund"]]),
    ["a-3, b-1, c-2, d-4", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-4, b-2, c-1, d-3"], "B",
    "Human Development Report – UNDP (India 127th in HDR 2026); World Economic Outlook – IMF (twice a year); Global Gender Gap Report – World Economic Forum; World Investment Report – UNCTAD. The World Development Report is published by the World Bank.\nExaminer's angle: Report–publisher matches are cheap for setters and appear almost every year; the 71st asked about HDR data."],
  // 148
  ["Current Affairs · Bihar", "The six-lane Aunta–Simaria bridge over the Ganga, inaugurated in August 2025, connects:",
    ["Patna and Hajipur", "Bhagalpur and Naugachia", "Sultanganj and Aguwani Ghat", "Mokama (Patna) and Begusarai"], "D",
    "The Aunta–Simaria bridge runs parallel to the old Rajendra Setu (1959) between Aunta near Mokama (Patna district) and Simaria (Begusarai), improving north–south Bihar links; it was inaugurated by the Prime Minister on 22 August 2025. Mahatma Gandhi Setu links Patna and Hajipur; Vikramshila Setu links Bhagalpur and Naugachia.\nExaminer's angle: Ganga bridges are a recurring Bihar topic – learn which bridge joins which towns."],
  // 149
  ["Polity", matchQ("Match List-I (Writ) with List-II (Purpose):", [["Habeas Corpus", "To produce a detained person before the court"], ["Mandamus", "To quash the order of a lower court or tribunal"], ["Quo Warranto", "To ask 'by what authority' a person holds a public office"], ["Certiorari", "To command a public official to perform a public duty"]]),
    ["a-1, b-4, c-3, d-2", "a-1, b-2, c-3, d-4", "a-2, b-4, c-3, d-1", "a-4, b-3, c-2, d-1"], "A",
    "Habeas Corpus ('to have the body') – produce a detained person; Mandamus ('we command') – order a public authority to do its duty; Quo Warranto ('by what warrant') – challenge illegal occupation of a public office; Certiorari ('to be certified') – quash an order already passed by a lower court or tribunal (Prohibition stops proceedings before an order). The Supreme Court issues writs under Article 32 and High Courts under Article 226.\nExaminer's angle: The Latin meanings make this a pure understanding question; Certiorari vs Prohibition is the usual trap."],
  // 150
  ["Geography · India", arQ("Mangrove forests are found in the deltas of the Ganga, Mahanadi, Godavari and Krishna.", "Tidal influence makes these areas saline and waterlogged, which suits salt-tolerant vegetation."),
    AR, "A",
    "Both are true and R explains A. Mangroves (littoral/swamp forests) grow where sea water mixes with river water in tidal creeks and deltas; their breathing roots (pneumatophores) let them survive in salty, oxygen-poor mud. The Sundarbans in the Ganga–Brahmaputra delta is the largest mangrove forest in the world.\nExaminer's angle: Geography A–R items usually test 'why' a feature is found where it is."],
];

export const TEST = {
  id: "bpsc72-mt03",
  title: "BPSC 72nd CCE (Pre) · Mock Test 03",
  subtitle: "General Studies · Booklet Series A · 150 questions · 150 marks",
  durationMin: 120,
  keyText: "Answers and explanations are from the answer key supplied with this mock test. It is not an official BPSC key.",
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
