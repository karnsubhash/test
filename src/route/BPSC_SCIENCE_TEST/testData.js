/**
 * BPSC 72nd CCE (Pre) — science practice paper (100 questions).
 * Transcribed from "72nd BPSC prelims 100 expected science questions.pdf" (27 Dec 2026),
 * including its answer key and explanations.
 *
 * Unlike the other tests, (E) is a real answer choice in this paper, so each question
 * has five options and the test UI adds "Question not attempted" as (F).
 *
 * `verify` marks the two questions that rest on 2026 news (Q99 and Q100).
 *
 * Row: [subject, question, options A–D, ans, explanation, verify?]
 */

const E = "None of the above/More than one of the above";
const AR = [
  "Both are true and the Reason explains the Assertion",
  "Both are true but the Reason does not explain the Assertion",
  "The Assertion is true but the Reason is false",
  "The Assertion is false but the Reason is true",
];

const RAW = [
  // 1
  ["Physics", "Two resistors in parallel have a total resistance of 1.2 kΩ. One of them is 2.0 kΩ. The other resistor, and the total current drawn from a 6 V battery, are",
    ["0.8 kΩ and 5 mA", "3.0 kΩ and 5 mA", "3.0 kΩ and 7.2 mA", "3.2 kΩ and 2 mA"], "B",
    "1/1.2 – 1/2.0 = 1/3.0, so 3.0 kΩ; current = 6 V ÷ 1.2 kΩ = 5 mA."],
  // 2
  ["Physics", "Consider the following statements:\n(i) Doubling the length of a wire of the same material and area doubles its resistance.\n(ii) On heating, the resistance of a metal rises but that of a semiconductor falls.\n(iii) Stretching a wire to twice its length at constant volume doubles its resistance.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "Stretching to twice the length also halves the area, so resistance becomes 4 times."],
  // 3
  ["Physics", "A 1500 W geyser runs for 2 hours a day for 30 days. The energy used, in commercial units and in joules, is",
    ["45 units and 1.62 × 10⁸ J", "90 units and 3.24 × 10⁶ J", "90 units and 3.24 × 10⁸ J", "180 units and 6.48 × 10⁸ J"], "C",
    "1.5 kW × 60 h = 90 kWh; 90 × 3.6 × 10⁶ = 3.24 × 10⁸ J."],
  // 4
  ["Physics", "A bulb rated 100 W, 220 V is connected to a 110 V supply. If its resistance stays constant, its power and current become",
    ["100 W, with the current doubled", "50 W, with the current halved", "25 W, with the current one-fourth", "25 W, with the current halved"], "D",
    "P = V²/R, so half the voltage gives one-fourth the power; I = V/R halves."],
  // 5
  ["Physics", "Match List I with List II:\nList-I:\n   a. Voltmeter\n   b. Ammeter\n   c. Galvanometer\n   d. Potentiometer\nList-II:\n   1. Detects very small currents\n   2. Compares emf without drawing current at balance\n   3. Connected in parallel to measure potential difference\n   4. Connected in series to measure current",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-2, d-1", "a-3, b-1, c-4, d-2", "a-2, b-4, c-1, d-3"], "A",
    "A voltmeter goes in parallel and an ammeter in series."],
  // 6
  ["Physics", "Consider the following statements about household circuits:\n(i) A fuse has a low melting point and works on the heating effect of current.\n(ii) A fuse is connected in series with the live wire.\n(iii) In a short circuit, resistance becomes very high and the current falls.\nWhich are correct?",
    ["(ii) and (iii) only", "(i) and (ii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "B",
    "In a short circuit, resistance falls sharply and the current becomes very high."],
  // 7
  ["Physics", "Which of the following is/are correct about semiconductors?",
    ["A pure semiconductor behaves as an insulator at absolute zero", "The resistance of a pure semiconductor falls on heating", "Doping silicon with phosphorus gives a p-type semiconductor", "In a pure semiconductor, holes greatly outnumber electrons"], "E",
    "A and B are both correct; phosphorus gives n-type, and a pure semiconductor has equal holes and electrons."],
  // 8
  ["Physics", "In an AC circuit, both the frequency of the supply and the capacitance of the capacitor are doubled. The capacitive reactance becomes",
    ["half", "one-fourth", "unchanged", "four times"], "B",
    "X = 1/(2πfC), so doubling both f and C gives one-fourth."],
  // 9
  ["Physics", "An electron (charge 1.6 × 10⁻¹⁹ C) starts from rest and moves through a potential difference of 200 V. Its final kinetic energy is",
    ["3.2 × 10⁻¹⁷ J, or 200 eV", "3.2 × 10⁻¹⁹ J, or 2 eV", "8.0 × 10⁻²² J, or 200 eV", "3.2 × 10⁻¹⁷ J, or 2000 eV"], "A",
    "Energy = eV = 1.6 × 10⁻¹⁹ × 200 = 3.2 × 10⁻¹⁷ J = 200 eV."],
  // 10
  ["Physics", "Match the quantity with its SI unit:\nList-I:\n   a. Magnetic flux\n   b. Magnetic flux density\n   c. Inductance\n   d. Electric field intensity\nList-II:\n   1. Newton per coulomb\n   2. Henry\n   3. Weber\n   4. Tesla",
    ["a-4, b-3, c-2, d-1", "a-3, b-2, c-4, d-1", "a-3, b-4, c-2, d-1", "a-1, b-4, c-3, d-2"], "C",
    "Flux: weber; flux density: tesla; inductance: henry; electric field: N/C."],
  // 11
  ["Physics", "Which of the following is not equivalent to one tesla?",
    ["One newton per ampere-metre", "One weber per square metre", "One kilogram per ampere per second squared", "One newton per coulomb"], "D",
    "N/C is the unit of electric field."],
  // 12
  ["Physics", "Assertion: An AC generator (dynamo) converts mechanical energy into electrical energy.\nReason: A changing magnetic flux through a coil induces an emf in it.",
    AR, "A",
    "A generator works on electromagnetic induction."],
  // 13
  ["Physics", "An ideal transformer has 100 primary turns and 500 secondary turns. If the primary is supplied with 200 V AC and carries 10 A, the secondary voltage and current are",
    ["1000 V and 50 A", "40 V and 50 A", "1000 V and 2 A", "40 V and 2 A"], "C",
    "Voltage rises 5 times to 1000 V; current falls 5 times to 2 A."],
  // 14
  ["Physics", "Light of wavelength 600 nm passes from air into glass of refractive index 1.5. Inside the glass",
    ["the wavelength is 400 nm, the speed is 2 × 10⁸ m/s and the frequency is unchanged", "the wavelength is 900 nm, the speed is 2 × 10⁸ m/s and the frequency is unchanged", "the wavelength is 600 nm, the speed is 2 × 10⁸ m/s and the frequency decreases", "the wavelength is 400 nm, the speed is 3 × 10⁸ m/s and the frequency increases"], "A",
    "Speed and wavelength are divided by 1.5; frequency does not change."],
  // 15
  ["Physics", "An object in front of a concave mirror of focal length 15 cm is moved from 30 cm to 10 cm from the mirror. The image changes from",
    ["virtual and same size to real and magnified", "real and magnified to virtual and diminished", "real and diminished to real and magnified", "real and same size to virtual and magnified"], "D",
    "30 cm is the centre of curvature; 10 cm lies inside the focus."],
  // 16
  ["Physics", "Match the observation with its cause:\nList-I:\n   a. Twinkling of stars\n   b. Colours of a soap film\n   c. Blue colour of the sky\n   d. Formation of shadows\nList-II:\n   1. Scattering\n   2. Interference\n   3. Rectilinear propagation\n   4. Atmospheric refraction",
    ["a-1, b-2, c-4, d-3", "a-4, b-2, c-1, d-3", "a-4, b-1, c-2, d-3", "a-2, b-4, c-1, d-3"], "B",
    "Stars: refraction; soap film: interference; sky: scattering; shadows: straight-line travel."],
  // 17
  ["Physics", "The lower half of a convex lens is covered with black paper. Consider the following statements:\n(i) A complete image of the object is still formed.\n(ii) The image becomes less bright.\n(iii) The focal length of the lens doubles.\nWhich are correct?",
    ["(i) and (iii) only", "(ii) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "Every part of a lens forms the full image; covering half only cuts the light."],
  // 18
  ["Physics", "The resolving power of an astronomical telescope can be increased by",
    ["increasing the diameter of the objective", "observing with light of shorter wavelength", "increasing only the magnification of the eyepiece", "decreasing the diameter of the objective"], "E",
    "A and B both work; magnification alone does not improve resolution."],
  // 19
  ["Physics", "Which statement about total internal reflection is incorrect?",
    ["Light must travel from a denser to a rarer medium", "The angle of incidence must be greater than the critical angle", "For light going into air, the critical angle increases as the refractive index of the denser medium increases", "Optical fibres and endoscopes work on this principle"], "C",
    "sin C = 1/n, so a higher refractive index gives a smaller critical angle."],
  // 20
  ["Physics", "A student is prescribed spectacles of power –2.0 D. The defect, the type of lens and its focal length are",
    ["hypermetropia, convex, 50 cm", "myopia, concave, 50 cm", "myopia, concave, 20 cm", "hypermetropia, concave, 200 cm"], "B",
    "Negative power means a concave lens; f = 1/2 m = 50 cm."],
  // 21
  ["Physics", "A car of mass 1000 kg starts from rest and covers 200 m in 10 s with uniform acceleration. The net force on it and its final speed are",
    ["8000 N and 40 m/s", "2000 N and 20 m/s", "4000 N and 20 m/s", "4000 N and 40 m/s"], "D",
    "a = 2s/t² = 4 m/s²; F = 4000 N; v = 40 m/s."],
  // 22
  ["Physics", "A box is pushed 8 m across a level floor at constant velocity by a horizontal force of 150 N. Which is correct?",
    ["Friction is zero and the net work done is 1200 J", "Friction is 150 N, the push does 1200 J of work and the net work done is zero", "Friction is 150 N and the net work done is 1200 J", "Friction is less than 150 N and the push does 1200 J of work"], "B",
    "Constant velocity means zero net force, so friction is 150 N; work = 150 × 8 = 1200 J."],
  // 23
  ["Physics", "A feather and an iron ball are dropped together from the same height near the Moon’s surface. Consider the following statements:\n(i) Both have the same acceleration.\n(ii) Both experience the same gravitational force.\n(iii) Both have the same velocity at any instant.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "C",
    "Acceleration is the same, but gravitational force depends on mass."],
  // 24
  ["Physics", "A 0.5 kg ball moving at 20 m/s is stopped by a goalkeeper, first in 0.02 s and later, by pulling the hands back, in 0.1 s. The average force on the hands in the two cases is",
    ["500 N and 100 N", "100 N and 500 N", "50 N and 10 N", "500 N in both cases"], "A",
    "F = change in momentum ÷ time = 10/0.02 = 500 N, and 10/0.1 = 100 N."],
  // 25
  ["Physics", "Two beakers are filled to the brim, one with pure water and the other with concentrated salt solution. A cube of pure ice floats in each. When the ice melts completely, the liquid level",
    ["tends to rise in both", "is unchanged in the water and tends to rise in the salt solution", "falls in both", "is unchanged in both"], "B",
    "Melted ice is pure water, which takes more volume than the denser salt solution it displaced."],
  // 26
  ["Physics", "Assertion: Passengers lean to the left when a bus suddenly turns sharply to the right.\nReason: By inertia, a moving body tends to keep moving in a straight line.",
    AR, "A",
    "The body tends to continue straight while the bus turns right."],
  // 27
  ["Physics", "Consider the following statements about the Moon:\n(i) A person of mass 60 kg on Earth has a mass of 60 kg on the Moon.\n(ii) The person’s weight on the Moon is about one-sixth of the weight on Earth.\n(iii) The Moon’s escape velocity is about 2.4 km/s, which is too low to hold a dense atmosphere.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "Mass does not change; weight falls because the Moon’s gravity is weaker."],
  // 28
  ["Physics", "Which of the following statements is incorrect?",
    ["Evaporation cools a liquid because its faster molecules escape first", "Steam at 100°C causes worse burns than water at 100°C because of latent heat", "Food cooks faster in a pressure cooker because high pressure raises the boiling point of water", "Water boils at a higher temperature on a mountain top than at sea level"], "D",
    "Air pressure is lower on a mountain, so water boils at a lower temperature."],
  // 29
  ["Physics", "The door of a running refrigerator is left open in a closed, insulated room. After a few hours the room temperature",
    ["falls, because the refrigerator cools the air", "stays the same, because the heat absorbed equals the heat released", "rises, because the heat released exceeds the heat absorbed by the electrical energy used", "falls at first and then stays constant below the starting value"], "C",
    "Heat released = heat absorbed + electrical energy used."],
  // 30
  ["Physics", "Which of the following temperature conversions is/are correct?",
    ["37°C = 98.6°F", "–40°C = –40°F", "0 K = –273.15°C", "50°C = 132°F"], "E",
    "A, B and C are correct; 50°C is 122°F."],
  // 31
  ["Physics", "The correct decreasing order of the speed of sound at room temperature is",
    ["air > hydrogen > water > steel", "steel > hydrogen > air > water", "water > steel > air > hydrogen", "steel > water > hydrogen > air"], "D",
    "Sound is fastest in solids; it travels faster in hydrogen than in air."],
  // 32
  ["Physics", "Consider the following statements about sound:\n(i) The pitch or shrillness of a sound depends on its frequency.\n(ii) The loudness of a sound depends on its amplitude.\n(iii) The ultrasonic waves used to image a fetus are electromagnetic waves.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "Ultrasonic waves are sound waves, not electromagnetic waves."],
  // 33
  ["Physics", "The correct decreasing order of wavelength is",
    ["X-rays > ultraviolet > infrared > microwaves", "microwaves > infrared > ultraviolet > X-rays", "infrared > microwaves > X-rays > ultraviolet", "microwaves > ultraviolet > infrared > X-rays"], "B",
    "Wavelength falls from microwaves to X-rays."],
  // 34
  ["Physics", "Match the radiation with its use:\nList-I:\n   a. Infrared\n   b. Ultraviolet\n   c. X-rays\n   d. Microwaves\nList-II:\n   1. Radar and cooking\n   2. Relief of muscle ache\n   3. Sterilising water\n   4. Detecting fractures",
    ["a-3, b-2, c-4, d-1", "a-2, b-4, c-3, d-1", "a-2, b-3, c-4, d-1", "a-1, b-3, c-4, d-2"], "C",
    "Infrared: aches; ultraviolet: sterilising; X-rays: fractures; microwaves: radar."],
  // 35
  ["Chemistry", "10 mL of hydrochloric acid of pH 2 is diluted with pure water to 1 litre. The new pH, and the change in H⁺ concentration, are",
    ["pH 3, and H⁺ falls 10 times", "pH 4, and H⁺ falls 100 times", "pH 4, and H⁺ falls 2 times", "pH 1, and H⁺ rises 10 times"], "B",
    "100-fold dilution lowers H⁺ 100 times, so pH rises by 2."],
  // 36
  ["Chemistry", "Equal volumes of 0.1 M acetic acid and 0.1 M sodium hydroxide are mixed at 25°C. The pH of the resulting solution is",
    ["exactly 7, because the acid is fully neutralised", "less than 7, because acetic acid is a weak acid", "more than 7, because the acetate ion reacts with water to give OH⁻ ions", "exactly 1, because both solutions are 0.1 M"], "C",
    "Sodium acetate is the salt of a weak acid and a strong base."],
  // 37
  ["Chemistry", "Match the source with the main acid present:\nList-I:\n   a. Vinegar\n   b. Tamarind\n   c. Curd\n   d. Ant sting\nList-II:\n   1. Lactic acid\n   2. Formic acid\n   3. Acetic acid\n   4. Tartaric acid",
    ["a-3, b-1, c-4, d-2", "a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2"], "D",
    "Vinegar: acetic; tamarind: tartaric; curd: lactic; ant sting: formic."],
  // 38
  ["Chemistry", "Assertion: Dry hydrogen chloride gas does not change the colour of dry blue litmus paper.\nReason: HCl forms hydronium (H₃O⁺) ions only in the presence of water.",
    AR, "A",
    "Without water there are no H₃O⁺ ions to act on litmus."],
  // 39
  ["Chemistry", "When carbon dioxide is passed through limewater, it turns milky, and with excess gas it becomes clear again. The substances responsible for the two changes are, in order,",
    ["calcium oxide and calcium carbonate", "calcium carbonate and calcium hydrogen carbonate", "calcium hydrogen carbonate and calcium carbonate", "calcium carbonate and calcium oxide"], "B",
    "Insoluble CaCO₃ forms first, then soluble Ca(HCO₃)₂."],
  // 40
  ["Chemistry", "Which of the following is/are amphoteric oxide(s)?",
    ["Aluminium oxide", "Zinc oxide", "Sodium oxide", "Carbon dioxide"], "E",
    "A and B are both amphoteric; Na₂O is basic and CO₂ is acidic."],
  // 41
  ["Chemistry", "Match the common name with the chemical formula:\nList-I:\n   a. Baking soda\n   b. Washing soda\n   c. Bleaching powder\n   d. Plaster of Paris\nList-II:\n   1. CaSO₄·½H₂O\n   2. Na₂CO₃·10H₂O\n   3. NaHCO₃\n   4. CaOCl₂",
    ["a-3, b-2, c-4, d-1", "a-2, b-3, c-4, d-1", "a-3, b-2, c-1, d-4", "a-4, b-2, c-3, d-1"], "A",
    "Baking soda: NaHCO₃; washing soda: Na₂CO₃·10H₂O; bleaching powder: CaOCl₂."],
  // 42
  ["Chemistry", "Consider the following statements about diamond and graphite:\n(i) Carbon is sp³ hybridised in diamond and sp² hybridised in graphite.\n(ii) Graphite conducts electricity because it has free electrons.\n(iii) Both give carbon dioxide when burnt in excess oxygen.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct."],
  // 43
  ["Chemistry", "Which statement about lab-grown diamonds is incorrect?",
    ["The HPHT method uses high pressure and high temperature", "The CVD method deposits carbon from a gas such as methane", "They are made of zirconium dioxide and only look like natural diamonds", "They have the same crystal structure as natural diamonds"], "C",
    "They are real carbon diamonds; zirconium dioxide is cubic zirconia, an imitation."],
  // 44
  ["Chemistry", "Match the polymer with its use or property:\nList-I:\n   a. Kevlar\n   b. Teflon\n   c. Bakelite\n   d. PHBV\nList-II:\n   1. Non-stick coating\n   2. Biodegradable\n   3. Thermosetting, used in electrical fittings\n   4. Bulletproof jackets",
    ["a-4, b-3, c-1, d-2", "a-4, b-1, c-3, d-2", "a-1, b-4, c-3, d-2", "a-4, b-1, c-2, d-3"], "B",
    "PHBV is a biodegradable polymer; Bakelite is thermosetting."],
  // 45
  ["Chemistry", "Which of the following is a cross-linked plastic that cannot be softened and remoulded by heating?",
    ["Melamine-formaldehyde", "Polythene", "PVC", "Polystyrene"], "A",
    "The other three are thermoplastics."],
  // 46
  ["Chemistry", "Which polymer is not correctly matched with its monomer(s)?",
    ["Nylon-6,6: hexamethylenediamine and adipic acid", "Terylene: ethylene glycol and terephthalic acid", "Natural rubber: isoprene", "Teflon: vinyl chloride"], "D",
    "Teflon is made from tetrafluoroethylene; vinyl chloride gives PVC."],
  // 47
  ["Chemistry", "Which of the following correctly describes a benzene molecule?",
    ["6 sigma bonds and 3 pi bonds, with all C–C bonds equal", "12 sigma bonds and 6 pi bonds, with all C–C bonds equal", "12 sigma bonds and 3 pi bonds, with all C–C bonds equal", "12 sigma bonds and 3 pi bonds, with alternate long and short C–C bonds"], "C",
    "6 C–C and 6 C–H sigma bonds, 3 delocalised pi bonds."],
  // 48
  ["Chemistry", "Consider the following statements about fuel gases:\n(i) LPG consists mainly of propane and butane.\n(ii) CNG consists mainly of methane.\n(iii) Ethyl mercaptan is added to LPG to raise its calorific value.\nWhich are correct?",
    ["(ii) and (iii) only", "(i) and (ii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "B",
    "Mercaptan is added for its smell, so that leaks are noticed."],
  // 49
  ["Chemistry", "Which statement about the octane rating of petrol is incorrect?",
    ["Iso-octane is given the value 100", "n-Heptane is given the value 0", "Tetraethyl lead raises it but was phased out because of lead pollution", "Blending ethanol with petrol lowers it"], "D",
    "Ethanol raises the octane rating."],
  // 50
  ["Chemistry", "Match the type of hydrogen with its production route:\nList-I:\n   a. Grey\n   b. Blue\n   c. Green\n   d. Brown\nList-II:\n   1. Electrolysis of water using renewable power\n   2. Gasification of coal\n   3. Steam methane reforming without carbon capture\n   4. Steam methane reforming with carbon capture",
    ["a-3, b-4, c-1, d-2", "a-4, b-3, c-1, d-2", "a-3, b-1, c-4, d-2", "a-2, b-4, c-1, d-3"], "A",
    "Blue hydrogen is grey hydrogen with carbon capture."],
  // 51
  ["Chemistry", "Consider the following statements about carbon monoxide:\n(i) It combines with haemoglobin to form carboxyhaemoglobin.\n(ii) Haemoglobin binds it far more strongly than it binds oxygen.\n(iii) It is the main product of the complete combustion of petrol.\nWhich are correct?",
    ["(i) and (iii) only", "(ii) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "Carbon monoxide comes from incomplete combustion."],
  // 52
  ["Chemistry", "Which of the following is/are greenhouse gas(es)?",
    ["Methane", "Nitrous oxide", "Nitrogen", "Argon"], "E",
    "A and B are both greenhouse gases."],
  // 53
  ["Chemistry", "Plutonium-242 (atomic number 94) emits one alpha particle. The atomic number and number of neutrons in the daughter nucleus are",
    ["92 and 146", "92 and 148", "94 and 144", "96 and 150"], "A",
    "Alpha emission removes 2 protons and 2 neutrons: 94 – 2 and 148 – 2."],
  // 54
  ["Chemistry", "The pairs (C-12, C-14), (C-14, N-14) and (C-13, N-14) are, in order,",
    ["isobars, isotopes and isotones", "isotopes, isobars and isotones", "isotopes, isotones and isobars", "isotones, isobars and isotopes"], "B",
    "Same protons; same mass number; same number of neutrons (7)."],
  // 55
  ["Chemistry", "The correct chronological order of ideas about the atom is",
    ["Thomson, Dalton, Bohr, Rutherford", "Dalton, Rutherford, Thomson, Bohr", "Dalton, Thomson, Bohr, Rutherford", "Dalton, Thomson, Rutherford, Bohr"], "D",
    "Dalton (1800s), Thomson (1904), Rutherford (1911), Bohr (1913)."],
  // 56
  ["Chemistry", "Consider the following statements:\n(i) A conventional atomic bomb works on uncontrolled nuclear fission.\n(ii) Nuclear power reactors work on controlled nuclear fission.\n(iii) A hydrogen bomb uses a fission explosion to start nuclear fusion.\nWhich are correct?",
    ["(i) and (ii) only", "(i) and (iii) only", "(i), (ii) and (iii)", "(ii) and (iii) only"], "C",
    "All three statements are correct."],
  // 57
  ["Chemistry", "The standard reduction potentials of Mg, Zn, Cu and Ag are –2.37 V, –0.76 V, +0.34 V and +0.80 V. The decreasing order of their reducing power is",
    ["Mg > Zn > Cu > Ag", "Ag > Cu > Zn > Mg", "Zn > Mg > Cu > Ag", "Mg > Cu > Zn > Ag"], "A",
    "The more negative the reduction potential, the stronger the reducing agent."],
  // 58
  ["Chemistry", "In which of the following does a displacement reaction take place?",
    ["Copper metal in silver nitrate solution", "Zinc metal in copper sulphate solution", "Silver metal in ferrous sulphate solution", "Copper metal in sodium chloride solution"], "E",
    "A and B both occur; a more reactive metal displaces a less reactive one."],
  // 59
  ["Chemistry", "A charge of 1,93,000 C is passed through copper sulphate solution using copper electrodes. The mass of copper deposited is about (atomic mass of Cu = 63.5; 1 F = 96,500 C/mol)",
    ["31.75 g", "63.5 g", "127 g", "96.5 g"], "B",
    "1,93,000 C = 2 F, which deposits 1 mole of copper from Cu²⁺."],
  // 60
  ["Chemistry", "Match the ore with the metal:\nList-I:\n   a. Bauxite\n   b. Haematite\n   c. Galena\n   d. Cinnabar\nList-II:\n   1. Mercury\n   2. Lead\n   3. Aluminium\n   4. Iron",
    ["a-4, b-3, c-2, d-1", "a-3, b-4, c-1, d-2", "a-3, b-2, c-4, d-1", "a-3, b-4, c-2, d-1"], "D",
    "Bauxite: aluminium; haematite: iron; galena: lead; cinnabar: mercury."],
  // 61
  ["Chemistry", "Galvanised iron stays protected from rusting even when its coating is scratched, because",
    ["zinc is less reactive than iron", "the exposed iron forms a hard protective oxide", "zinc is oxidised more easily and acts as a sacrificial anode", "the coating is made of tin, which does not react with oxygen"], "C",
    "Zinc is more reactive, so it corrodes instead of the iron."],
  // 62
  ["Chemistry", "Which process is not correctly matched with its usual catalyst?",
    ["Haber process for ammonia: iron", "Hydrogenation of vegetable oil: manganese dioxide", "Contact process for sulphuric acid: vanadium pentoxide", "Ostwald process for nitric acid: platinum"], "B",
    "The usual catalyst is nickel."],
  // 63
  ["Chemistry", "In which option are both processes exothermic?",
    ["Adding water to quicklime; diluting concentrated sulphuric acid", "Evaporation of water; sublimation of camphor", "Adding water to quicklime; melting of ice", "Thermal decomposition of limestone; combustion of methane"], "A",
    "Both release heat; evaporation, sublimation, melting and limestone decomposition absorb it."],
  // 64
  ["Chemistry", "In the older breath test for drunken driving, alcohol reacts with acidified potassium dichromate. The colour change and the reason are",
    ["purple to colourless, as manganese is reduced", "green to orange, as chromium is oxidised", "orange to green, as Cr(III) is oxidised to Cr(VI)", "orange to green, as Cr(VI) is reduced to Cr(III)"], "D",
    "Orange dichromate, Cr(VI), becomes green Cr(III) as alcohol is oxidised."],
  // 65
  ["Biology", "A person has blood group AB positive. Which description is correct?",
    ["Red cells carry no A or B antigen, and plasma has both anti-A and anti-B antibodies", "Red cells carry A, B and Rh antigens, and plasma has neither anti-A nor anti-B antibodies", "Red cells carry A and B antigens, and plasma has both anti-A and anti-B antibodies", "Red cells carry only the Rh antigen, and plasma has only anti-A antibodies"], "B",
    "Having no anti-A or anti-B makes AB positive the universal recipient of red cells."],
  // 66
  ["Biology", "Match the blood component with its role:\nList-I:\n   a. Red blood cells\n   b. Platelets\n   c. B lymphocytes\n   d. Plasma\nList-II:\n   1. Clotting\n   2. Carries dissolved nutrients and wastes\n   3. Transports oxygen\n   4. Give rise to antibody-producing cells",
    ["a-3, b-4, c-1, d-2", "a-2, b-1, c-4, d-3", "a-3, b-1, c-4, d-2", "a-3, b-1, c-2, d-4"], "C",
    "B lymphocytes give rise to plasma cells, which make antibodies."],
  // 67
  ["Biology", "Which statement about antibodies is incorrect?",
    ["IgM is the first class produced in a new infection", "IgG can cross the placenta and protect the fetus", "IgA is found in saliva, tears and breast milk", "IgE is the most abundant class in blood serum"], "D",
    "IgG is the most abundant in serum; IgE is linked to allergy and parasites."],
  // 68
  ["Biology", "Match the vaccine with its type:\nList-I:\n   a. Covishield\n   b. Covaxin\n   c. Pfizer-BioNTech COVID-19 vaccine\n   d. BCG\nList-II:\n   1. Whole inactivated virus\n   2. mRNA\n   3. Viral vector\n   4. Live attenuated bacterium",
    ["a-3, b-1, c-2, d-4", "a-1, b-3, c-2, d-4", "a-3, b-2, c-1, d-4", "a-4, b-1, c-2, d-3"], "A",
    "Covishield: viral vector; Covaxin: inactivated virus."],
  // 69
  ["Biology", "Consider the following statements about mRNA vaccines against COVID-19:\n(i) They carry instructions for making the spike protein.\n(ii) They work by changing the DNA in the recipient’s cells.\n(iii) The antibodies that follow are made by cells derived from B lymphocytes.\nWhich are correct?",
    ["(i) and (ii) only", "(i) and (iii) only", "(ii) and (iii) only", "(i), (ii) and (iii)"], "B",
    "mRNA does not enter the nucleus or change DNA."],
  // 70
  ["Biology", "Which option correctly describes blood clotting?",
    ["Fibrinogen converts thrombin into fibrin, and vitamin C is essential", "Prothrombin converts fibrin into fibrinogen, and vitamin A is essential", "Thrombin converts fibrinogen into fibrin, and vitamin K is needed to make prothrombin", "Haemoglobin converts prothrombin into platelets, and vitamin D is essential"], "C",
    "Fibrin threads then trap blood cells to form the clot."],
  // 71
  ["Biology", "Haemolytic disease of the newborn due to Rh incompatibility (erythroblastosis fetalis) typically arises when",
    ["the mother is Rh-positive and the fetus is Rh-negative", "both mother and fetus are Rh-negative", "both mother and fetus are Rh-positive", "the mother is Rh-negative and the fetus is Rh-positive"], "D",
    "Anti-Rh antibodies from the mother attack the fetus’s red cells, usually in a later pregnancy."],
  // 72
  ["Biology", "Consider the following statements about photosynthesis:\n(i) The light reaction takes place in the thylakoid membranes of the grana.\n(ii) Carbon dioxide is fixed into sugar in the stroma.\n(iii) The oxygen released comes from carbon dioxide.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "The oxygen comes from the splitting of water."],
  // 73
  ["Biology", "Which of the following is correct about chlorophyll?",
    ["It contains iron and absorbs mainly green light", "It contains magnesium and absorbs mainly blue and red light", "It contains magnesium and absorbs mainly green and yellow light", "It contains copper and absorbs mainly blue and red light"], "B",
    "Green light is mostly reflected, so leaves look green."],
  // 74
  ["Biology", "Which of the following is/are correct about transport in plants?",
    ["Xylem carries water and dissolved minerals from the roots", "Phloem carries sugars made in the leaves", "Phloem can carry food only upwards", "Mature xylem vessels are living cells full of cytoplasm"], "E",
    "A and B are both correct; phloem works in both directions, and mature xylem vessels are dead."],
  // 75
  ["Biology", "Assertion: Stomata open when their guard cells lose water.\nReason: Guard cells swell and become turgid when water enters them.",
    AR, "D",
    "Stomata open when guard cells gain water and become turgid."],
  // 76
  ["Biology", "Match the plant product with the part it comes from:\nList-I:\n   a. Ginger\n   b. Clove\n   c. Quinine\n   d. Sweet potato\nList-II:\n   1. Bark\n   2. Root\n   3. Rhizome (underground stem)\n   4. Flower bud",
    ["a-2, b-4, c-1, d-3", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1"], "C",
    "Ginger: rhizome; clove: flower bud; quinine: bark; sweet potato: root."],
  // 77
  ["Biology", "Which fruit is not correctly matched with its main edible part?",
    ["Apple: fleshy thalamus", "Mango: mesocarp", "Coconut: endosperm", "Litchi: mesocarp"], "D",
    "The edible part of litchi is the fleshy aril around the seed."],
  // 78
  ["Biology", "A nail is driven into the trunk of a young tree 1 m above the ground. After five years the tree is 4 m taller. The nail is now",
    ["still about 1 m above the ground, because increase in height takes place at the growing tips", "about 5 m above the ground, because the whole trunk stretches", "about 3 m above the ground, because only the lower half of the trunk stretches", "below 1 m, because the trunk sinks as it thickens"], "A",
    "The trunk only thickens; it does not stretch upwards."],
  // 79
  ["Biology", "Which statement about insectivorous plants such as the pitcher plant and sundew is correct?",
    ["They cannot photosynthesise and depend wholly on insects for food", "They photosynthesise, but trap insects to obtain nitrogen, which is scarce in their soil", "They trap insects mainly to obtain water in deserts", "They trap insects mainly to obtain carbon dioxide"], "B",
    "They make their own sugar but live in nitrogen-poor soil."],
  // 80
  ["Biology", "Match the association with its description:\nList-I:\n   a. Lichen\n   b. Mycorrhiza\n   c. Root nodule\n   d. Cuscuta on a host plant\nList-II:\n   1. Parasitism\n   2. Fungus with plant roots\n   3. Alga or cyanobacterium with a fungus\n   4. Rhizobium with a legume",
    ["a-2, b-3, c-4, d-1", "a-3, b-4, c-2, d-1", "a-3, b-2, c-1, d-4", "a-3, b-2, c-4, d-1"], "D",
    "Cuscuta (dodder) is a parasitic plant."],
  // 81
  ["Biology", "A crop shows stunted growth, and its older leaves turn yellow first. The nutrient most likely to be deficient is",
    ["nitrogen", "iron", "calcium", "sulphur"], "A",
    "Nitrogen moves from old leaves to new ones, so old leaves yellow first."],
  // 82
  ["Biology", "Which plant hormone is not correctly matched with its effect?",
    ["Ethylene: ripening of fruit", "Abscisic acid: promotes cell division and growth", "Auxin: bending of shoots towards light", "Gibberellin: elongation of stems"], "B",
    "Abscisic acid inhibits growth; cytokinin promotes cell division."],
  // 83
  ["Biology", "Match the vitamin with its deficiency disease:\nList-I:\n   a. Vitamin A\n   b. Vitamin B₁\n   c. Vitamin C\n   d. Vitamin D\nList-II:\n   1. Scurvy\n   2. Rickets\n   3. Night blindness\n   4. Beriberi",
    ["a-4, b-3, c-1, d-2", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1"], "C",
    "A: night blindness; B₁: beriberi; C: scurvy; D: rickets."],
  // 84
  ["Biology", "Which of the following is/are water-soluble?",
    ["Vitamin C", "Vitamin B₁₂", "Vitamin K", "Vitamin E"], "E",
    "A and B are both water-soluble; vitamins A, D, E and K are fat-soluble."],
  // 85
  ["Biology", "Which statement about bile is incorrect?",
    ["It is made by the liver", "It is stored in the gall bladder", "It contains the enzyme lipase, which digests fats", "It is released into the small intestine, where it breaks fat into small droplets"], "C",
    "Bile has no enzymes; it emulsifies fat."],
  // 86
  ["Biology", "Which gland or cell type is not correctly matched with its hormone?",
    ["Thyroid: thyroxine", "Beta cells of the pancreas: insulin", "Adrenal medulla: adrenaline", "Pituitary: melatonin"], "D",
    "Melatonin comes from the pineal gland."],
  // 87
  ["Biology", "Which of the following is/are function(s) of hydrochloric acid in the human stomach?",
    ["Converting pepsinogen into active pepsin", "Killing many of the microbes swallowed with food", "Digesting starch into maltose", "Neutralising bile"], "E",
    "A and B are both correct; starch is digested by amylase."],
  // 88
  ["Biology", "Consider the following statements about red-green colour blindness:\n(i) It is usually an X-linked recessive condition, so it is more common in men.\n(ii) It can be detected with the Ishihara test.\n(iii) It is caused by defective rod cells.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "Colour vision depends on cone cells."],
  // 89
  ["Biology", "Which statement about taste is correct?",
    ["Umami is not one of the basic tastes", "Pungency (hotness of chilli) is a pain and heat sensation, not a basic taste", "Sweetness can be detected only at the tip of the tongue", "Bitterness can be detected only at the back of the tongue"], "B",
    "Capsaicin triggers pain and heat receptors; all taste areas can detect all basic tastes."],
  // 90
  ["Biology", "Match the disease with its usual carrier:\nList-I:\n   a. Malaria\n   b. Dengue\n   c. Kala-azar\n   d. Lymphatic filariasis\nList-II:\n   1. Sandfly\n   2. Culex mosquito\n   3. Female Anopheles mosquito\n   4. Aedes mosquito",
    ["a-4, b-3, c-1, d-2", "a-3, b-4, c-2, d-1", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2"], "D",
    "Kala-azar is spread by the sandfly."],
  // 91
  ["Biology", "Which of the following is/are caused by bacteria?",
    ["Anthrax", "Cholera", "Influenza", "Dengue"], "E",
    "A and B are both bacterial; influenza and dengue are viral."],
  // 92
  ["Biology", "Neurocysticercosis, a common cause of epilepsy in India, develops when",
    ["eggs of Taenia solium are swallowed and the larvae form cysts in the brain", "adult Ascaris worms enter the brain from the intestine", "Plasmodium multiplies inside brain cells", "Taenia saginata is spread by sandflies"], "A",
    "It comes from swallowing the eggs, for example on contaminated food."],
  // 93
  ["Biology", "Which set contains only stop (nonsense) codons?",
    ["AUG, UAA, UAG", "UAA, UAG, UGA", "UGC, UGA, UUU", "UAA, UGG, AUG"], "B",
    "AUG is the start codon."],
  // 94
  ["Biology", "Which pair of organelles has its own DNA and ribosomes and can replicate itself?",
    ["Golgi body and lysosome", "Endoplasmic reticulum and vacuole", "Mitochondrion and chloroplast", "Lysosome and mitochondrion"], "C",
    "Both have their own DNA and 70S-type ribosomes."],
  // 95
  ["Space & Tech", "Match the mission with its objective:\nList-I:\n   a. Chandrayaan-3\n   b. Aditya-L1\n   c. Mangalyaan\n   d. NISAR\nList-II:\n   1. Radar mapping of the Earth, jointly with NASA\n   2. Soft landing near the Moon’s south pole\n   3. Study of the Sun\n   4. Orbiting Mars",
    ["a-2, b-3, c-4, d-1", "a-2, b-4, c-3, d-1", "a-1, b-3, c-4, d-2", "a-3, b-2, c-4, d-1"], "A",
    "NISAR is the NASA-ISRO radar satellite."],
  // 96
  ["Space & Tech", "Which statement about the Aditya-L1 mission is incorrect?",
    ["It carries seven scientific payloads", "It is placed in a halo orbit around the Sun–Earth L1 point", "The L1 point is about 15 lakh km from the Earth", "It was launched by a GSLV Mk III rocket"], "D",
    "It was launched by a PSLV (PSLV-C57) in September 2023."],
  // 97
  ["Space & Tech", "Consider the following statements:\n(i) Pulsars are rapidly rotating neutron stars.\n(ii) A comet’s tail generally points away from the Sun.\n(iii) A light-year is a unit of time.\nWhich are correct?",
    ["(i) and (iii) only", "(ii) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "A light-year is a distance, about 9.46 × 10¹² km."],
  // 98
  ["Space & Tech", "Which statement about digital technology is incorrect?",
    ["GPT stands for Generative Pre-trained Transformer", "Edge computing sends all data to a distant central server for processing", "Network slicing divides one physical 5G network into several virtual networks", "The Internet of Things connects everyday devices so that they can exchange data"], "B",
    "Edge computing processes data close to where it is produced."],
  // 99
  ["Space & Tech", "Match the Nobel Prize with the work it recognised:\nList-I:\n   a. Physics 2026\n   b. Chemistry 2026\n   c. Physiology or Medicine 2026\n   d. Physics 2025\nList-II:\n   1. Light-gated ion channels and optogenetics\n   2. High-energy neutrinos from space and the IceCube observatory\n   3. Non-linear effects and autocatalysis in asymmetric synthesis\n   4. Quantum tunnelling on a macroscopic scale in an electric circuit",
    ["a-4, b-3, c-1, d-2", "a-2, b-1, c-3, d-4", "a-3, b-2, c-1, d-4", "a-2, b-3, c-1, d-4"], "D",
    "2026: Halzen (physics); Kagan and Soai (chemistry); Deisseroth, Hegemann and Nagel (medicine).", true],
  // 100
  ["Space & Tech", "Consider the following statements about India’s space programme in 2026:\n(i) Skyroot’s Vikram-I made the first orbital launch by an Indian private company from Indian soil.\n(ii) EOS-05 is India’s first imaging satellite for geosynchronous orbit.\n(iii) Gaganyaan’s G1 mission is designed to carry the first Indian crew into orbit.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "G1 is an uncrewed test flight.", true],
];

export const TEST = {
  id: "bpsc72-sci01",
  title: "BPSC 72nd CCE (Pre) · Science Test",
  subtitle: "General Science · 100 expected questions · 100 marks",
  durationMin: 80,
  keyNote: "In this paper (E) is a real answer: choose it when none of A–D is right, or when more than one is.",
  questions: RAW.map(([subject, question, options, ans, explanation, verify], i) => ({
    id: i + 1,
    subject,
    question,
    options: [...options, E],
    ans,
    explanation,
    verify: !!verify,
  })),
};

export default TEST;
