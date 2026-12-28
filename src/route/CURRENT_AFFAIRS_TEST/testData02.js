/**
 * BPSC 72nd CCE (Pre) — current affairs practice paper 2 (100 questions).
 * Transcribed from "72nd BPSC Prelims expected questions, practice paper 2.pdf"
 * (27 Dec 2026), including its answer key and explanations.
 *
 * Same row shape, `verify` meaning and time limit as testData.js. Q3 names the
 * survey in full (the paper says "the same survey") because questions are shuffled.
 */
import { AR } from "./testData";

const RAW = [
  // 1
  ["Bihar · Economy", "Consider the following statements about the National Makhana Board:\nI. Its headquarters is at Purnea.\nII. The Prime Minister opened it on 15 September 2025.\nIII. Its six-year central scheme has an outlay of ₹476.03 crore.\nIV. Mithila Makhana got its GI tag in 2012.\nWhich of the statements given above are correct?",
    ["I and IV only", "I, II and III only", "II, III and IV only", "I, II, III and IV"], "B",
    "Mithila Makhana got its GI tag in 2022, not 2012."],
  // 2
  ["Bihar · Economy", "Consider the following statements about the Bihar Economic Survey 2025–26:\nI. It was the state’s 20th survey and was tabled on 2 February 2026.\nII. The secondary sector grew the fastest at current prices in 2024–25.\nIII. The tertiary sector employs the largest share of workers.\nIV. The GSDP for 2024–25 was about ₹9.92 lakh crore at current prices.\nWhich of the statements given above are correct?",
    ["I and III only", "II, III and IV only", "I, II and IV only", "I, II, III and IV"], "C",
    "The primary sector employs the most, about 54% of workers.", true],
  // 3
  ["Bihar · Economy", "With reference to the Bihar Economic Survey 2025–26, consider the following statements:\nI. Patna, Begusarai and Munger are the top three districts by income per person.\nII. Sheohar, Araria and Sitamarhi are the lowest three.\nIII. Rohtas is the leading district in fish production.\nIV. Electricity use per person was 374 kWh.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "Madhubani leads in fish, not Rohtas.", true],
  // 4
  ["Bihar · Economy", "Consider the following statements about Bihar’s finances in 2024–25:\nI. The gross fiscal deficit was 4.2% of GSDP.\nII. Outstanding debt was 37.7% of GSDP.\nIII. The state had a revenue surplus.\nIV. Capital expenditure was higher than revenue expenditure.\nWhich of the statements given above are correct?",
    ["I and II only", "I and III only", "II, III and IV only", "I, II and IV only"], "A",
    "There was a small revenue deficit of ₹357 crore, and revenue spending was far higher.", true],
  // 5
  ["Bihar · Society", "Consider the following statements about social indicators in Bihar:\nI. JEEVIKA has brought 1.40 crore families into 11.03 lakh self-help groups.\nII. In NFHS-5, 42.9% of children under five were stunted.\nIII. Literacy rose from 47% in 2001 to 61.8% in 2011.\nIV. Life expectancy in 2019–23 was higher for men than for women.\nWhich of the statements given above are correct?",
    ["I and IV only", "II and IV only", "III and IV only", "I, II and III only"], "D",
    "Women live longer: 69.7 years against 68.9 for men.", true],
  // 6
  ["Reports & Indices", "Consider the following statements about NITI Aayog’s Investment Friendliness Index 2026:\nI. Gujarat was first.\nII. Bihar was 26th among the 36 States and Union Territories.\nIII. Only five States scored more than 50.\nIV. Bihar had the best rank in eastern India.\nWhich of the statements given above are correct?",
    ["I, II and III only", "II and IV only", "I, III and IV only", "I, II, III and IV"], "A",
    "Odisha did much better, at 5th."],
  // 7
  ["Reports & Indices", "Consider the following statements about the SDG India Index 2023–24:\nI. India’s overall score was 71.\nII. Kerala and Uttarakhand shared the top place with 79.\nIII. Bihar had the lowest score, 57.\nIV. States were ranked on all 17 goals.\nWhich of the statements given above is or are NOT correct?",
    ["I only", "II and III only", "III and IV only", "IV only"], "D",
    "Only 16 goals are ranked; Goal 17 is left out."],
  // 8
  ["Reports & Indices", "With reference to literacy in the Periodic Labour Force Survey (PLFS) 2025, consider the following:\nI. Mizoram had the highest rate among the States.\nII. India’s rate was 81.1%.\nIII. Bihar had the lowest rate among the States.\nIV. The rate is counted for people aged seven and above.\nWhich of the statements given above are correct?",
    ["I and III only", "I, II and IV only", "II, III and IV only", "I, II, III and IV"], "B",
    "Andhra Pradesh was the lowest at 71.4%; Bihar had 73.1%."],
  // 9
  ["Polity · Census", "Consider the following statements about the phases of Census 2027:\nI. The houselisting phase had 33 questions.\nII. The population phase has 40 questions, and one of them is on caste.\nIII. The reference date for Goa, Punjab and Uttar Pradesh is 5 January 2027.\nIV. The reference date for snow-bound areas is 1 March 2027.\nWhich of the statements given above are correct?",
    ["I and IV only", "II and III only", "I, II and III only", "II, III and IV only"], "C",
    "For snow-bound areas it is 1 October 2026."],
  // 10
  ["Polity · Census", "Consider the following statements about the Census of India:\nI. Census 2027 is the 16th in all and the 8th since Independence.\nII. The Registrar General works under the Ministry of Statistics.\nIII. People can fill in their own details online for the first time in 2027.\nIV. The census is held under the Census Act, 1948.\nWhich of the statements given above are correct?",
    ["I, III and IV only", "I and II only", "II, III and IV only", "I, II, III and IV"], "A",
    "The Registrar General is under the Ministry of Home Affairs."],
  // 11
  ["Environment", "Consider the following statements about the High Seas Treaty (BBNJ Agreement):\nI. It is the third implementing agreement under UNCLOS.\nII. It came into force worldwide on 17 January 2026.\nIII. It applies to India from 3 January 2027.\nIV. The Ministry of Environment coordinates it in India.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "The Ministry of Earth Sciences coordinates it.", true],
  // 12
  ["Environment", "Which of the following are covered by the High Seas Treaty?\nI. Fair sharing of benefits from marine genetic resources\nII. Marine protected areas and other area-based tools\nIII. Environmental impact assessments\nIV. Fishing quotas inside a country’s exclusive economic zone\nChoose the correct answer:",
    ["I and IV only", "I, II and III only", "II, III and IV only", "I, II, III and IV"], "B",
    "The treaty covers waters beyond national control, not the exclusive economic zone."],
  // 13
  ["Environment", "Consider the following statements about COP31:\nI. Murat Kurum of Türkiye was its President.\nII. Chris Bowen of Australia led the negotiations.\nIII. The pre-COP meeting was held in Fiji.\nIV. India repeated its offer to host COP33 in 2028.\nWhich of the statements given above are correct?",
    ["I and IV only", "II and IV only", "III and IV only", "I, II and III only"], "D",
    "India withdrew its COP33 offer in April 2026."],
  // 14
  ["Environment", "Consider the following statements about India’s climate targets:\nI. By 2035, India plans to cut the emissions intensity of its GDP by 47% from the 2005 level.\nII. By 2035, 60% of its power capacity is to come from non-fossil sources.\nIII. It plans to reach net zero by 2050.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "The net zero year is 2070."],
  // 15
  ["International · Groupings", "Consider the following statements about the G20 summit of 2026:\nI. It was the 21st summit and was held at Doral, near Miami.\nII. South Africa was not invited.\nIII. The next summit is planned at Manchester, United Kingdom.\nIV. Every member supported the Doral Declaration.\nWhich of the statements given above are correct?",
    ["I and IV only", "I, II and III only", "II, III and IV only", "I, II, III and IV"], "B",
    "Brazil refused to support the declaration."],
  // 16
  ["International · Groupings", "Consider the following statements about the Shanghai Cooperation Organisation in 2026:\nI. The 26th summit was held at Bishkek, Kyrgyzstan.\nII. English became an official language of the group.\nIII. Pakistan holds the chair for 2026–27.\nIV. India is only an observer in the group.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "India has been a full member since 2017."],
  // 17
  ["International · Groupings", "Consider the following statements about the Quad Leaders’ Summit of 2026:\nI. It was held at Manila on 17 November.\nII. It was the first since September 2024.\nIII. It was held in New Delhi along with the BRICS summit.\nIV. India is to host the Quad Business Leaders’ Forum at Mumbai in 2027.\nWhich of the statements given above are correct?",
    ["I, II and IV only", "II and III only", "III and IV only", "II, III and IV only"], "A",
    "The summit was at Manila, not New Delhi."],
  // 18
  ["International · Groupings", "Consider the following statements about the India AI Impact Summit 2026:\nI. It was held in New Delhi in February.\nII. It was the first in this series held in the Global South.\nIII. Geneva is to host the next one in 2027.\nIV. Fewer than 50 participants endorsed its declaration.\nWhich of the statements given above are correct?",
    ["I and IV only", "II and IV only", "I, III and IV only", "I, II and III only"], "D",
    "91 participants endorsed the declaration."],
  // 19
  ["International · Groupings", "Consider the following statements about BRICS:\nI. India held the chair for the fourth time in 2026.\nII. The 2026 summit adopted the New Delhi Declaration.\nIII. The group completed 20 years in 2026.\nIV. Its first leaders’ summit was held at Rio de Janeiro.\nWhich of the statements given above is or are NOT correct?",
    ["I only", "II and III only", "IV only", "I and IV only"], "C",
    "The first BRICS leaders’ summit was at Yekaterinburg, Russia, in 2009."],
  // 20
  ["International · Events", "Consider the following statements about the WTO’s 14th Ministerial Conference:\nI. It was held at Yaoundé, Cameroon, in March 2026.\nII. It ended without a consensus.\nIII. It made the ban on e-commerce customs duties permanent.\nWhich of the statements given above are correct?",
    ["II and III only", "I and II only", "I and III only", "I, II and III"], "B",
    "The ban on these duties lapsed on 30 March 2026."],
  // 21
  ["Economy · Trade Agreements", "Consider the following statements about the India–European Union trade agreement:\nI. It was signed at Brussels on 16 December 2026.\nII. It came into force on the day it was signed.\nIII. It gives easier access to 99.5% of India’s exports by value.\nIV. India will cut the duty on EU cars to 10% within a fixed quota.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I, II and IV only", "I, III and IV only"], "D",
    "It is signed but not yet in force.", true],
  // 22
  ["Economy · Trade Agreements", "Consider the following statements about the India–UK trade agreement:\nI. It was signed in July 2025 and came into force on 15 July 2026.\nII. The duty on Scotch whisky fell from 150% to 75% at once.\nIII. Its social security pact covers posted workers for up to five years.\nIV. Its official short name is ECTA.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "Its short name is CETA; ECTA is with Australia."],
  // 23
  ["Economy · Trade Agreements", "Consider the following statements about the India–New Zealand trade agreement:\nI. It was signed in New Delhi on 27 April 2026.\nII. It came into force on 20 October 2026.\nIII. All Indian exports became duty-free from the first day.\nIV. India opened all its tariff lines to New Zealand.\nWhich of the statements given above are correct?",
    ["I, II and III only", "I and IV only", "II and IV only", "I, II, III and IV"], "A",
    "India kept 29.97% of its tariff lines out."],
  // 24
  ["Economy · Trade Agreements", "As of 27 December 2026, consider the following about the India–US interim trade agreement:\nI. Talks were declared substantially concluded on 14 December 2026.\nII. It has been signed and is in force.\nIII. It was announced around the G20 summit.\nWhich of the statements given above are correct?",
    ["I and II only", "I and III only", "II and III only", "I, II and III"], "B",
    "It was still waiting to be signed.", true],
  // 25
  ["Space", "Consider the following statements about V. Narayanan:\nI. He is the 11th Chairman of ISRO.\nII. He earlier headed the Liquid Propulsion Systems Centre.\nIII. He took over from K. Sivan.\nIV. He took charge on 14 January 2025.\nWhich of the statements given above are correct?",
    ["I and III only", "II and III only", "I, II and IV only", "I, II, III and IV"], "C",
    "He took over from S. Somanath.", true],
  // 26
  ["Space", "Consider the following statements about Aditya-L1:\nI. It carries seven payloads.\nII. It works from a point about 15 lakh km from the Earth.\nIII. It was launched on an LVM3 rocket.\nIV. It entered its final orbit in January 2024.\nWhich of the statements given above are correct?",
    ["I, II and IV only", "I and III only", "II, III and IV only", "I, II, III and IV"], "A",
    "It flew on a PSLV rocket, not LVM3."],
  // 27
  ["Space", "Consider the following statements about Vyommitra:\nI. It is a half-humanoid robot made by ISRO.\nII. It is to fly on the human-rated version of the LVM3 rocket.\nIII. It made its first space flight in 2025.\nWhich of the statements given above is or are correct?",
    ["I only", "II and III only", "I and III only", "I and II only"], "D",
    "It has not flown yet; the G1 flight is due in early 2027.", true],
  // 28
  ["Science & Tech · Oceans", "Consider the following statements about Matsya 6000:\nI. It is the crewed submersible of the Samudrayaan project.\nII. The National Institute of Ocean Technology, Chennai, is developing it.\nIII. It took three people to a depth of 6,000 metres in December 2026.\nWhich of the statements given above is or are correct?",
    ["I only", "I and II only", "II and III only", "I, II and III"], "B",
    "It reached 503 metres without a crew in December 2026."],
  // 29
  ["Sports", "Consider the following statements about the Asian Games 2026:\nI. They were the 20th edition.\nII. China was first with 169 gold medals.\nIII. India finished fourth with 85 medals.\nIV. India crossed 100 medals for the second time in a row.\nWhich of the statements given above are correct?",
    ["I and IV only", "II and III only", "I, II and III only", "I, II, III and IV"], "C",
    "India won 85 this time; it had crossed 100 in 2023."],
  // 30
  ["Sports", "Consider the following statements about India at the Asian Games 2026:\nI. The women’s cricket team won India’s first gold of the Games.\nII. Suruchi Singh and Kamaljeet won the 10 m air pistol mixed team gold.\nIII. Neeru Dhanda won gold in the women’s skeet event.\nIV. Rudrankksh Patil won the men’s 10 m air rifle individual gold.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "B",
    "Neeru Dhanda won in trap, and Rudrankksh Patil took bronze."],
  // 31
  ["Sports", "Consider the following statements about the Commonwealth Games:\nI. Glasgow hosted the 2026 edition.\nII. India finished fourth in 2026 with 39 medals.\nIII. Ahmedabad will host the centenary edition in 2030.\nIV. India will host these Games for the first time in 2030.\nWhich of the statements given above are correct?",
    ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"], "A",
    "Delhi hosted the Games in 2010."],
  // 32
  ["Sports", "Consider the following statements about the World Shooting Championship 2026:\nI. It was held at Doha, Qatar.\nII. India won 13 medals.\nIII. Both of India’s golds came in team pistol events.\nIV. India was first in the medal table.\nWhich of the statements given above are correct?",
    ["I and IV only", "II and IV only", "III and IV only", "I, II and III only"], "D",
    "India finished third."],
  // 33
  ["Awards · Nobel", "Consider the following statements about the Nobel Peace Prize 2026:\nI. The winner, Navi Pillay, was the UN human rights chief from 2008 to 2014.\nII. She is the first South African to win this prize.\nIII. The prize was presented at Oslo on 10 December.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "C",
    "Albert Luthuli of South Africa won it for 1960."],
  // 34
  ["Awards · Nobel", "Consider the following statements about the Nobel Prizes of 2026:\nI. The Physics prize went to one person alone.\nII. The IceCube observatory linked to that prize is at the South Pole.\nIII. The Chemistry prize was for work on mirror-image molecules.\nIV. There were 10 laureates in all.\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I, III and IV only", "I, II, III and IV"], "D",
    "All four are correct."],
  // 35
  ["Awards", "Consider the following statements about Indian awards:\nI. No Bharat Ratna was announced in 2025.\nII. The Khel Ratna for 2025 was not given to anyone.\nIII. Anant Nag was given the Dadasaheb Phalke Award in September 2026.\nIV. The 60th Jnanpith Award went to a Hindi writer.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "R. Vairamuthu writes in Tamil."],
  // 36
  ["Awards", "Consider the following statements about the Bharat Ratna awards of 2024:\nI. Five people were chosen.\nII. Karpoori Thakur, a former Chief Minister of Bihar, was one of them.\nIII. All five received it after their death.\nIV. M. S. Swaminathan is linked to the Green Revolution.\nWhich of the statements given above are correct?",
    ["I and III only", "I, II and IV only", "II, III and IV only", "I, II, III and IV"], "B",
    "L. K. Advani was alive when he received it."],
  // 37
  ["Heritage", "Consider the following statements about India in the UNESCO Creative Cities Network:\nI. Lucknow joined in 2025 as a City of Gastronomy.\nII. Kozhikode is India’s first City of Literature.\nIII. Hyderabad is also a City of Gastronomy.\nIV. Varanasi is a City of Film.\nWhich of the statements given above are correct?",
    ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"], "A",
    "Varanasi is a City of Music; Mumbai is the City of Film."],
  // 38
  ["Heritage", "Consider the following statements about World Heritage Sites in India:\nI. Sarnath became the 45th site in 2026.\nII. The Mahabodhi Temple was listed in 2002.\nIII. Nalanda Mahavihara was listed in 2016.\nIV. India Gate was listed in 2007.\nWhich of the statements given above are correct?",
    ["I and IV only", "II and IV only", "III and IV only", "I, II and III only"], "D",
    "India Gate is not a World Heritage Site; the Red Fort was listed in 2007."],
  // 39
  ["International · Borders", "Consider the following statements about Arunachal Pradesh:\nI. In April 2026, India rejected China’s new names for 23 places there.\nII. In August 2026, India listed standard names for 27 places and features there.\nIII. Longju, one of those places, saw a clash between the two armies in 1959.\nIV. The McMahon Line goes back to the Simla Convention of 1914.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "D",
    "All four are correct."],
  // 40
  ["Science & Tech · Energy", "Consider the following statements about green hydrogen in India:\nI. The National Green Hydrogen Mission was approved in January 2023.\nII. It aims to make at least 5 million tonnes a year by 2030.\nIII. The Ministry of New and Renewable Energy leads it.\nIV. Green hydrogen is made by steam methane reforming.\nWhich of the statements given above are correct?",
    ["I and IV only", "I, II and III only", "II, III and IV only", "I, II, III and IV"], "B",
    "That method gives grey hydrogen; green needs renewable power."],
  // 41
  ["Economy · Trade Agreements", "India’s trade agreements and the dates they came into force\nMatch List-I (Partner) with List-II (Date):\nList-I:\n   a. Oman\n   b. United Kingdom\n   c. New Zealand\n   d. EFTA\nList-II:\n   1. 15 July 2026\n   2. 1 October 2025\n   3. 20 October 2026\n   4. 1 June 2026",
    ["a-4, b-1, c-3, d-2", "a-1, b-4, c-3, d-2", "a-4, b-3, c-1, d-2", "a-2, b-1, c-3, d-4"], "A",
    "Oman → 1 June 2026; United Kingdom → 15 July 2026; New Zealand → 20 October 2026; EFTA → 1 October 2025."],
  // 42
  ["Economy · Trade Agreements", "Short names of India’s trade agreements\nMatch List-I (Partner) with List-II (Short name):\nList-I:\n   a. United Arab Emirates\n   b. Australia\n   c. United Kingdom\n   d. EFTA\nList-II:\n   1. CETA\n   2. TEPA\n   3. CEPA\n   4. ECTA",
    ["a-4, b-3, c-1, d-2", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1"], "C",
    "United Arab Emirates → CEPA; Australia → ECTA; United Kingdom → CETA; EFTA → TEPA."],
  // 43
  ["International · Events", "Summits of 2026\nMatch List-I (Summit) with List-II (Place):\nList-I:\n   a. G7\n   b. APEC\n   c. Commonwealth leaders (CHOGM)\n   d. NATO\nList-II:\n   1. St John’s, Antigua and Barbuda\n   2. Évian-les-Bains, France\n   3. Ankara, Türkiye\n   4. Shenzhen, China",
    ["a-3, b-4, c-1, d-2", "a-2, b-4, c-1, d-3", "a-2, b-1, c-4, d-3", "a-2, b-4, c-3, d-1"], "B",
    "G7 → Évian-les-Bains, France; APEC → Shenzhen, China; Commonwealth leaders (CHOGM) → St John’s, Antigua and Barbuda; NATO → Ankara, Türkiye."],
  // 44
  ["International · Events", "World conferences of 2026\nMatch List-I (Conference) with List-II (City):\nList-I:\n   a. Biodiversity convention COP17\n   b. UN Water Conference\n   c. ITU Plenipotentiary Conference\n   d. World Bank–IMF Annual Meetings\nList-II:\n   1. Bangkok\n   2. Yerevan\n   3. Doha\n   4. Abu Dhabi",
    ["a-4, b-2, c-3, d-1", "a-2, b-3, c-4, d-1", "a-2, b-4, c-1, d-3", "a-2, b-4, c-3, d-1"], "D",
    "Biodiversity convention COP17 → Yerevan; UN Water Conference → Abu Dhabi; ITU Plenipotentiary Conference → Doha; World Bank–IMF Annual Meetings → Bangkok."],
  // 45
  ["Appointments", "Heads of world bodies and meetings in 2026\nMatch List-I (Post) with List-II (Person):\nList-I:\n   a. President, 81st UN General Assembly\n   b. President, COP31\n   c. Secretary-General, ITU\n   d. President, Inter-Parliamentary Union\nList-II:\n   1. Murat Kurum\n   2. Milton Dick\n   3. Khalilur Rahman\n   4. Doreen Bogdan-Martin",
    ["a-1, b-3, c-4, d-2", "a-3, b-1, c-2, d-4", "a-3, b-4, c-1, d-2", "a-3, b-1, c-4, d-2"], "D",
    "President, 81st UN General Assembly → Khalilur Rahman; President, COP31 → Murat Kurum; Secretary-General, ITU → Doreen Bogdan-Martin; President, Inter-Parliamentary Union → Milton Dick."],
  // 46
  ["Appointments", "Leaders as of 27 December 2026\nMatch List-I (Country) with List-II (Leader):\nList-I:\n   a. United Kingdom\n   b. Italy\n   c. Myanmar\n   d. New Zealand\nList-II:\n   1. Christopher Luxon\n   2. Min Aung Hlaing\n   3. Andy Burnham\n   4. Giorgia Meloni",
    ["a-3, b-4, c-2, d-1", "a-1, b-4, c-2, d-3", "a-3, b-2, c-4, d-1", "a-4, b-3, c-2, d-1"], "A",
    "United Kingdom → Andy Burnham; Italy → Giorgia Meloni; Myanmar → Min Aung Hlaing; New Zealand → Christopher Luxon.", true],
  // 47
  ["Environment", "UN Ocean Conferences and their co-hosts\nMatch List-I (Year and city) with List-II (Co-hosts):\nList-I:\n   a. 2017, New York\n   b. 2022, Lisbon\n   c. 2025, Nice\n   d. 2028, Busan\nList-II:\n   1. France and Costa Rica\n   2. Sweden and Fiji\n   3. South Korea and Chile\n   4. Portugal and Kenya",
    ["a-4, b-2, c-1, d-3", "a-2, b-4, c-1, d-3", "a-2, b-4, c-3, d-1", "a-2, b-1, c-4, d-3"], "B",
    "2017, New York → Sweden and Fiji; 2022, Lisbon → Portugal and Kenya; 2025, Nice → France and Costa Rica; 2028, Busan → South Korea and Chile."],
  // 48
  ["Awards", "International awards given in 2026\nMatch List-I (Award) with List-II (Winner):\nList-I:\n   a. Abel Prize\n   b. Pritzker Prize\n   c. Fields Medal\n   d. Turing Award\nList-II:\n   1. Hong Wang and three others\n   2. Gerd Faltings\n   3. Charles H. Bennett and Gilles Brassard\n   4. Smiljan Radić Clarke",
    ["a-1, b-4, c-2, d-3", "a-2, b-3, c-1, d-4", "a-2, b-4, c-1, d-3", "a-4, b-2, c-1, d-3"], "C",
    "Abel Prize → Gerd Faltings; Pritzker Prize → Smiljan Radić Clarke; Fields Medal → Hong Wang and three others; Turing Award → Charles H. Bennett and Gilles Brassard."],
  // 49
  ["Awards", "Awards and their fields\nMatch List-I (Award) with List-II (Field):\nList-I:\n   a. Abel Prize\n   b. Pritzker Prize\n   c. Turing Award\n   d. Dadasaheb Phalke Award\nList-II:\n   1. Cinema\n   2. Computer science\n   3. Mathematics\n   4. Architecture",
    ["a-2, b-4, c-3, d-1", "a-3, b-1, c-2, d-4", "a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1"], "C",
    "Abel Prize → Mathematics; Pritzker Prize → Architecture; Turing Award → Computer science; Dadasaheb Phalke Award → Cinema."],
  // 50
  ["Sports", "Grand Slam singles champions of 2026\nMatch List-I (Title) with List-II (Winner):\nList-I:\n   a. Australian Open, men\n   b. French Open, women\n   c. Wimbledon, men\n   d. US Open, women\nList-II:\n   1. Jannik Sinner\n   2. Elena Rybakina\n   3. Carlos Alcaraz\n   4. Mirra Andreeva",
    ["a-1, b-4, c-3, d-2", "a-3, b-4, c-1, d-2", "a-3, b-2, c-1, d-4", "a-4, b-3, c-1, d-2"], "B",
    "Australian Open, men → Carlos Alcaraz; French Open, women → Mirra Andreeva; Wimbledon, men → Jannik Sinner; US Open, women → Elena Rybakina."],
  // 51
  ["Sports", "Tennis trophies\nMatch List-I (Trophy) with List-II (Title):\nList-I:\n   a. Norman Brookes Challenge Cup\n   b. Coupe des Mousquetaires\n   c. Venus Rosewater Dish\n   d. Coupe Suzanne Lenglen\nList-II:\n   1. French Open, women\n   2. Australian Open, men\n   3. Wimbledon, women\n   4. French Open, men",
    ["a-2, b-4, c-3, d-1", "a-2, b-1, c-3, d-4", "a-4, b-2, c-3, d-1", "a-3, b-4, c-2, d-1"], "A",
    "Norman Brookes Challenge Cup → Australian Open, men; Coupe des Mousquetaires → French Open, men; Venus Rosewater Dish → Wimbledon, women; Coupe Suzanne Lenglen → French Open, women."],
  // 52
  ["Sports", "Future hosts\nMatch List-I (Event) with List-II (City):\nList-I:\n   a. Summer Olympics 2028\n   b. Summer Olympics 2032\n   c. Asian Games 2030\n   d. Commonwealth Games 2030\nList-II:\n   1. Brisbane\n   2. Doha\n   3. Ahmedabad\n   4. Los Angeles",
    ["a-1, b-4, c-2, d-3", "a-4, b-1, c-3, d-2", "a-4, b-2, c-1, d-3", "a-4, b-1, c-2, d-3"], "D",
    "Summer Olympics 2028 → Los Angeles; Summer Olympics 2032 → Brisbane; Asian Games 2030 → Doha; Commonwealth Games 2030 → Ahmedabad."],
  // 53
  ["Sports", "Events India is to host\nMatch List-I (Event) with List-II (City):\nList-I:\n   a. World Indoor Athletics Championships 2028\n   b. Thomas and Uber Cup Finals 2028\n   c. World Wrestling Championship 2029\n   d. Quad Business Leaders’ Forum 2027\nList-II:\n   1. Ahmedabad\n   2. Bhubaneswar\n   3. Mumbai\n   4. New Delhi",
    ["a-2, b-4, c-1, d-3", "a-1, b-4, c-2, d-3", "a-2, b-1, c-4, d-3", "a-4, b-2, c-1, d-3"], "A",
    "World Indoor Athletics Championships 2028 → Bhubaneswar; Thomas and Uber Cup Finals 2028 → New Delhi; World Wrestling Championship 2029 → Ahmedabad; Quad Business Leaders’ Forum 2027 → Mumbai."],
  // 54
  ["Science & Tech · Fossils", "Fossils reported from India in 2026\nMatch List-I (Fossil) with List-II (State):\nList-I:\n   a. Gokakelys eos (turtle)\n   b. Ceratocaudia antiqua (dinosaur)\n   c. Palmoxylon mioflabellifer (palm)\n   d. Syzygium leaf\nList-II:\n   1. Gujarat\n   2. West Bengal\n   3. Himachal Pradesh\n   4. Karnataka",
    ["a-1, b-4, c-2, d-3", "a-4, b-1, c-2, d-3", "a-4, b-1, c-3, d-2", "a-4, b-2, c-1, d-3"], "B",
    "Gokakelys eos (turtle) → Karnataka; Ceratocaudia antiqua (dinosaur) → Gujarat; Palmoxylon mioflabellifer (palm) → West Bengal; Syzygium leaf → Himachal Pradesh."],
  // 55
  ["Heritage", "Indus Valley sites\nMatch List-I (Site) with List-II (Known for):\nList-I:\n   a. Rakhigarhi\n   b. Dholavira\n   c. Surkotada\n   d. Lothal\nList-II:\n   1. Dockyard\n   2. Large signboard inscription\n   3. Eight burials reported in June 2026\n   4. Disputed horse bones",
    ["a-2, b-3, c-4, d-1", "a-3, b-2, c-1, d-4", "a-3, b-2, c-4, d-1", "a-3, b-4, c-2, d-1"], "C",
    "Rakhigarhi → Eight burials reported in June 2026; Dholavira → Large signboard inscription; Surkotada → Disputed horse bones; Lothal → Dockyard."],
  // 56
  ["Environment", "Wildlife and places\nMatch List-I (Animal or centre) with List-II (Place):\nList-I:\n   a. Asian Giant Tortoise releases\n   b. Vulture work in Gonauli forest range\n   c. Vikramshila Gangetic Dolphin Sanctuary\n   d. Pinjore vulture breeding centre\nList-II:\n   1. Haryana\n   2. Bhagalpur, Bihar\n   3. Peren, Nagaland\n   4. West Champaran, Bihar",
    ["a-4, b-3, c-2, d-1", "a-3, b-2, c-4, d-1", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1"], "D",
    "Asian Giant Tortoise releases → Peren, Nagaland; Vulture work in Gonauli forest range → West Champaran, Bihar; Vikramshila Gangetic Dolphin Sanctuary → Bhagalpur, Bihar; Pinjore vulture breeding centre → Haryana."],
  // 57
  ["Bihar · Places", "Bihar’s districts\nMatch List-I (Link) with List-II (District):\nList-I:\n   a. National Makhana Board\n   b. Shahi Litchi\n   c. Riga Sugar Mill\n   d. Birthplace of Karpoori Thakur\nList-II:\n   1. Sitamarhi\n   2. Samastipur\n   3. Muzaffarpur\n   4. Purnea",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-2, d-1", "a-4, b-1, c-3, d-2", "a-4, b-3, c-1, d-2"], "D",
    "National Makhana Board → Purnea; Shahi Litchi → Muzaffarpur; Riga Sugar Mill → Sitamarhi; Birthplace of Karpoori Thakur → Samastipur."],
  // 58
  ["Miscellaneous", "Numbers in the news\nMatch List-I (Number) with List-II (Meaning):\nList-I:\n   a. 576\n   b. 33\n   c. 40\n   d. 27\nList-II:\n   1. Places in Arunachal Pradesh given standard names by India in 2026\n   2. Questions in the population phase of Census 2027\n   3. Mother tongues filmed in the Mother Tongue Survey of India\n   4. Questions in the houselisting phase of Census 2027",
    ["a-3, b-4, c-2, d-1", "a-3, b-2, c-4, d-1", "a-1, b-4, c-2, d-3", "a-3, b-1, c-2, d-4"], "A",
    "576 → Mother tongues filmed in the Mother Tongue Survey of India; 33 → Questions in the houselisting phase of Census 2027; 40 → Questions in the population phase of Census 2027; 27 → Places in Arunachal Pradesh given standard names by India in 2026."],
  // 59
  ["Science & Tech · Energy", "Colours of hydrogen\nMatch List-I (Type) with List-II (How it is made):\nList-I:\n   a. Grey\n   b. Blue\n   c. Green\n   d. Pink\nList-II:\n   1. Splitting water with nuclear power\n   2. Splitting water with renewable power\n   3. From natural gas, with the carbon captured\n   4. From natural gas, without capturing the carbon",
    ["a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1", "a-4, b-3, c-1, d-2", "a-4, b-2, c-3, d-1"], "B",
    "Grey → From natural gas, without capturing the carbon; Blue → From natural gas, with the carbon captured; Green → Splitting water with renewable power; Pink → Splitting water with nuclear power."],
  // 60
  ["International · Borders", "Border lines\nMatch List-I (Line) with List-II (Between):\nList-I:\n   a. McMahon Line\n   b. Durand Line\n   c. Radcliffe Line\n   d. 38th Parallel\nList-II:\n   1. North Korea and South Korea\n   2. Pakistan and Afghanistan\n   3. India and China\n   4. India and Pakistan",
    ["a-4, b-2, c-3, d-1", "a-3, b-4, c-2, d-1", "a-3, b-2, c-4, d-1", "a-3, b-1, c-4, d-2"], "C",
    "McMahon Line → India and China; Durand Line → Pakistan and Afghanistan; Radcliffe Line → India and Pakistan; 38th Parallel → North Korea and South Korea."],
  // 61
  ["Polity · Census", "Assertion (A): Ladakh and other snow-bound areas have 1 October 2026 as their Census reference date, not 1 March 2027.\nReason (R): Snow makes door-to-door counting very hard there in February.",
    AR, "A",
    "Snow is the direct reason for the earlier date."],
  // 62
  ["Polity · Census", "Assertion (A): Door-to-door counting for the population phase began in Goa, Punjab and Uttar Pradesh on 1 December 2026.\nReason (R): Census 2027 is India’s first digital census.",
    AR, "B",
    "Being digital does not explain the early start; coming state elections do."],
  // 63
  ["Economy · Trade Agreements", "Assertion (A): The India–EU trade agreement has been in force since 16 December 2026.\nReason (R): The agreement needs the consent of the European Parliament before it can start.",
    AR, "D",
    "It was only signed on that day.", true],
  // 64
  ["Environment", "Assertion (A): The High Seas Treaty came into force on 17 January 2026.\nReason (R): It was to start 120 days after 60 countries had ratified it, and the 60th did so on 19 September 2025.",
    AR, "A",
    "120 days after 19 September 2025 is 17 January 2026."],
  // 65
  ["Reports & Indices", "Assertion (A): Kerala and Uttarakhand shared the top place in the SDG India Index 2023–24.\nReason (R): The SDG India Index is published by the United Nations Development Programme alone.",
    AR, "C",
    "NITI Aayog publishes it, with the UN in India as a partner."],
  // 66
  ["Reports & Indices", "Assertion (A): Mizoram had the highest literacy rate among the States in PLFS 2025.\nReason (R): Mizoram was declared a fully literate State in May 2025.",
    AR, "B",
    "The declaration does not explain the survey result."],
  // 67
  ["Environment", "Assertion (A): India will host COP33 in 2028.\nReason (R): India withdrew its offer to host COP33 in April 2026.",
    AR, "D",
    "No host had been chosen for COP33."],
  // 68
  ["Bihar · Economy", "Assertion (A): The tertiary sector gives more than half of Bihar’s output.\nReason (R): The tertiary sector employs more than half of Bihar’s workers.",
    AR, "C",
    "It gives 54.8% of output but employs only about 22% of workers.", true],
  // 69
  ["Bihar · Economy", "Assertion (A): Output per worker in Bihar’s primary sector is well below the state average.\nReason (R): The primary sector has about 54% of the workers but gives only about 18% of the output.",
    AR, "A",
    "A large share of workers makes a small share of output.", true],
  // 70
  ["International · Groupings", "Assertion (A): South Africa was not invited to the G20 summit of 2026.\nReason (R): South Africa had hosted the G20 summit of 2025 at Johannesburg.",
    AR, "B",
    "Hosting in 2025 was not the reason for being left out."],
  // 71
  ["Heritage", "Assertion (A): In June 2026, skeletal remains from Rakhigarhi were given to the Anthropological Survey of India.\nReason (R): The remains are to be studied for DNA, diet and health.",
    AR, "A",
    "The study is why they were handed over."],
  // 72
  ["Environment", "Assertion (A): India’s vulture numbers fell sharply from the 1990s.\nReason (R): Vultures died after eating the bodies of cattle treated with diclofenac.",
    AR, "A",
    "Diclofenac was banned for animals in 2006."],
  // 73
  ["Space", "Assertion (A): Aditya-L1 studies the Sun from an orbit around the Moon.\nReason (R): The L1 point is about 15 lakh km from the Earth, in the direction of the Sun.",
    AR, "D",
    "It moves around the L1 point, not the Moon."],
  // 74
  ["Appointments", "Assertion (A): Giorgia Meloni is the first woman Prime Minister of Italy.\nReason (R): Her government became the longest-serving one of the Italian Republic in September 2026.",
    AR, "B",
    "Both are facts, but one does not explain the other."],
  // 75
  ["Economy · Trade Agreements", "Assertion (A): Scotch whisky faces a lower import duty in India since July 2026.\nReason (R): The India–UK agreement removed the duty completely from the first day.",
    AR, "C",
    "The duty fell to 75% at first and goes to 40% by year 10."],
  // 76
  ["Appointments", "Assertion (A): On 27 December 2026, New Zealand still had a caretaker government.\nReason (R): The Labour Party had won a clear majority in the November 2026 election.",
    AR, "C",
    "No side had a majority, so coalition talks were still on.", true],
  // 77
  ["Science & Tech · Energy", "Assertion (A): Grey hydrogen is a cleaner fuel to produce than green hydrogen.\nReason (R): Making grey hydrogen from natural gas releases carbon dioxide.",
    AR, "D",
    "Green hydrogen is the cleaner one."],
  // 78
  ["Bihar · Economy", "Assertion (A): The National Makhana Board was set up in Bihar.\nReason (R): Bihar grows most of India’s makhana.",
    AR, "A",
    "The crop is the reason for the location."],
  // 79
  ["International · Groupings", "Arrange these meetings of 2026 from earliest to latest:\nI. BRICS summit, New Delhi\nII. G7 summit, Évian\nIII. India AI Impact Summit, New Delhi\nIV. SCO summit, Bishkek",
    ["III, IV, II, I", "III, II, IV, I", "II, III, IV, I", "III, II, I, IV"], "B",
    "February, June, 31 August, 12 September."],
  // 80
  ["Economy · Trade Agreements", "Arrange these trade agreements by when they came into force, earliest first:\nI. India–Australia ECTA\nII. India–UAE CEPA\nIII. India–EFTA TEPA\nIV. India–Oman CEPA",
    ["II, I, III, IV", "I, II, III, IV", "II, I, IV, III", "I, II, IV, III"], "A",
    "May 2022, December 2022, October 2025, June 2026."],
  // 81
  ["Economy · Trade Agreements", "Arrange these trade agreements by when they were signed, earliest first:\nI. India–UK\nII. India–EU\nIII. India–Oman\nIV. India–New Zealand",
    ["III, I, IV, II", "I, IV, III, II", "III, IV, I, II", "I, III, IV, II"], "D",
    "July 2025, December 2025, April 2026, December 2026."],
  // 82
  ["Environment", "Arrange these steps of the High Seas Treaty from earliest to latest:\nI. India ratified it\nII. It came into force worldwide\nIII. India signed it\nIV. Morocco became the 60th country to ratify it",
    ["IV, III, II, I", "III, II, IV, I", "III, IV, II, I", "IV, II, III, I"], "C",
    "September 2024, September 2025, January 2026, December 2026."],
  // 83
  ["Awards", "Arrange these award announcements of 2026 from earliest to latest:\nI. Turing Award\nII. Pritzker Prize\nIII. International Booker Prize\nIV. Nobel Peace Prize",
    ["I, II, III, IV", "II, I, III, IV", "II, III, I, IV", "III, II, I, IV"], "B",
    "12 March, 18 March, 19 May, 9 October."],
  // 84
  ["Heritage", "Arrange these places by when they became World Heritage Sites, earliest first:\nI. Moidams, Assam\nII. Sarnath\nIII. Nalanda Mahavihara\nIV. Maratha Military Landscapes",
    ["I, III, IV, II", "III, IV, I, II", "III, I, II, IV", "III, I, IV, II"], "D",
    "2016, 2024, 2025, 2026."],
  // 85
  ["Sports", "Arrange these countries by gold medals at the Asian Games 2026, highest first:\nI. India\nII. Japan\nIII. China\nIV. South Korea",
    ["III, II, IV, I", "III, IV, II, I", "II, III, IV, I", "III, II, I, IV"], "A",
    "China 169, Japan 83, South Korea 39, India 21."],
  // 86
  ["International · Groupings", "Consider the following pairs:\nI. WTO MC14, 2026 – Yaoundé\nII. Theme of Davos 2027 – “A Spirit of Dialogue”\nIII. COP32, 2027 – Addis Ababa\nIV. ASEAN chair for 2027 – Vietnam\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "B",
    "II was the 2026 theme, and Singapore chairs ASEAN in 2027."],
  // 87
  ["Heritage", "Consider the following pairs of UNESCO Creative Cities and their fields:\nI. Gwalior – Music\nII. Mumbai – Film\nIII. Jaipur – Crafts and Folk Art\nIV. Chennai – Literature\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "Chennai is a City of Music."],
  // 88
  ["Awards", "Consider the following pairs of 2026 awards and winners:\nI. Dadasaheb Phalke Award – Anant Nag\nII. Jnanpith Award – R. Vairamuthu\nIII. Best Feature Film, 72nd National Film Awards – Article 370\nIV. Best Picture, 98th Oscars – One Battle After Another\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "D",
    "All four are correct."],
  // 89
  ["Bihar · Places", "Consider the following pairs about Bihar:\nI. Gonauli forest range – West Champaran\nII. Riga Sugar Mill – Sitamarhi\nIII. National Makhana Board headquarters – Madhubani\nIV. Vikramshila Gangetic Dolphin Sanctuary – Patna\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "B",
    "The Board is at Purnea, and the sanctuary is in Bhagalpur."],
  // 90
  ["International · Groupings", "Which of these countries were elected to the UN Security Council for 2027–28?\nI. Austria\nII. Bangladesh\nIII. Kyrgyzstan\nIV. Zimbabwe\nChoose the correct answer:",
    ["I and II only", "II, III and IV only", "I, III and IV only", "I, II, III and IV"], "C",
    "The other two new members are Portugal and Trinidad and Tobago."],
  // 91
  ["Space", "Identify the scientist from these clues:\nI. He is an expert on cryogenic engines.\nII. He led the Liquid Propulsion Systems Centre from January 2018 to January 2025.\nIII. His term as head of ISRO is due to end in January 2027.",
    ["V. Narayanan", "S. Somanath", "K. Sivan", "A. S. Kiran Kumar"], "A",
    "He became ISRO chief on 14 January 2025.", true],
  // 92
  ["International · Events", "Identify the country from these clues:\nI. It hosted COP28 in 2023.\nII. Its trade agreement with India began on 1 May 2022.\nIII. It hosted the UN Water Conference in December 2026.",
    ["Qatar", "Oman", "Saudi Arabia", "United Arab Emirates"], "D",
    "Senegal was co-host of the Water Conference at Abu Dhabi."],
  // 93
  ["International · Events", "Identify the country from these clues:\nI. It hosted the G7 summit in June 2026.\nII. It co-hosted the third UN Ocean Conference in 2025.\nIII. Its Alps region is to host the 2030 Winter Olympics.",
    ["Italy", "France", "Switzerland", "Canada"], "B",
    "The G7 met at Évian and the ocean conference at Nice."],
  // 94
  ["Sports", "Identify the city from these clues:\nI. It has the world’s largest cricket stadium.\nII. It is to host the World Wrestling Championship in 2029.\nIII. It is India’s choice for its 2036 Olympics bid.",
    ["Ahmedabad", "Mumbai", "New Delhi", "Bhubaneswar"], "A",
    "It will also host the 2030 Commonwealth Games."],
  // 95
  ["Reports & Indices", "Identify the State from these clues:\nI. It was the first State to be declared fully literate under the ULLAS programme.\nII. Its literacy rate was 99.8% in PLFS 2025.\nIII. It shares borders with both Myanmar and Bangladesh.",
    ["Tripura", "Kerala", "Mizoram", "Goa"], "C",
    "Tripura does not touch Myanmar."],
  // 96
  ["Sports", "Read the two statements:\nStatement I: India has been chosen as the host of the 2036 Olympic Games.\nStatement II: In October 2026, the IOC said that seven countries, including Qatar and India, were bidding for the 2036 Games.",
    ["Only Statement I is correct", "Only Statement II is correct", "Both statements are correct", "Neither statement is correct"], "B",
    "No host has been chosen for 2036."],
  // 97
  ["Economy · Markets", "Read the two statements:\nStatement I: Jio Platforms was listed on the stock market on 28 October 2026.\nStatement II: On its first day, it became more valuable than Reliance Industries.",
    ["Only Statement I is correct", "Only Statement II is correct", "Both statements are correct", "Neither statement is correct"], "A",
    "It closed second, behind Reliance."],
  // 98
  ["International · Laws", "Read the two statements:\nStatement I: New Zealand passed the Plain Language Act in October 2022.\nStatement II: The later government brought a bill to repeal this Act.",
    ["Only Statement I is correct", "Only Statement II is correct", "Both statements are correct", "Neither statement is correct"], "C",
    "Both are correct."],
  // 99
  ["Schemes", "Consider the following statements about the National Education Policy, 2020:\nI. Vocational education starts from Class 6.\nII. The Kaushal Bodh books on skill education are for Classes 9 and 10.\nIII. The enrolment target for higher education is 50% by 2030.\nWhich of the statements given above are NOT correct?",
    ["I and II only", "I and III only", "I, II and III", "II and III only"], "D",
    "The books are for Classes 6 to 8, and the target year is 2035."],
  // 100
  ["Schemes", "Consider the following statements about PM Surya Ghar: Muft Bijli Yojana:\nI. It was launched in February 2024.\nII. It had covered more than 2 crore homes by December 2026.\nIII. The Ministry of New and Renewable Energy runs it.\nIV. It aims to give up to 300 units of free electricity a month.\nHow many of the statements given above are correct?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "It had covered about 75 lakh homes."],
];

/** Shuffled running order, as question numbers of the original paper (see testData.js).
 * Neighbouring questions differ in topic, and mostly in question type. */
const ORDER = [
  2, 47, 20, 75, 91, 37, 63, 99, 39, 59, 3, 79, 57, 30, 76, 90, 54, 92, 9, 93,
  13, 26, 49, 68, 36, 64, 83, 24, 34, 72, 35, 96, 18, 29, 77, 31, 22, 60, 100, 67,
  45, 5, 11, 80, 43, 38, 69, 6, 89, 21, 12, 61, 15, 71, 17, 88, 10, 44, 33, 85,
  98, 23, 53, 8, 94, 14, 48, 78, 19, 51, 40, 55, 32, 7, 74, 41, 1, 28, 65, 16,
  46, 70, 82, 87, 52, 62, 84, 50, 25, 97, 56, 95, 27, 42, 66, 58, 73, 86, 4, 81,
];

export const TEST = {
  id: "bpsc72-ca02",
  title: "BPSC 72nd CCE (Pre) · Current Affairs Test 02",
  subtitle: "Current Affairs 2025–26 · 100 questions · 100 marks",
  durationMin: 80,
  keyNote: "Facts are as known on 27 December 2026.",
  questions: ORDER.map((id, i) => {
    const [subject, question, options, ans, explanation, verify] = RAW[id - 1];
    return { id, no: i + 1, subject, question, options, ans, explanation, verify: !!verify };
  }),
};

export default TEST;
