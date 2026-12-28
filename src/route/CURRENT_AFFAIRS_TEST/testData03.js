/**
 * BPSC 72nd CCE (Pre) — current affairs practice paper 3 (100 questions).
 * Transcribed from "72nd BPSC Prelims expected questions, practice paper 3.pdf"
 * (27 Dec 2026), including its answer key and explanations.
 *
 * Same row shape, `verify` meaning and time limit as testData.js.
 */

const RAW = [
  // 1
  ["Bihar · Polity", "Which of the following is true of the Bihar government formed on 15 April 2026?",
    ["The new Chief Minister took over from Jitan Ram Manjhi", "Samrat Choudhary became the 24th Chief Minister and the first from the BJP", "Governor Syed Ata Hasnain gave the oath at Lok Bhawan, Patna", "More than one of the above"], "D",
    "B and C are true. He took over from Nitish Kumar."],
  // 2
  ["Bihar · Polity", "Consider the following statements about the Bihar ministry sworn in on 15 April 2026:\nI. Both Deputy Chief Ministers are from the JD(U)\nII. Vijay Kumar Chaudhary was given Water Resources\nIII. The Chief Minister kept the Finance Department himself\nWhich of the statements given above are correct?",
    ["II and III only", "I and II only", "I and III only", "I, II and III"], "B",
    "Finance is with Deputy Chief Minister Bijendra Prasad Yadav."],
  // 3
  ["Bihar · Education", "Consider the following statements about ‘Bihar Vidya Saathi’, launched in 2026:\nI. It is for students of Classes 9 to 12\nII. About 75,000 teachers are to give one-on-one help\nIII. It was launched for 700 Saraswati Vidya Niketan Model Schools\nIV. It works only during school hours\nWhich of the statements given above are correct?",
    ["I, II and III only", "I and IV only", "II and IV only", "I, II, III and IV"], "A",
    "It gives help 24 hours a day."],
  // 4
  ["Bihar · Rivers", "In July 2026, the Chief Minister opened what was called Bihar’s first river-linking project, under the Bagmati–Burhi Gandak scheme. Which channel was it, and in which district was it opened?",
    ["Eastern Kosi Main Canal, Araria", "Kosi–Mechi Link Canal, Supaul", "Belwa–Minapur Link Channel, Sheohar", "More than one of the above"], "C",
    "The Kosi–Mechi link is still being built."],
  // 5
  ["Bihar · Rivers", "Which of the following is NOT correct about the Kosi–Mechi Intra-State Link Project?",
    ["The Eastern Kosi Main Canal is to be extended from 41.30 km to 117.50 km", "It will carry surplus water from the Mahananda basin to the Kosi", "It is due to be completed by March 2027", "More than one of the above"], "D",
    "It is due by March 2029, and the water goes from the Kosi to the Mahananda basin."],
  // 6
  ["Bihar · GI Tags", "Match these GI-tagged crafts of Bihar with their districts.\nList-I:\n   a. Bawan Buti saree\n   b. Patharkatti stone craft\n   c. Pidiya painting\n   d. Manjusha art\nList-II:\n   1. Gaya\n   2. Bhojpur\n   3. Nalanda\n   4. Bhagalpur",
    ["a-3, b-1, c-2, d-4", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2", "a-4, b-3, c-2, d-1"], "A",
    "Bawan Buti saree → Nalanda; Patharkatti stone craft → Gaya; Pidiya painting → Bhojpur; Manjusha art → Bhagalpur. The first three got the GI tag in 2026."],
  // 7
  ["Bihar · Economy", "Which of the following is true of the Bihar Budget 2026–27?",
    ["The fiscal deficit target is 5% of GSDP", "Its size is about ₹3.17 lakh crore", "Education got the highest amount, about ₹68,216 crore", "More than one of the above"], "C",
    "The size is about ₹3.48 lakh crore, and the deficit target is about 2.99%."],
  // 8
  ["Bihar · Economy", "The Budget had put Bihar’s fiscal deficit for 2025–26 at 3% of GSDP. According to PRS, what was the revised estimate?",
    ["9.2% of GSDP", "4.2% of GSDP", "11.8% of GSDP", "None of the above"], "C",
    "4.2% was the actual figure for 2024–25, and 9.2% its revised estimate."],
  // 9
  ["Bihar · Economy", "Match these figures from the Bihar Economic Survey 2025–26.\nList-I:\n   a. Share of the tertiary sector in output\n   b. Share of workers in the primary sector\n   c. Growth of GSDP at current prices\n   d. Growth of GSDP at constant prices\nList-II:\n   1. 8.6%\n   2. 54.8%\n   3. 13.1%\n   4. About 54%",
    ["a-1, b-4, c-3, d-2", "a-2, b-4, c-3, d-1", "a-2, b-1, c-3, d-4", "a-2, b-1, c-4, d-3"], "B",
    "Share of the tertiary sector in output → 54.8%; Share of workers in the primary sector → About 54%; Growth of GSDP at current prices → 13.1%; Growth of GSDP at constant prices → 8.6%. The two 54% figures are easy to mix up.", true],
  // 10
  ["Bihar · Economy", "Consider the following statements about the Bihar Economic Survey 2025–26:\nI. GSDP per person at current prices was ₹76,490\nII. Gross fixed capital formation was ₹34,905 crore\nIII. Sheohar had the lowest income per person among the districts\nIV. The primary sector grew the fastest at current prices\nWhich of the statements given above are correct?",
    ["I, II and III only", "I and IV only", "III and IV only", "I, II, III and IV"], "A",
    "The secondary sector grew the fastest at current prices.", true],
  // 11
  ["Bihar · Health", "Which of the following is true of Bihar in NFHS-6 (2023–24)?",
    ["Stunting among children under five fell from 42.9% to 35.6%", "Bihar had the highest share of households with health insurance", "The total fertility rate fell from 3.0 to 2.7 but was still the highest in India", "More than one of the above"], "D",
    "A and C are true. Bihar’s insurance cover, 21.1%, was the lowest among the States."],
  // 12
  ["Bihar · Health", "Between NFHS-5 and NFHS-6, births in health institutions in Bihar rose from ______ to ______.",
    ["71.0%, 77.3%", "88.6%, 90.6%", "76.2%, 81.1%", "None of the above"], "C",
    "71.0% to 77.3% is for full vaccination in Bihar, and 88.6% to 90.6% is for births in institutions in all India."],
  // 13
  ["Bihar · Environment", "Match these Ramsar sites of Bihar with their districts.\nList-I:\n   a. Gokul Jalashay\n   b. Udaipur Jheel\n   c. Gogabeel Lake\n   d. Nagi Bird Sanctuary\nList-II:\n   1. Katihar\n   2. Jamui\n   3. Buxar\n   4. West Champaran",
    ["a-3, b-2, c-1, d-4", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-2, c-4, d-1"], "B",
    "Gokul Jalashay → Buxar; Udaipur Jheel → West Champaran; Gogabeel Lake → Katihar; Nagi Bird Sanctuary → Jamui. The first three got their Ramsar certificates in February 2026."],
  // 14
  ["Bihar · Environment", "Which of the following is NOT correct about Bihar’s Ramsar sites?",
    ["Two of the six sites are in Jamui district", "Bihar has more Ramsar sites than any other State", "Kabartal in Begusarai was the first, in 2020", "None of the above"], "B",
    "Tamil Nadu has the most, with 20."],
  // 15
  ["Bihar · Polity", "Who was appointed Chief Justice of the Patna High Court in 2026, after serving as a judge of the Sikkim High Court?",
    ["Justice Sunita Agarwal", "Justice Bela M. Trivedi", "Justice Meenakshi Madan Rai", "Justice Hima Kohli"], "C",
    "The appointment was in the news in June 2026."],
  // 16
  ["Bihar · Economy", "Consider the following pairs:\nI. BIADA Land Allotment and Management Policy, 2026 – industrial land\nII. Bihar Purchase Preference Policy, 2026 – support to startups\nIII. Mukhyamantri Home Stay Scheme – tourism\nIV. Youth Professional Selection Policy, 2026 – irrigation\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "The Youth Professional Selection Policy is about young professionals, not irrigation."],
  // 17
  ["Bihar · Places", "Match these projects announced for Bihar in 2026 with their places.\nList-I:\n   a. Integrated Aqua Park\n   b. Technology Centre for small firms\n   c. Compressed biogas plant\n   d. Mega industrial park of about 1,300 acres\nList-II:\n   1. Khizarsarai, Gaya\n   2. Samastipur\n   3. Kumarbagh, West Champaran\n   4. Vanasaur, Bhojpur",
    ["a-2, b-1, c-3, d-4", "a-4, b-1, c-3, d-2", "a-1, b-4, c-3, d-2", "a-1, b-3, c-4, d-2"], "B",
    "Integrated Aqua Park → Vanasaur, Bhojpur; Technology Centre for small firms → Khizarsarai, Gaya; Compressed biogas plant → Kumarbagh, West Champaran; Mega industrial park of about 1,300 acres → Samastipur. The aqua park costs ₹31.21 crore and the Technology Centre ₹170 crore."],
  // 18
  ["Bihar · Education", "Which language of Bihar, added to the Eighth Schedule by the 92nd Constitutional Amendment, was to be added by CBSE from 2026–27?",
    ["Magahi", "Maithili", "Bhojpuri", "More than one of the above"], "B",
    "The 92nd Amendment, 2003, added Bodo, Dogri, Maithili and Santhali."],
  // 19
  ["Bihar · Economy", "Arrange these by women’s labour force participation in October–December 2025 (current weekly status), highest first:\nI. Bihar\nII. Himachal Pradesh\nIII. Delhi",
    ["I, II, III", "II, III, I", "II, I, III", "III, II, I"], "C",
    "Himachal Pradesh 57.9%, Bihar 23.7%, Delhi 13.2%."],
  // 20
  ["Bihar · Environment", "In 2026, helicopter tourism was planned from Valmikinagar to Rajgir and Maa Mundeshwari. Which of the following is true of the Valmiki Tiger Reserve?",
    ["It is in Kaimur district", "It lies on the Chota Nagpur Plateau", "It is the only tiger reserve of Bihar", "More than one of the above"], "C",
    "It is in West Champaran, in the Himalayan foothills."],
  // 21
  ["Bihar · Economy", "Consider the following statements about Saat Nishchay-3 of Bihar:\nI. Its roadmap is for 2025 to 2030\nII. Doubling income per person is one of its aims\nIII. The Bihar Budget 2026–27 was presented under it\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "D",
    "All three are correct."],
  // 22
  ["Bihar · Education", "What change did Bihar announce in the supply of school uniforms from 2026–27?",
    ["Double the money through DBT", "Two sets of ready-made uniforms in place of money through DBT", "Uniforms only for girls of Classes 9 to 12", "Uniforms only in private schools"], "B",
    "Until then, students got money in their accounts."],
  // 23
  ["Bihar · Heritage", "Consider the following statements about the Barabar and Nagarjuni caves:\nI. They were put on UNESCO’s Tentative List in December 2026\nII. They are rock-cut caves of the Mauryan period\nIII. Ashoka and his grandson Dasharatha gave caves to the Ajivikas\nIV. They are brick stupas built by the Guptas\nWhich of the statements given above are correct?",
    ["I, II and III only", "I and IV only", "II and IV only", "I, II, III and IV"], "A",
    "They were cut for the Ajivikas and are not stupas."],
  // 24
  ["Appointments", "Match these military posts with the officers who took charge in 2026.\nList-I:\n   a. Chief of Defence Staff\n   b. Chief of the Army Staff\n   c. Chief of the Naval Staff\n   d. Chief of the Air Staff\nList-II:\n   1. Krishna Swaminathan\n   2. Ashutosh Dixit\n   3. N. S. Raja Subramani\n   4. Dhiraj Seth",
    ["a-1, b-4, c-3, d-2", "a-3, b-4, c-1, d-2", "a-3, b-2, c-1, d-4", "a-2, b-4, c-3, d-1"], "B",
    "Chief of Defence Staff → N. S. Raja Subramani; Chief of the Army Staff → Dhiraj Seth; Chief of the Naval Staff → Krishna Swaminathan; Chief of the Air Staff → Ashutosh Dixit. All four posts changed hands in 2026."],
  // 25
  ["Appointments", "Which of the following is true of General Dhiraj Seth?",
    ["He took charge on 1 July 2026, after General Upendra Dwivedi", "He was the Vice Chief just before this", "He is the 31st Chief of the Army Staff", "More than one of the above"], "D",
    "All three are true."],
  // 26
  ["Appointments", "Consider the following statements about NITI Aayog in 2026:\nI. Its new Vice Chairman, Ashok Kumar Lahiri, was once Chief Economic Adviser\nII. Anurag Jain became its Chairman\nIII. The Prime Minister is its Chairman\nWhich of the statements given above are correct?",
    ["I and II only", "I and III only", "II and III only", "I, II and III"], "B",
    "Anurag Jain is the Chief Executive Officer."],
  // 27
  ["Appointments", "Who became a Deputy Governor of the Reserve Bank of India on 3 May 2026 for three years, after T. Rabi Sankar?",
    ["Shirish Chandra Murmu", "Poonam Gupta", "Rohit Jain", "Swaminathan Janakiraman"], "C",
    "The other three are also Deputy Governors."],
  // 28
  ["Defence", "Which of the following is NOT correct about INS Aridhaman, commissioned in April 2026?",
    ["It is a nuclear-powered submarine that can carry ballistic missiles", "It is the first of its class", "It is a diesel-electric submarine of the Kalvari class", "More than one of the above"], "D",
    "It is the third of the Arihant class, after INS Arihant and INS Arighaat."],
  // 29
  ["Defence", "Consider the following statements about India’s Long-Range Anti-Ship Missile (LR-AShM):\nI. It is a hypersonic missile\nII. Its second flight test was held off Odisha in May 2026\nIII. It is made jointly with Russia\nWhich of the statements given above are correct?",
    ["I and III only", "I and II only", "II and III only", "I, II and III"], "B",
    "DRDO is developing it; BrahMos is the joint missile with Russia."],
  // 30
  ["Defence", "Match these Indian missiles with their descriptions.\nList-I:\n   a. Agni-1\n   b. Agni-5\n   c. Pralay\n   d. MPATGM\nList-II:\n   1. Carries several warheads (MIRV)\n   2. Anti-tank missile carried by a soldier\n   3. Short-range ballistic missile of the Agni series\n   4. Tactical ballistic missile for battlefield use",
    ["a-3, b-1, c-4, d-2", "a-2, b-1, c-4, d-3", "a-3, b-1, c-2, d-4", "a-4, b-3, c-1, d-2"], "A",
    "Agni-1 → Short-range ballistic missile of the Agni series; Agni-5 → Carries several warheads (MIRV); Pralay → Tactical ballistic missile for battlefield use; MPATGM → Anti-tank missile carried by a soldier. MPATGM is the Man-Portable Anti-Tank Guided Missile."],
  // 31
  ["Defence", "In January 2026, DRDO ran an engine for more than 12 minutes on the ground. This engine takes oxygen from the air and is meant for hypersonic cruise missiles. What is it?",
    ["Cryogenic engine", "Actively cooled scramjet", "Ion thruster", "Turboprop engine"], "B",
    "A second run in May 2026 lasted 1,200 seconds."],
  // 32
  ["Defence", "Match these joint exercises with their places in 2026.\nList-I:\n   a. Yudh Abhyas\n   b. Veer Guardian\n   c. Nomadic Elephant\n   d. AUSTRAHIND\nList-II:\n   1. Pithoragarh\n   2. Thiruvananthapuram\n   3. Auli and Mahajan\n   4. Jodhpur",
    ["a-4, b-3, c-1, d-2", "a-2, b-4, c-1, d-3", "a-3, b-4, c-1, d-2", "a-4, b-1, c-3, d-2"], "C",
    "Yudh Abhyas → Auli and Mahajan; Veer Guardian → Jodhpur; Nomadic Elephant → Pithoragarh; AUSTRAHIND → Thiruvananthapuram. The partners are the USA, Japan, Mongolia and Australia."],
  // 33
  ["Defence", "Which of the following pairs of exercise and partner country is NOT correctly matched?",
    ["CINBAX – Cambodia", "LAMITIYE – Sri Lanka", "DUSTLIK – Uzbekistan", "More than one of the above"], "B",
    "LAMITIYE is held with Seychelles."],
  // 34
  ["Defence", "Which of the following is true of Exercise PRAGATI, held in May 2026?",
    ["It was a new exercise for armies of the Indian Ocean region", "It was a naval exercise off Visakhapatnam", "It was held at Umroi in Meghalaya", "More than one of the above"], "D",
    "A and C are true. It was an army exercise."],
  // 35
  ["Defence", "Consider these pairs of exercises and the countries where they were held in 2026:\nI. CYCLONE-IV – Egypt\nII. KAZIND – Kazakhstan\nIII. MAITREE-XV – Thailand\nIV. DHARMA GUARDIAN – Japan\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "Dharma Guardian 2026 was held at Chaubattia, Uttarakhand."],
  // 36
  ["Environment", "India’s Ramsar sites rose to 103 on 15 October 2026, when Sukhna Wetland and Sauj Jheel were added. Where are these two?",
    ["Chandigarh and Uttar Pradesh", "Punjab and Bihar", "Haryana and Rajasthan", "Chandigarh and Bihar"], "A",
    "Sukhna is in Chandigarh and Sauj Jheel in Uttar Pradesh.", true],
  // 37
  ["Environment", "Which of the following is true of India’s tiger reserves, as of December 2026?",
    ["There are 58, in 18 States", "The 59th reserve was notified in 2026", "The newest is Madhav in Rajasthan", "More than one of the above"], "A",
    "Madhav, added in March 2025, is in Madhya Pradesh, and there is no 59th yet.", true],
  // 38
  ["Environment", "Arrange these countries by when they first sent cheetahs to India, earliest first:\nI. South Africa\nII. Botswana\nIII. Namibia",
    ["I, III, II", "III, I, II", "III, II, I", "II, III, I"], "B",
    "Namibia 2022, South Africa 2023, Botswana 2026."],
  // 39
  ["Environment", "Which place in Madhya Pradesh became the third home for cheetahs in October 2026?",
    ["Veerangana Durgavati Tiger Reserve", "Pench Tiger Reserve", "Gandhi Sagar Wildlife Sanctuary", "More than one of the above"], "A",
    "Kuno was the first home and Gandhi Sagar the second."],
  // 40
  ["Environment", "According to the India State of Forest Report 2023, which of the following is true?",
    ["Forest and tree cover together is 25.17% of India’s area", "Maharashtra has the largest tree cover", "Madhya Pradesh has the highest share of its area under forest", "More than one of the above"], "D",
    "A and B are true. Madhya Pradesh leads in forest area, not in share."],
  // 41
  ["Polity · Panchayati Raj", "Consider the following statements about National Panchayati Raj Day 2026:\nI. The main event was at Vigyan Bhawan, New Delhi\nII. The theme was “Sashakt Panchayat, Sarvangeen Vikas”\nIII. The day marks the 74th Constitutional Amendment\nWhich of the statements given above are correct?",
    ["I and II only", "I and III only", "II and III only", "I, II and III"], "A",
    "The day marks the 73rd Amendment; the 74th is about towns."],
  // 42
  ["Economy · Infrastructure", "Consider the following statements about the Zojila Tunnel:\nI. The two ends met in June 2026\nII. It will link the Kashmir Valley with Ladakh in all seasons\nIII. It is a little over 13 km long\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "D",
    "All three are correct. It is expected to open in 2028."],
  // 43
  ["International · Treaties", "Which of the following is true of the Indus Waters Treaty?",
    ["In August 2026, a Court of Arbitration ruled that India cannot keep it on hold", "India has kept it on hold since 23 April 2025", "India accepted the ruling of August 2026 and restarted it", "More than one of the above"], "D",
    "India rejects the ruling, so the treaty is still on hold.", true],
  // 44
  ["International · Treaties", "Which of the following is NOT correct about the Indus Waters Treaty of 1960?",
    ["The World Bank helped to bring it about", "It gave the Ravi, Beas and Sutlej to Pakistan", "It was signed at Karachi", "More than one of the above"], "B",
    "These three eastern rivers went to India."],
  // 45
  ["Polity · Languages", "India had 11 classical languages in 2026. Which of the following is NOT one of them?",
    ["Maithili", "Pali", "Assamese", "More than one of the above"], "A",
    "Marathi, Pali, Prakrit, Assamese and Bengali were added in October 2024."],
  // 46
  ["Polity · Judiciary", "Which of the following is true of Justice Surya Kant?",
    ["He is due to retire in February 2027", "He is the 52nd Chief Justice of India", "The retirement age for his post is 62 years", "More than one of the above"], "A",
    "He is the 53rd, and Supreme Court judges retire at 65."],
  // 47
  ["International · Groupings", "India was to take the Vice-Presidency of the Financial Action Task Force (FATF) from July 2026. Which of the following is true of the FATF?",
    ["The G7 set it up in 1989", "Its office is in Paris", "It works against money laundering and terror funding", "More than one of the above"], "D",
    "All three are true."],
  // 48
  ["Economy · Labour", "The central rules for India’s four Labour Codes were notified in May 2026. Which of the following is NOT one of the four codes?",
    ["Industrial Relations Code, 2020", "Code on Wages, 2019", "Code on Gig Workers, 2021", "More than one of the above"], "C",
    "The other two are on Social Security, and on Occupational Safety, Health and Working Conditions."],
  // 49
  ["Polity · Judiciary", "In 2026, the Supreme Court linked trauma care to a fundamental right. Which Article, on the right to life and personal liberty, was involved?",
    ["Article 14", "Article 21", "Article 19", "Article 32"], "B",
    "Article 21 protects life and personal liberty."],
  // 50
  ["Reports & Indices", "Which of the following is true of NFHS-6, released on 29 May 2026?",
    ["The International Institute for Population Sciences, Mumbai, is its nodal agency", "Its fact sheet gives fresh figures on anaemia", "It covered every State and Union Territory", "More than one of the above"], "A",
    "Manipur was left out, and anaemia is not in the fact sheet."],
  // 51
  ["Reports & Indices", "Match these India figures from NFHS-6.\nList-I:\n   a. Total fertility rate\n   b. Children under five who are stunted\n   c. Births in health institutions\n   d. Children under five who are wasted\nList-II:\n   1. 90.6%\n   2. 2.0\n   3. 19.0%\n   4. 29.3%",
    ["a-2, b-1, c-4, d-3", "a-3, b-4, c-1, d-2", "a-2, b-4, c-1, d-3", "a-2, b-1, c-3, d-4"], "C",
    "Total fertility rate → 2.0; Children under five who are stunted → 29.3%; Births in health institutions → 90.6%; Children under five who are wasted → 19.0%. Stunting was 35.5% in NFHS-5."],
  // 52
  ["Reports & Indices", "Which of the following rose in India between NFHS-5 and NFHS-6?",
    ["Stunting among children under five", "Severe wasting among children under five", "Women who are overweight or obese", "More than one of the above"], "C",
    "It rose from 24.0% to 30.7%. The other two fell."],
  // 53
  ["Reports & Indices", "According to NFHS-6, the share of women in India who have ever used the internet rose from ______ to ______.",
    ["33.3%, 64.3%", "20.6%, 58.4%", "41.0%, 60.2%", "78.6%, 89.0%"], "A",
    "20.6% to 58.4% is Bihar’s figure."],
  // 54
  ["Reports & Indices", "In NFHS-6, which State had the highest share of women aged 20–24 who had married before the age of 18?",
    ["Bihar", "Tripura", "West Bengal", "Jharkhand"], "C",
    "West Bengal 36.4%, Bihar 34.6%, Tripura 34.0%."],
  // 55
  ["Reports & Indices", "Consider these pairs of indicators and the State with the highest figure in NFHS-6 (leaving out Union Territories):\nI. Stunting – Meghalaya\nII. Underweight children – Jharkhand\nIII. Wasting – Madhya Pradesh\nIV. Births by caesarean section – Kerala\nHow many of the pairs are correctly matched?",
    ["Only one", "Only two", "Only three", "All four"], "C",
    "Telangana had the most births by surgery, 62.2%."],
  // 56
  ["Economy · Labour", "Which of the following is true of PLFS 2025 (usual status, age 15 and above)?",
    ["Women’s labour force participation was 40.0%", "The unemployment rate was 3.1% for both men and women", "Agriculture’s share of workers rose over 2024", "More than one of the above"], "D",
    "A and B are true. Agriculture’s share fell from 44.8% to 43.0%."],
  // 57
  ["Economy · Labour", "Which of the following is NOT correct about the changes in PLFS from January 2025?",
    ["The survey year now runs from January to December", "NITI Aayog now carries out the survey", "The planned sample was cut to half", "More than one of the above"], "D",
    "The sample rose to about 2.72 lakh households, and the National Statistics Office carries out the survey."],
  // 58
  ["Economy · Labour", "According to PLFS 2025, the share of ______ among all workers rose from 22.4% to 23.6% in one year.",
    ["self-employed workers", "casual labourers", "regular wage or salaried workers", "workers in agriculture"], "C",
    "Self-employed workers fell from 57.5% to 56.2%."],
  // 59
  ["Economy · Labour", "Arrange these groups by unemployment rate in PLFS 2025, highest first:\nI. Urban men\nII. Urban women\nIII. Rural women\nIV. Rural men",
    ["I, II, IV, III", "II, I, IV, III", "II, I, III, IV", "IV, III, II, I"], "B",
    "6.4%, 4.2%, 2.6% and 2.1%."],
  // 60
  ["Economy · Survey", "What growth range did the Economic Survey 2025–26 give for India’s real GDP in 2026–27?",
    ["6.8% to 7.2%", "6.3% to 6.8%", "7.4% to 7.8%", "5.8% to 6.3%"], "A",
    "6.3% to 6.8% was the range in the earlier Survey, for 2025–26."],
  // 61
  ["Economy · Survey", "According to the Economic Survey 2025–26, which of the following is true of India’s exports in 2024–25?",
    ["Services exports were larger than goods exports", "Services exports fell for the first time in a decade", "Total exports reached a record US$825.3 billion", "More than one of the above"], "C",
    "Services were US$387.6 billion of this, and they grew by 13.6%."],
  // 62
  ["Economy · Survey", "Between 2005 and 2024, India’s share of world exports rose in goods from 1% to ______ and in commercial services from 2% to ______.",
    ["4.3%, 1.8%", "2.5%, 5.6%", "1.8%, 4.3%", "1.8%, 3.4%"], "C",
    "India’s share is much larger in services than in goods."],
  // 63
  ["Economy · Survey", "Match these figures from the Economic Survey 2025–26.\nList-I:\n   a. Gross bad loans of banks, September 2025\n   b. Net bad loans of banks, September 2025\n   c. Private consumption as a share of GDP, 2025–26\n   d. Services as a share of GVA\nList-II:\n   1. 0.5%\n   2. 56.4%\n   3. 2.2%\n   4. 61.5%",
    ["a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2", "a-2, b-1, c-4, d-3", "a-4, b-3, c-1, d-2"], "A",
    "Gross bad loans of banks, September 2025 → 2.2%; Net bad loans of banks, September 2025 → 0.5%; Private consumption as a share of GDP, 2025–26 → 61.5%; Services as a share of GVA → 56.4%. Private consumption was at its highest share since 2011–12."],
  // 64
  ["Economy · Banking", "India’s foreign exchange reserves were US$700.87 billion on 18 December 2026. Which was the largest part?",
    ["Foreign currency assets", "Gold", "Special Drawing Rights", "More than one of the above"], "A",
    "Foreign currency assets were US$584.63 billion.", true],
  // 65
  ["Economy · Banking", "Which of the following is NOT correct about the RBI’s monetary policy of December 2026?",
    ["The Monetary Policy Committee has ten members", "Inflation for 2026–27 was projected at 5.3%", "The repo rate was 6%", "More than one of the above"], "A",
    "The Committee has six members."],
  // 66
  ["Economy · Prices", "Which of the following is true of the Wholesale Price Index (WPI)?",
    ["Its base year was changed to 2022–23 in 2026", "The Office of the Economic Adviser, under DPIIT, publishes it", "It is the index used for the RBI’s inflation target", "More than one of the above"], "D",
    "A and B are true. The target uses the Consumer Price Index."],
  // 67
  ["Schemes", "Match these Cabinet decisions of 2026 with the money approved.\nList-I:\n   a. PM-KISAN, 2026–27 to 2030–31\n   b. Mission for Cotton Productivity\n   c. BHAVYA, industrial parks scheme\n   d. GOBARdhan, circular bioenergy scheme\nList-II:\n   1. ₹5,659.22 crore\n   2. ₹23,731 crore\n   3. About ₹3.15 lakh crore\n   4. ₹33,660 crore",
    ["a-3, b-1, c-2, d-4", "a-3, b-1, c-4, d-2", "a-4, b-1, c-3, d-2", "a-4, b-1, c-2, d-3"], "B",
    "PM-KISAN, 2026–27 to 2030–31 → About ₹3.15 lakh crore; Mission for Cotton Productivity → ₹5,659.22 crore; BHAVYA, industrial parks scheme → ₹33,660 crore; GOBARdhan, circular bioenergy scheme → ₹23,731 crore. The full name of BHAVYA is Bharat Audyogik Vikas Yojana."],
  // 68
  ["Schemes", "Which of the following is true of the PM-RAHAT scheme, launched in February 2026?",
    ["It gives cashless treatment of up to ₹1.5 lakh to road accident victims", "The Ministry of Rural Development runs it", "It covers treatment for 30 days", "More than one of the above"], "A",
    "It covers seven days, and the Ministry of Road Transport and Highways runs it."],
  // 69
  ["Schemes", "Which of the following is NOT correct about PM Vishwakarma?",
    ["It gives loans at 12% interest", "It covers 18 traditional trades", "The Ministry of Textiles runs it", "More than one of the above"], "D",
    "Loans are at 5%, and the Ministry of MSME runs it."],
  // 70
  ["Schemes", "In March 2026, the Cabinet approved ₹28,840 crore for a scheme that includes work on 100 airports. Which scheme is it?",
    ["Bharatmala Pariyojana", "Modified UDAN", "Sagarmala", "PM Gati Shakti"], "B",
    "UDAN is about regional air travel."],
  // 71
  ["Schemes", "Phase III of the Green Energy Corridor, approved in September 2026 at ₹1,86,405 crore, is mainly for what?",
    ["Electric trains on new freight routes", "Charging points along expressways", "Power lines to carry renewable energy to users", "Growing trees along national highways"], "C",
    "The corridor links solar and wind areas to the grid."],
  // 72
  ["Schemes", "Which of the following is true of Bharat Taxi?",
    ["The Ministry of Civil Aviation runs it", "It takes no commission from drivers", "It is a cooperative service owned by its drivers", "More than one of the above"], "D",
    "B and C are true. It is linked to the Ministry of Cooperation."],
  // 73
  ["Reports & Indices", "Match these reports with their publishers.\nList-I:\n   a. Global Innovation Index\n   b. Global Gender Gap Index\n   c. World Press Freedom Index\n   d. Environmental Performance Index\nList-II:\n   1. Reporters Without Borders\n   2. Yale and Columbia universities\n   3. World Economic Forum\n   4. WIPO",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-1, d-2", "a-4, b-2, c-1, d-3", "a-4, b-2, c-3, d-1"], "A",
    "Global Innovation Index → WIPO; Global Gender Gap Index → World Economic Forum; World Press Freedom Index → Reporters Without Borders; Environmental Performance Index → Yale and Columbia universities. WIPO is a UN agency based in Geneva."],
  // 74
  ["Reports & Indices", "Match these indices of 2026 with India’s rank.\nList-I:\n   a. Global Innovation Index\n   b. Global Hunger Index\n   c. World Happiness Report\n   d. Global Gender Gap Index\nList-II:\n   1. 131\n   2. 38\n   3. 116\n   4. 100",
    ["a-2, b-3, c-4, d-1", "a-2, b-4, c-3, d-1", "a-1, b-4, c-3, d-2", "a-4, b-1, c-3, d-2"], "B",
    "Global Innovation Index → 38; Global Hunger Index → 100; World Happiness Report → 116; Global Gender Gap Index → 131. The Hunger Index had 122 countries and the Gender Gap Index 145."],
  // 75
  ["Reports & Indices", "In which of these did India’s rank get worse in 2026?",
    ["World Happiness Report", "World Press Freedom Index", "Global Peace Index", "More than one of the above"], "D",
    "Peace went from 115 to 127 and press freedom from 151 to 157. Happiness improved from 118 to 116."],
  // 76
  ["Reports & Indices", "Which of the following is NOT a correct pair of a 2026 index and the country at the top?",
    ["World Press Freedom Index – Finland", "Global Peace Index – Iceland", "Global Innovation Index – Switzerland", "More than one of the above"], "A",
    "Norway was first in press freedom; Finland was first in happiness."],
  // 77
  ["Reports & Indices", "Arrange these countries by their place in the Human Development Report 2026, best first:\nI. Bangladesh\nII. Pakistan\nIII. India\nIV. Nepal",
    ["I, III, IV, II", "III, IV, I, II", "III, I, IV, II", "III, I, II, IV"], "C",
    "India 127, Bangladesh 134, Nepal 144, Pakistan 166."],
  // 78
  ["Space", "Which of the following is true of NASA’s Artemis II mission?",
    ["Its crew landed on the Moon", "It was launched in April 2026 on the Space Launch System rocket", "It carried a Canadian, Jeremy Hansen", "More than one of the above"], "D",
    "B and C are true. The crew flew around the Moon without landing."],
  // 79
  ["Space", "Artemis II went 2,52,756 miles from the Earth, the farthest that people have ever travelled. Whose record of 1970 did it break?",
    ["Apollo 13", "Apollo 8", "Apollo 11", "Apollo 17"], "A",
    "Apollo 13 went about 2,48,655 miles."],
  // 80
  ["Space", "Who among the following was NOT on the crew of Artemis II?",
    ["Reid Wiseman", "Victor Glover", "Butch Wilmore", "Christina Koch"], "C",
    "The fourth member was Jeremy Hansen."],
  // 81
  ["International · Countries", "Identify the country from these clues:\nI. It joined the euro area on 1 January 2026\nII. It won the Eurovision Song Contest for the first time in 2026\nIII. Its capital is Sofia",
    ["Croatia", "Bulgaria", "Austria", "Romania"], "B",
    "Its singer Dara won with the song “Bangaranga”."],
  // 82
  ["Important Days", "Which city hosted the main event of World Environment Day 2026, and had also hosted COP29 in 2024?",
    ["Baku", "Dubai", "Belém", "More than one of the above"], "A",
    "Azerbaijan was the host country, and the focus was climate action."],
  // 83
  ["Important Days", "Match these days of 2026 with their themes.\nList-I:\n   a. World Health Day\n   b. International Day of Yoga\n   c. World Water Day\n   d. World Environment Day\nList-II:\n   1. Water and Gender\n   2. Inspired by Nature. For Climate. For Our Future.\n   3. Together for health. Stand with science.\n   4. Yoga for Healthy Ageing",
    ["a-1, b-4, c-3, d-2", "a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-2, c-4, d-1"], "B",
    "World Health Day → Together for health. Stand with science; International Day of Yoga → Yoga for Healthy Ageing; World Water Day → Water and Gender; World Environment Day → Inspired by Nature. For Climate. For Our Future. The Yoga Day of 2026 was the 12th."],
  // 84
  ["Important Days", "The UN named 2026 as the International Year for several subjects. Which of the following is NOT one of them?",
    ["Rangelands and Pastoralists", "The Woman Farmer", "Millets", "More than one of the above"], "C",
    "The Year of Millets was 2023."],
  // 85
  ["International · Groupings", "Arrange these global AI summits from earliest to latest:\nI. Paris\nII. Bletchley Park\nIII. New Delhi\nIV. Seoul",
    ["II, IV, I, III", "IV, II, I, III", "II, I, IV, III", "II, IV, III, I"], "A",
    "November 2023, May 2024, February 2025, February 2026."],
  // 86
  ["International · Groupings", "Match these events with the hosts named for 2027.\nList-I:\n   a. G20 summit\n   b. BRICS summit\n   c. COP32\n   d. Global AI summit\nList-II:\n   1. Switzerland\n   2. Ethiopia\n   3. United Kingdom\n   4. China",
    ["a-3, b-1, c-2, d-4", "a-2, b-4, c-3, d-1", "a-3, b-4, c-2, d-1", "a-2, b-3, c-4, d-1"], "C",
    "G20 summit → United Kingdom; BRICS summit → China; COP32 → Ethiopia; Global AI summit → Switzerland. The G20 is planned at Manchester, COP32 at Addis Ababa and the AI summit at Geneva."],
  // 87
  ["International · Groupings", "Consider the following statements about Catherine Pollard:\nI. She is to lead the UN as caretaker from 1 January to 28 February 2027\nII. She is the first woman to lead the UN Secretariat\nIII. She was elected Secretary-General for a full five-year term\nWhich of the statements given above are correct?",
    ["I and II only", "II and III only", "I and III only", "I, II and III"], "A",
    "Hers is a short caretaker role.", true],
  // 88
  ["Awards · Nobel", "Match these Nobel Prizes of 2026 with their winners.\nList-I:\n   a. Physics\n   b. Chemistry\n   c. Literature\n   d. Peace\nList-II:\n   1. Anne Carson\n   2. Francis Halzen\n   3. Navi Pillay\n   4. Henri Kagan and Kenso Soai",
    ["a-2, b-4, c-3, d-1", "a-2, b-4, c-1, d-3", "a-1, b-4, c-2, d-3", "a-1, b-4, c-3, d-2"], "B",
    "Physics → Francis Halzen; Chemistry → Henri Kagan and Kenso Soai; Literature → Anne Carson; Peace → Navi Pillay. Halzen’s work is linked to the IceCube observatory."],
  // 89
  ["Awards · Nobel", "The Nobel Prize in Medicine 2026 went to Karl Deisseroth, Peter Hegemann and Georg Nagel. What is their field, in which light is used to control nerve cells?",
    ["Immunotherapy", "Gene silencing by microRNA", "Optogenetics", "Mirror-image chemistry"], "C",
    "It uses light-sensitive proteins."],
  // 90
  ["Awards · Books", "Which of the following is true of the International Booker Prize 2026?",
    ["The winning book was Taiwan Travelogue by Yáng Shuāng-zǐ", "The winner was an Indian writer in Kannada", "Lin King was the translator", "More than one of the above"], "D",
    "A and C are true. Banu Mushtaq, who writes in Kannada, won in 2025."],
  // 91
  ["Awards · Books", "Which of the following pairs of book and writer is NOT correctly matched?",
    ["The End of Everything – M. John Harrison", "Heart Lamp – Banu Mushtaq", "Taiwan Travelogue – Han Kang", "More than one of the above"], "C",
    "Han Kang wrote The Vegetarian."],
  // 92
  ["Awards · Films", "Match these winners of acting Oscars in 2026 with their films.\nList-I:\n   a. Jessie Buckley\n   b. Michael B. Jordan\n   c. Amy Madigan\n   d. Sean Penn\nList-II:\n   1. Weapons\n   2. One Battle After Another\n   3. Hamnet\n   4. Sinners",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-2, c-1, d-4", "a-3, b-2, c-4, d-1"], "A",
    "Jessie Buckley → Hamnet; Michael B. Jordan → Sinners; Amy Madigan → Weapons; Sean Penn → One Battle After Another. The first two won in leading roles, the other two in supporting roles."],
  // 93
  ["Awards · Films", "Which award was given for the first time at the 98th Oscars, held in March 2026?",
    ["Best Cinematography", "Best Casting", "Best International Feature Film", "Best Animated Feature Film"], "B",
    "Cassandra Kulukundis won it for One Battle After Another."],
  // 94
  ["Awards", "Which of the following received the Ramon Magsaysay Award in 2026?",
    ["Tommy Koh", "Bo Kyi", "Runa Khan", "More than one of the above"], "D",
    "All three did."],
  // 95
  ["Awards", "Which of the following is true of the Goldman Environmental Prize 2026?",
    ["The winner for Asia was from Japan", "It is given for the best film on nature", "All six winners were women", "More than one of the above"], "C",
    "Borim Kim of South Korea won for Asia. The prize is for protecting the environment."],
  // 96
  ["Sports", "Which of the following is true of the FIFA World Cup 2026?",
    ["Argentina beat Spain in the final", "Lionel Messi won the Golden Ball", "It was the first with 48 teams and three host countries", "More than one of the above"], "C",
    "Spain won the final, and Rodri won the Golden Ball."],
  // 97
  ["Sports", "Match these awards of the FIFA World Cup 2026 with their winners.\nList-I:\n   a. Golden Ball\n   b. Golden Boot\n   c. Golden Glove\n   d. Best Young Player\nList-II:\n   1. Unai Simón\n   2. Pau Cubarsí\n   3. Rodri\n   4. Kylian Mbappé",
    ["a-3, b-1, c-4, d-2", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-4, b-1, c-3, d-2"], "C",
    "Golden Ball → Rodri; Golden Boot → Kylian Mbappé; Golden Glove → Unai Simón; Best Young Player → Pau Cubarsí. Mbappé scored 10 goals."],
  // 98
  ["Sports", "Consider the following statements about the Men’s T20 World Cup 2026:\nI. India beat New Zealand by 96 runs in the final at Ahmedabad\nII. Sanju Samson was the Player of the Tournament\nIII. India became the first team to win this title twice in a row\nWhich of the statements given above are correct?",
    ["I and II only", "I and III only", "II and III only", "I, II and III"], "D",
    "All three are correct. It was India’s third title."],
  // 99
  ["Awards · Films", "Which film won the Palme d’Or at the Cannes Film Festival in 2026?",
    ["Fjord", "Minotaur", "Anora", "Hamnet"], "A",
    "Minotaur won the Grand Prix."],
  // 100
  ["Reports & Indices", "Which of the following is true of the UNDP’s Human Development Report 2026?",
    ["India’s life expectancy was put at 75.2 years", "India moved into the High group for the first time, with a value of 0.700", "Adults in India had 13 years of schooling on average", "More than one of the above"], "B",
    "Life expectancy was 72.5 years. The adult average for schooling was 7.3 years."],
];

/**
 * Shuffled running order, as question numbers of the original paper (see testData.js).
 * Neighbouring questions differ in both topic and question type.
 */
const ORDER = [
  21, 83, 54, 3, 61, 90, 2, 67, 26, 75, 11, 53, 19, 82, 66, 35, 41, 71, 59, 23,
  57, 99, 50, 87, 58, 96, 32, 42, 38, 7, 91, 14, 92, 62, 69, 27, 51, 72, 16, 81,
  74, 37, 18, 48, 52, 63, 55, 78, 17, 98, 65, 9, 100, 31, 1, 49, 85, 64, 20, 33,
  44, 70, 46, 4, 45, 30, 84, 12, 88, 25, 8, 43, 10, 47, 60, 34, 6, 29, 94, 28,
  89, 73, 80, 56, 40, 24, 77, 5, 36, 86, 79, 97, 15, 76, 93, 13, 39, 95, 22, 68,
];

export const TEST = {
  id: "bpsc72-ca03",
  title: "BPSC 72nd CCE (Pre) · Current Affairs Test 03",
  subtitle: "Current Affairs 2025–26 · 100 questions · 100 marks",
  durationMin: 80,
  keyNote: "Facts are as known on 27 December 2026.",
  questions: ORDER.map((id, i) => {
    const [subject, question, options, ans, explanation, verify] = RAW[id - 1];
    return { id, no: i + 1, subject, question, options, ans, explanation, verify: !!verify };
  }),
};

export default TEST;
