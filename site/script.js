const english = {
  skip: "Skip to content", navWork: "Work", navExperience: "Experience", navAbout: "About", navContact: "Say hello", navProfile: "GitHub profile",
  availability: "Open to internship · Chongqing / Remote", heroOverline: "AI APPLICATIONS · AGENTS · EVALUATION",
  heroTitle: "AI at work.\nResults, made clear.",
  heroIntro: "I'm Haoran Ma (M1r4th0R), a computer science graduate. I've trained and evaluated defect-detection models, and built browser tools and data-audit software around practical needs. I'm looking for an internship in AI applications, agents, or LLM evaluation.",
  heroProjects: "Explore selected work", heroGithub: "GitHub profile", heroCity: "Chongqing, China", heroDegree: "Jiangnan University · Computer Science",
  artLabel: "FIELD NOTES / 01", artCoreKicker: "START WITH THE PROBLEM", artCoreCaption: "BUILD, THEN VERIFY", artNoteOne: "Frame the question", artNoteTwo: "Build the tool", artNoteThree: "Review the result", artFooter: "From a business question to a testable deliverable",
  tickerOne: "AI APPLICATIONS", tickerTwo: "AGENT ENGINEERING", tickerThree: "MODEL EVALUATION", tickerFour: "REAL WORKFLOWS",
  workOverline: "SELECTED WORK / 01—06", workTitle: "Useful things, built around real questions.", workIntro: "A route-energy estimator, a traceable spreadsheet audit, browser screen sharing and small research studies. Each result comes with its evidence and limits.",
  routeKm: "km route", routeClimb: "cumulative climb", routeEnergy: "example uphill energy", evType: "PERSONAL TOOL · ENERGY ESTIMATION", evName: "EV trip energy planner", evDesc: "Estimates energy use from route elevation, weather, load, and climate settings, separating uphill consumption from downhill recovery. The Chongqing–Xian nü shan route is a model example, not a road test.",
  liveDemo: "Live demo", sourceCode: "Source", auditInput: "10 input workbooks", auditOutput: "1 traceable result", accepted: "Accepted", duplicate: "Duplicates", review: "Review", auditRows: "simulated order rows", auditStamp: "SOURCE FOR EVERY ROW", auditType: "DATA QUALITY · TRACEABLE MERGE", auditName: "Order merge & audit", auditDesc: "Merges order workbooks, checks fields, and separates conflicts for review. Every row retains its source file, sheet, and row number. The sample uses fictional data; exceptions are kept visible.", viewReport: "View sample report",
  shareScreen: "Choose a screen", watchLive: "Watch live", shareCaption: "BROWSER · ONE ROOM · ONE VIEWER", shareType: "WEBRTC · REAL-TIME COLLABORATION", shareDesc: "Share a screen, window, or browser tab through a room link in a desktop browser. Media first attempts a direct connection and can use a TURN relay; success depends on both networks and public services.",
  momentum: "Momentum", equalWeight: "Equal-weight hold", quantNote: "Compare against baselines, not just returns", quantType: "QUANT RESEARCH · EVALUATION & BASELINES", quantDesc: "Separates strategy backtests, model evaluation, and forward LLM prediction logs. The 2023–24 momentum backtest returned 6.50% annualized, below the same universe's 28.46% equal-weight hold. The universe has survivorship bias.", viewDashboard: "View research page",
  dnaMetric: "one simulated validation run", dnaType: "MACHINE LEARNING · DEBUGGING", dnaDesc: "Started with simulated sequence classification near chance, compared a logistic-regression baseline, and investigated the classifier head. 68.25% is one validation run on a small dataset and a single seed; it does not generalize to real sequences.", readExperiment: "Read experiment notes",
  father: "Father", elderBrother: "older brother", uncle: "Uncle", kinshipCaption: "Look up common Chinese kinship terms by relationship path", kinshipType: "UTILITY · RELATION LOOKUP", kinshipName: "Chinese Kinship Calculator", kinshipDesc: "Find kinship terms by following a relationship path, searching, or browsing by generation. Results come from a built-in table; unlisted paths are marked unknown.",
  experienceOverline: "FIELD EXPERIENCE / 2026", experienceTitle: "Models, tested against production questions.", experienceIntro: "Started with data and annotation rules, then aligned with business teams on how model outputs fit into the actual workflow.", experienceLocation: "Chongqing · BOE B8 Array", experienceTeam: "TEST SECTION · AI ALGORITHM", experienceRole: "AI Algorithm Engineer", experienceDesc: "Contributed to electronic-paper and oxide DGS defect detection: prepared datasets and annotation guidelines, trained and evaluated YOLO models, helped set thresholds, and followed model maintenance with production and algorithm teams.", metricAuto: "team production-line auto-decision rate", metricReview: "team manual re-inspection rate", experienceNote: "These are team-level production-line metrics, not individual output, single-model accuracy, or yield improvement.", secondaryRole: "Inspur Communication Technology · Test Engineering Intern", secondaryDesc: "Worked on client and server testing, requirements alignment, and delivery communication.", boePrototype: "Personal prototype: work-notes assistant",
  aboutOverline: "ABOUT / HOW I THINK", aboutTitle: "Start with who needs the result.\nThen choose the technology.", aboutText: "I graduated in Computer Science from Jiangnan University. Beyond model metrics, I care about where data comes from, how boundaries are set, whether users can understand the output, and how to trace failures.", aboutPointOne: "Turn business questions into testable inputs, outputs, and evaluation criteria.", aboutPointTwo: "After a prototype works, document its limits, edge cases, and next checks.", aboutPointThree: "Translate technical findings into clear next steps for cross-functional teams.",
  contactOverline: "OPEN TO INTERNSHIP", contactTitle: "Have an internship in mind?\nLet's talk.", contactEmail: "Email me", footerLine: "Clear questions. Careful results."
};

const nodes = [...document.querySelectorAll("[data-copy]")];
for (const node of nodes) {
  node.dataset.zh = [...node.childNodes]
    .map((child) => child.nodeName === "BR" ? "\n" : child.textContent)
    .join("");
}
const toggle = document.getElementById("languageToggle");
let language = "zh";

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  for (const node of nodes) {
    const key = node.dataset.copy;
    node.textContent = next === "zh" ? node.dataset.zh : (english[key] || node.dataset.zh);
  }
  toggle.textContent = next === "zh" ? "EN" : "中文";
  toggle.setAttribute("aria-label", next === "zh" ? "Switch to English" : "切换到中文");
  document.title = next === "zh" ? "M1r4th0R — AI 应用与工程实践" : "M1r4th0R — AI Applications & Engineering";
  document.querySelector('meta[name="description"]').content = next === "zh"
    ? "马昊然（M1r4th0R）的个人作品集：AI 应用、Agent、模型评测与工程项目。正在寻找实习机会。"
    : "Portfolio of Haoran Ma (M1r4th0R): AI applications, agents, model evaluation, and engineering projects. Open to internship opportunities.";
}

toggle.addEventListener("click", () => setLanguage(language === "zh" ? "en" : "zh"));
document.getElementById("year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window) {
  const projectObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle("in-view", entry.isIntersecting);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll(".project-card").forEach((card) => projectObserver.observe(card));
}
