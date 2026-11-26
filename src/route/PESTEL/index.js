import React, { useEffect, useMemo, useRef, useState } from "react";
import * as echarts from "echarts/core";
import { TreeChart } from "echarts/charts";
import { TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([TreeChart, TooltipComponent, CanvasRenderer]);

/**
 * PESTEL — a study aid for using the PESTEL framework in UPSC answer writing.
 *
 * Four views:
 *  - Framework : the six lenses, the questions each one asks, keywords,
 *                sources to quote and the GS papers they link to.
 *  - Radial Tree: ECharts tree (radial / linear toggle) — PESTEL → six lenses → their keywords.
 *  - Examples  : worked PESTEL breakdowns of common UPSC topics.
 *  - Practice  : pick or type a topic and fill in each lens yourself.
 *                Notes are saved in localStorage.
 *
 * Extend: add entries to FACTORS or EXAMPLES below.
 */

// prettier-ignore
const FACTORS = [
  { key:"P", name:"Political", color:"#e57373",
    gist:"Role of the State, governance, policy and political will.",
    questions:[
      "Which ministries / constitutional bodies are involved?",
      "Centre–State angle (7th Schedule, cooperative federalism)?",
      "Which schemes, missions or policies already exist?",
      "International relations / geopolitics involved?",
      "Political will, populism, vote-bank or ideological constraints?"],
    keywords:["Cooperative federalism","Policy paralysis","Good governance","Minimum Government, Maximum Governance","Strategic autonomy","Political will","Local self-government (73rd/74th CAA)"],
    sources:["Union Budget / Ministry annual reports","NITI Aayog strategy papers","2nd ARC reports","Inter-State Council / Finance Commission"],
    gs:"GS-2 (Polity, Governance, IR)"},
  { key:"E", name:"Economic", color:"#ffb74d",
    gist:"Growth, jobs, investment, fiscal cost and markets.",
    questions:[
      "Impact on GDP, employment and incomes?",
      "Fiscal cost — who pays (Centre, States, private, users)?",
      "Effect on inflation, trade, exports, FDI?",
      "Impact on MSMEs, farmers, informal sector?",
      "Cost–benefit, long-run vs short-run trade-off?"],
    keywords:["Demographic dividend","Fiscal prudence","Ease of Doing Business","Formalisation","Multiplier effect","Atmanirbhar Bharat","Inclusive growth","Viksit Bharat @2047","External trade (exports & imports)","Balance of Payments & capital flows","Macroeconomic stability"],
    sources:["Economic Survey","RBI reports (Monetary Policy, Financial Stability)","PLFS (employment)","Finance Commission reports","Ministry of Commerce / DGCI&S trade data","RBI Bulletin (BoP, forex reserves)"],
    gs:"GS-3 (Economy)"},
  { key:"S", name:"Social", color:"#81c784",
    gist:"People — equity, inclusion, culture, health, education.",
    questions:[
      "Who benefits and who is left out (women, SC/ST, rural, elderly, PwD)?",
      "Impact on health, education, nutrition, migration?",
      "Cultural / behavioural resistance or acceptance?",
      "Does it widen or narrow inequality (urban–rural, gender, digital divide)?",
      "Community participation and awareness?"],
    keywords:["Social justice","Last-mile delivery","Antyodaya","Gender mainstreaming","Behavioural change (Jan Andolan)","Human capital","Social capital"],
    sources:["NFHS-5","Census / SECC","ASER report","NCRB data","UNDP HDI / MPI reports"],
    gs:"GS-1 (Society), GS-2 (Social Justice)"},
  { key:"T", name:"Technological", color:"#64b5f6",
    gist:"Innovation, digital tools, R&D and infrastructure.",
    questions:[
      "What technology enables or disrupts the issue?",
      "Is there indigenous capability or import dependence?",
      "Digital Public Infrastructure use (Aadhaar, UPI, DigiLocker, ONDC)?",
      "Cyber-security, data privacy and digital-divide risks?",
      "R&D spending, start-ups, skills gap?"],
    keywords:["Digital Public Infrastructure","India Stack","Leapfrogging","Indigenisation","Industry 4.0","Frugal innovation","Technology transfer"],
    sources:["MeitY / DST reports","Digital Personal Data Protection Act, 2023","Global Innovation Index","NITI Aayog AI strategy"],
    gs:"GS-3 (S&T, Internal Security – cyber)"},
  { key:"E2", name:"Environmental", color:"#4db6ac",
    gist:"Ecology, climate, resources and sustainability.",
    questions:[
      "Impact on climate, pollution, biodiversity, water, land?",
      "Link to India's climate commitments (NDCs, Net Zero 2070)?",
      "Disaster vulnerability and resilience?",
      "Circular-economy / resource-efficiency angle?",
      "Intergenerational equity — is it sustainable?"],
    keywords:["Sustainable development","LiFE (Lifestyle for Environment)","Panchamrit","Net Zero 2070","Circular economy","Polluter pays","CBDR-RC","Just transition"],
    sources:["India's updated NDC","MoEFCC / CPCB reports","IPCC assessment reports","State of Forest Report (FSI)"],
    gs:"GS-3 (Environment, Disaster Management)"},
  { key:"L", name:"Legal", color:"#9575cd",
    gist:"Constitution, laws, regulation and courts.",
    questions:[
      "Which constitutional articles / DPSPs / Fundamental Rights apply?",
      "Which Acts and regulators govern it?",
      "Key Supreme Court / High Court judgments?",
      "Regulatory gaps, overlaps or compliance burden?",
      "International conventions India is party to?"],
    keywords:["Rule of law","Constitutional morality","Regulatory sandbox","Judicial activism","Due process","Right to privacy (Puttaswamy, 2017)"],
    sources:["Constitution of India (Articles, Schedules)","Law Commission reports","Supreme Court judgments","Relevant Acts and Rules"],
    gs:"GS-2 (Polity), GS-4 (Ethics – laws vs conscience)"},
];

// prettier-ignore
const EXAMPLES = [
  { topic:"Electric Vehicles (EV) adoption in India", rows:{
    P:["FAME-II and PM E-DRIVE schemes; PLI for ACC batteries and auto sector","State EV policies with road-tax / registration waivers","Geopolitics of critical minerals (lithium, cobalt) – KABIL, Minerals Security Partnership"],
    E:["Cuts crude oil import bill and improves energy security","High upfront cost; battery is a large share of vehicle price","New jobs in battery manufacturing, charging and recycling; job loss risk in ICE supply chain"],
    S:["Range anxiety and consumer trust issues","Cleaner air improves public health in cities","Two- and three-wheelers drive adoption; impact on informal mechanics"],
    T:["Battery chemistry (Li-ion, sodium-ion), battery swapping","Charging infrastructure gaps, especially on highways","Import dependence on cells and electronics"],
    E2:["Lower tailpipe emissions; supports Net Zero 2070","Benefit depends on how clean the grid is (coal share)","E-waste and battery-disposal challenge – Battery Waste Management Rules, 2022"],
    L:["Motor Vehicles Act provisions, green number plates","Battery Waste Management Rules, 2022 (EPR)","Standards for charging and battery safety (BIS)"]}},
  { topic:"Groundwater depletion", rows:{
    P:["Water is a State subject (Entry 17, List II); groundwater regulation weak","Free / flat-rate farm electricity encourages over-pumping","Atal Bhujal Yojana, Jal Shakti Abhiyan – Catch the Rain"],
    E:["Rising pumping costs hurt farm incomes","MSP and procurement bias towards water-intensive paddy and sugarcane","Threat to food security and industrial water supply"],
    S:["Drinking water stress, especially for women who fetch water","Distress migration from dry regions","Fluoride / arsenic contamination affects health"],
    T:["Micro-irrigation (drip, sprinkler) – PMKSY 'Per Drop More Crop'","Aquifer mapping (NAQUIM), remote sensing","Smart metering of tube-wells"],
    E2:["Falling water tables, drying wetlands and rivers","Land subsidence and saline intrusion in coastal aquifers","Climate change makes rainfall more erratic"],
    L:["Easement Act, 1882 ties groundwater to land ownership","Model Groundwater Bill; CGWA guidelines for extraction","Right to water read into Article 21 by courts"]}},
  { topic:"Artificial Intelligence in governance", rows:{
    P:["IndiaAI Mission for compute, datasets and skilling","Use in grievance redressal, policing, welfare targeting","Global AI governance debates; India's role at GPAI"],
    E:["Productivity gains across sectors","Job displacement in routine / BPO work; need for reskilling","Opportunity for start-ups and services exports"],
    S:["Bias and exclusion if training data is skewed","Language AI (Bhashini) can widen access","Digital literacy gaps"],
    T:["Compute and semiconductor dependence","Need for quality Indian-language datasets","Deepfakes and cyber-security threats"],
    E2:["High energy and water use of data centres","AI for climate modelling, disaster early warning, precision farming"],
    L:["Digital Personal Data Protection Act, 2023","IT Act, 2000 and IT Rules on deepfakes / intermediaries","Accountability and explainability of algorithmic decisions; Right to privacy"]}},
  { topic:"Urbanisation & Smart Cities", rows:{
    P:["Urban local bodies weak despite 74th Amendment","Smart Cities Mission, AMRUT, PMAY-Urban","Centre–State–ULB coordination problems"],
    E:["Cities are growth engines; agglomeration benefits","Weak municipal finances; reliance on transfers","Informal economy and street vendors"],
    S:["Slums, housing shortage, migrant workers' rights","Safety of women in public spaces","Social segregation and gated communities"],
    T:["Integrated Command and Control Centres","GIS-based planning, intelligent traffic systems","Data privacy concerns in surveillance"],
    E2:["Urban heat islands, urban floods","Air pollution, solid-waste management","Loss of wetlands and green cover"],
    L:["74th CAA, 12th Schedule functions","Street Vendors Act, 2014","RERA, 2016; master plans and building by-laws"]}},
];

const PRACTICE_TOPICS = [
  "Millets promotion",
  "Space sector privatisation",
  "Semiconductor mission",
  "One Nation One Election",
  "Gig and platform workers",
  "Green hydrogen",
  "Plastic pollution",
  "Cooperative sector reforms",
];

const TIPS = [
  "Use PESTEL in the body of the answer, not the introduction. The intro should define the issue or quote a fact.",
  "You don't need all six lenses every time. Pick the 3–4 most relevant ones for a 150-word answer and use more for 250 words.",
  "Each point should be one line: a claim plus one fact, scheme, judgment or report.",
  "Use subheadings (Political, Economic, …) or a small table so the examiner can scan quickly.",
  "End with a forward-looking way-forward line that links to SDGs, Viksit Bharat @2047 or a committee recommendation.",
  "For 'challenges' questions, apply PESTEL to the challenges. For 'measures' questions, apply it to the solutions.",
  "In Essay papers, PESTEL is a good brainstorming checklist so you don't miss a dimension.",
];

const STORAGE_KEY = "pestel-practice-v1";

const styles = {
  wrap: { maxWidth: 1100, margin: "0 auto", padding: 16, fontFamily: "system-ui, sans-serif" },
  title: { textAlign: "center", margin: "8px 0 4px" },
  sub: { textAlign: "center", color: "#555", marginTop: 0 },
  tabs: { display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", margin: "16px 0" },
  tab: (active) => ({
    padding: "6px 14px", borderRadius: 20, cursor: "pointer", border: "1px solid #999",
    background: active ? "#333" : "#fff", color: active ? "#fff" : "#333", fontSize: 15,
  }),
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 14 },
  card: (color) => ({
    border: `2px solid ${color}`, borderRadius: 10, padding: 14, background: "#fff",
  }),
  badge: (color) => ({
    display: "inline-block", width: 34, height: 34, lineHeight: "34px", textAlign: "center",
    borderRadius: "50%", background: color, color: "#fff", fontWeight: 700, marginRight: 8,
  }),
  chip: {
    display: "inline-block", padding: "2px 8px", margin: "2px 4px 2px 0", borderRadius: 12,
    background: "#f1f1f1", fontSize: 13,
  },
  h4: { margin: "10px 0 4px", fontSize: 14, textTransform: "uppercase", color: "#666" },
  ul: { margin: 0, paddingLeft: 18 },
  textarea: {
    width: "100%", minHeight: 90, boxSizing: "border-box", padding: 8, fontSize: 14,
    borderRadius: 6, border: "1px solid #ccc", resize: "vertical", fontFamily: "inherit",
  },
};

const letter = (f) => f.key[0];

const FactorCard = ({ f }) => (
  <div style={styles.card(f.color)}>
    <div style={{ display: "flex", alignItems: "center" }}>
      <span style={styles.badge(f.color)}>{letter(f)}</span>
      <div>
        <div style={{ fontWeight: 700, fontSize: 18 }}>{f.name}</div>
        <div style={{ fontSize: 13, color: "#555" }}>{f.gist}</div>
      </div>
    </div>
    <div style={styles.h4}>Questions to ask</div>
    <ul style={styles.ul}>
      {f.questions.map((q) => <li key={q}>{q}</li>)}
    </ul>
    <div style={styles.h4}>Keywords</div>
    <div>{f.keywords.map((k) => <span key={k} style={styles.chip}>{k}</span>)}</div>
    <div style={styles.h4}>Sources to quote</div>
    <ul style={styles.ul}>
      {f.sources.map((s) => <li key={s}>{s}</li>)}
    </ul>
    <div style={{ marginTop: 10, fontSize: 13 }}><b>Links to:</b> {f.gs}</div>
  </div>
);

const FrameworkView = () => (
  <>
    <div style={{ ...styles.card("#ccc"), marginBottom: 14 }}>
      <b>What is PESTEL?</b> A checklist of six lenses — <b>P</b>olitical, <b>E</b>conomic,{" "}
      <b>S</b>ocial, <b>T</b>echnological, <b>E</b>nvironmental and <b>L</b>egal — for
      looking at any issue from every side. In UPSC Mains it helps you write a
      multi-dimensional answer quickly and makes sure you don't miss an angle.
    </div>
    <div style={styles.grid}>
      {FACTORS.map((f) => <FactorCard key={f.key} f={f} />)}
    </div>
    <div style={{ ...styles.card("#333"), marginTop: 14 }}>
      <b>Answer-writing tips</b>
      <ol style={{ marginBottom: 0 }}>
        {TIPS.map((t) => <li key={t} style={{ marginBottom: 4 }}>{t}</li>)}
      </ol>
    </div>
  </>
);

const ExamplesView = () => {
  const [idx, setIdx] = useState(0);
  const ex = EXAMPLES[idx];
  return (
    <>
      <div style={styles.tabs}>
        {EXAMPLES.map((e, i) => (
          <div key={e.topic} style={styles.tab(i === idx)} onClick={() => setIdx(i)}>
            {e.topic}
          </div>
        ))}
      </div>
      <h3 style={{ textAlign: "center" }}>{ex.topic}</h3>
      <div style={styles.grid}>
        {FACTORS.map((f) => (
          <div key={f.key} style={styles.card(f.color)}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
              <span style={styles.badge(f.color)}>{letter(f)}</span>
              <b style={{ fontSize: 17 }}>{f.name}</b>
            </div>
            <ul style={styles.ul}>
              {(ex.rows[f.key] || []).map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

// Sub-aspects shown as children of each keyword in the radial tree.
// prettier-ignore
const KEYWORD_ASPECTS = {
  // Political
  "Cooperative federalism":["GST Council","NITI Aayog (replaced Planning Commission)","Inter-State Council (Art. 263)","Zonal Councils"],
  "Policy paralysis":["Delayed decisions / clearances","Coalition compulsions","Fear of the 4 Cs (CBI, CVC, CAG, Courts)","Stalled projects"],
  "Good governance":["Transparency (RTI Act, 2005)","Accountability (Lokpal, social audit)","Citizen charters","e-Governance"],
  "Minimum Government, Maximum Governance":["Repeal of obsolete laws","Mission Karmayogi","Self-attestation","Faceless assessment"],
  "Strategic autonomy":["Multi-alignment (Quad, SCO, BRICS)","Independent foreign policy","Defence indigenisation","Energy security choices"],
  "Political will":["Leadership commitment","Policy continuity across governments","Resource allocation","Monitoring of implementation"],
  "Local self-government (73rd/74th CAA)":["3 Fs: Funds, Functions, Functionaries","State Finance Commissions","Gram Sabha / Ward Committees","11th & 12th Schedules"],
  // Economic
  "Demographic dividend":["Large working-age population","Skilling (Skill India, PMKVY)","Female labour force participation","Risk of demographic disaster"],
  "Fiscal prudence":["FRBM Act, 2003","Fiscal deficit targets","Quality of expenditure (capex vs revenue)","Subsidy rationalisation"],
  "Ease of Doing Business":["Single-window clearances","Jan Vishwas Act (decriminalisation)","Contract enforcement","Business Reforms Action Plan (States)"],
  "Formalisation":["GST registration","EPFO / ESIC coverage","Digital payments (UPI)","e-Shram portal"],
  "Multiplier effect":["Public capex crowds in private investment","Infrastructure spending","Consumption linkages","Employment generation"],
  "Atmanirbhar Bharat":["PLI schemes","Make in India","Vocal for Local","Supply-chain resilience"],
  "Inclusive growth":["Financial inclusion (PM Jan Dhan)","MSME support","Regional balance (Aspirational Districts)","Reducing inequality"],
  "External trade (exports & imports)":["Exports","Imports","Trade deficit","Free Trade Agreements","WTO issues","Protectionism & tariffs"],
  "Balance of Payments & capital flows":["FDI","FPI","Current Account Deficit (CAD)","Remittances","Forex reserves","Exchange rate (Rupee)","External debt"],
  "Macroeconomic stability":["Inflation (CPI target 4% ± 2%)","Twin deficits","GDP growth (C + I + G + NX)","Banking sector health"],
  "Viksit Bharat @2047":["Developed nation by centenary of independence","High-income economy goal","Infrastructure & manufacturing push","Human development targets"],
  // Social
  "Social justice":["Articles 38, 46 (DPSP)","Reservations","Welfare of SC/ST/OBC","Protection of vulnerable groups"],
  "Last-mile delivery":["Direct Benefit Transfer","JAM trinity","Doorstep services","Grievance redressal"],
  "Antyodaya":["Upliftment of the poorest first","Antyodaya Anna Yojana","DAY-NRLM","Targeted welfare"],
  "Gender mainstreaming":["Gender budgeting","Women-led development","Women's Reservation Act, 2023","Self-Help Groups"],
  "Behavioural change (Jan Andolan)":["Swachh Bharat","Poshan Abhiyaan","Nudge-based policy","Community participation"],
  "Human capital":["Education (NEP 2020)","Health (Ayushman Bharat)","Nutrition","Skilling"],
  "Social capital":["Trust and networks","SHGs and cooperatives","Civil society / NGOs","Community institutions"],
  // Technological
  "Digital Public Infrastructure":["Aadhaar (identity)","UPI (payments)","DigiLocker (documents)","ONDC / Account Aggregator"],
  "India Stack":["Presence-less layer (Aadhaar)","Paperless layer (eSign, DigiLocker)","Cashless layer (UPI)","Consent layer (DEPA)"],
  "Leapfrogging":["Mobile-first internet","Skipping landline phase","Direct move to digital payments","Renewables over fossil build-out"],
  "Indigenisation":["Defence (positive indigenisation lists)","Semiconductor Mission","Space (ISRO, IN-SPACe)","Reducing import dependence"],
  "Industry 4.0":["AI and machine learning","Internet of Things","Robotics & automation","3D printing"],
  "Frugal innovation":["Jugaad","Low-cost healthcare devices","Chandrayaan / Mangalyaan cost-efficiency","Affordable vaccines"],
  "Technology transfer":["FDI with tech-sharing clauses","Offset policy in defence","Joint ventures","IPR concerns"],
  // Environmental
  "Sustainable development":["Brundtland definition","SDGs (Agenda 2030)","Intergenerational equity","Balancing growth and ecology"],
  "LiFE (Lifestyle for Environment)":["Mindful consumption","Pro-planet people","Mission LiFE (launched 2022)","Behavioural change"],
  "Panchamrit":["500 GW non-fossil capacity by 2030","50% energy from renewables by 2030","Cut 1 bn tonnes emissions by 2030","Net Zero by 2070"],
  "Net Zero 2070":["Announced at COP26 (Glasgow)","Energy transition","Green hydrogen mission","Carbon markets"],
  "Circular economy":["Reduce, Reuse, Recycle","Extended Producer Responsibility","Waste-to-wealth","Resource efficiency"],
  "Polluter pays":["Environmental compensation","Vellore Citizens case (1996)","NGT penalties","Pigouvian taxes"],
  "CBDR-RC":["Common But Differentiated Responsibilities","UNFCCC principle","Historical emissions of developed nations","Climate finance & tech transfer"],
  "Just transition":["Coal-dependent workers & regions","Reskilling","Social safety nets","Fair sharing of costs"],
  // Legal
  "Rule of law":["Equality before law (Art. 14)","Supremacy of law","Independent judiciary","A.V. Dicey's concept"],
  "Constitutional morality":["Adherence to constitutional values","Naz Foundation / Navtej Johar","Sabarimala case","Beyond majority sentiment"],
  "Regulatory sandbox":["Testing innovations under relaxed rules","RBI fintech sandbox","SEBI / IRDAI sandboxes","Balance innovation and risk"],
  "Judicial activism":["Public Interest Litigation","Expanded reading of Art. 21","Judicial overreach debate","Separation of powers"],
  "Due process":["Procedure established by law","Maneka Gandhi case (1978)","Fair, just and reasonable","Natural justice"],
  "Right to privacy (Puttaswamy, 2017)":["Fundamental right under Art. 21","Proportionality test","DPDP Act, 2023","Aadhaar judgment (2018)"],
};

// Sub-topics shown as children of a sub-aspect (4th level of the tree).
// Keyed by the exact sub-aspect text used in KEYWORD_ASPECTS.
// prettier-ignore
const ASPECT_SUBTOPICS = {
  // Political
  "GST Council":["Union Finance Minister (Chair)","State Finance Ministers","Centre: 1/3 vote weight","States: 2/3 vote weight","Decisions by 3/4 majority"],
  "NITI Aayog (replaced Planning Commission)":["PM as Chairperson","Governing Council (CMs, LGs)","Vice-Chairperson","Think tank, no fund allocation"],
  "Inter-State Council (Art. 263)":["Set up 1990 (Sarkaria Commission)","Chaired by PM","CMs of all States","Advisory body"],
  "Zonal Councils":["Northern","Central","Eastern","Western","Southern","States Reorganisation Act, 1956"],
  "Fear of the 4 Cs (CBI, CVC, CAG, Courts)":["CBI","CVC","CAG","Courts"],
  "Transparency (RTI Act, 2005)":["Proactive disclosure (Sec. 4)","30-day reply limit","Information Commissions"],
  "Accountability (Lokpal, social audit)":["Lokpal & Lokayuktas Act, 2013","Social audit (MGNREGA)","CAG audits","Parliamentary committees"],
  "e-Governance":["G2C (Govt to Citizen)","G2B (Govt to Business)","G2G (Govt to Govt)","G2E (Govt to Employee)"],
  "Multi-alignment (Quad, SCO, BRICS)":["Quad","SCO","BRICS","G20","I2U2"],
  "3 Fs: Funds, Functions, Functionaries":["Funds","Functions","Functionaries"],
  "11th & 12th Schedules":["11th: 29 subjects (Panchayats)","12th: 18 subjects (Municipalities)"],
  // Economic
  "Skilling (Skill India, PMKVY)":["PMKVY","Skill India Digital Hub","ITIs","Apprenticeships (NAPS)"],
  "Female labour force participation":["Care burden","Safety & mobility","Social norms","Lack of formal jobs"],
  "FRBM Act, 2003":["Fiscal deficit target","Escape clause","N.K. Singh Committee review (2017)"],
  "Quality of expenditure (capex vs revenue)":["Capital expenditure","Revenue expenditure"],
  "Subsidy rationalisation":["Food","Fertiliser","Petroleum (LPG)"],
  "Jan Vishwas Act (decriminalisation)":["Decriminalises minor offences","Amends 183 provisions in 42 Acts (2023)"],
  "PLI schemes":["Mobile phones & electronics","Pharmaceuticals","Automobiles & auto components","ACC batteries","Solar PV modules","Textiles","Food processing"],
  "Financial inclusion (PM Jan Dhan)":["Jan Dhan accounts","PM Jeevan Jyoti Bima Yojana","PM Suraksha Bima Yojana","Atal Pension Yojana","PM MUDRA Yojana"],
  "MSME support":["Udyam registration","CGTMSE credit guarantee","TReDS (invoice discounting)","PM Vishwakarma"],
  "Regional balance (Aspirational Districts)":["Health & Nutrition","Education","Agriculture & Water Resources","Financial Inclusion & Skill Development","Basic Infrastructure"],
  "Exports":["Merchandise exports","Services exports (IT, BPM)","Foreign Trade Policy 2023 ($2 tn by 2030)","RoDTEP scheme","Districts as Export Hubs"],
  "Imports":["Crude oil","Gold","Electronics","Coal","Fertilisers"],
  "Trade deficit":["Merchandise trade deficit","Partly offset by services surplus","Large deficit with China"],
  "Free Trade Agreements":["India–UAE CEPA (2022)","India–Australia ECTA (2022)","India–EFTA TEPA (2024)","India–UK CETA (2025)"],
  "WTO issues":["Public stockholding (food security)","Fisheries subsidies","Appellate Body crisis"],
  "Protectionism & tariffs":["US tariff actions","China+1 supply-chain shift","Non-tariff barriers (EU CBAM)"],
  "FDI":["Automatic route","Government route","Press Note 3 (2020): land-border countries","Top sources: Singapore, Mauritius, USA"],
  "FPI":["Volatile 'hot money'","Equity & debt flows","Bond index inclusion (JP Morgan, 2024)"],
  "Current Account Deficit (CAD)":["Trade balance","Invisibles (services, remittances)","Sustainable level ~2.5% of GDP"],
  "Remittances":["India: largest recipient globally","Gulf & advanced economies"],
  "Forex reserves":["Foreign currency assets","Gold","SDRs","Reserve Tranche Position (IMF)","Import cover (months)"],
  "Exchange rate (Rupee)":["Managed float","RBI intervention","Impact of depreciation","Rupee internationalisation (SRVA)"],
  "External debt":["Short-term vs long-term","External Commercial Borrowings","External debt to GDP ratio"],
  "Inflation (CPI target 4% ± 2%)":["Monetary Policy Committee","Food inflation","Core inflation"],
  "Twin deficits":["Fiscal deficit","Current account deficit"],
  "GDP growth (C + I + G + NX)":["Private consumption","Investment (GFCF)","Government spending","Net exports"],
  "Banking sector health":["NPAs","IBC, 2016","Twin balance sheet problem"],
  "Reducing inequality":["Income","Wealth","Regional","Gender"],
  // Social
  "Articles 38, 46 (DPSP)":["Art. 38: social order for welfare","Art. 46: promote SC/ST & weaker sections"],
  "Reservations":["SC: 15%","ST: 7.5%","OBC: 27%","EWS: 10%"],
  "Protection of vulnerable groups":["Children (POCSO Act, JJ Act)","Women (DV Act, POSH Act)","Elderly (Senior Citizens Act, 2007)","Persons with disabilities (RPwD Act, 2016)","Transgender persons (Act of 2019)","PVTGs (PM-JANMAN)","Migrant workers (e-Shram, ONORC)"],
  "Welfare of SC/ST/OBC":["SC/ST (Prevention of Atrocities) Act, 1989","Post-matric scholarships","NCSC / NCST / NCBC"],
  "Direct Benefit Transfer":["Cash transfers (PM-KISAN)","LPG subsidy (PAHAL)","Scholarships"],
  "JAM trinity":["Jan Dhan","Aadhaar","Mobile"],
  "Grievance redressal":["CPGRAMS","Lok Adalats","Ombudsmen"],
  "Gender budgeting":["Part A: 100% women-specific schemes","Part B: 30–99% for women"],
  "Women's Reservation Act, 2023":["1/3 seats in Lok Sabha","1/3 seats in State Assemblies","Within SC/ST reserved seats too","After post-Census delimitation"],
  "Self-Help Groups":["DAY-NRLM","Lakhpati Didi","SHG–Bank linkage"],
  "Swachh Bharat":["SBM-Gramin (ODF Plus)","SBM-Urban 2.0"],
  "Poshan Abhiyaan":["Stunting","Wasting","Underweight","Anaemia"],
  "Education (NEP 2020)":["5+3+3+4 structure","Mother tongue till Class 5","Multiple entry–exit in higher education","6% of GDP on education"],
  "Health (Ayushman Bharat)":["PM-JAY (₹5 lakh cover)","Ayushman Arogya Mandirs","ABDM (digital health)","PM-ABHIM"],
  "Nutrition":["PM POSHAN (mid-day meal)","ICDS / Anganwadi","NFSA / PMGKAY"],
  "Trust and networks":["Bonding","Bridging","Linking"],
  // Technological
  "Aadhaar (identity)":["UIDAI","Aadhaar Act, 2016","e-KYC"],
  "UPI (payments)":["NPCI","UPI Lite","UPI 123PAY (feature phones)","International linkages"],
  "ONDC / Account Aggregator":["ONDC: open e-commerce network","Account Aggregator: consent-based data sharing"],
  "Defence (positive indigenisation lists)":["Positive Indigenisation Lists","iDEX","Defence Industrial Corridors (UP, Tamil Nadu)"],
  "Semiconductor Mission":["Fabs","ATMP / OSAT units","Design Linked Incentive"],
  "Space (ISRO, IN-SPACe)":["ISRO","IN-SPACe (promoter & authoriser)","NSIL (commercial arm)","Indian Space Policy, 2023"],
  "AI and machine learning":["IndiaAI Mission","Bhashini (language AI)"],
  "IPR concerns":["Patents Act, 1970 – Sec. 3(d)","TRIPS","Compulsory licensing"],
  // Environmental
  "SDGs (Agenda 2030)":["17 Goals","169 Targets","SDG India Index (NITI Aayog)"],
  "Mission LiFE (launched 2022)":["Save energy","Save water","Say no to single-use plastic","Sustainable food systems","Reduce waste","Healthy lifestyles","Reduce e-waste"],
  "Energy transition":["Solar","Wind","Hydro","Nuclear","Green hydrogen"],
  "Green hydrogen mission":["5 MMT production by 2030","SIGHT programme"],
  "Carbon markets":["Carbon Credit Trading Scheme, 2023","Energy Conservation (Amendment) Act, 2022","Article 6, Paris Agreement"],
  "Extended Producer Responsibility":["Plastic","E-waste","Batteries","Tyres","Used oil"],
  "Waste-to-wealth":["Compost","Biogas (GOBARdhan)","Waste-to-energy plants"],
  "Climate finance & tech transfer":["$100 bn/year pledge","NCQG: $300 bn/year by 2035 (COP29)","Green Climate Fund","Loss & Damage Fund"],
  "Coal-dependent workers & regions":["Jharkhand","Chhattisgarh","Odisha"],
  // Legal
  "Equality before law (Art. 14)":["Equality before law","Equal protection of laws","Reasonable classification"],
  "Independent judiciary":["Security of tenure","Collegium system","Salaries charged on Consolidated Fund","Contempt powers"],
  "Naz Foundation / Navtej Johar":["Naz Foundation (Delhi HC, 2009)","Navtej Johar (SC, 2018): Sec. 377 read down"],
  "Public Interest Litigation":["Hussainara Khatoon (1979)","S.P. Gupta (1981)","Epistolary jurisdiction"],
  "Expanded reading of Art. 21":["Right to livelihood","Right to clean environment","Right to education (Art. 21A)","Right to privacy","Right to die with dignity"],
  "Separation of powers":["Legislature","Executive","Judiciary"],
  "Natural justice":["Nemo judex in causa sua (no bias)","Audi alteram partem (hear both sides)","Reasoned decision"],
  "Proportionality test":["Legality","Legitimate aim","Proportionality","Procedural safeguards"],
  "DPDP Act, 2023":["Data Principal rights","Data Fiduciary duties","Data Protection Board","Consent managers"],
  "Aadhaar judgment (2018)":["Upheld for welfare & PAN","Not mandatory for bank accounts / SIMs","Private use (Sec. 57) struck down"],
};

const treeData = {
  name: "PESTEL",
  itemStyle: { color: "#333", borderColor: "#333" },
  label: { fontSize: 16, fontWeight: "bold" },
  children: FACTORS.map((f) => ({
    name: f.name,
    itemStyle: { color: f.color, borderColor: f.color },
    lineStyle: { color: f.color },
    label: { fontSize: 14, fontWeight: "bold", color: f.color },
    children: f.keywords.map((k) => ({
      name: k,
      itemStyle: { color: f.color, borderColor: f.color },
      lineStyle: { color: f.color },
      children: (KEYWORD_ASPECTS[k] || []).map((a) => ({
        name: a,
        itemStyle: { color: "#fff", borderColor: f.color },
        lineStyle: { color: f.color, opacity: 0.6 },
        label: { fontSize: 11, color: "#555" },
        children: (ASPECT_SUBTOPICS[a] || []).map((t) => ({
          name: t,
          symbolSize: 6,
          itemStyle: { color: "#fff", borderColor: f.color },
          lineStyle: { color: f.color, opacity: 0.4 },
          label: { fontSize: 10, color: "#777" },
        })),
      })),
    })),
  })),
};

const TREE_LAYOUTS = {
  radial: {
    layout: "radial",
    top: "14%",
    bottom: "14%",
    left: "14%",
    right: "14%",
    label: { fontSize: 12, color: "#333" },
    leaves: { label: {} },
  },
  // Based on https://echarts.apache.org/examples/en/editor.html?c=tree-basic
  linear: {
    layout: "orthogonal",
    orient: "LR",
    top: "2%",
    bottom: "2%",
    left: "8%",
    right: "22%",
    label: { fontSize: 12, color: "#333", position: "left", verticalAlign: "middle", align: "right" },
    leaves: { label: { position: "right", verticalAlign: "middle", align: "left" } },
  },
};

const RadialTreeView = () => {
  const ref = useRef(null);
  const [layout, setLayout] = useState("radial");

  useEffect(() => {
    const chart = echarts.init(ref.current);
    chart.setOption({
      tooltip: { trigger: "item", triggerOn: "mousemove" },
      series: [
        {
          type: "tree",
          data: [treeData],
          ...TREE_LAYOUTS[layout],
          symbolSize: 10,
          initialTreeDepth: 2,
          roam: true,
          expandAndCollapse: true,
          animationDurationUpdate: 600,
          lineStyle: { width: 1.5, curveness: 0.5 },
          emphasis: { focus: "descendant" },
        },
      ],
    });
    const onResize = () => chart.resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      chart.dispose();
    };
  }, [layout]);

  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", border: "1px solid #999", borderRadius: 20, overflow: "hidden" }}>
          {[["radial", "Radial"], ["linear", "Linear"]].map(([k, label]) => (
            <div
              key={k}
              onClick={() => setLayout(k)}
              style={{
                padding: "4px 14px", cursor: "pointer", fontSize: 14,
                background: layout === k ? "#333" : "#fff", color: layout === k ? "#fff" : "#333",
              }}
            >
              {label}
            </div>
          ))}
        </div>
        <span style={{ color: "#555" }}>
          Click any node to expand / collapse its children. Scroll to zoom, drag to pan.
        </span>
      </div>
      <div ref={ref} style={{ width: "100%", height: 900 }} />
    </>
  );
};

const loadPractice = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

const PracticeView = () => {
  const [saved, setSaved] = useState(loadPractice);
  const [topic, setTopic] = useState(PRACTICE_TOPICS[0]);
  const [showHints, setShowHints] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // storage unavailable — notes just won't persist
    }
  }, [saved]);

  const notes = saved[topic] || {};
  const topics = useMemo(
    () => Array.from(new Set([...PRACTICE_TOPICS, ...Object.keys(saved)])),
    [saved]
  );

  const update = (key, value) =>
    setSaved((s) => ({ ...s, [topic]: { ...(s[topic] || {}), [key]: value } }));

  const clearTopic = () => {
    if (!window.confirm(`Clear all notes for "${topic}"?`)) return;
    setSaved(({ [topic]: _, ...rest }) => rest);
  };

  const filled = FACTORS.filter((f) => (notes[f.key] || "").trim()).length;

  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", justifyContent: "center" }}>
        <input
          list="pestel-topics"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Type or pick a topic"
          style={{ padding: 8, fontSize: 15, minWidth: 280, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <datalist id="pestel-topics">
          {topics.map((t) => <option key={t} value={t} />)}
        </datalist>
        <label style={{ cursor: "pointer" }}>
          <input type="checkbox" checked={showHints} onChange={(e) => setShowHints(e.target.checked)} /> Show hints
        </label>
        <button onClick={clearTopic} style={{ padding: "6px 12px", cursor: "pointer" }}>Clear topic</button>
        <span style={{ color: "#555" }}>{filled}/6 lenses filled</span>
      </div>
      <div style={{ ...styles.grid, marginTop: 14 }}>
        {FACTORS.map((f) => (
          <div key={f.key} style={styles.card(f.color)}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
              <span style={styles.badge(f.color)}>{letter(f)}</span>
              <b style={{ fontSize: 17 }}>{f.name}</b>
            </div>
            {showHints && (
              <ul style={{ ...styles.ul, fontSize: 13, color: "#555", marginBottom: 6 }}>
                {f.questions.map((q) => <li key={q}>{q}</li>)}
              </ul>
            )}
            <textarea
              style={styles.textarea}
              value={notes[f.key] || ""}
              onChange={(e) => update(f.key, e.target.value)}
              placeholder={`${f.name} points for "${topic || "…"}"`}
            />
          </div>
        ))}
      </div>
    </>
  );
};

const VIEWS = [
  ["FRAMEWORK", "Framework", FrameworkView],
  ["TREE", "Radial Tree", RadialTreeView],
  ["EXAMPLES", "Worked Examples", ExamplesView],
  ["PRACTICE", "Practice", PracticeView],
];

const Pestel = () => {
  const [view, setView] = useState("FRAMEWORK");
  const Current = VIEWS.find(([k]) => k === view)[2];
  return (
    <div style={styles.wrap}>
      <h2 style={styles.title}>PESTEL Approach for UPSC</h2>
      <p style={styles.sub}>Political · Economic · Social · Technological · Environmental · Legal</p>
      <div style={styles.tabs}>
        {VIEWS.map(([k, label]) => (
          <div key={k} style={styles.tab(view === k)} onClick={() => setView(k)}>{label}</div>
        ))}
      </div>
      <Current />
    </div>
  );
};

export default Pestel;
