/**
 * BPSC 72nd CCE (Pre) — current affairs practice paper (100 questions).
 * Transcribed from "72nd BPSC Prelims current affairs practice paper.pdf" (26 Dec 2026),
 * including its answer key and explanations.
 *
 * `verify` marks the questions the paper itself lists under "Check these again
 * before the exam". The paper gives no time limit; 80 minutes keeps the pace of
 * the full mock test (150 questions in 120 minutes).
 *
 * Row: [subject, question, options, ans, explanation, verify?]
 * Option (E) "Question not attempted" is added by the test UI.
 */

export const AR = [
  "Both A and R are true, and R is the correct explanation of A",
  "Both A and R are true, but R is not the correct explanation of A",
  "A is true, but R is false",
  "A is false, but R is true",
];

const RAW = [
  // 1
  ["Bihar · Heritage", "Consider the following statements about the Barabar–Nagarjuni caves:\nI. They are in Jehanabad district of Bihar.\nII. They were declared a World Heritage Site in December 2026.\nIII. They were cut for monks of the Ajivika sect.\nIV. Lomas Rishi is one of the Barabar caves.\nWhich of the statements given above are correct?",
    ["I and II only", "II, III and IV only", "I, II and III only", "I, III and IV only"], "D",
    "They are only on the Tentative List, which is the first step."],
  // 2
  ["Bihar · Science & Tech", "Consider the following statements about the PARAM Rudra supercomputer at IIT Patna:\nI. It is Bihar’s first supercomputer.\nII. It was set up under the National Supercomputing Mission.\nIII. Its peak speed is 838 petaflops.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "The speed is 838 teraflops, not petaflops."],
  // 3
  ["Bihar · GI Tags", "With reference to Bihar’s newest GI-tagged products, consider the following:\nI. Bawan Buti saree is linked to Nalanda.\nII. Patharkatti stone craft is linked to Gaya.\nIII. Pidiya painting is linked to Darbhanga.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "Pidiya painting is from Bhojpur."],
  // 4
  ["Bihar · Polity", "Consider the following statements about the Government of Bihar:\nI. Samrat Choudhary became Chief Minister in April 2026.\nII. He is the first Chief Minister of Bihar from the BJP.\nIII. The state has only one Deputy Chief Minister.\nWhich of the statements given above are correct?",
    ["II and III only", "I and II only", "I and III only", "I, II and III"], "B",
    "There are two deputies: Bijendra Prasad Yadav and Vijay Kumar Chaudhary."],
  // 5
  ["Bihar · Economy", "According to the Bihar Economic Survey 2025–26, consider the following:\nI. The state economy grew by 8.6% at constant prices.\nII. Growth at current prices was lower than growth at constant prices.\nIII. Patna has the highest per capita income among the districts.\nIV. Sheohar has the lowest per capita income among the districts.\nWhich of the statements given above are correct?",
    ["I and II only", "II, III and IV only", "I, III and IV only", "I, II, III and IV"], "C",
    "Growth at current prices was higher, at 13.1%.", true],
  // 6
  ["Bihar · Infrastructure", "Consider the following statements about the Nitish Setu:\nI. It links Kachhi Dargah in Patna with Bidupur in Vaishali.\nII. It is a four-lane bridge over the Gandak.\nIII. The Prime Minister opened it in November 2026.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "C",
    "It is a six-lane bridge over the Ganga."],
  // 7
  ["Bihar · Energy", "With reference to solar power in Bihar, consider the following:\nI. The state’s first floating solar plant is at Kadirabad, Darbhanga.\nII. The Kajra solar project includes battery storage.\nIII. The Kajra project is in Darbhanga district.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "Kajra is in Lakhisarai."],
  // 8
  ["Economy · GI Tags", "Consider the following statements about Geographical Indication (GI) tags in India:\nI. The GI law was passed in 1999 and came into force in 2003.\nII. A GI registration is valid for 10 years and can be renewed.\nIII. The GI Registry is in New Delhi.\nIV. Darjeeling Tea was the first product to get the tag.\nWhich of the statements given above are correct?",
    ["I and III only", "I, II and IV only", "II, III and IV only", "I, II, III and IV"], "B",
    "The GI Registry is in Chennai."],
  // 9
  ["Polity · Constitution", "Consider the following statements about the Constitution (132nd Amendment) Bill, 2026:\nI. It raises the maximum strength of the Lok Sabha to 850.\nII. It raises Bihar’s Lok Sabha seats from 40 to 60.\nIII. A simple majority in Parliament was enough to pass it.\nIV. Bihar was the first state to ratify it.\nWhich of the statements given above are correct?",
    ["I and III only", "I, II and IV only", "II, III and IV only", "I, II, III and IV"], "B",
    "It needed a special two-thirds majority.", true],
  // 10
  ["International · Groupings", "Consider the following statements about BRICS in 2026:\nI. The 18th summit was held in New Delhi.\nII. The Culture Ministers met in Jaipur.\nIII. The Tourism Ministers met in Bhopal.\nIV. China takes over the chair for 2027.\nWhich of the statements given above are correct?",
    ["I and IV only", "I, II and III only", "II, III and IV only", "I, II, III and IV"], "A",
    "The cities are swapped: Culture met in Bhopal, Tourism in Jaipur."],
  // 11
  ["International · Groupings", "Consider the following statements about ASEAN:\nI. Timor-Leste is its 11th member.\nII. The Philippines held the chair in 2026.\nIII. India is a full member.\nIV. Singapore holds the chair in 2027.\nWhich of the statements given above are correct?",
    ["I and III only", "I, II and IV only", "II, III and IV only", "I, II, III and IV"], "B",
    "India is a dialogue partner, not a member."],
  // 12
  ["Defence", "Consider the following statements about Exercise Malabar 2026:\nI. It was held in Japan.\nII. The navies of India, the USA, Japan and Australia took part.\nIII. It was held off Visakhapatnam, together with the MILAN exercise.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "III only", "I, II and III"], "A",
    "MILAN was at Visakhapatnam; Malabar was in Japan."],
  // 13
  ["Environment", "Consider the following statements about the COP31 climate meeting:\nI. It was held at Antalya, Türkiye.\nII. The ‘Antalya Pact’ was adopted by consensus.\nIII. India and Sweden launched the third phase of LeadIT there.\nIV. COP32 will be held at Addis Ababa, Ethiopia.\nWhich of the statements given above are correct?",
    ["I and II only", "I, III and IV only", "II, III and IV only", "I, II, III and IV"], "B",
    "The Antalya Pact was rejected."],
  // 14
  ["Environment", "With reference to the 2026 UN meeting on desertification (UNCCD COP17), consider the following:\nI. It was held at Ulaanbaatar, Mongolia.\nII. Its theme was “Restoring Land, Restoring Hope”.\nIII. It adopted a binding global agreement on drought.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "Drought talks were moved to COP18."],
  // 15
  ["Bihar · Environment", "Consider the following statements about Bihar’s silt management policy of 2026:\nI. Bihar is the first state to have such a policy.\nII. It covers the Kosi and Gandak but leaves out the Ganga.\nIII. It was announced in November 2026.\nWhich of the statements given above are correct?",
    ["I and II only", "I and III only", "II and III only", "I, II and III"], "B",
    "The Ganga is also covered."],
  // 16
  ["Environment", "Consider the following statements about the Rio Conventions:\nI. They cover climate change, biodiversity and desertification.\nII. All three were adopted in the year 2000.\nIII. The secretariat of the desertification convention is in Bonn, Germany.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "C",
    "Two were adopted in 1992 and the desertification one in 1994."],
  // 17
  ["Space", "As told to the Lok Sabha in December 2026, consider the following about Gaganyaan:\nI. The first flight without crew (G1) is planned for January–March 2027.\nII. The first flight with crew is planned for 2028.\nIII. Two more flights without crew will follow G1.\nIV. G1 will carry three Indian astronauts.\nWhich of the statements given above are correct?",
    ["I, II and III only", "II and IV only", "I, III and IV only", "I, II, III and IV"], "A",
    "G1 has no astronauts; it carries Vyommitra.", true],
  // 18
  ["Space", "Consider the following statements about the Bharatiya Antariksh Station:\nI. Its first module, BAS-01, is planned for 2028.\nII. The full station is planned by 2035.\nIII. BAS-01 is already in orbit.\nWhich of the statements given above are correct?",
    ["I and III only", "I and II only", "II and III only", "I, II and III"], "B",
    "BAS-01 is still being designed and built."],
  // 19
  ["Space", "Consider the following statements about Chandrayaan-5 (LUPEX):\nI. It is a joint mission of ISRO and JAXA.\nII. India will build the rover and Japan will build the lander.\nIII. It will be launched on Japan’s H3 rocket.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "C",
    "The roles are swapped: India builds the lander, Japan the rover."],
  // 20
  ["Space", "Consider the following statements about the MMX mission:\nI. It is a mission of Japan’s space agency, JAXA.\nII. Its main aim is to bring back samples from the surface of Mars.\nIII. It was launched on an H3 rocket in October 2026.\nIV. Its samples are planned to reach Earth in 2031.\nWhich of the statements given above are correct?",
    ["I and II only", "II, III and IV only", "I, III and IV only", "I, II, III and IV"], "C",
    "The samples will come from Phobos, not Mars itself."],
  // 21
  ["Space", "Consider the following statements about China’s Tiangong Space Station:\nI. Its first foreign astronaut was Muhammad Zeeshan Ali of Pakistan.\nII. He went up on Shenzhou-23 and came back on Shenzhou-24.\nIII. His visit took place in November 2026.\nWhich of the statements given above are correct?",
    ["I and II only", "I and III only", "II and III only", "I, II and III"], "B",
    "The craft are swapped: up on Shenzhou-24, back on Shenzhou-23."],
  // 22
  ["Space", "Consider the following statements about NASA’s Artemis II mission:\nI. It was launched in April 2026.\nII. Its crew landed near the Moon’s south pole.\nIII. It carried four astronauts.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "C",
    "The crew flew around the Moon and did not land."],
  // 23
  ["Bihar · Economy", "Consider the following statements about Bihar’s first municipal bond:\nI. It was issued by the Patna Municipal Corporation.\nII. It raised about ₹200 crore.\nIII. It was listed on the Bombay Stock Exchange.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "It was listed on the National Stock Exchange."],
  // 24
  ["Science & Tech · Nuclear", "Consider the following statements about the Prototype Fast Breeder Reactor:\nI. It is at Kalpakkam, Tamil Nadu.\nII. It reached first criticality in April 2026.\nIII. It works on nuclear fusion.\nIV. It was built by BHAVINI.\nWhich of the statements given above are correct?",
    ["I and III only", "II, III and IV only", "I, II and III only", "I, II and IV only"], "D",
    "It works on fission."],
  // 25
  ["Awards · Nobel", "Consider the following statements about the Nobel Prizes of 2026:\nI. The Physics prize was for work on high-energy neutrinos.\nII. The Peace prize went to Navi Pillay of South Africa.\nIII. The Literature prize went to an American novelist.\nIV. The Medicine prize was for work linked to optogenetics.\nWhich of the statements given above are correct?",
    ["I and III only", "I, II and IV only", "II, III and IV only", "I, II, III and IV"], "B",
    "Literature went to Anne Carson, a Canadian."],
  // 26
  ["Science & Tech · Nuclear", "Consider the following statements about the SHANTI Act, 2025:\nI. It deals with nuclear energy in India.\nII. It allows limited private participation in the sector.\nIII. It deals with the peaceful use of outer space.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "The Act has nothing to do with outer space."],
  // 27
  ["Space", "Consider the following statements about World Space Week:\nI. It is observed from 4 to 10 October every year.\nII. Its 2026 theme was “Living in Space”.\nIII. The UN General Assembly declared it in 1999.\nWhich of the statements given above are correct?",
    ["I and II only", "I and III only", "II and III only", "I, II and III"], "B",
    "“Living in Space” was the 2025 theme; 2026 was “Rocket Revolution”."],
  // 28
  ["Space", "Consider the following statements about India’s National Space Day:\nI. It is observed on 23 August.\nII. It marks the launch of Chandrayaan-3 from Sriharikota.\nIII. The main event of 2026 was held at Ahmedabad.\nIV. The 2026 edition was the third.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I, II and IV only", "I, III and IV only"], "D",
    "It marks the Moon landing, not the launch."],
  // 29
  ["Defence", "Consider the following statements about Air Force Day 2026:\nI. It was the 94th Air Force Day.\nII. The parade was held at Hindan, Ghaziabad.\nIII. Its theme was “Infallible, Impervious and Precise”.\nIV. It was the first parade held outside Delhi NCR.\nWhich of the statements given above are correct?",
    ["I, II and III only", "II and IV only", "I, III and IV only", "I, II, III and IV"], "A",
    "The parade had already been held outside Delhi NCR before."],
  // 30
  ["Defence", "Consider the following statements about India’s military exercises of 2026:\nI. The 22nd Yudh Abhyas was held with the USA at Auli and Mahajan.\nII. The first PRAGATI exercise was held at Umroi, Meghalaya.\nIII. The 24th Varuna exercise with France was held off Goa.\nWhich of the statements given above are correct?",
    ["I and III only", "I and II only", "II and III only", "I, II and III"], "B",
    "Varuna 2026 was held at Toulon, France."],
  // 31
  ["Schemes", "Consider the following statements about the 9th Rashtriya Poshan Maah:\nI. It was run by the Ministry of Health and Family Welfare.\nII. It was launched from Varanasi.\nIII. Its theme was “Hamari Anganwadi, Hamari Jimmedari”.\nIV. It ran from 9 September to 8 October 2026.\nWhich of the statements given above are correct?",
    ["I and II only", "I, II and III only", "II, III and IV only", "I, II, III and IV"], "C",
    "The Ministry of Women and Child Development runs it."],
  // 32
  ["Economy · Banking", "Consider the following statements about India Post Payments Bank:\nI. It is fully owned by the Government of India.\nII. It launched the DakPay Sound Box for shopkeepers in 2026.\nIII. It works under the Ministry of Finance.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "It is under the Ministry of Communications."],
  // 33
  ["Bihar · Sports", "Consider the following statements about the first Bihar State Games:\nI. They were held at Patna and Rajgir in December 2026.\nII. The Games will be held every year.\nIII. Patna was the champion.\nIV. Saran finished second.\nWhich of the statements given above are correct?",
    ["I and II only", "II, III and IV only", "I, II and III only", "I, III and IV only"], "D",
    "They will be held every two years."],
  // 34
  ["Polity · Census", "Consider the following statements about Census 2027:\nI. It is India’s first digital census.\nII. It includes the counting of castes.\nIII. The reference date for most of the country is 1 March 2027.\nIV. All castes were last counted in the 1951 Census.\nWhich of the statements given above are correct?",
    ["I and IV only", "II and III only", "I, II and III only", "I, II, III and IV"], "C",
    "All castes were last counted in 1931."],
  // 35
  ["Science & Tech · Computing", "Consider the following statements about the National Supercomputing Mission:\nI. It was launched in 2015.\nII. The Electronics and IT Ministry and the Department of Science and Technology run it together.\nIII. PARAM Kamrupa at IIT Guwahati is part of it.\nIV. By December 2026, 43 supercomputers had been set up under it.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I, III and IV only", "I, II, III and IV"], "D",
    "All four are correct."],
  // 36
  ["Awards · Books", "Consider the following statements about the Booker prizes:\nI. M. John Harrison won the Booker Prize 2026.\nII. The International Booker Prize 2026 went to a book translated from Mandarin Chinese.\nIII. Banu Mushtaq won the International Booker Prize in 2026.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "Banu Mushtaq won in 2025."],
  // 37
  ["Reports & Indices", "Consider the following statements about the Human Development Report 2026:\nI. It is published by the World Economic Forum.\nII. India’s rank is 127.\nIII. India’s HDI value is 0.700.\nIV. Iceland is at the top.\nWhich of the statements given above are correct?",
    ["I and II only", "I, II and III only", "I, III and IV only", "II, III and IV only"], "D",
    "UNDP publishes the report.", true],
  // 38
  ["Bihar · Economy", "Consider the following statements about the Bihar Budget 2026–27:\nI. It was presented by Bijendra Prasad Yadav.\nII. Its total size is about ₹3.47 lakh crore.\nIII. Education received the largest share.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "D",
    "All three are correct."],
  // 39
  ["Sports", "Consider the following statements about the Khelo India Youth Games:\nI. Bihar hosted the 7th edition.\nII. Telangana was chosen for the 8th edition.\nIII. The Khelo India scheme is run by the Ministry of Education.\nWhich of the statements given above are correct?",
    ["I and III only", "I and II only", "II and III only", "I, II and III"], "B",
    "It is under the Ministry of Youth Affairs and Sports."],
  // 40
  ["Geography · Volcanoes", "Consider the following statements about volcanoes in the news:\nI. Anak Krakatau had a major eruption in September 2026.\nII. Anak Krakatau is in the Sunda Strait.\nIII. Barren Island, India’s active volcano, is in the Arabian Sea.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "Barren Island is in the Andaman Sea."],
  // 41
  ["Bihar · GI Tags", "GI-tagged products of Bihar\nMatch List-I (Product) with List-II (Place):\nList-I:\n   a. Bawan Buti saree\n   b. Patharkatti stone craft\n   c. Pidiya painting\n   d. Shahi Litchi\nList-II:\n   1. Bhojpur\n   2. Muzaffarpur\n   3. Nalanda\n   4. Gaya",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1", "a-1, b-4, c-3, d-2"], "B",
    "Bawan Buti saree → Nalanda; Patharkatti stone craft → Gaya; Pidiya painting → Bhojpur; Shahi Litchi → Muzaffarpur."],
  // 42
  ["Bihar · Environment", "Ramsar wetlands of Bihar\nMatch List-I (Wetland) with List-II (District):\nList-I:\n   a. Gogabeel\n   b. Kabartal\n   c. Gokul Jalashay\n   d. Udaipur Jheel\nList-II:\n   1. Buxar\n   2. West Champaran\n   3. Begusarai\n   4. Katihar",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-1, d-2", "a-4, b-3, c-2, d-1", "a-2, b-3, c-1, d-4"], "A",
    "Gogabeel → Katihar; Kabartal → Begusarai; Gokul Jalashay → Buxar; Udaipur Jheel → West Champaran."],
  // 43
  ["Science & Tech · Computing", "Supercomputers\nMatch List-I (Supercomputer) with List-II (Institute):\nList-I:\n   a. PARAM Kamrupa\n   b. Bihar’s first PARAM Rudra\n   c. PARAM Shivay\n   d. PARAM Pragya\nList-II:\n   1. IIT (BHU) Varanasi\n   2. Sonipat campus of IIT Delhi\n   3. IIT Guwahati\n   4. IIT Patna",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-1, b-4, c-3, d-2", "a-3, b-4, c-1, d-2"], "D",
    "PARAM Kamrupa → IIT Guwahati; Bihar’s first PARAM Rudra → IIT Patna; PARAM Shivay → IIT (BHU) Varanasi; PARAM Pragya → Sonipat campus of IIT Delhi."],
  // 44
  ["Awards · Word of the Year", "Words of the Year 2026\nMatch List-I (Dictionary) with List-II (Word):\nList-I:\n   a. Oxford\n   b. Collins\n   c. Cambridge\n   d. Merriam-Webster\nList-II:\n   1. Mogging\n   2. Slopaganda\n   3. Agency\n   4. Human",
    ["a-1, b-2, c-4, d-3", "a-2, b-1, c-3, d-4", "a-2, b-1, c-4, d-3", "a-4, b-1, c-2, d-3"], "C",
    "Oxford → Slopaganda; Collins → Mogging; Cambridge → Human; Merriam-Webster → Agency."],
  // 45
  ["Awards · Books", "Literary awards\nMatch List-I (Award) with List-II (Winner):\nList-I:\n   a. Booker Prize 2026\n   b. International Booker Prize 2026\n   c. Nobel Prize in Literature 2026\n   d. 60th Jnanpith Award\nList-II:\n   1. Anne Carson\n   2. R. Vairamuthu\n   3. Yáng Shuāng-zǐ\n   4. M. John Harrison",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-4, b-1, c-3, d-2", "a-4, b-3, c-2, d-1"], "B",
    "Booker Prize 2026 → M. John Harrison; International Booker Prize 2026 → Yáng Shuāng-zǐ; Nobel Prize in Literature 2026 → Anne Carson; 60th Jnanpith Award → R. Vairamuthu."],
  // 46
  ["Geography · Volcanoes", "Volcanoes\nMatch List-I (Volcano) with List-II (Country):\nList-I:\n   a. Anak Krakatau\n   b. Kanlaon\n   c. Kilauea\n   d. Hayli Gubbi\nList-II:\n   1. Ethiopia\n   2. Indonesia\n   3. Philippines\n   4. USA",
    ["a-2, b-3, c-4, d-1", "a-3, b-2, c-4, d-1", "a-2, b-3, c-1, d-4", "a-4, b-3, c-2, d-1"], "A",
    "Anak Krakatau → Indonesia; Kanlaon → Philippines; Kilauea → USA; Hayli Gubbi → Ethiopia."],
  // 47
  ["Reports & Indices", "India’s rank in reports of 2026\nMatch List-I (Report) with List-II (India’s rank):\nList-I:\n   a. Global Hunger Index\n   b. Global Innovation Index\n   c. World Press Freedom Index\n   d. Global Gender Gap Index\nList-II:\n   1. 131\n   2. 38\n   3. 100\n   4. 157",
    ["a-1, b-2, c-4, d-3", "a-3, b-2, c-1, d-4", "a-4, b-2, c-3, d-1", "a-3, b-2, c-4, d-1"], "D",
    "Global Hunger Index → 100; Global Innovation Index → 38; World Press Freedom Index → 157; Global Gender Gap Index → 131.", true],
  // 48
  ["Space", "Space missions\nMatch List-I (Mission) with List-II (Feature):\nList-I:\n   a. MMX\n   b. Chandrayaan-5\n   c. Artemis II\n   d. Gaganyaan G1\nList-II:\n   1. Flew four astronauts around the Moon\n   2. Test flight to carry a half-humanoid robot\n   3. To bring samples from Phobos\n   4. India–Japan mission to the Moon’s polar region",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-1, b-4, c-3, d-2"], "C",
    "MMX → To bring samples from Phobos; Chandrayaan-5 → India–Japan mission to the Moon’s polar region; Artemis II → Flew four astronauts around the Moon; Gaganyaan G1 → Test flight to carry a half-humanoid robot."],
  // 49
  ["Sports", "Sports events of 2026\nMatch List-I (Event) with List-II (Winner or host):\nList-I:\n   a. FIFA World Cup winner\n   b. Men’s T20 World Cup winner\n   c. Asian Games host\n   d. Commonwealth Games host\nList-II:\n   1. Glasgow\n   2. Aichi–Nagoya\n   3. Spain\n   4. India",
    ["a-4, b-3, c-2, d-1", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-3, b-1, c-2, d-4"], "B",
    "FIFA World Cup winner → Spain; Men’s T20 World Cup winner → India; Asian Games host → Aichi–Nagoya; Commonwealth Games host → Glasgow."],
  // 50
  ["International · Groupings", "Major meetings of 2026\nMatch List-I (Meeting) with List-II (City):\nList-I:\n   a. BRICS summit\n   b. SCO summit\n   c. G20 summit\n   d. COP31\nList-II:\n   1. Miami\n   2. Antalya\n   3. New Delhi\n   4. Bishkek",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2"], "A",
    "BRICS summit → New Delhi; SCO summit → Bishkek; G20 summit → Miami; COP31 → Antalya."],
  // 51
  ["International · Groupings", "Next chair or host, after 2026\nMatch List-I (Group or meeting) with List-II (Country):\nList-I:\n   a. BRICS\n   b. ASEAN\n   c. G20\n   d. COP32\nList-II:\n   1. Ethiopia\n   2. China\n   3. United Kingdom\n   4. Singapore",
    ["a-4, b-2, c-3, d-1", "a-2, b-4, c-1, d-3", "a-2, b-3, c-4, d-1", "a-2, b-4, c-3, d-1"], "D",
    "BRICS → China; ASEAN → Singapore; G20 → United Kingdom; COP32 → Ethiopia."],
  // 52
  ["Defence", "Military exercises of 2026\nMatch List-I (Exercise) with List-II (Partner):\nList-I:\n   a. Garuda Shakti\n   b. Varuna\n   c. Mitra Shakti\n   d. Nomadic Elephant\nList-II:\n   1. Sri Lanka\n   2. Mongolia\n   3. France\n   4. Indonesia",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-2, d-1", "a-4, b-3, c-1, d-2", "a-4, b-1, c-3, d-2"], "C",
    "Garuda Shakti → Indonesia; Varuna → France; Mitra Shakti → Sri Lanka; Nomadic Elephant → Mongolia."],
  // 53
  ["Bihar · Economy", "Bihar’s industry and minerals\nMatch List-I (Project) with List-II (District):\nList-I:\n   a. Rayam cooperative sugar mill\n   b. Sakri cooperative sugar mill\n   c. Chakai ethanol plant\n   d. Pindara copper-lead-zinc block\nList-II:\n   1. Banka\n   2. Darbhanga\n   3. Jamui\n   4. Madhubani",
    ["a-2, b-4, c-3, d-1", "a-4, b-2, c-3, d-1", "a-2, b-4, c-1, d-3", "a-3, b-4, c-2, d-1"], "A",
    "Rayam cooperative sugar mill → Darbhanga; Sakri cooperative sugar mill → Madhubani; Chakai ethanol plant → Jamui; Pindara copper-lead-zinc block → Banka."],
  // 54
  ["Awards · Nobel", "Nobel Prizes of 2026\nMatch List-I (Prize) with List-II (Winners):\nList-I:\n   a. Physics\n   b. Chemistry\n   c. Medicine\n   d. Economics\nList-II:\n   1. Robert Hall and Michael Woodford\n   2. Karl Deisseroth, Peter Hegemann and Georg Nagel\n   3. Francis Halzen\n   4. Henri Kagan and Kenso Soai",
    ["a-4, b-3, c-2, d-1", "a-3, b-4, c-2, d-1", "a-3, b-2, c-4, d-1", "a-3, b-4, c-1, d-2"], "B",
    "Physics → Francis Halzen; Chemistry → Henri Kagan and Kenso Soai; Medicine → Karl Deisseroth, Peter Hegemann and Georg Nagel; Economics → Robert Hall and Michael Woodford."],
  // 55
  ["Science & Tech · Nuclear", "Nuclear facilities\nMatch List-I (Facility) with List-II (Place):\nList-I:\n   a. Kakrapar nuclear plant\n   b. ITER fusion project\n   c. Prototype Fast Breeder Reactor\n   d. Kaiga nuclear plant\nList-II:\n   1. France\n   2. Karnataka\n   3. Gujarat\n   4. Tamil Nadu",
    ["a-1, b-3, c-4, d-2", "a-3, b-1, c-2, d-4", "a-3, b-4, c-1, d-2", "a-3, b-1, c-4, d-2"], "D",
    "Kakrapar nuclear plant → Gujarat; ITER fusion project → France; Prototype Fast Breeder Reactor → Tamil Nadu; Kaiga nuclear plant → Karnataka."],
  // 56
  ["Appointments", "People and posts\nMatch List-I (Person) with List-II (Post):\nList-I:\n   a. Amita Sharma\n   b. Ashutosh Dixit\n   c. Jagannath Nayak\n   d. R. Viswesvaran\nList-II:\n   1. Chairman, DRDO\n   2. MD and CEO, India Post Payments Bank\n   3. Chair, BCCI women’s selection committee\n   4. Chief of the Air Staff",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-3, b-1, c-4, d-2"], "C",
    "Amita Sharma → Chair, BCCI women’s selection committee; Ashutosh Dixit → Chief of the Air Staff; Jagannath Nayak → Chairman, DRDO; R. Viswesvaran → MD and CEO, India Post Payments Bank."],
  // 57
  ["Appointments", "Who holds which office\nMatch List-I (Person) with List-II (Office):\nList-I:\n   a. N. S. Raja Subramani\n   b. Dhiraj Seth\n   c. Krishna Swaminathan\n   d. Sanjay Malhotra\nList-II:\n   1. Chief of the Naval Staff\n   2. Governor, Reserve Bank of India\n   3. Chief of Defence Staff\n   4. Chief of the Army Staff",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-1, d-2", "a-3, b-1, c-4, d-2", "a-3, b-4, c-2, d-1"], "B",
    "N. S. Raja Subramani → Chief of Defence Staff; Dhiraj Seth → Chief of the Army Staff; Krishna Swaminathan → Chief of the Naval Staff; Sanjay Malhotra → Governor, Reserve Bank of India."],
  // 58
  ["Important Days", "Important days and periods\nMatch List-I (Event) with List-II (Date):\nList-I:\n   a. Rashtriya Poshan Maah\n   b. National Space Day\n   c. Air Force Day\n   d. World Space Week\nList-II:\n   1. 8 October\n   2. 4–10 October\n   3. September\n   4. 23 August",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2"], "A",
    "Rashtriya Poshan Maah → September; National Space Day → 23 August; Air Force Day → 8 October; World Space Week → 4–10 October."],
  // 59
  ["Economy · Infrastructure", "New airports\nMatch List-I (Airport) with List-II (State):\nList-I:\n   a. Donyi Polo\n   b. Noida International, Jewar\n   c. Bhogapuram\n   d. Navi Mumbai\nList-II:\n   1. Uttar Pradesh\n   2. Andhra Pradesh\n   3. Maharashtra\n   4. Arunachal Pradesh",
    ["a-1, b-4, c-2, d-3", "a-4, b-1, c-3, d-2", "a-4, b-2, c-1, d-3", "a-4, b-1, c-2, d-3"], "D",
    "Donyi Polo → Arunachal Pradesh; Noida International, Jewar → Uttar Pradesh; Bhogapuram → Andhra Pradesh; Navi Mumbai → Maharashtra."],
  // 60
  ["Heritage", "Heritage places\nMatch List-I (Place) with List-II (State):\nList-I:\n   a. Sarnath\n   b. Barabar–Nagarjuni caves\n   c. Moidams\n   d. Hoysala temples\nList-II:\n   1. Karnataka\n   2. Bihar\n   3. Uttar Pradesh\n   4. Assam",
    ["a-2, b-3, c-4, d-1", "a-3, b-2, c-1, d-4", "a-3, b-2, c-4, d-1", "a-3, b-4, c-2, d-1"], "C",
    "Sarnath → Uttar Pradesh; Barabar–Nagarjuni caves → Bihar; Moidams → Assam; Hoysala temples → Karnataka."],
  // 61
  ["Bihar · Places", "Bihar places in the news\nMatch List-I (Place) with List-II (District):\nList-I:\n   a. Punaura Dham\n   b. Ranivas mound, Kesariya\n   c. NIFTEM site, Jafarpatti\n   d. Ghatora wetland\nList-II:\n   1. Bhagalpur\n   2. Sitamarhi\n   3. Vaishali\n   4. East Champaran",
    ["a-2, b-4, c-3, d-1", "a-4, b-2, c-3, d-1", "a-2, b-4, c-1, d-3", "a-2, b-3, c-4, d-1"], "A",
    "Punaura Dham → Sitamarhi; Ranivas mound, Kesariya → East Champaran; NIFTEM site, Jafarpatti → Vaishali; Ghatora wetland → Bhagalpur."],
  // 62
  ["Bihar · Records", "Bihar’s records of 2026\nMatch List-I (Record) with List-II (Holder):\nList-I:\n   a. First municipal bond in Bihar\n   b. Youngest captain in men’s List A cricket\n   c. Best in Bihar in the aspirational districts ranking, April–June\n   d. Champion of the first Bihar State Games\nList-II:\n   1. Purnea\n   2. Patna district\n   3. Vaibhav Sooryavanshi\n   4. Patna Municipal Corporation",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-4, b-3, c-2, d-1", "a-4, b-1, c-3, d-2"], "B",
    "First municipal bond in Bihar → Patna Municipal Corporation; Youngest captain in men’s List A cricket → Vaibhav Sooryavanshi; Best in Bihar in the aspirational districts ranking, April–June → Purnea; Champion of the first Bihar State Games → Patna district."],
  // 63
  ["Space", "Assertion (A): India observes National Space Day on 23 August.\nReason (R): Chandrayaan-3 landed on the Moon on 23 August 2023.",
    AR, "A",
    "The landing is the reason for the day."],
  // 64
  ["Science & Tech · Nuclear", "Assertion (A): The Kalpakkam fast breeder reactor took India into the second stage of its nuclear programme.\nReason (R): Thorium is the main fuel of the second stage.",
    AR, "C",
    "Stage two uses plutonium-based fuel; thorium is the focus of stage three."],
  // 65
  ["Space", "Assertion (A): World Space Week is held from 4 to 10 October.\nReason (R): Sputnik 1 was launched on 4 October 1957, and the Outer Space Treaty came into force on 10 October 1967.",
    AR, "A",
    "The two events set the first and last dates."],
  // 66
  ["Awards · Word of the Year", "Assertion (A): Oxford chose “slopaganda” as its Word of the Year 2026.\nReason (R): Merriam-Webster chose “agency” as its Word of the Year 2026.",
    AR, "B",
    "Each dictionary chooses its own word."],
  // 67
  ["Environment", "Assertion (A): COP31 ended with all countries adopting the ‘Antalya Pact’.\nReason (R): The European Union and some other countries rejected a final text that did not mention fossil fuels.",
    AR, "D",
    "The pact was rejected, for the reason given in R."],
  // 68
  ["Economy · Banking", "Assertion (A): India Post Payments Bank does not give loans from its own funds.\nReason (R): RBI rules do not allow payments banks to lend.",
    AR, "A",
    "The RBI rule is the direct reason."],
  // 69
  ["Bihar · Polity", "Assertion (A): Bihar held its first paperless e-Cabinet meeting in November 2026.\nReason (R): Bihar was the first state in India to run its cabinet work digitally.",
    AR, "C",
    "Bihar was the 12th state to do so."],
  // 70
  ["Bihar · Heritage", "Assertion (A): The Barabar–Nagarjuni caves are a World Heritage Site.\nReason (R): They were added to India’s UNESCO Tentative List in December 2026.",
    AR, "D",
    "The Tentative List is only the first step."],
  // 71
  ["Polity · Constitution", "Assertion (A): The 132nd Amendment Bill had to be ratified by at least half of the state legislatures.\nReason (R): Article 368(2) requires this for changes to the representation of states in Parliament.",
    AR, "A",
    "Article 368(2) is the direct reason.", true],
  // 72
  ["Sports", "Assertion (A): Vaibhav Sooryavanshi became the youngest captain in men’s List A cricket in December 2026.\nReason (R): He comes from Samastipur in Bihar.",
    AR, "B",
    "His home district does not explain the record."],
  // 73
  ["Space", "Assertion (A): Artemis II was the first landing of humans on the Moon since 1972.\nReason (R): Artemis II carried four astronauts.",
    AR, "D",
    "Artemis II did not land."],
  // 74
  ["Bihar · Economy", "Assertion (A): Sheohar has the lowest per capita income among Bihar’s districts in the Economic Survey 2025–26.\nReason (R): Patna has the highest per capita income among Bihar’s districts in the same survey.",
    AR, "B",
    "Patna’s rank does not explain Sheohar’s.", true],
  // 75
  ["Polity · Census", "Assertion (A): Census 2027 includes the counting of castes.\nReason (R): The census is a Union List subject in the Seventh Schedule.",
    AR, "B",
    "Being a Union subject does not explain the caste count."],
  // 76
  ["Bihar · Environment", "Assertion (A): Bihar needs a policy to manage silt in its rivers.\nReason (R): Silt raises river beds, so rivers carry less water and floods get worse.",
    AR, "A",
    "Raised river beds are why silt has to be managed."],
  // 77
  ["Sports", "Assertion (A): Spain won the FIFA World Cup 2026.\nReason (R): A Spanish player won the Golden Boot for the most goals.",
    AR, "C",
    "Kylian Mbappé of France won the Golden Boot."],
  // 78
  ["Sports", "Assertion (A): India finished second in the medal table of the Commonwealth Games 2026.\nReason (R): India won 39 medals at the Commonwealth Games 2026.",
    AR, "D",
    "India finished fourth."],
  // 79
  ["Awards · Nobel", "Assertion (A): The Nobel Peace Prize 2026 was announced in Oslo, not Stockholm.\nReason (R): The Norwegian Nobel Committee chooses the winner of the Peace Prize.",
    AR, "A",
    "The committee is based in Oslo."],
  // 80
  ["International · Groupings", "Assertion (A): Timor-Leste is the 11th member of ASEAN.\nReason (R): Timor-Leste has the largest economy in Southeast Asia.",
    AR, "C",
    "Indonesia has the largest economy in the region."],
  // 81
  ["Sports", "Arrange these sports events of 2026 from earliest to latest:\nI. Commonwealth Games, Glasgow\nII. Men’s T20 World Cup final\nIII. Asian Games, Aichi–Nagoya\nIV. FIFA World Cup final",
    ["II, I, IV, III", "II, IV, I, III", "IV, II, I, III", "II, IV, III, I"], "B",
    "8 March, 19 July, from 23 July, from 19 September."],
  // 82
  ["Bihar · Events", "Arrange these Bihar events of 2026 from earliest to latest:\nI. State Budget for 2026–27 presented\nII. Nitish Setu opened\nIII. Samrat Choudhary became Chief Minister\nIV. Bihar Police received the President’s Colour",
    ["I, III, II, IV", "III, I, II, IV", "I, II, III, IV", "I, III, IV, II"], "A",
    "3 February, 15 April, 21 November, 12 December."],
  // 83
  ["Appointments", "Arrange these officers by when they took charge in 2026, earliest first:\nI. Ashutosh Dixit as Chief of the Air Staff\nII. N. S. Raja Subramani as Chief of Defence Staff\nIII. Dhiraj Seth as Chief of the Army Staff",
    ["I, II, III", "III, II, I", "II, III, I", "II, I, III"], "C",
    "End of May, 1 July, end of October."],
  // 84
  ["International · Events", "Arrange these events of 2026 from earliest to latest:\nI. First criticality of the Kalpakkam fast breeder reactor\nII. COP31 at Antalya\nIII. BRICS summit at New Delhi\nIV. Desertification COP17 at Ulaanbaatar",
    ["I, III, IV, II", "IV, I, III, II", "I, IV, II, III", "I, IV, III, II"], "D",
    "April, August, September, November."],
  // 85
  ["Bihar · Places", "Consider the following pairs about Bihar:\nI. Kajra solar project – Lakhisarai\nII. Kadirabad floating solar plant – Darbhanga\nIII. Bawan Buti saree – Nalanda\nIV. Barabar caves – Rohtas\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "Barabar caves are in Jehanabad."],
  // 86
  ["Awards · Word of the Year", "Consider the following pairs for the Word of the Year 2026:\nI. Oxford – Slopaganda\nII. Collins – Mogging\nIII. Cambridge – Parasocial\nIV. Merriam-Webster – Slop\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "B",
    "III and IV are the 2025 words."],
  // 87
  ["Defence", "Consider the following pairs of 2026 exercises and venues:\nI. Austrahind – Thiruvananthapuram\nII. Tarang Shakti – Jodhpur\nIII. Varuna – Kochi\nIV. PRAGATI – Umroi, Meghalaya\nWhich of the pairs are correctly matched?",
    ["I, II and IV only", "I and III only", "II, III and IV only", "I, II, III and IV"], "A",
    "Varuna 2026 was held at Toulon, France."],
  // 88
  ["Environment", "Consider the following launches of 2026:\nI. Antalya AI Pledge\nII. Third phase of LeadIT\nIII. Global zero waste alliance\nIV. Drought Resilience Investment Facility\nWhich of these is or are NOT linked to COP31?",
    ["I and II only", "II and III only", "III and IV only", "IV only"], "D",
    "It was launched at the desertification meeting, COP17."],
  // 89
  ["Awards · Books", "Arrange these award announcements of 2026 from earliest to latest:\nI. Nobel Prize in Literature to Anne Carson\nII. International Booker Prize to Taiwan Travelogue\nIII. Booker Prize to The End of Everything\nIV. 60th Jnanpith Award to R. Vairamuthu",
    ["II, IV, I, III", "IV, II, I, III", "IV, II, III, I", "IV, I, II, III"], "B",
    "March, May, October, November."],
  // 90
  ["International · Groupings", "Consider the following statements:\nI. Pakistan is a member of the Quad.\nII. China takes over the BRICS chair for 2027.\nIII. The 2026 BRICS summit was held in Mumbai.\nWhich of the statements given above are NOT correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "C",
    "Pakistan is not in the Quad, and the summit was in New Delhi."],
  // 91
  ["Schemes", "Consider the following statements about nutrition schemes:\nI. Poshan Abhiyaan was launched at Jhunjhunu, Rajasthan, in 2018.\nII. PM POSHAN is run by the Ministry of Women and Child Development.\nIII. Poshan Pakhwada is a month-long event.\nWhich of the statements given above are NOT correct?",
    ["I only", "I and II only", "I and III only", "II and III only"], "D",
    "PM POSHAN is under Education, and a Pakhwada is 15 days."],
  // 92
  ["Space", "Identify the person from these clues:\nI. He is an officer of the Indian Air Force.\nII. He flew on the Axiom-4 mission in 2025.\nIII. He was the first Indian to visit the International Space Station.",
    ["Shubhanshu Shukla", "Rakesh Sharma", "Prasanth Balakrishnan Nair", "Angad Pratap"], "A",
    "Rakesh Sharma flew in 1984, to the Soviet Salyut 7 station."],
  // 93
  ["Sports", "Identify the cricketer from these clues:\nI. He comes from Samastipur, Bihar.\nII. He is a left-handed batter.\nIII. He scored an IPL century at the age of 14.",
    ["Ishan Kishan", "Vaibhav Sooryavanshi", "Sakibul Gani", "Mukesh Kumar"], "B",
    "He scored the century in IPL 2025."],
  // 94
  ["Environment", "Identify the convention from these clues:\nI. Its secretariat is in Bonn, Germany.\nII. Its 2026 meeting was held in Mongolia.\nIII. Its next meeting is planned in Egypt in 2028.",
    ["Ramsar Convention", "Convention on Biological Diversity", "UN Convention to Combat Desertification", "UN Framework Convention on Climate Change"], "C",
    "The climate body is also in Bonn, but clues II and III fit only this one."],
  // 95
  ["Bihar · Events", "Arrange these Bihar events of 2025 and 2026 from earliest to latest:\nI. Launch of the PARAM Rudra supercomputer at IIT Patna\nII. Barabar–Nagarjuni caves added to the UNESCO Tentative List\nIII. Bihar hosts the 7th Khelo India Youth Games\nIV. GI tag for Bhojpur’s Pidiya painting",
    ["IV, III, I, II", "III, I, IV, II", "III, IV, II, I", "III, IV, I, II"], "B",
    "May 2025, December 2025, March 2026, December 2026."],
  // 96
  ["Reports & Indices", "Consider the following pairs of reports and publishers:\nI. Human Development Report – UNDP\nII. SDG India Index – NITI Aayog\nIII. World Press Freedom Index – UNESCO\nIV. Global Innovation Index – WIPO\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "Reporters Without Borders publishes the press freedom index."],
  // 97
  ["Awards · Books", "Read the two statements:\nStatement I: The Booker Prize is given for a novel written in English.\nStatement II: The International Booker Prize is given for a book translated into English.",
    ["Only Statement I is correct", "Only Statement II is correct", "Both statements are correct", "Neither statement is correct"], "C",
    "Both are correct."],
  // 98
  ["Economy · GI Tags", "Read the two statements:\nStatement I: Uttar Pradesh has the most GI tags among the states.\nStatement II: Bihar received the most new GI tags in 2025–26.",
    ["Only Statement I is correct", "Only Statement II is correct", "Both statements are correct", "Neither statement is correct"], "A",
    "Madhya Pradesh had the most new tags, with 26.", true],
  // 99
  ["Science & Tech · Nuclear", "Read the two statements:\nStatement I: In nuclear fission, two light nuclei join to form a heavier one.\nStatement II: India is a member of ITER, the fusion project being built in France.",
    ["Only Statement I is correct", "Only Statement II is correct", "Both statements are correct", "Neither statement is correct"], "B",
    "Statement I describes fusion."],
  // 100
  ["Sports", "Consider the following statements about the FIFA World Cup 2026:\nI. Spain beat Argentina 1–0 in the final.\nII. Kylian Mbappé won the Golden Boot.\nIII. The final was played in Mexico City.\nIV. It was hosted by the USA, Canada and Mexico.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "The final was in New Jersey, USA."],
];

/**
 * Shuffled running order, as question numbers of the original paper. Saved attempts
 * are keyed by `id` (the paper's number), so this order can change without
 * affecting them; `no` is the number shown on screen.
 */
const ORDER = [
  98, 28, 51, 97, 47, 1, 21, 64, 6, 43, 7, 87, 13, 91, 50, 36, 57, 84, 42, 31,
  79, 39, 11, 94, 89, 71, 61, 18, 62, 46, 34, 8, 60, 15, 26, 69, 93, 85, 66, 78,
  56, 52, 5, 25, 74, 55, 53, 83, 72, 14, 86, 100, 22, 37, 75, 27, 68, 20, 32, 76,
  16, 23, 73, 67, 81, 63, 96, 92, 35, 33, 54, 3, 65, 41, 12, 38, 58, 9, 2, 59,
  29, 4, 49, 82, 19, 30, 44, 17, 99, 88, 40, 48, 80, 70, 90, 45, 24, 95, 77, 10,
];

export const TEST = {
  id: "bpsc72-ca01",
  title: "BPSC 72nd CCE (Pre) · Current Affairs Test 01",
  subtitle: "Current Affairs 2025–26 · 100 questions · 100 marks",
  durationMin: 80,
  keyNote: "Facts are as known on 26 December 2026.",
  questions: ORDER.map((id, i) => {
    const [subject, question, options, ans, explanation, verify] = RAW[id - 1];
    return { id, no: i + 1, subject, question, options, ans, explanation, verify: !!verify };
  }),
};

export default TEST;
