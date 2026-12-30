/**
 * BPSC 72nd CCE (Pre) — biology practice paper 02 (100 questions).
 * Written from ten "Edu Teria" handwritten class-note PDFs (Dec 2026), 7 to 14 questions
 * per PDF. The questions, key and explanations are self-prepared.
 *
 * Each question has four options, so the test UI adds (E) "Question not attempted".
 *
 * Where the notes differ from standard textbooks, the key follows the textbooks and
 * the explanation says so ("Note: ...").
 *
 * Row: [subject, question, options A–D, ans, explanation]
 */
import { AR, TWO, S3A, S3B, S3C, HM3, HM4, arQ, stQ, HOWMANY, matchQ } from "../BPSC_TEST/testData";

const HOWMANY_PAIRS = "How many of the pairs given above are correctly matched?";

const RAW = [
  // ---- Cell structure ----
  // 1
  ["Cell Structure", "The fluid mosaic model of the plasma membrane was proposed in 1972 by",
    ["Schleiden and Schwann", "Watson and Crick", "Singer and Nicolson", "Robert Hooke and Leeuwenhoek"], "C",
    "In this model, proteins are embedded in a flexible phospholipid bilayer. Schleiden and Schwann gave the cell theory; Watson and Crick, the DNA double helix (1953)."],
  // 2
  ["Cell Structure", stQ("Consider the following statements about prokaryotic cells:",
    ["Their DNA lies in a region called the nucleoid, without a nuclear membrane.", "They contain 80S ribosomes in the cytoplasm.", "They may carry extra-chromosomal circular DNA called plasmids."]),
    S3B, "C",
    "Prokaryotes have 70S ribosomes; 80S ribosomes are found in the cytoplasm of eukaryotic cells."],
  // 3
  ["Cell Structure", matchQ("Match List-I (Organelle) with List-II (Popular name):",
    [["Mitochondria", "Suicidal bags"], ["Lysosomes", "Protein factories"], ["Ribosomes", "Traffic police of the cell"], ["Golgi apparatus", "Powerhouse of the cell"]]),
    ["a-4, b-1, c-2, d-3", "a-4, b-2, c-1, d-3", "a-3, b-1, c-2, d-4", "a-1, b-4, c-3, d-2"], "A",
    "Mitochondria make ATP, lysosomes hold digestive enzymes, ribosomes make proteins, and the Golgi apparatus packs and dispatches material."],
  // 4
  ["Cell Structure", "The cell wall of most bacteria is made mainly of",
    ["Cellulose", "Chitin", "Suberin", "Peptidoglycan"], "D",
    "Peptidoglycan is made of sugar chains linked by short peptides. Cellulose is the main material of plant cell walls and chitin of fungal cell walls."],
  // 5
  ["Cell Structure", arQ("Mitochondria are called semi-autonomous organelles.", "Mitochondria have their own circular DNA and 70S ribosomes."),
    AR, "A",
    "With their own DNA (37 genes in humans) and ribosomes, mitochondria can make some of their own proteins, but they still depend on the nucleus for most."],
  // 6
  ["Cell Structure", "Lipid and steroid synthesis and detoxification are mainly functions of the",
    ["Rough endoplasmic reticulum", "Smooth endoplasmic reticulum", "Lysosome", "Nucleolus"], "B",
    "The smooth ER has no ribosomes on its surface. The rough ER carries ribosomes and works in protein synthesis and folding."],
  // 7
  ["Cell Structure", "With reference to the Golgi apparatus, which statement is correct?",
    ["Its cis face is the shipping face and its trans face the receiving face", "It is the main site of ATP production", "Its cis face is the receiving face and its trans face the shipping face", "It is bounded by a double membrane and has its own DNA"], "C",
    "Material from the ER enters at the cis face, is modified, and leaves in vesicles from the trans face. It was described by Camillo Golgi in 1898."],
  // 8
  ["Cell Structure", stQ("Consider the following statements about lysosomes:",
    ["They are bounded by a single membrane.", "Their enzymes work best in an acidic medium.", "They take part in autophagy, the recycling of worn-out cell parts."], HOWMANY),
    HM3, "C",
    "All three are correct. Lysosomes contain hydrolytic enzymes that digest waste, worn-out organelles and invading microbes."],
  // 9
  ["Cell Structure", "The term ‘protoplasm’, called the physical basis of life, refers to",
    ["The cell wall and the cell membrane together", "The cytoplasm and the nucleus together", "The cytoplasm without the organelles", "The fluid inside the vacuole"], "B",
    "Protoplasm = cytoplasm + nucleus."],

  // ---- Nucleus & DNA ----
  // 10
  ["Nucleus & DNA", "The membrane that surrounds the central vacuole of a plant cell is called the",
    ["Tonoplast", "Plasmalemma", "Leucoplast", "Pericardium"], "A",
    "The large central vacuole stores water, ions and waste and maintains turgor pressure."],
  // 11
  ["Nucleus & DNA", "Which pair is correctly matched?",
    ["Largest organelle of a plant cell: nucleus", "Largest organelle of an animal cell: Golgi apparatus", "Site of rRNA synthesis: centrosome", "Largest organelle of a plant cell: vacuole"], "D",
    "The vacuole is the largest organelle of a mature plant cell and the nucleus of an animal cell. rRNA is made in the nucleolus."],
  // 12
  ["Nucleus & DNA", stQ("Consider the following statements about the centrosome:",
    ["It helps form the spindle fibres during cell division.", "It typically contains two centrioles at right angles to each other.", "It is a regular feature of the cells of higher plants."]),
    S3B, "A",
    "The centrosome is present in animal cells and absent in the cells of higher plants. Each centriole is made of nine triplets of microtubules."],
  // 13
  ["Nucleus & DNA", "A nucleotide differs from a nucleoside in having, in addition,",
    ["A pentose sugar", "A phosphate group", "A nitrogenous base", "An amino acid"], "B",
    "Nucleoside = sugar + nitrogenous base. Nucleotide = sugar + base + phosphate group."],
  // 14
  ["Nucleus & DNA", "Which of the following are purines?",
    ["Cytosine and thymine", "Adenine and thymine", "Adenine and guanine", "Guanine and cytosine"], "C",
    "Purines (A, G) have a double ring; pyrimidines (C, T and, in RNA, U) have a single ring."],
  // 15
  ["Nucleus & DNA", "In a DNA double helix, the number of hydrogen bonds between A–T and between C–G is, in order,",
    ["3 and 2", "2 and 2", "3 and 3", "2 and 3"], "D",
    "Adenine and thymine are joined by two hydrogen bonds, cytosine and guanine by three, so DNA rich in C–G is harder to separate."],
  // 16
  ["Nucleus & DNA", "Chromatin is composed mainly of",
    ["RNA and lipids", "DNA and histone proteins", "DNA and cellulose", "Tubulin and actin"], "B",
    "During cell division, chromatin coils and condenses into visible chromosomes."],
  // 17
  ["Nucleus & DNA", matchQ("Match List-I (Polymer or structure) with List-II (Building unit):",
    [["Protein", "Nucleotide"], ["Cellulose", "Amino acid"], ["DNA", "Tubulin"], ["Microtubule", "Glucose"]]),
    ["a-2, b-1, c-4, d-3", "a-4, b-2, c-1, d-3", "a-2, b-4, c-1, d-3", "a-3, b-4, c-1, d-2"], "C",
    "Microtubules are made of tubulin and microfilaments of actin; both are parts of the cytoskeleton."],
  // 18
  ["Nucleus & DNA", stQ("Consider the following statements:",
    ["The two strands of a DNA molecule run in opposite (anti-parallel) directions.", "A normal human body cell has 23 pairs of chromosomes."]),
    TWO, "C",
    "Both are correct. One strand runs 5′ to 3′ and the other 3′ to 5′. The 23 pairs make 46 chromosomes, with about 20,000 protein-coding genes."],
  // 19
  ["Nucleus & DNA", "Which feature is found in a typical plant cell but not in an animal cell?",
    ["Plasma membrane", "Mitochondria", "Ribosomes", "Cell wall"], "D",
    "Plant cells also have chloroplasts and a large central vacuole. The other three are common to both."],

  // ---- RNA & protein synthesis ----
  // 20
  ["RNA & Protein Synthesis", "RNA differs from DNA in having",
    ["Deoxyribose sugar and thymine", "Ribose sugar and uracil", "Ribose sugar and thymine", "Deoxyribose sugar and uracil"], "B",
    "RNA is usually single-stranded, with ribose in place of deoxyribose and uracil in place of thymine."],
  // 21
  ["RNA & Protein Synthesis", "The formation of RNA on a DNA template is called",
    ["Replication", "Translation", "Transcription", "Transpiration"], "C",
    "Central dogma: DNA to DNA is replication, DNA to RNA is transcription, and RNA to protein is translation."],
  // 22
  ["RNA & Protein Synthesis", "Of the 64 possible triplet codons, how many code for amino acids and how many are stop codons, in order?",
    ["60 and 4", "20 and 44", "63 and 1", "61 and 3"], "D",
    "Four bases taken three at a time give 4³ = 64 codons. Three are stop codons, leaving 61 for the 20 amino acids."],
  // 23
  ["RNA & Protein Synthesis", "Which of the following is not a stop codon?",
    ["AUG", "UAA", "UAG", "UGA"], "A",
    "AUG is the usual start codon and codes for methionine."],
  // 24
  ["RNA & Protein Synthesis", arQ("The genetic code uses triplets of bases rather than pairs of bases.", "Pairs of the four bases would give only 16 combinations, too few for 20 amino acids."),
    AR, "A",
    "4² = 16 is less than 20, while 4³ = 64 is more than enough, which is why most amino acids have more than one codon."],
  // 25
  ["RNA & Protein Synthesis", stQ("Consider the following statements about types of RNA:",
    ["tRNA is the smallest of the three main types of RNA.", "rRNA catalyses the formation of peptide bonds.", "tRNA carries the triplet codons that decide the order of amino acids."]),
    S3B, "A",
    "The codons are on mRNA; tRNA carries the anticodon. An RNA that acts as an enzyme, like rRNA here, is called a ribozyme."],
  // 26
  ["RNA & Protein Synthesis", "If a stretch of the DNA template strand reads T-A-C, the mRNA codon formed from it will be",
    ["ATG", "UAC", "AUG", "GUA"], "C",
    "T pairs with A, A with U (RNA has no thymine), and C with G. AUG codes for methionine."],

  // ---- Plastids & photosynthesis ----
  // 27
  ["Plastids & Photosynthesis", stQ("70S ribosomes are found in which of the following?",
    ["Bacterial cells", "Mitochondria", "Chloroplasts"], "Select the correct answer:"),
    S3A, "D",
    "All three. This is one of the pieces of evidence that mitochondria and chloroplasts came from bacteria-like ancestors."],
  // 28
  ["Plastids & Photosynthesis", matchQ("Match List-I (Plastid) with List-II (Main role):",
    [["Amyloplast", "Stores oils and fats"], ["Elaioplast", "Gives colour to fruits and flowers"], ["Aleuroplast", "Stores starch"], ["Chromoplast", "Stores protein"]]),
    ["a-1, b-3, c-4, d-2", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2", "a-4, b-1, c-3, d-2"], "B",
    "The first three are colourless leucoplasts that store reserve food."],
  // 29
  ["Plastids & Photosynthesis", "In chloroplasts, the light reaction and the Calvin cycle take place, in order, in the",
    ["Stroma and thylakoid membranes", "Outer membrane and stroma", "Thylakoid membranes and stroma", "Matrix and cristae"], "C",
    "Chlorophyll is in the thylakoid membranes of the grana; the enzymes that fix CO₂ are in the fluid stroma."],
  // 30
  ["Plastids & Photosynthesis", "The oxygen released during photosynthesis comes from",
    ["Carbon dioxide", "Water", "Glucose", "Chlorophyll"], "B",
    "Water is split by light (photolysis) at Photosystem II, releasing oxygen."],
  // 31
  ["Plastids & Photosynthesis", stQ("Consider the following pairs (Pigment – Colour or fact):",
    ["Chlorophyll a – main photosynthetic pigment", "Lycopene – red colour of ripe tomatoes", "Carotene – precursor of vitamin A", "Xanthophyll – blue"], HOWMANY_PAIRS),
    HM4, "C",
    "Xanthophyll is yellow; the other three pairs are correct."],
  // 32
  ["Plastids & Photosynthesis", "Which plant pigment is water-soluble and is stored in the cell vacuole, not in plastids?",
    ["Carotene", "Chlorophyll b", "Lycopene", "Anthocyanin"], "D",
    "Anthocyanin gives red, purple or blue colours to many flowers and fruits."],
  // 33
  ["Plastids & Photosynthesis", arQ("The Calvin cycle can go on for long periods even when the light reaction has stopped.", "The Calvin cycle uses the ATP and NADPH formed in the light reaction."),
    AR, "D",
    "It is called the ‘dark reaction’ because it does not use light directly, but it soon stops without fresh ATP and NADPH from the light reaction."],

  // ---- Flowers & fruits ----
  // 34
  ["Flowers & Fruits", matchQ("Match List-I (Type of pollination) with List-II (Agent):",
    [["Anemophily", "Bats"], ["Entomophily", "Wind"], ["Ornithophily", "Insects"], ["Chiropterophily", "Birds"]]),
    ["a-2, b-3, c-4, d-1", "a-3, b-2, c-4, d-1", "a-2, b-3, c-1, d-4", "a-2, b-4, c-3, d-1"], "A",
    "Hydrophily is pollination by water."],
  // 35
  ["Flowers & Fruits", "Transfer of pollen from a flower to another flower on the same plant is called",
    ["Autogamy", "Xenogamy", "Geitonogamy", "Syngamy"], "C",
    "It needs an outside agent like cross-pollination, but is genetically self-pollination. Xenogamy is between different plants of the same species."],
  // 36
  ["Flowers & Fruits", "In the double fertilisation of flowering plants, triple fusion is the fusion of one male gamete with",
    ["The egg cell", "Another male gamete and the egg cell", "The ovary wall", "Two polar nuclei"], "D",
    "It forms the primary endosperm nucleus (3n), which grows into the endosperm. Fusion with the egg (syngamy) forms the zygote (2n)."],
  // 37
  ["Flowers & Fruits", "After fertilisation, the ovule and the ovary develop, in order, into the",
    ["Fruit and seed", "Seed and fruit", "Embryo and endosperm", "Pericarp and seed"], "B",
    "The ovary wall becomes the pericarp (fruit wall) and the zygote becomes the embryo."],
  // 38
  ["Flowers & Fruits", "Which of the following is a false fruit?",
    ["Mango", "Tomato", "Apple", "Pea"], "C",
    "The fleshy part of an apple develops from the thalamus, not only from the ovary. Pear, strawberry and cashew apple are also false fruits."],
  // 39
  ["Flowers & Fruits", stQ("Consider the following pairs (Fruit – Edible part):",
    ["Mango – mesocarp", "Coconut – endosperm", "Litchi – aril", "Apple – seed coat"], HOWMANY_PAIRS),
    HM4, "C",
    "The edible part of an apple is the thalamus. The other three pairs are correct."],
  // 40
  ["Flowers & Fruits", "Pineapple, jackfruit and mulberry are examples of",
    ["Simple fruits", "Aggregate fruits", "Dry fruits", "Multiple (composite) fruits"], "D",
    "A multiple fruit forms from a whole inflorescence. An aggregate fruit, such as custard apple, forms from many free carpels of one flower."],

  // ---- Nutrition ----
  // 41
  ["Nutrition", matchQ("Match List-I (Association) with List-II (Example):",
    [["Mutualism", "Penicillium and bacteria"], ["Commensalism", "Cuscuta on a host plant"], ["Parasitism", "Rhizobium and a legume"], ["Amensalism", "Orchid on a tree"]]),
    ["a-3, b-2, c-4, d-1", "a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1", "a-1, b-4, c-2, d-3"], "B",
    "Mutualism is +/+, commensalism +/0, parasitism +/− and amensalism −/0."],
  // 42
  ["Nutrition", "Insectivorous plants such as the pitcher plant and sundew trap insects mainly to obtain",
    ["Water", "Carbon", "Nitrogen", "Oxygen"], "C",
    "They grow in soils poor in nitrogen. They are green and make their own sugar by photosynthesis."],
  // 43
  ["Nutrition", "Organisms that digest food outside the body and then absorb it, as many fungi do, are called",
    ["Saprophytic", "Holozoic", "Autotrophic", "Sanguivorous"], "A",
    "Saprophytes release enzymes on dead organic matter. Holozoic organisms take in food and digest it inside the body."],
  // 44
  ["Nutrition", "Which disaccharide is not correctly matched with its component sugars?",
    ["Sucrose: glucose and fructose", "Maltose: glucose and glucose", "Lactose: glucose and galactose", "Sucrose: glucose and galactose"], "D",
    "Glucose and galactose make lactose, the sugar of milk. Sucrose is glucose + fructose."],
  // 45
  ["Nutrition", "Which polysaccharide is known as ‘animal starch’?",
    ["Cellulose", "Glycogen", "Chitin", "Peptidoglycan"], "B",
    "Glycogen is a highly branched polymer of glucose, stored mainly in the liver and muscles."],
  // 46
  ["Nutrition", stQ("Consider the following statements:",
    ["A probiotic is a food component that feeds the useful bacteria of the gut.", "A synbiotic is a combination of a probiotic and a prebiotic."]),
    TWO, "B",
    "Statement 1 describes a prebiotic. Probiotics are the live useful microbes themselves, as in curd."],
  // 47
  ["Nutrition", "Which two amino acids contain sulphur?",
    ["Glycine and alanine", "Tyrosine and tryptophan", "Arginine and histidine", "Methionine and cysteine"], "D",
    "Glycine is the simplest amino acid. Note: the notes list cysteine as essential; textbooks usually class it as non-essential or conditionally essential."],
  // 48
  ["Nutrition", "The amino acids from which melatonin and thyroxine are formed are, in order,",
    ["Tryptophan and tyrosine", "Tyrosine and tryptophan", "Glycine and tyrosine", "Tryptophan and glycine"], "A",
    "Tyrosine is also the starting material for adrenaline."],
  // 49
  ["Nutrition", matchQ("Match List-I (Protein) with List-II (Where it is found):",
    [["Keratin", "Milk"], ["Casein", "Muscles"], ["Albumin", "Hair and nails"], ["Myosin", "Egg white and blood plasma"]]),
    ["a-3, b-1, c-2, d-4", "a-1, b-3, c-4, d-2", "a-3, b-1, c-4, d-2", "a-4, b-1, c-3, d-2"], "C",
    "Actin and myosin together make muscles contract."],
  // 50
  ["Nutrition", stQ("Consider the following statements about dietary fibre:",
    ["Soluble fibre, as in oats, helps control blood sugar.", "Insoluble fibre adds bulk to stool and helps prevent constipation.", "Fibre is the body’s main source of energy."]),
    S3B, "A",
    "Humans cannot digest cellulose, so roughage gives almost no energy. Digestible carbohydrates are the main energy source."],

  // ---- Digestive system ----
  // 51
  ["Digestive System", "The hardest substance in the human body is",
    ["Dentine", "Cementum", "Femur bone", "Tooth enamel"], "D",
    "Enamel is about 95 per cent mineral, mostly calcium phosphate crystals. It covers the crown of the tooth."],
  // 52
  ["Digestive System", "The dental formula of one side of each jaw (incisor, canine, premolar, molar) in human milk teeth is",
    ["2, 1, 2, 3", "2, 1, 0, 2", "2, 1, 2, 0", "2, 0, 2, 1"], "B",
    "A child has 20 milk teeth, with no premolars. Adults have 2, 1, 2, 3, or 32 teeth. Note: the formula printed in the notes labels the two molars as premolars."],
  // 53
  ["Digestive System", "Which is the largest salivary gland in humans?",
    ["Parotid", "Sublingual", "Submandibular", "Gastric gland"], "A",
    "There are three pairs of major salivary glands. The parotid glands lie near the ears and swell in mumps."],
  // 54
  ["Digestive System", matchQ("Match List-I (Enzyme) with List-II (Food it acts on):",
    [["Ptyalin", "Milk protein"], ["Pepsin", "Starch"], ["Lipase", "Protein"], ["Rennin", "Fat"]]),
    ["a-3, b-2, c-4, d-1", "a-2, b-3, c-1, d-4", "a-2, b-3, c-4, d-1", "a-2, b-4, c-3, d-1"], "C",
    "Ptyalin (salivary amylase) turns starch into maltose. Rennin curdles the casein of milk in infants."],
  // 55
  ["Digestive System", "Hydrochloric acid and pepsinogen in the stomach are secreted, in order, by",
    ["Chief cells and parietal cells", "Parietal (oxyntic) cells and chief cells", "Goblet cells and chief cells", "Parietal cells and goblet cells"], "B",
    "Hydrochloric acid also kills microbes and changes inactive pepsinogen into active pepsin. Mucus protects the stomach wall."],
  // 56
  ["Digestive System", stQ("Consider the following statements about bile:",
    ["It is made in the gall bladder and stored in the liver.", "Bile salts emulsify fats.", "Bilirubin comes from the breakdown of red blood cells."]),
    S3B, "B",
    "Bile is made in the liver and stored in the gall bladder. A build-up of bilirubin in the blood causes jaundice."],
  // 57
  ["Digestive System", "The correct order of the parts of the small intestine, starting from the stomach, is",
    ["Jejunum, duodenum, ileum", "Duodenum, ileum, jejunum", "Ileum, jejunum, duodenum", "Duodenum, jejunum, ileum"], "D",
    "The C-shaped duodenum, about 25 cm long, receives bile and pancreatic juice. The ileum is the longest part."],
  // 58
  ["Digestive System", "The finger-like projections of the small intestine that increase the area for absorbing food are called",
    ["Villi", "Alveoli", "Cilia", "Nephrons"], "A",
    "Most absorbed nutrients go first to the liver through the hepatic portal vein; fats enter the lymph."],
  // 59
  ["Digestive System", "The human appendix is attached to the",
    ["Duodenum", "Rectum", "Caecum", "Stomach"], "C",
    "The caecum is the first part of the large intestine. It is well developed in many grazing animals, where it helps digest cellulose."],
  // 60
  ["Digestive System", "Which sequence gives the correct order of the steps of nutrition in humans?",
    ["Ingestion, absorption, digestion, assimilation, egestion", "Ingestion, digestion, absorption, assimilation, egestion", "Digestion, ingestion, assimilation, absorption, egestion", "Ingestion, digestion, assimilation, absorption, egestion"], "B",
    "Assimilation is the use of absorbed nutrients by cells; egestion is the removal of undigested waste."],

  // ---- Circulatory system ----
  // 61
  ["Circulatory System", stQ("Consider the following pairs (Animal – Type of circulation):",
    ["Cockroach – open", "Earthworm – closed", "Fish – double"], HOWMANY_PAIRS),
    HM3, "B",
    "Fish have single circulation: blood passes through the heart once in each round (heart, gills, body, heart). The first two pairs are correct."],
  // 62
  ["Circulatory System", "In an adult human, blood rich in oxygen returns from the lungs to the heart through the",
    ["Pulmonary veins, into the left atrium", "Pulmonary artery, into the right ventricle", "Vena cava, into the right atrium", "Aorta, into the left ventricle"], "A",
    "In adults, the pulmonary veins are the only veins that carry oxygen-rich blood."],
  // 63
  ["Circulatory System", "The mitral (bicuspid) valve lies between the",
    ["Right atrium and right ventricle", "Left ventricle and aorta", "Left atrium and left ventricle", "Right ventricle and pulmonary artery"], "C",
    "The tricuspid valve is on the right side. Semilunar valves guard the openings of the aorta and pulmonary artery."],
  // 64
  ["Circulatory System", "The ‘lubb’ and ‘dubb’ heart sounds are caused, in order, by the closing of the",
    ["Semilunar valves; tricuspid and bicuspid valves", "Aortic valve; pulmonary valve", "Tricuspid valve; bicuspid valve", "Tricuspid and bicuspid valves; semilunar valves"], "D",
    "Lubb comes at the start of ventricular contraction and dubb at its end."],
  // 65
  ["Circulatory System", "The correct path of the electrical impulse in the human heart is",
    ["AV node, SA node, Purkinje fibres, bundle of His", "SA node, AV node, bundle of His, Purkinje fibres", "SA node, bundle of His, AV node, Purkinje fibres", "Bundle of His, SA node, AV node, Purkinje fibres"], "B",
    "The impulse spreads over the atria first and then, after a short delay at the AV node, over the ventricles."],
  // 66
  ["Circulatory System", matchQ("Match List-I (Animal) with List-II (Number of heart chambers):",
    [["Fish", "Four"], ["Frog", "Three, with a partly divided ventricle"], ["Lizard", "Two"], ["Crocodile", "Three"]]),
    ["a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1", "a-3, b-2, c-4, d-1", "a-3, b-4, c-1, d-2"], "A",
    "Most reptiles have an incompletely divided ventricle; crocodiles are the exception, with four full chambers like birds and mammals."],
  // 67
  ["Circulatory System", "Compared with arteries, veins usually have",
    ["Thicker walls and a narrower lumen", "Thicker walls and no valves", "Thinner walls, a wider lumen and valves", "Thinner walls, a narrower lumen and no valves"], "C",
    "Blood in veins is under low pressure, so valves prevent backflow. Arteries have thick muscular walls to bear high pressure."],
  // 68
  ["Circulatory System", "The normal blood pressure of 120/80 mmHg in an adult means that",
    ["120 is the pressure when the ventricles relax", "120 is the systolic and 80 the diastolic pressure", "80 is the systolic and 120 the diastolic pressure", "120 is the pressure in arteries and 80 that in veins"], "B",
    "Systolic pressure is reached when the ventricles contract; diastolic is the lowest pressure, when they relax."],
  // 69
  ["Circulatory System", "The exchange of oxygen, nutrients and wastes between blood and body cells takes place through the walls of",
    ["Arteries", "Veins", "The aorta", "Capillaries"], "D",
    "Capillary walls are only one cell thick."],
  // 70
  ["Circulatory System", arQ("The wall of the left ventricle is thicker than that of the right ventricle.", "The left ventricle pumps blood to the whole body, while the right ventricle pumps it only to the lungs."),
    AR, "A",
    "The left ventricle must work against the higher pressure of the systemic circulation."],

  // ---- Blood ----
  // 71
  ["Blood", "Blood is classed as which type of tissue, and what is its normal pH range in humans?",
    ["Epithelial tissue; 6.35 to 6.45", "Connective tissue; 7.35 to 7.45", "Muscular tissue; 7.35 to 7.45", "Connective tissue; 8.35 to 8.45"], "B",
    "Blood is a fluid connective tissue and is slightly alkaline. Plasma makes up about 55 per cent of it."],
  // 72
  ["Blood", matchQ("Match List-I (Blood cell) with List-II (Feature):",
    [["Neutrophil", "Releases histamine and heparin"], ["Basophil", "Largest white blood cell"], ["Eosinophil", "Most numerous white blood cell"], ["Monocyte", "Acts against parasitic worms"]]),
    ["a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2", "a-2, b-1, c-4, d-3", "a-1, b-3, c-4, d-2"], "A",
    "Neutrophils form about 50–70 per cent of white blood cells. Neutrophils, basophils and eosinophils are granulocytes."],
  // 73
  ["Blood", "The normal life span of human red blood cells and platelets is about, in order,",
    ["10 days and 120 days", "120 days and 60 days", "30 days and 10 days", "120 days and 7–10 days"], "D",
    "Old red blood cells are destroyed mainly in the spleen, called the ‘graveyard of RBCs’."],
  // 74
  ["Blood", "During blood clotting, thrombin converts",
    ["Prothrombin into fibrinogen", "Fibrin into fibrinogen", "Fibrinogen into fibrin", "Haemoglobin into bilirubin"], "C",
    "Thrombin itself is formed from prothrombin with the help of thromboplastin and calcium ions. Fibrin threads trap blood cells to form the clot."],
  // 75
  ["Blood", "Vitamin K is needed for normal blood clotting because it",
    ["Helps the liver make prothrombin and some other clotting factors", "Dissolves the fibrin network", "Is carried by platelets as histamine", "Changes red blood cells into platelets"], "A",
    "Lack of vitamin K leads to delayed clotting. Note: the notes show vitamin K at the fibrinogen-to-fibrin step; its actual role is in making clotting factors in the liver."],
  // 76
  ["Blood", "A person with blood group B can safely receive red blood cells, as far as the ABO system is concerned, from",
    ["B and AB", "A and O", "All groups", "B and O"], "D",
    "Group B plasma has anti-A antibodies, so A and AB cells are attacked. O cells have neither A nor B antigen."],
  // 77
  ["Blood", "Erythroblastosis fetalis may occur when",
    ["The mother is Rh-positive and the foetus is Rh-negative", "The mother is Rh-negative and the foetus is Rh-positive", "Both the mother and the foetus are Rh-negative", "Both parents are Rh-negative"], "B",
    "The mother usually becomes sensitised at the first delivery, so later Rh-positive babies are at risk. Anti-D injection prevents it."],
  // 78
  ["Blood", "A father has genotype IᴬIᴼ (group A) and the mother IᴮIᴼ (group B). The chance that a child has blood group O is",
    ["0 per cent", "50 per cent", "25 per cent", "75 per cent"], "C",
    "The four equally likely results are AB, A, B and O, so each has a 25 per cent chance."],
  // 79
  ["Blood", stQ("Consider the following statements about lymph:",
    ["It is formed from blood plasma and normally has no red blood cells.", "It flows in both directions, to and from the heart.", "It helps carry fats absorbed in the intestine."]),
    S3C, "B",
    "Lymph flows in one direction only, towards the heart. Fats enter it as chylomicrons."],
  // 80
  ["Blood", "The largest lymphatic organ of the human body is the",
    ["Thymus", "Tonsil", "Spleen", "Liver"], "C",
    "The spleen filters blood and stores some of it, so it is also called the ‘blood bank’ of the body. T-lymphocytes mature in the thymus. The liver is the largest gland, not a lymphatic organ."],

  // ---- Immunity ----
  // 81
  ["Immunity", matchQ("Match List-I (Type of immunity) with List-II (Example):",
    [["Natural active", "Tetanus immunoglobulin injection"], ["Artificial active", "Recovery from an infection"], ["Natural passive", "Polio vaccination"], ["Artificial passive", "Antibodies from mother to baby"]]),
    ["a-2, b-4, c-3, d-1", "a-2, b-3, c-4, d-1", "a-3, b-2, c-4, d-1", "a-2, b-3, c-1, d-4"], "B",
    "In active immunity the body makes its own antibodies and memory cells; in passive immunity it receives ready-made antibodies and no memory develops."],
  // 82
  ["Immunity", "Which antibody class crosses the placenta and gives protection to the foetus?",
    ["IgG", "IgM", "IgA", "IgE"], "A",
    "IgG is also the most abundant antibody in blood, about 75–80 per cent."],
  // 83
  ["Immunity", "The largest antibody, a pentamer, which is also the first to be produced in a primary immune response, is",
    ["IgG", "IgD", "IgE", "IgM"], "D",
    "IgG dominates the faster and stronger secondary response."],
  // 84
  ["Immunity", stQ("Consider the following statements:",
    ["IgA is found in saliva, tears and breast milk.", "IgE is linked with allergic reactions and defence against parasites."]),
    TWO, "C",
    "Both are correct. IgA protects mucosal surfaces; IgE triggers the release of histamine from mast cells."],
  // 85
  ["Immunity", "Which of the following belongs to the third line of defence of the body?",
    ["Skin and mucus", "B-cells and T-cells", "Fever and inflammation", "Stomach acid"], "B",
    "The third line is adaptive: it is specific and has memory. Skin, mucus and acid form the first line; inflammation, fever and phagocytes the second."],
  // 86
  ["Immunity", "The enzyme in tears and saliva that destroys the cell walls of bacteria is",
    ["Lipase", "Trypsin", "Lysozyme", "Lactase"], "C",
    "Lysozyme breaks down peptidoglycan and is a part of the first line of defence."],
  // 87
  ["Immunity", matchQ("Match List-I (Cell) with List-II (Role):",
    [["Plasma cell", "Prevents excessive immune responses"], ["Helper T-cell", "Destroys virus-infected cells directly"], ["Cytotoxic T-cell", "Produces large amounts of antibodies"], ["Regulatory T-cell", "Coordinates immune responses by signalling"]]),
    ["a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1", "a-3, b-4, c-1, d-2", "a-2, b-4, c-3, d-1"], "A",
    "Plasma cells are differentiated B-cells. Helper T-cells also help B-cells to make antibodies."],
  // 88
  ["Immunity", "Proteins released by virus-infected cells that help neighbouring cells enter an antiviral state are called",
    ["Histamines", "Opsonins", "Immunoglobulins", "Interferons"], "D",
    "Interferons belong to the innate, second line of defence."],
  // 89
  ["Immunity", "The ‘membrane attack complex’, which makes holes in microbes, is formed by the",
    ["Regulatory T-cells", "Mast cells", "Complement system", "Normal microbiota"], "C",
    "The complement system is a set of plasma proteins. It also marks microbes for phagocytes, which is called opsonisation."],
  // 90
  ["Immunity", arQ("After a deep bite by a suspected rabid dog, rabies immunoglobulin is given along with the vaccine.", "Immunoglobulin gives ready-made antibodies that act at once, while the vaccine takes time to produce immunity."),
    AR, "A",
    "Immunoglobulin gives quick but short-lived passive immunity; the vaccine gives active immunity with memory."],

  // ---- Respiration & excretion ----
  // 91
  ["Respiration & Excretion", "Most of the carbon dioxide in human blood is carried as",
    ["Bicarbonate ions", "Carbaminohaemoglobin", "Gas dissolved in plasma", "Carboxyhaemoglobin"], "A",
    "About 70 per cent is carried as bicarbonate, about 23 per cent bound to haemoglobin and about 7 per cent dissolved. Carboxyhaemoglobin is formed with carbon monoxide."],
  // 92
  ["Respiration & Excretion", "Which lung volume is not correctly matched with its approximate value in an adult?",
    ["Tidal volume: 500 mL", "Inspiratory reserve volume: 3,000 mL", "Expiratory reserve volume: 1,100 mL", "Residual volume: 4,600 mL"], "D",
    "Residual volume, the air left after the fullest breath out, is about 1,200 mL. About 4,600 mL is the vital capacity (500 + 3,000 + 1,100)."],
  // 93
  ["Respiration & Excretion", matchQ("Match List-I (Animal) with List-II (Excretory structure):",
    [["Flatworms", "Malpighian tubules"], ["Earthworm", "Contractile vacuole"], ["Insects", "Flame cells"], ["Amoeba", "Nephridia"]]),
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-3, b-1, c-4, d-2"], "C",
    "The contractile vacuole of Amoeba mainly removes extra water. Vertebrates have kidneys."],
  // 94
  ["Respiration & Excretion", stQ("Consider the following statements about urine formation in humans:",
    ["The glomerular filtration rate is about 125 mL per minute.", "About 99 per cent of the filtrate is reabsorbed.", "The descending limb of the loop of Henle is permeable to water."]),
    S3A, "D",
    "All three are correct. About 180 litres of filtrate form each day, but only 1–1.5 litres leave as urine. The ascending limb is almost impermeable to water and lets salts out."],
  // 95
  ["Respiration & Excretion", "During normal inhalation, the diaphragm",
    ["Relaxes and moves up, and the pressure in the lungs rises", "Contracts and flattens, and the pressure in the lungs falls", "Contracts and moves up, and the chest volume falls", "Relaxes and flattens, and the chest volume rises"], "B",
    "The chest volume rises, the pressure in the lungs falls below that of the atmosphere, and air rushes in."],
  // 96
  ["Respiration & Excretion", "Carbon monoxide is poisonous mainly because it",
    ["Dissolves the walls of the alveoli", "Turns bicarbonate into carbonic acid", "Destroys the diaphragm muscle", "Binds haemoglobin far more strongly than oxygen does"], "D",
    "Its affinity for haemoglobin is about 200–250 times that of oxygen. It forms stable carboxyhaemoglobin."],
  // 97
  ["Respiration & Excretion", stQ("Consider the following statements:",
    ["Aerobic respiration of one glucose molecule yields far more ATP than anaerobic respiration.", "Glycolysis takes place in the mitochondria."]),
    TWO, "A",
    "The traditional figures are 36–38 ATP against 2 ATP. Glycolysis takes place in the cytoplasm; the Krebs cycle and electron transport take place in the mitochondria."],
  // 98
  ["Respiration & Excretion", "The flap that stops food from entering the windpipe during swallowing is the",
    ["Larynx", "Epiglottis", "Pharynx", "Uvula"], "B",
    "The pharynx is a common passage for food and air. The larynx is the voice box."],
  // 99
  ["Respiration & Excretion", "Which group of animals is not correctly matched with its main nitrogenous waste?",
    ["Birds: uric acid", "Mammals: urea", "Most bony fishes: uric acid", "Spiders: guanine"], "C",
    "Most bony fishes are ammonotelic. Ammonia is the most toxic waste and needs the most water; uric acid is the least toxic and needs the least."],
  // 100
  ["Respiration & Excretion", "The Malpighian (renal) corpuscle of a nephron consists of the",
    ["Glomerulus and Bowman’s capsule", "Loop of Henle and collecting duct", "Proximal and distal convoluted tubules", "Renal artery and renal vein"], "A",
    "Blood is filtered here under pressure (ultrafiltration)."],
];

export const TEST = {
  id: "bpsc72-bio02",
  title: "BPSC 72nd CCE (Pre) · Biology Test 02",
  subtitle: "Biology · Cell to human physiology · 100 questions · 100 marks",
  durationMin: 80,
  keyText: "Questions, answers and explanations are self-prepared from class notes, not official. Where the notes differ from standard textbooks, the key follows the textbooks and the explanation says so.",
  questions: RAW.map(([subject, question, options, ans, explanation], i) => ({
    id: i + 1,
    subject,
    question,
    options,
    ans,
    explanation,
    verify: false,
  })),
};

export default TEST;
