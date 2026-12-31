/**
 * BPSC 72nd CCE (Pre) — biology practice paper (100 questions).
 * Transcribed from "72nd BPSC prelims 100 expected biology questions.pdf" (29 Dec 2026),
 * including its answer key and explanations.
 *
 * The source paper had a real (E), "None of the above/More than one of the above". It
 * is dropped here so that the test UI adds (E) "Question not attempted"; the ten
 * questions keyed to it (5, 14, 26, 39, 49, 60, 62, 71, 88, 94) were reworded so that
 * one of A to D is right.
 *
 * `verify` marks the questions whose answer rests on 2026 news.
 *
 * Row: [subject, question, options A–D, ans, explanation, verify?]
 */

const RAW = [
  // 1
  ["Health & Vaccines", "India’s nationwide HPV vaccination campaign of 2026 was launched from which place, for whom, and against which disease?",
    ["Jaipur; girls aged 9; breast cancer", "Ajmer; girls aged 14; cervical cancer", "Ajmer; women aged 18 to 45; ovarian cancer", "Patna; boys and girls aged 14; cervical cancer"], "B",
    "Launched on 28 February 2026 for 14-year-old girls.", true],
  // 2
  ["Health & Vaccines", "Consider the following statements about HPV:\n(i) Human papillomavirus is the main cause of cervical cancer.\n(ii) India’s 2026 campaign gives a single dose of the vaccine.\n(iii) The vaccine is a treatment for cervical cancer that has already developed.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "The vaccine prevents infection; it does not treat cancer.", true],
  // 3
  ["Health & Vaccines", "Which description of Qdenga, approved in India in July 2026, is correct?",
    ["India’s first malaria vaccine, made by Serum Institute, given in four doses", "India’s second dengue vaccine, made by Panacea Biotec, given in one dose", "India’s first approved dengue vaccine, made by Takeda, given in two doses three months apart", "India’s first chikungunya vaccine, made by Takeda, given in one dose"], "C",
    "Approved for ages 4 to 60; code name TAK-003.", true],
  // 4
  ["Health & Vaccines", "Which statement about dengue is incorrect?",
    ["It is spread mainly by Aedes aegypti, which bites by day", "The virus has four serotypes", "DengiAll is an Indian vaccine candidate of Panacea Biotec and ICMR", "It is caused by a bacterium and is treated with penicillin"], "D",
    "Dengue is caused by a virus, so antibiotics do not work on it."],
  // 5
  ["Health & Vaccines", "Which two vaccines has WHO recommended against malaria?",
    ["TAK-003 and BCG", "RTS,S/AS01 and R21/Matrix-M", "RTS,S/AS01 and TAK-003", "R21/Matrix-M and BCG"], "B",
    "RTS,S was recommended in 2021 and R21 in 2023; TAK-003 is for dengue."],
  // 6
  ["Health & Vaccines", "Match the vaccine with its developer or maker:\nList-I:\n   a. R21/Matrix-M\n   b. RTS,S (Mosquirix)\n   c. Qdenga\n   d. DengiAll\nList-II:\n   1. GSK\n   2. Panacea Biotec with ICMR\n   3. University of Oxford with Serum Institute of India\n   4. Takeda",
    ["a-3, b-1, c-4, d-2", "a-1, b-3, c-4, d-2", "a-3, b-1, c-2, d-4", "a-3, b-4, c-1, d-2"], "A",
    "R21: Oxford and Serum Institute; RTS,S: GSK."],
  // 7
  ["Health & Vaccines", "The indigenous Td vaccine launched in February 2026 protects against which diseases, and where is it made?",
    ["Typhoid and dengue; Bharat Biotech, Hyderabad", "Tetanus and adult diphtheria; Central Research Institute, Kasauli", "Tetanus and dengue; Serum Institute, Pune", "Tuberculosis and diphtheria; Central Research Institute, Kasauli"], "B",
    "T is for tetanus; the small d is for the adult dose of diphtheria.", true],
  // 8
  ["Health & Vaccines", "Under India’s Universal Immunisation Programme, which vaccine is given only in endemic districts?",
    ["Rotavirus vaccine", "Pneumococcal conjugate vaccine", "Japanese encephalitis vaccine", "Measles-rubella vaccine"], "C",
    "The other three are given across the country."],
  // 9
  ["Health & Vaccines", "Match the vaccine with its type:\nList-I:\n   a. BCG\n   b. Injectable polio vaccine (IPV)\n   c. Tetanus vaccine\n   d. Hepatitis B vaccine\nList-II:\n   1. Toxoid\n   2. Recombinant protein\n   3. Live attenuated bacterium\n   4. Inactivated virus",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2"], "D",
    "A toxoid is an inactivated toxin."],
  // 10
  ["Health & Vaccines", "The correct order in which these vaccines were introduced nationally in India is",
    ["IPV, rotavirus vaccine, pneumococcal conjugate vaccine, HPV vaccine", "Rotavirus vaccine, IPV, HPV vaccine, pneumococcal conjugate vaccine", "IPV, HPV vaccine, rotavirus vaccine, pneumococcal conjugate vaccine", "HPV vaccine, IPV, rotavirus vaccine, pneumococcal conjugate vaccine"], "A",
    "2015, 2016, 2017 and 2026.", true],
  // 11
  ["Health & Vaccines", "Which vaccine is not correctly matched with the disease it prevents?",
    ["Rotavirus vaccine: severe diarrhoea in infants", "Pneumococcal conjugate vaccine: tuberculosis", "Pentavalent vaccine: diphtheria, pertussis, tetanus, hepatitis B and Hib infection", "MR vaccine: measles and rubella"], "B",
    "It prevents pneumococcal pneumonia and meningitis; BCG is for TB."],
  // 12
  ["Health & Vaccines", "Consider the following statements about polio in India:\n(i) The last case of wild polio was reported from Howrah, West Bengal, in January 2011.\n(ii) India was certified polio-free in March 2014.\n(iii) Polio is caused by a bacterium that attacks the lungs.\nWhich are correct?",
    ["(i) and (iii) only", "(ii) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "Polio is caused by a virus that attacks the nervous system."],
  // 13
  ["Health & Vaccines", "Which set is correct for the first successful vaccine and the disease it helped to wipe out?",
    ["Louis Pasteur; chickenpox material; world declared free of smallpox in 1980", "Edward Jenner; cowpox material; world declared free of polio in 1980", "Edward Jenner; horsepox material; world declared free of smallpox in 1947", "Edward Jenner; cowpox material; world declared free of smallpox in 1980"], "D",
    "Jenner used cowpox in 1796."],
  // 14
  ["Health & Vaccines", "Louis Pasteur developed vaccines against which two diseases?",
    ["Rabies and polio", "Polio and tuberculosis", "Anthrax and tuberculosis", "Rabies and anthrax"], "D",
    "Salk and Sabin worked on polio."],
  // 15
  ["Health & Vaccines", "Which set is correct for lymphatic filariasis (hathipaon) in India?",
    ["Wuchereria bancrofti; Culex mosquito; national elimination target 2027", "Wuchereria bancrofti; Anopheles mosquito; national elimination target 2025", "Leishmania donovani; sandfly; national elimination target 2027", "Brugia malayi; housefly; national elimination target 2047"], "A",
    "Kala-azar is the one spread by sandflies."],
  // 16
  ["Health & Vaccines", "Kala-azar is treated as eliminated as a public health problem in India when the yearly cases fall below",
    ["1 per 1,000 people at the state level", "1 per 10,000 people at the block level", "1 per 1 lakh people at the district level", "zero in the whole country"], "B",
    "The unit is the block, not the district or state."],
  // 17
  ["Health & Vaccines", "In 2026, Araria, Madhepura and Supaul were among the first districts of Bihar to clear the Transmission Assessment Survey (TAS). For which disease does this allow mass drug administration to stop?",
    ["Kala-azar", "Malaria", "Lymphatic filariasis", "Japanese encephalitis"], "C",
    "The survey checks whether filariasis is still spreading.", true],
  // 18
  ["Health & Vaccines", "WHO recognised India in 2024 for eliminating trachoma as a public health problem. Trachoma is",
    ["a viral disease of the liver", "a fungal disease of the skin", "a disease of the eye caused by lack of vitamin A", "a bacterial disease of the eye caused by Chlamydia trachomatis"], "D",
    "It can cause blindness if untreated."],
  // 19
  ["Health & Vaccines", "Match the disease with the elimination year that India set as its target:\nList-I:\n   a. Tuberculosis\n   b. Lymphatic filariasis\n   c. Malaria\n   d. Sickle cell disease\nList-II:\n   1. 2047\n   2. 2030\n   3. 2025\n   4. 2027",
    ["a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1", "a-3, b-2, c-4, d-1", "a-2, b-4, c-3, d-1"], "A",
    "The 2025 TB target was not met; malaria is 2030, with zero local cases aimed for by 2027."],
  // 20
  ["Health & Vaccines", "Which statement about tuberculosis is incorrect?",
    ["Robert Koch announced the discovery of its bacterium on 24 March 1882", "BCG given at birth gives reliable, lifelong protection against lung TB in adults", "It spreads mainly through the air", "Resistance to rifampicin makes it harder to treat"], "B",
    "BCG mainly protects young children from severe forms of TB."],
  // 21
  ["Health & Vaccines", "A ‘Ni-kshay Mitra’ under the TB Mukt Bharat Abhiyaan is",
    ["a mobile van that takes chest X-rays", "a new injectable medicine for TB", "a person or organisation that adopts TB patients and gives them nutritional and other support", "a government hospital that treats only drug-resistant TB"], "C",
    "The scheme began in 2022."],
  // 22
  ["Health & Vaccines", "Consider the following statements about leprosy:\n(i) It is also called Hansen’s disease and is caused by Mycobacterium leprae.\n(ii) It mainly affects the skin and peripheral nerves.\n(iii) It is curable with multidrug therapy that includes rifampicin and dapsone.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct."],
  // 23
  ["Health & Vaccines", "Consider the following statements about the Ebola epidemic of 2026:\n(i) It is caused by the Bundibugyo virus.\n(ii) WHO declared it a Public Health Emergency of International Concern in May 2026.\n(iii) The vaccine Ervebo was made and approved against this Bundibugyo virus.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "Ervebo is for the Zaire type of Ebola virus.", true],
  // 24
  ["Health & Vaccines", "The natural host of Nipah virus, one way it can reach people, and the Kerala district that reported a case in June 2026 are",
    ["pigs; mosquito bite; Ernakulam", "fruit bats; fruit or raw date-palm sap contaminated by bats; Kozhikode", "rats; flea bite; Kozhikode", "fruit bats; contaminated drinking water; Wayanad"], "B",
    "Fruit bats of the genus Pteropus carry it.", true],
  // 25
  ["Health & Vaccines", "Lenacapavir, in the news in 2026, is",
    ["a vaccine against HIV given once in a lifetime", "a daily tablet for tuberculosis", "an antiviral medicine injected twice a year to prevent HIV infection", "a monoclonal antibody against dengue"], "C",
    "It is a medicine, not a vaccine.", true],
  // 26
  ["Health & Vaccines", "HIV can spread through which two of these routes?\n(i) Transfusion of infected blood\n(ii) The bite of a mosquito\n(iii) An infected mother to her baby\n(iv) Shaking hands or sharing food",
    ["(i) and (ii)", "(ii) and (iv)", "(i) and (iii)", "(iii) and (iv)"], "C",
    "HIV is not spread by mosquito bites or by everyday contact."],
  // 27
  ["Health & Vaccines", "The virus that causes mpox belongs to the same genus as the virus that caused",
    ["chickenpox", "measles", "rabies", "smallpox"], "D",
    "Both are orthopoxviruses; chickenpox is caused by a herpesvirus."],
  // 28
  ["Health & Vaccines", "Match the disease with its carrier:\nList-I:\n   a. Zika\n   b. Japanese encephalitis\n   c. Plague\n   d. Scrub typhus\nList-II:\n   1. Rat flea\n   2. Larval mite (chigger)\n   3. Aedes mosquito\n   4. Culex mosquito",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2"], "A",
    "Scrub typhus is spread by larval mites, not fleas."],
  // 29
  ["Health & Vaccines", "Studies of the brain illness (AES) seen in children in Muzaffarpur have linked many cases to",
    ["aflatoxin in stored maize, which damages the liver", "toxins such as hypoglycin A in litchi, which can cause a dangerous fall in blood sugar in undernourished children", "arsenic in groundwater, which raises blood sugar", "solanine in green potatoes, which causes paralysis"], "B",
    "The risk is highest in undernourished children who miss the evening meal."],
  // 30
  ["Health & Vaccines", "The Nobel Prizes in Physiology or Medicine for 2025 and 2026 were given for work on, in order,",
    ["mRNA vaccines and microRNA", "optogenetics and regulatory T cells", "immune tolerance through regulatory T cells and optogenetics", "microRNA and hepatitis C virus"], "C",
    "Option B reverses the two years.", true],
  // 31
  ["Human Body", "Which part of the brain controls body temperature, hunger and thirst, and links the nervous system with the pituitary gland?",
    ["Hypothalamus", "Cerebellum", "Medulla oblongata", "Thalamus"], "A",
    "The thalamus is mainly a relay centre."],
  // 32
  ["Human Body", "Match the part of the brain with its main function:\nList-I:\n   a. Cerebrum\n   b. Cerebellum\n   c. Medulla oblongata\n   d. Hypothalamus\nList-II:\n   1. Balance and posture\n   2. Heartbeat and breathing\n   3. Thinking and voluntary action\n   4. Body temperature",
    ["a-1, b-3, c-2, d-4", "a-3, b-1, c-2, d-4", "a-3, b-2, c-1, d-4", "a-3, b-1, c-4, d-2"], "B",
    "The cerebellum is for balance."],
  // 33
  ["Human Body", "Which pair of hormones controls the level of calcium in the blood in opposite ways?",
    ["Insulin raises it and glucagon lowers it", "Calcitonin raises it and parathyroid hormone lowers it", "Parathyroid hormone raises it and calcitonin lowers it", "Thyroxine raises it and adrenaline lowers it"], "C",
    "Option B reverses the two hormones."],
  // 34
  ["Human Body", "The hormone of quick ‘fight or flight’ response, its source and one effect are",
    ["cortisol; adrenal medulla; lowers blood glucose", "adrenaline; adrenal cortex; slows the heart", "thyroxine; thyroid; slows the heart", "adrenaline; adrenal medulla; raises heart rate and blood glucose"], "D",
    "The adrenal cortex makes cortisol."],
  // 35
  ["Human Body", "Consider the following statements:\n(i) Insulin from the beta cells of the pancreas lowers blood glucose.\n(ii) Glucagon from the alpha cells of the pancreas raises blood glucose.\n(iii) Diabetes insipidus is caused by lack of insulin.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "Diabetes insipidus is due to problems with antidiuretic hormone (ADH)."],
  // 36
  ["Human Body", "The correct path of urine in the human body is",
    ["kidney, urethra, urinary bladder, ureter", "kidney, ureter, urinary bladder, urethra", "ureter, kidney, urinary bladder, urethra", "kidney, urinary bladder, ureter, urethra"], "B",
    "The ureter comes before the bladder and the urethra after it."],
  // 37
  ["Human Body", "Which statement about the kidneys is incorrect?",
    ["The nephron is their functional unit", "They help to control the body’s water and salt balance", "They are the main place where urea is made", "They release erythropoietin, which stimulates the making of red blood cells"], "C",
    "Urea is made in the liver and removed by the kidneys."],
  // 38
  ["Human Body", "Consider the following statements about human blood:\n(i) An average adult has about 5 litres of blood.\n(ii) Mature red blood cells have no nucleus.\n(iii) A red blood cell lives for about 120 days.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct."],
  // 39
  ["Human Body", "Which two of these blood vessels carry oxygen-poor blood in an adult?",
    ["Pulmonary artery and vena cava", "Pulmonary vein and aorta", "Pulmonary artery and aorta", "Pulmonary vein and vena cava"], "A",
    "The pulmonary artery is the exception among arteries."],
  // 40
  ["Human Body", "The natural pacemaker of the human heart, and its location, are",
    ["the sinoatrial node, in the wall of the right atrium", "the sinoatrial node, in the wall of the left ventricle", "the atrioventricular valve, in the left atrium", "the bundle of His, in the aorta"], "A",
    "It is also called the SA node."],
  // 41
  ["Human Body", "Match the instrument or test with what it measures:\nList-I:\n   a. ECG\n   b. EEG\n   c. Sphygmomanometer\n   d. Spirometer\nList-II:\n   1. Volume of air breathed\n   2. Blood pressure\n   3. Electrical activity of the brain\n   4. Electrical activity of the heart",
    ["a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1", "a-4, b-3, c-1, d-2", "a-4, b-2, c-3, d-1"], "B",
    "ECG is for the heart and EEG for the brain."],
  // 42
  ["Human Body", "Which statement about digestive enzymes is incorrect?",
    ["Salivary amylase begins the digestion of starch in the mouth", "Trypsin digests proteins in the small intestine", "Pepsin works best in the alkaline medium of the small intestine", "Lipase breaks fats into fatty acids and glycerol"], "C",
    "Pepsin works in the acidic stomach."],
  // 43
  ["Human Body", "Which option correctly describes absorption in the alimentary canal?",
    ["Most nutrients are absorbed in the stomach, and water in the oesophagus", "Most nutrients are absorbed in the large intestine, through villi", "Most nutrients are absorbed in the liver, and water in the gall bladder", "Most nutrients are absorbed through the villi of the small intestine, and much of the remaining water in the large intestine"], "D",
    "Villi greatly increase the surface area."],
  // 44
  ["Human Body", "Match the vitamin with its chemical name:\nList-I:\n   a. Vitamin A\n   b. Vitamin E\n   c. Vitamin B₁₂\n   d. Vitamin C\nList-II:\n   1. Ascorbic acid\n   2. Tocopherol\n   3. Cyanocobalamin\n   4. Retinol",
    ["a-4, b-2, c-3, d-1", "a-2, b-4, c-3, d-1", "a-4, b-3, c-2, d-1", "a-4, b-2, c-1, d-3"], "A",
    "Retinol: A; tocopherol: E."],
  // 45
  ["Human Body", "Which statement about vitamin B₁₂ is incorrect?",
    ["It contains cobalt", "Fresh fruits and green vegetables are its richest natural sources", "Its absorption needs the intrinsic factor made in the stomach", "Its deficiency can cause anaemia and nerve damage"], "B",
    "It comes mainly from animal foods such as milk, eggs and meat."],
  // 46
  ["Human Body", "Which deficiency disease is not correctly matched?",
    ["Neural tube defects in babies: folic acid", "Bleeding gums: vitamin C", "Pellagra: vitamin B₂ (riboflavin)", "Softening of bones in adults (osteomalacia): vitamin D"], "C",
    "Pellagra is due to lack of vitamin B₃ (niacin)."],
  // 47
  ["Human Body", "Consider the following statements about vitamin D:\n(i) It is made in the skin under ultraviolet light.\n(ii) It is changed to its active form in the liver and kidneys.\n(iii) It increases the absorption of calcium from the intestine.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct."],
  // 48
  ["Human Body", "Which option correctly separates kwashiorkor from marasmus?",
    ["Kwashiorkor: mainly lack of protein, with swelling (oedema); marasmus: lack of protein and energy, with severe wasting", "Kwashiorkor: lack of vitamin D, with bent legs; marasmus: lack of iodine, with a swollen neck", "Kwashiorkor: severe wasting without swelling; marasmus: swelling of the feet and belly", "Both are caused only by lack of vitamin A"], "A",
    "Oedema is the key sign of kwashiorkor."],
  // 49
  ["Human Body", "Consider the following statements about roughage (dietary fibre):\n(i) It consists largely of cellulose.\n(ii) It is the body’s main source of energy.\n(iii) It helps to prevent constipation.\n(iv) It is digested by pepsin in the stomach.\nWhich are correct?",
    ["(i) and (ii) only", "(i) and (iii) only", "(ii) and (iv) only", "(i), (iii) and (iv) only"], "B",
    "Humans cannot digest cellulose, so it gives almost no energy."],
  // 50
  ["Human Body", "Match the mineral with its role:\nList-I:\n   a. Iron\n   b. Iodine\n   c. Calcium\n   d. Zinc\nList-II:\n   1. Making thyroxine\n   2. Bones and blood clotting\n   3. Working of many enzymes and wound healing\n   4. Making haemoglobin",
    ["a-1, b-4, c-2, d-3", "a-4, b-1, c-2, d-3", "a-4, b-1, c-3, d-2", "a-4, b-2, c-1, d-3"], "B",
    "Iron: haemoglobin; iodine: thyroxine."],
  // 51
  ["Human Body", "Tendons and ligaments join, in order,",
    ["bone to bone; muscle to bone", "muscle to muscle; bone to cartilage", "muscle to bone; bone to bone", "skin to muscle; muscle to bone"], "C",
    "Option A reverses the two."],
  // 52
  ["Human Body", "Consider the following statements about the human skeleton:\n(i) An adult has 206 bones, which is fewer than a newborn baby has.\n(ii) The femur is the longest bone.\n(iii) The stapes in the ear is the smallest bone.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "Some of a baby’s bones join as it grows."],
  // 53
  ["Human Body", "Which option about eye disorders is correct?",
    ["Cataract: clouding of the lens; glaucoma: damage to the optic nerve, often from raised eye pressure", "Cataract: raised eye pressure; glaucoma: clouding of the lens", "Cataract: loss of cone cells; glaucoma: lack of vitamin A", "Cataract: infection of the cornea; glaucoma: short eyeball"], "A",
    "Option B reverses the two."],
  // 54
  ["Human Body", "In the human ear, hearing and body balance depend, in order, on the",
    ["semicircular canals and cochlea", "cochlea and semicircular canals", "eardrum and Eustachian tube", "pinna and stapes"], "B",
    "Both are in the inner ear."],
  // 55
  ["Human Body", "Consider the following statements about respiration:\n(i) In hard-working muscles, anaerobic respiration produces lactic acid.\n(ii) A rise in blood carbon dioxide increases the rate of breathing.\n(iii) While breathing in, the diaphragm relaxes and moves upwards.\nWhich are correct?",
    ["(i) and (iii) only", "(ii) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "The diaphragm contracts and flattens while breathing in."],
  // 56
  ["Human Body", "Sickle cell disease is caused by",
    ["an extra copy of chromosome 21", "lack of clotting factor VIII", "lack of iron in the diet", "a gene mutation that puts valine in place of glutamic acid in the beta chain of haemoglobin"], "D",
    "One changed amino acid alters the shape of the red cells."],
  // 57
  ["Human Body", "The usual inheritance of haemophilia A and thalassaemia is, in order,",
    ["X-linked recessive and autosomal recessive", "autosomal recessive and X-linked recessive", "Y-linked and autosomal dominant", "X-linked dominant and Y-linked"], "A",
    "Haemophilia is therefore much more common in men."],
  // 58
  ["Human Body", "Match the condition with the chromosomes found:\nList-I:\n   a. Down syndrome\n   b. Klinefelter syndrome\n   c. Turner syndrome\nList-II:\n   1. 47, XXY\n   2. 45, X\n   3. Three copies of chromosome 21",
    ["a-3, b-2, c-1", "a-3, b-1, c-2", "a-1, b-3, c-2", "a-2, b-1, c-3"], "B",
    "Klinefelter: an extra X in males; Turner: one X in females."],
  // 59
  ["Human Body", "In humans, the usual place of fertilisation, the place where the embryo is implanted, and the hormone detected by pregnancy tests are, in order,",
    ["uterus; ovary; oestrogen", "ovary; fallopian tube; progesterone", "fallopian tube; uterus; hCG", "uterus; fallopian tube; prolactin"], "C",
    "hCG is made by the developing placenta."],
  // 60
  ["Human Body", "Which of the following pairs consists only of antibiotics?",
    ["Aspirin and paracetamol", "Streptomycin and aspirin", "Chloramphenicol and paracetamol", "Streptomycin and chloramphenicol"], "D",
    "Aspirin and paracetamol are painkillers."],
  // 61
  ["Plants", "Match the plant group with an example:\nList-I:\n   a. Algae\n   b. Bryophyta\n   c. Pteridophyta\n   d. Gymnosperms\nList-II:\n   1. Pinus\n   2. Funaria (moss)\n   3. Spirogyra\n   4. Dryopteris (fern)",
    ["a-2, b-3, c-4, d-1", "a-3, b-4, c-2, d-1", "a-3, b-2, c-4, d-1", "a-3, b-2, c-1, d-4"], "C",
    "Gymnosperms such as pine have naked seeds."],
  // 62
  ["Plants", "Which two features are typical of monocot plants?",
    ["Parallel leaf veins and seeds with two cotyledons", "Fibrous roots and vascular bundles arranged in a ring in the stem", "Parallel leaf veins and a fibrous root system", "Seeds with two cotyledons and vascular bundles arranged in a ring in the stem"], "C",
    "Two cotyledons and ringed vascular bundles are dicot features."],
  // 63
  ["Plants", "Growth in the length and in the girth of a stem is mainly due to, in order,",
    ["apical meristem and lateral meristem (cambium)", "lateral meristem (cambium) and apical meristem", "xylem and phloem", "epidermis and pith"], "A",
    "The cambium adds girth."],
  // 64
  ["Plants", "Which plant is not correctly matched with its habitat type?",
    ["Lotus: hydrophyte", "Cactus: xerophyte", "Salicornia: halophyte", "Sundari (mangrove): xerophyte of hot deserts"], "D",
    "Sundari grows in salty, waterlogged soil."],
  // 65
  ["Plants", "Which edible plant part is not correctly matched?",
    ["Carrot: root", "Potato: root", "Onion: fleshy leaf bases", "Cauliflower: flower head (inflorescence)"], "B",
    "Potato is an underground stem (tuber) with buds, or ‘eyes’."],
  // 66
  ["Plants", "Which option correctly matches the plant with its type of photosynthesis?",
    ["Maize: C₃; wheat: C₄; cactus: CAM", "Maize: CAM; wheat: C₃; cactus: C₄", "Maize: C₄; wheat: C₃; cactus: CAM", "Maize: C₄; wheat: CAM; cactus: C₃"], "C",
    "CAM plants open their stomata at night."],
  // 67
  ["Plants", "At the light compensation point of a leaf",
    ["photosynthesis stops completely", "respiration stops completely", "the leaf gives out the largest amount of oxygen", "the rate of photosynthesis equals the rate of respiration, so there is no net gas exchange"], "D",
    "It happens in dim light, such as early morning."],
  // 68
  ["Plants", "Match the plant movement with its stimulus or cause:\nList-I:\n   a. Bending of a shoot towards a window\n   b. Downward growth of roots\n   c. Coiling of a pea tendril\n   d. Folding of Mimosa leaves\nList-II:\n   1. Quick loss of turgor on being touched\n   2. Gravity\n   3. Growth response to contact with a support\n   4. Light",
    ["a-4, b-2, c-3, d-1", "a-2, b-4, c-3, d-1", "a-4, b-2, c-1, d-3", "a-4, b-3, c-2, d-1"], "A",
    "Mimosa folds through water loss, not growth."],
  // 69
  ["Plants", "The usual agents of pollination in Vallisneria, maize and Salvia are, in order,",
    ["wind, water and bees", "water, wind and bees", "bees, wind and water", "water, bees and wind"], "B",
    "Vallisneria is a water plant."],
  // 70
  ["Plants", "In the double fertilisation of flowering plants, the zygote and the endosperm nucleus are usually, in order,",
    ["haploid and diploid", "triploid and diploid", "diploid and triploid", "diploid and haploid"], "C",
    "One male gamete joins two polar nuclei to give 3n."],
  // 71
  ["Plants", "Which two of the following are needed for most seeds to germinate?",
    ["Water and oxygen", "Water and soil", "Oxygen and chemical fertiliser", "Soil and chemical fertiliser"], "A",
    "Seeds can sprout on wet cotton, without soil or fertiliser."],
  // 72
  ["Plants", "Match the plant disease with the type of organism that causes it:\nList-I:\n   a. Late blight of potato\n   b. Rust of wheat\n   c. Citrus canker\n   d. Tobacco mosaic\nList-II:\n   1. Bacterium\n   2. Virus\n   3. True fungus\n   4. Water mould (oomycete)",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-2, d-1", "a-4, b-1, c-3, d-2", "a-4, b-3, c-1, d-2"], "D",
    "Phytophthora infestans looks like a fungus but is an oomycete."],
  // 73
  ["Plants", "Which spice is not correctly matched with the plant part used?",
    ["Saffron: petals", "Cinnamon: bark", "Coriander seed: dried fruit", "Asafoetida: resin from the root"], "A",
    "Saffron is the dried stigma of Crocus sativus."],
  // 74
  ["Plants", "Mithila Makhana, which has a GI tag, is",
    ["the fried root of the lotus, Nelumbo nucifera", "the popped seed of the water plant Euryale ferox", "the dried fruit of water chestnut, Trapa", "the popped grain of a wild rice"], "B",
    "Makhana is also called fox nut."],
  // 75
  ["Plants", "Which statement about bacteria in the nitrogen cycle is correct?",
    ["Nitrosomonas changes nitrate into nitrogen gas", "Rhizobium lives free in the soil and does not need a host to fix nitrogen in root nodules", "Nitrosomonas changes ammonia into nitrite, and Nitrobacter changes nitrite into nitrate", "Nitrobacter fixes nitrogen from the air"], "C",
    "Together, these two steps are called nitrification."],
  // 76
  ["Plants", "Match the medicinal plant with the main use of its drug:\nList-I:\n   a. Sarpagandha (Rauvolfia)\n   b. Sadabahar (Catharanthus)\n   c. Foxglove (Digitalis)\n   d. Opium poppy\nList-II:\n   1. Cancers such as leukaemia\n   2. High blood pressure\n   3. Heart failure\n   4. Severe pain",
    ["a-1, b-2, c-3, d-4", "a-2, b-1, c-4, d-3", "a-3, b-1, c-2, d-4", "a-2, b-1, c-3, d-4"], "D",
    "Reserpine, vincristine, digoxin and morphine."],
  // 77
  ["Cells & Genetics", "Match the discovery or idea with the scientist:\nList-I:\n   a. Named the ‘cell’ after seeing cork\n   b. First saw living single cells\n   c. Described the nucleus\n   d. Stated that all cells come from existing cells\nList-II:\n   1. Robert Brown\n   2. Rudolf Virchow\n   3. Robert Hooke\n   4. Antonie van Leeuwenhoek",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-1, b-4, c-3, d-2"], "A",
    "Hooke saw only the walls of dead cork cells."],
  // 78
  ["Cells & Genetics", "Which organelle is not correctly matched with its function?",
    ["Mitochondrion: makes most of the cell’s ATP", "Ribosome: packs and sends out proteins and lipids", "Lysosome: digests worn-out parts and foreign matter", "Rough endoplasmic reticulum: carries ribosomes and helps to make proteins"], "B",
    "Packing is done by the Golgi body; ribosomes make proteins."],
  // 79
  ["Cells & Genetics", "Consider the following statements about bacteria:\n(i) They have no nuclear membrane.\n(ii) They have 70S ribosomes.\n(iii) They divide by binary fission and not by mitosis.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct."],
  // 80
  ["Cells & Genetics", "A human cell with 46 chromosomes divides once by mitosis, and another completes meiosis. The results are, in order,",
    ["4 cells with 46 and 2 cells with 23 chromosomes each", "2 cells with 23 and 4 cells with 46 chromosomes each", "2 cells with 46 and 4 cells with 23 chromosomes each", "2 cells with 46 and 2 cells with 23 chromosomes each"], "C",
    "Meiosis halves the chromosome number."],
  // 81
  ["Cells & Genetics", "Which statement about movement across a cell membrane is correct?",
    ["Active transport moves substances against a concentration gradient and uses ATP", "Osmosis moves solute from low to high concentration using ATP", "Simple diffusion needs carrier proteins and ATP", "Active transport moves substances down a concentration gradient without energy"], "A",
    "Osmosis is the passive movement of water."],
  // 82
  ["Cells & Genetics", "In a double-stranded DNA molecule, 30 per cent of the bases are adenine. The share of guanine is",
    ["30 per cent", "20 per cent", "40 per cent", "70 per cent"], "B",
    "A = T = 30 per cent, so G = C = 20 per cent."],
  // 83
  ["Cells & Genetics", "DNA was first isolated by one scientist, and its double-helix model was proposed later by others. The names and years are",
    ["Gregor Mendel (1865); Watson and Crick (1953)", "Rosalind Franklin (1869); Hershey and Chase (1952)", "Friedrich Miescher (1869); Watson and Crick (1953)", "Friedrich Miescher (1953); Watson and Crick (1869)"], "C",
    "Franklin’s X-ray images helped in building the model."],
  // 84
  ["Cells & Genetics", "When two hybrid tall pea plants (Tt) are crossed, the phenotype ratio and the genotype ratio in the offspring are, in order,",
    ["1:2:1 and 3:1", "9:3:3:1 and 3:1", "1:1 and 1:1", "3:1 and 1:2:1"], "D",
    "Three tall to one dwarf; one TT, two Tt and one tt."],
  // 85
  ["Cells & Genetics", "One parent has blood group AB and the other has group O. Their children can have",
    ["only group A or group B", "only group AB or group O", "any of the four groups", "only group AB"], "A",
    "The AB parent gives A or B, and the O parent gives neither."],
  // 86
  ["Cells & Genetics", "Which set is correct for DNA fingerprinting?",
    ["Developed by Kary Mullis; based on identical DNA in all humans", "Developed byAlec Jeffreys; based on differences (polymorphism) in repeated DNA sequences", "Developed byAlec Jeffreys; based on the ridges of the fingers", "Developed by Frederick Sanger; based on blood groups"], "B",
    "Lalji Singh pioneered it in India."],
  // 87
  ["Cells & Genetics", "The gene-editing tool CRISPR-Cas9 comes from",
    ["a defence system of plants against fungi; Nobel Prize in Medicine, 2018", "a human enzyme that joins RNA; Nobel Prize in Chemistry, 2020", "a defence system of bacteria against viruses; Nobel Prize in Chemistry, 2020", "a virus that attacks bacteria; Nobel Prize in Physics, 2020"], "C",
    "The prize went to Emmanuelle Charpentier and Jennifer Doudna."],
  // 88
  ["Cells & Genetics", "Which two genome-edited rice varieties did India announce in May 2025?",
    ["Golden Rice and IR8", "DRR Dhan 100 (Kamala) and Pusa DST Rice 1", "DRR Dhan 100 (Kamala) and Golden Rice", "Pusa DST Rice 1 and IR8"], "B",
    "Golden Rice is genetically modified, not one of these."],
  // 89
  ["Cells & Genetics", "Which option about genetically modified crops is correct?",
    ["Bt cotton: gene from a virus, for extra protein; Golden Rice: extra iron", "Bt cotton: gene from a fungus, against drought; Golden Rice: insect resistance", "Bt cotton: gene from Rhizobium, to fix nitrogen; Golden Rice: extra vitamin C", "Bt cotton: gene from Bacillus thuringiensis, against bollworms; Golden Rice: extra beta-carotene"], "D",
    "The body turns beta-carotene into vitamin A."],
  // 90
  ["Cells & Genetics", "Dolly, born in 1996, was famous as the first",
    ["mammal cloned from an adult body cell, by a team that included Ian Wilmut", "sheep born by in-vitro fertilisation, by Robert Edwards", "animal with an edited genome, by Jennifer Doudna", "mammal cloned from an embryo, in the United States"], "A",
    "The cell came from the udder of an adult sheep."],
  // 91
  ["Microbes & Environment", "Which microbe is not correctly matched with its product or use?",
    ["Lactobacillus: turning milk into curd", "Saccharomyces (yeast): streptomycin", "Penicillium: penicillin", "Rhizobium: biofertiliser for pulses"], "B",
    "Yeast makes alcohol; Streptomyces gives streptomycin."],
  // 92
  ["Microbes & Environment", "The secondary treatment of sewage uses microbes mainly to",
    ["remove stones and sand by settling", "raise the biochemical oxygen demand (BOD)", "lower the biochemical oxygen demand (BOD) by breaking down organic matter", "remove salt from the water"], "C",
    "A high BOD means more organic pollution."],
  // 93
  ["Microbes & Environment", "Match the practice with the animal reared:\nList-I:\n   a. Vermiculture\n   b. Apiculture\n   c. Sericulture\n   d. Pisciculture\nList-II:\n   1. Silkworm\n   2. Fish\n   3. Earthworm\n   4. Honeybee",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2"], "D",
    "Vermiculture is the rearing of worms."],
  // 94
  ["Microbes & Environment", "Which of the following pairs consists only of mammals?",
    ["Penguin and bat", "Shark and Gangetic dolphin", "Bat and Gangetic dolphin", "Penguin and shark"], "C",
    "A penguin is a bird and a shark is a fish."],
  // 95
  ["Microbes & Environment", "Match the animal with its phylum:\nList-I:\n   a. Earthworm\n   b. Cockroach\n   c. Starfish\n   d. Octopus\nList-II:\n   1. Mollusca\n   2. Annelida\n   3. Echinodermata\n   4. Arthropoda",
    ["a-2, b-4, c-3, d-1", "a-4, b-2, c-3, d-1", "a-2, b-4, c-1, d-3", "a-2, b-3, c-4, d-1"], "A",
    "The segmented body of the earthworm is typical of annelids."],
  // 96
  ["Microbes & Environment", "In the food chain grass → deer → tiger, the grass has 10,000 J of energy. By the 10 per cent law, the energy reaching the tiger is about",
    ["1,000 J", "100 J", "10 J", "9,000 J"], "B",
    "10,000 J → 1,000 J in the deer → 100 J in the tiger."],
  // 97
  ["Microbes & Environment", "The sharp fall in India’s vulture numbers since the 1990s was mainly due to",
    ["DDT, which made their eggs thicker", "bird flu spread by poultry", "diclofenac in the carcasses of treated cattle, which caused kidney failure", "lead from petrol, which made them blind"], "C",
    "India banned the veterinary use of diclofenac in 2006."],
  // 98
  ["Microbes & Environment", "Which set is correct for the protective ozone layer?",
    ["Troposphere; damaged by methane; Kyoto Protocol, 1997", "Stratosphere; damaged by carbon dioxide; Paris Agreement, 2015", "Mesosphere; damaged by CFCs; Montreal Protocol, 1987", "Stratosphere; damaged by CFCs; Montreal Protocol, 1987"], "D",
    "The trap in option C is the layer of the atmosphere."],
  // 99
  ["Microbes & Environment", "Consider the following statements about the Gangetic dolphin:\n(i) It is almost blind and finds its way by echolocation.\n(ii) A sanctuary for it lies on the Ganga in Bhagalpur district.\n(iii) It breathes through gills.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "It is a mammal and comes up to breathe air."],
  // 100
  ["Microbes & Environment", "In Oparin’s idea of the origin of life, the early atmosphere",
    ["was rich in free oxygen and ozone", "had nitrogen and oxygen in the same share as today", "had gases such as methane, ammonia, hydrogen and water vapour, but no free oxygen", "had only helium and argon"], "C",
    "Free oxygen came later, from photosynthesis."],
];

export const TEST = {
  id: "bpsc72-bio01",
  title: "BPSC 72nd CCE (Pre) · Biology Test",
  subtitle: "Biology · 100 expected questions · 100 marks",
  durationMin: 80,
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
