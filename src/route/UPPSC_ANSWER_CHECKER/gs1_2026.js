/**
 * UP PCS Prelims 2026 — GS Paper I: questions and coaching answer keys.
 *
 * QUESTIONS: [questionNo, topic, Drishti IAS answer]
 *  - topic is a short label only. To show the full question, add it to
 *    QUESTION_TEXT below as  { 12: { q: "full question…", o: ["a…","b…","c…","d…"] } }.
 *  - An answer like "BC" means either B or C is accepted (Drishti Q55: "(c) or (b)").
 *
 * COACHING_KEYS: one entry per coaching. Add a coaching by adding an entry with
 * `answers` as a 150-character string (A/B/C/D per question, "-" if not given),
 * or an object { [questionNo]: "A" } (use "BC" for either-or, "X" for dropped).
 */

// prettier-ignore
const QUESTIONS = [
  [1,"Semiconductor devices (Assertion–Reason)","C"],
  [2,"Skill Impact Bond — statements","C"],
  [3,"GYAN framework — statements","D"],
  [4,"Exceptions to equality before law","B"],
  [5,"BRICS 2026 leaders — matching","A"],
  [6,"Vigyan Shri award — pairs","D"],
  [7,"River tributaries — matching","A"],
  [8,"Thermal energy (Assertion–Reason)","B"],
  [9,"Mountain peaks and ranges — matching","D"],
  [10,"State creation years — matching","C"],
  [11,"Blood groups and plasma antibodies","B"],
  [12,"Taluqdars dispossession (Assertion–Reason)","C"],
  [13,"Finance Commission chairpersons","B"],
  [14,"Plans and years — matching","C"],
  [15,"Ozone depletion (Assertion–Reason)","B"],
  [16,"Mediterranean climate (Assertion–Reason)","B"],
  [17,"Allergy (Assertion–Reason)","C"],
  [18,"UPITS-2026 — statements","C"],
  [19,"Rivers and sea outlets — matching","D"],
  [20,"Java Sea ferry (Assertion–Reason)","A"],
  [21,"UP women and youth schemes — statements","A"],
  [22,"MPLADS — statements","D"],
  [23,"Non-constitutional bodies — chronology","B"],
  [24,"PMAY-U 2.0 — statements","D"],
  [25,"Urban Infrastructure Development Fund — statements","A"],
  [26,"EPFO — statements","D"],
  [27,"Ryotwari settlement — statements","D"],
  [28,"Historical monuments — chronology","D"],
  [29,"Centre–State commissions — chronology","D"],
  [30,"Syed Ahmad Khan — statements","B"],
  [31,"Government of India Act 1935 — statements","D"],
  [32,"India–US trade agreement, agricultural safeguards","C"],
  [33,"Japan industrial location (Assertion–Reason)","B"],
  [34,"Crystal defects — matching","B"],
  [35,"Shifting cultivation — examples","A"],
  [36,"State social security schemes — matching","A"],
  [37,"WorldSkills Shanghai 2026 — matching","A"],
  [38,"India's preferential access to US market","A"],
  [39,"Capital cities, south to north","A"],
  [40,"Sunspots — statements","A"],
  [41,"Ganga length by state","D"],
  [42,"Himalayan shape and ranges","C"],
  [43,"River landforms — statements","C"],
  [44,"Temperature decrease with height by layer","C"],
  [45,"UP Gaurav Samman 2026","B"],
  [46,"Centres of endemism and biodiversity","A"],
  [47,"Hunting tribes by state — matching","D"],
  [48,"Drug classes — matching","B"],
  [49,"Turko-Afghan architects (Assertion–Reason)","A"],
  [50,"CapaCITIES programme — statements","C"],
  [51,"Metropolitan Planning Committee — statements","B"],
  [52,"UP World Heritage irrigation structure 2026","A"],
  [53,"Effects of mangrove clearing","C"],
  [54,"Shifting cultivation — incorrect pairs","B"],
  [55,"Shah Jahan — statements","BC"],
  [56,"Tripura Global Pineapple Festival 2026","C"],
  [57,"Constitutional reforms — matching","C"],
  [58,"Forest fire (Assertion–Reason)","C"],
  [59,"48th ASEAN Summit, TAC anniversary","C"],
  [60,"Drafting Committee formation","D"],
  [61,"Polyblend plastic waste in roads","A"],
  [62,"National parks and states — pairs","B"],
  [63,"National MPI — statements","B"],
  [64,"Succession after Bahadur Shah (Assertion–Reason)","B"],
  [65,"Environmental Acts and years — matching","A"],
  [66,"Major ocean currents — statements","B"],
  [67,"Guwahati cricket match record","C"],
  [68,"E-waste — statements","D"],
  [69,"Surha Tal Ramsar site","A"],
  [70,"Aspirational District Programme — statements","A"],
  [71,"DDT insecticide discoverer","A"],
  [72,"Vishwakarma Shram Samman Yojana 2.0","B"],
  [73,"Labour movement in India — statements","D"],
  [74,"Sohagaura copper plate inscription","B"],
  [75,"Poverty reduction — statements","D"],
  [76,"Nari Shakti Vandan Adhiniyam (Assertion–Reason)","D"],
  [77,"SAARC specialised bodies — matching","A"],
  [78,"PM SVANidhi — statements","D"],
  [79,"CAG (Assertion–Reason)","B"],
  [80,"Ganga plain rural population (Assertion–Reason)","B"],
  [81,"BRICS New Delhi Declaration 2026","C"],
  [82,"Mendel dihybrid phenotypic ratios","A"],
  [83,"High-powered Demography Mission — statements","A"],
  [84,"Decibel levels — ordering","D"],
  [85,"Shahuji Maharaj — statements","D"],
  [86,"Project Tiger — statements","A"],
  [87,"Beti Bachao Beti Padhao — statements","D"],
  [88,"Ministry of Panchayati Raj — statements","D"],
  [89,"Diclofenac and vultures","A"],
  [90,"PM MUDRA Yojana — statements","A"],
  [91,"Constitutional schedules — matching","B"],
  [92,"Electronics components — matching","D"],
  [93,"Oceanic trenches — matching","B"],
  [94,"Venezuela relief, Operation Amistad (Assertion–Reason)","B"],
  [95,"Akbar and the Padshahat concept","D"],
  [96,"Queens and dynasties — incorrect match","A"],
  [97,"CITES signing","A"],
  [98,"Global Gender Gap Index 2026","C"],
  [99,"6th World Nomad Games inauguration","A"],
  [100,"India–Africa Forum Summit postponement (Assertion–Reason)","D"],
  [101,"India–UK CETA entry into force (Assertion–Reason)","B"],
  [102,"Muhammad bin Tughlaq — statements","D"],
  [103,"ISRO missions — matching","B"],
  [104,"Constitutional articles — matching","B"],
  [105,"India–Europe trade, 17th–18th c. (Assertion–Reason)","A"],
  [106,"India AI Impact Summit 2026 (Assertion–Reason)","A"],
  [107,"73rd Amendment — incorrect statements","B"],
  [108,"European settlements — chronology","C"],
  [109,"Medieval towns — statements","B"],
  [110,"Four Labour Codes — statements","C"],
  [111,"Alai Darwaza — statements","D"],
  [112,"G20 South Africa summit 2025 initiatives","C"],
  [113,"Election of Vice-President — statements","A"],
  [114,"European traders, 17th c. (Assertion–Reason)","C"],
  [115,"Urban Challenge Fund (Assertion–Reason)","C"],
  [116,"Grounds for removal — matching","C"],
  [117,"SHRUTI offshore patrol vessel shipyard","D"],
  [118,"Region–location pairs","C"],
  [119,"Article 352 emergency proclamation","A"],
  [120,"Electoral reform committees — chronology","D"],
  [121,"Mesolithic paintings — statements","D"],
  [122,"Western Europe winters (Assertion–Reason)","B"],
  [123,"Rajya Sabha seats — matching","D"],
  [124,"Soil cation exchange capacity — statements","B"],
  [125,"High Courts and UT jurisdiction — matching","A"],
  [126,"Ashoka inscriptions and discoverers","B"],
  [127,"World industrial regions — statements","B"],
  [128,"Coastal plains of India — statements","C"],
  [129,"Rashtriya Vayoshree Yojana — statements","A"],
  [130,"Oxidation and reduction — statements","A"],
  [131,"Himalayan passes, west to east","C"],
  [132,"City–river pairs — incorrect pairs","A"],
  [133,"Permanent Settlement — statements","A"],
  [134,"Governor of a state — statements","B"],
  [135,"NCRWC 2002 report — statements","D"],
  [136,"UN Security Council elections 2026","B"],
  [137,"Fundamental Rights, Articles 33 and 34","B"],
  [138,"Khalilur Rahman — statements","B"],
  [139,"Greek impacts on India","A"],
  [140,"Ellora caves, Kailashnath temple","C"],
  [141,"Stand-Up India Scheme — statements","D"],
  [142,"Trees removed from Bengaluru research centres","D"],
  [143,"Scalar quantities","C"],
  [144,"Political history of the Deccan","A"],
  [145,"NFHS-6 total fertility rate — statements","D"],
  [146,"GOBARdhan scheme benefits","A"],
  [147,"Cold winter deserts of Turan","B"],
  [148,"Amalananda Ghosh (Assertion–Reason)","A"],
  [149,"Coromandel Coast cyclones (Assertion–Reason)","B"],
  [150,"Enzymes (Assertion–Reason)","B"],
];

/** Optional full text: { [questionNo]: { q: "question", o: ["a", "b", "c", "d"] } } */
export const QUESTION_TEXT = {};

// StudyIQ answers, Q1–Q150 in groups of 10 ("-" = not given; Q37 and Q67 are marked
// "Not verified" on their page). Spaces are ignored.
const STUDYIQ_ANSWERS =
  "ACDBADADDC BABCBBCCDA BDBDAADDDB DABBAA-BAD DCCCDADBBC " +
  "BACDDBCCDD ABBBAB-DCA ABCBDDADBB CAADDADDAA BDBBBAAAAD " +
  "ACBBAABCBB DCACACCCAD BBDBABBCAA CAABDBBBAC DDCABABABB";

export const COACHING_KEYS = [
  {
    id: "drishti",
    name: "Drishti IAS",
    source:
      "https://www.drishtiias.com/state-pcs/up-pcs-prelims-2026-gs-paper-1-answer-key-solutions",
    answers: Object.fromEntries(QUESTIONS.map(([n, , a]) => [n, a])),
  },
  {
    id: "forumias",
    name: "Forum IAS",
    source: "https://forumias.com/blog/uppsc/wp-content/uploads/2026/12/UPPSC-Pre-exam-2026.pdf",
    // Booklet series HBA.L-1-23; Q1–Q150 in the same order as the questions above.
    answers:
      "CCDBADABDCBCBCBBCCDAADBDADDDDBDDBBAAAAAADCCCBADBBCBACBCCCCCDABBBABCDCAABDBDDADBBCAADDADDAABDBBBAACADBCBBAABCBCDCACBCDCADDBDBABBCAACAABDBBBACDDCADABABB",
  },
  {
    id: "iaspcsfactory",
    name: "IAS PCS Factory",
    source: "https://t.me/iaspcsfactory",
    // From their "Final Answer Key UPPSC 2026" PDF. Q73 is given as "(b/d)": see overrides.
    answers:
      "CCDBADABDC BCBCBBCCDA ADBDADDDDB DDBBAAAAAA DCCCBADBAC " +
      "BACBCCCCCD ABBBABCDCA AB-BDDADBB CAADDADDAA BDBBBAACAD " +
      "BCBBAABCBC DCACBCDCAD DBDBABBCAA CAABDBBBAC DDCADABABB",
    overrides: { 73: "BD" },
  },
  {
    id: "studyiq",
    name: "StudyIQ",
    source: "https://www.studyiq.com/articles/uppcs-answer-key-2026/",
    answers: STUDYIQ_ANSWERS,
  },
];

const normaliseKey = (answers) => {
  if (typeof answers === "string") {
    const out = {};
    answers
      .toUpperCase()
      .replace(/[^ABCDX-]/g, "")
      .split("")
      .forEach((a, i) => {
        if (a !== "-") out[i + 1] = a;
      });
    return out;
  }
  return answers || {};
};

export const GS1_2026 = {
  title: "UP PCS Prelims 2026 — GS Paper I",
  totalMarks: 200,
  negativeFraction: 1 / 3,
  questions: QUESTIONS.map(([n, topic]) => ({
    n,
    topic,
    q: QUESTION_TEXT[n]?.q || "",
    o: QUESTION_TEXT[n]?.o || [],
  })),
  // `overrides` sets single questions after parsing, e.g. { 73: "BD" } for an either-or answer.
  keys: COACHING_KEYS.map((c) => ({
    ...c,
    answers: { ...normaliseKey(c.answers), ...(c.overrides || {}) },
  })),
};
