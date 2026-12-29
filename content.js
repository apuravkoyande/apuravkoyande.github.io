/* =====================================================================
   CONTENT FILE — this is the ONLY file you need to edit.
   To update the site: paste this file into Claude (free is fine) and say
   e.g. "Add this publication: ..." or "Move student X to alumni".
   Then replace this file on GitHub with Claude's new version.
   Rules: keep quotes "..." and commas between items. Leave a field as ""
   if you don't need it. Lines starting with // are notes and are ignored.
   ===================================================================== */

const SITE = {
  labName: "SPARK Lab",
  labFull: "Sustainable Processes, AI & Research for Knowledge",
  tagline: "Carbon sequestration, microalgae biorefinery & sustainable process engineering",
  pi: {
    name: "Dr Apurav Krishna Koyande",
    title: "Lecturer, Department of Chemical Engineering",
    affiliation: "Universiti Teknologi PETRONAS (UTP), Seri Iskandar, Perak, Malaysia",
    centres: ["Researcher, Center for Sustainable Energy, Environment and Social Innovation (SEnSI)"],   // research centre affiliations
    credentials: "PhD (Chemical Engineering), AMIChemE, HRDC-Certified Trainer",
    photo: "images/pi.jpg",          // upload your photo to images/pi.jpg
    email: "apurav@utp.edu.my",
    cv: "",                          // CV is shared on request by email (see cvRequest below)
    cvRequest: {
      subject: "CV request via SPARK Lab website",
      body: "Dear Dr Apurav,\n\nI came across your SPARK Lab website and am interested to know more about you and your research. I would be grateful if you could share a copy of your CV.\n\nKind regards,\n[Your name]\n[Your institution / organisation]"
    },
    links: {
      "Google Scholar": "https://scholar.google.com/citations?user=VfcZx9IAAAAJ&hl=en",
      "ORCID": "https://orcid.org/0000-0002-6129-6154",
      "Scopus": "https://www.scopus.com/authid/detail.uri?authorId=57204392888",
      "ResearchGate": "https://www.researchgate.net/profile/Apurav-Koyande-2",
      "LinkedIn": "https://www.linkedin.com/in/apurav-koyande/"
    },
    bio: [
      "Dr Apurav Krishna Koyande is a Lecturer in the Department of Chemical Engineering at Universiti Teknologi PETRONAS (UTP), where he teaches Fluid Mechanics and Advanced Process Control and coordinates the CAPSTONE Plant Design Project. His research spans environment and energy: enhanced mineral weathering for carbon sequestration, microalgae biorefinery, passive radiative cooling materials, life cycle assessment, and engineering education.",
      "He received his PhD in Chemical Engineering from the University of Nottingham Malaysia (2021) on the biorefinery of Chlorella sp. using integrated multiphasic systems, followed by a postdoctoral fellowship (2022–2024) on enhanced weathering of minerals for gigatonne-scale carbon sequestration, funded by Cquestr8 Sdn Bhd. He has secured RM 294k in research funding as Principal Investigator, with industry and international partners including PETRONAS, and has been listed among the World's Top 2% Scientists (Elsevier–Stanford) in 2024, 2025 and 2026."
    ]
  },

  // Recruiting banner shown on the home page. Set to "" to hide.
  recruiting: "SPARK Lab welcomes motivated FYP, MSc, PhD and visiting students interested in carbon sequestration, microalgae and sustainable process engineering. Email Dr Koyande with your CV and a short note on your interests.",

  // ---------- RESEARCH THEMES ----------
  themes: [
    { title: "Carbon dioxide removal", text: "Enhanced mineral weathering and carbon-negative construction materials for permanent CO2 storage." },
    { title: "Microalgae biorefinery", text: "Liquid biphasic and triphasic flotation systems for recovering proteins, lipids and high-value products from microalgae." },
    { title: "Passive radiative cooling", text: "Emissive paint and coating formulations that cool buildings below ambient temperature in tropical climates." },
    { title: "Sustainability assessment", text: "Life cycle assessment and system dynamics modelling for industry and energy policy." },
    { title: "Engineering education", text: "Gamified and collaborative learning for chemical engineering students." }
  ],

  // ---------- PROJECTS & GRANTS ----------
  // status: "Ongoing" or "Completed"
  projects: [
    { title: "Accelerated carbon mineralization of basaltic feedstocks for the manufacture of net-negative value-added products", status: "Ongoing", years: "", funding: "Fundamental Research Grant (FRG), Yayasan UTP — RM 199,100", role: "Principal Investigator", summary: "Speeding up the mineralization of CO2 in basaltic rock feedstocks to make products that store more carbon than they emit.", image: "" },
    { title: "Green cement for carbon sequestration: a study on next-generation concrete binders", status: "Ongoing", years: "", funding: "International Collaborative Research Fund (ICRF) — RM 60,000, with University of Nottingham Malaysia & Institut Teknologi Sepuluh Nopember (ITS), Indonesia", role: "Principal Investigator", summary: "Developing next-generation concrete binders that lock away CO2.", image: "" },
    { title: "Modelling CO2 solubility in water and brine", status: "Completed", years: "", funding: "Short Term Internal Research Fund (STIRF), UTP — RM 20,000", role: "Principal Investigator", summary: "Modelling how much CO2 dissolves in water and brine, a key input for carbon storage.", image: "" },
    { title: "Socratic AI tutor as a diagnostic tool: adapting chemical engineering fluid mechanics teaching through chat logs", status: "Ongoing", years: "", funding: "Scholarship of Teaching & Learning (SoTL) Grant — RM 15,000", role: "Principal Investigator", summary: "Using students' conversations with a Socratic AI tutor to find where they struggle and adapt fluid mechanics teaching.", image: "" },
    { title: "Enhanced weathering of minerals for carbon sequestration", status: "Completed", years: "2022 – 2024", funding: "Cquestr8 Sdn Bhd (industry-funded)", role: "Postdoctoral Research Fellow, University of Nottingham Malaysia", summary: "Experimental hypothesis testing and modelling of the potential for gigatonne-scale carbon sequestration through accelerated mineral weathering.", image: "" },
    { title: "Passive radiative cooling coatings", status: "Completed", years: "2022 – 2024", funding: "", role: "Co-supervisor", summary: "Sub-ambient cooling paints using barium sulfate, calcium carbonate and acrylic-PVDF binders under Malaysia's tropical climate.", image: "" },
    { title: "Carbon-negative concrete", status: "Completed", years: "", funding: "", role: "Supervisor (MPhil)", summary: "Developing concrete formulations that store more CO2 than they emit.", image: "" },
    { title: "Life cycle assessment (LCA) tool", status: "Completed", years: "", funding: "Industry consultancy", role: "Consultant", summary: "Developed and delivered a life cycle assessment tool, in accordance with ISO 14067, for a consulting company.", image: "" },
    { title: "Microalgae biorefinery using multiphasic systems", status: "Completed", years: "2018 – 2021", funding: "", role: "PhD research, University of Nottingham Malaysia", summary: "Biorefinery of Chlorella sp. using integrated multiphasic systems for biofuel, feed and wound-healing applications.", image: "" }
  ],

  // ---------- PEOPLE ----------
  // type: "PhD", "MSc", "MPhil", "FYP", "Visiting" (shown under International visiting researchers), "Research Assistant"
  // status: "Current" or "Alumni"
  // Replace the examples below with real names.
  people: [
    { name: "Nur Anis Natasha binti Mohd Azlan", type: "MSc", status: "Current", years: "Oct 2026 – ", topic: "Accelerated carbon mineralisation of basaltic feedstocks for permanent CO₂ sequestration", cosupervisor: "", from: "", now: "", photo: "images/nur-anis-natasha.jpg" },
    { name: "Aszfinatul Syahirah binti Aszrulazemi", type: "FYP", status: "Current", years: "Sep 2026 – Apr 2027", topic: "Superhydrophobic bilayer coating for passive daytime radiative cooling", cosupervisor: "", from: "UTP", now: "", photo: "" },
    { name: "Yasmin Adriana binti Akhmar", type: "FYP", status: "Alumni", years: "May – Dec 2026", topic: "Development of hybrid TiO₂–BaSO₄ radiative cooling coatings for tropical climates", cosupervisor: "", from: "UTP", now: "", photo: "" },
    { name: "Ryan Buja anak Usik", type: "FYP", status: "Alumni", years: "Jan – Aug 2026", topic: "Subambient passive radiative cooling with PMMA and TiO₂", cosupervisor: "", from: "UTP", now: "", photo: "" },
    { name: "Liroshen Kumar a/l Kailasam", type: "FYP", status: "Alumni", years: "Jan – Aug 2026", topic: "Mineral carbonation-derived concrete binders for net zero concrete (fly ash and MgCO₃ & SiO₂)", cosupervisor: "", from: "UTP", now: "", photo: "" },
    { name: "Bunga Asih Putri Aprillia", type: "FYP", status: "Alumni", years: "Jan – Aug 2026", topic: "Machine learning driven prediction of CO₂ solubility in brine", cosupervisor: "", from: "UTP", now: "", photo: "" },
    { name: "Shraddha Virkar", type: "Visiting", status: "Alumni", years: "Jan – Aug 2026", topic: "Research attachment: mineral carbonation-derived concrete binders for net zero concrete (fly ash and MgCO₃ & SiO₂)", cosupervisor: "", from: "BITS Pilani, Hyderabad Campus, India", now: "", photo: "images/shraddha-virkar.jpg" },
    { name: "Dhruv Dashwant", type: "Visiting", status: "Alumni", years: "Apr – Jun 2026", topic: "Research attachment: superhydrophobic bilayer coating for passive daytime radiative cooling", cosupervisor: "", from: "TKIET Warana University, Maharashtra, India", now: "", photo: "images/dhruv-dashwant.jpg" },
    { name: "Siti Alya", type: "FYP", status: "Alumni", years: "Jan – Aug 2025", topic: "Subambient passive radiative cooling with barium sulfate reflective paint", cosupervisor: "", from: "UTP", now: "", photo: "" },
    { name: "Virrano Saputra", type: "FYP", status: "Alumni", years: "Jan – Aug 2025", topic: "Subambient passive radiative cooling with reflective paints (MgO-PMMA)", cosupervisor: "", from: "UTP", now: "", photo: "" }
  ],

  // ---------- LAB LIFE (photo gallery, newest first) ----------
  // caption is optional. Put full-size photos in images/gallery/ (thumb = smaller copy, or the same file).
  gallery: [
    { src: "images/gallery/20260722-111344.jpg", thumb: "images/gallery/20260722-111344-t.jpg", date: "Jul 2026", caption: "" },
    { src: "images/gallery/20260722-111340.jpg", thumb: "images/gallery/20260722-111340-t.jpg", date: "Jul 2026", caption: "" },
    { src: "images/gallery/20260716-124334.jpg", thumb: "images/gallery/20260716-124334-t.jpg", date: "Jul 2026", caption: "" },
    { src: "images/gallery/20260707-142431.jpg", thumb: "images/gallery/20260707-142431-t.jpg", date: "Jul 2026", caption: "" },
    { src: "images/gallery/20260703-121722.jpg", thumb: "images/gallery/20260703-121722-t.jpg", date: "Jul 2026", caption: "" },
    { src: "images/gallery/20260703-115702.jpg", thumb: "images/gallery/20260703-115702-t.jpg", date: "Jul 2026", caption: "" },
    { src: "images/gallery/20260703-113051.jpg", thumb: "images/gallery/20260703-113051-t.jpg", date: "Jul 2026", caption: "" },
    { src: "images/gallery/20260703-112909.jpg", thumb: "images/gallery/20260703-112909-t.jpg", date: "Jul 2026", caption: "" },
    { src: "images/gallery/20260629-144425.jpg", thumb: "images/gallery/20260629-144425-t.jpg", date: "Jun 2026", caption: "" },
    { src: "images/gallery/20260622-160532.jpg", thumb: "images/gallery/20260622-160532-t.jpg", date: "Jun 2026", caption: "" },
    { src: "images/gallery/20260206-152153.jpg", thumb: "images/gallery/20260206-152153-t.jpg", date: "Feb 2026", caption: "" },
    { src: "images/gallery/20260105-141517.jpg", thumb: "images/gallery/20260105-141517-t.jpg", date: "Jan 2026", caption: "" },
    { src: "images/gallery/20260105-121840.jpg", thumb: "images/gallery/20260105-121840-t.jpg", date: "Jan 2026", caption: "" },
    { src: "images/gallery/20250930-180240.jpg", thumb: "images/gallery/20250930-180240-t.jpg", date: "Sep 2025", caption: "" },
    { src: "images/gallery/20250930-180227.jpg", thumb: "images/gallery/20250930-180227-t.jpg", date: "Sep 2025", caption: "" },
    { src: "images/gallery/20250624-134317.jpg", thumb: "images/gallery/20250624-134317-t.jpg", date: "Jun 2025", caption: "" },
    { src: "images/gallery/20250624-120303.jpg", thumb: "images/gallery/20250624-120303-t.jpg", date: "Jun 2025", caption: "" }
  ],

  // ---------- PUBLICATIONS ----------
  // type: "Journal", "Book chapter", "Conference"
  // Your name is bolded automatically. Corresponding authors marked with *.
  // Optional: tags: ["Q1"] adds badges; pdf: "files/paper.pdf" adds a PDF button. "Review" and "Accepted" badges are added automatically.
  publications: [
    { year: 2026, type: "Journal", authors: "Samatra, M.Y., Hii, C.L.*, Lim, S.S., Azizan, N.A., Tan, C.H., Chuo, K.M.J., Koyande, A.K., Djaeni, M.", title: "Freeze drying of edible insects and derived protein products: A review", venue: "Drying Technology", volume: "Accepted", doi: "", tags: ["Q2"] },
    { year: 2026, type: "Journal", authors: "Koyande, A.K.*, Wong, X.Y.", title: "Kahoot! supported collaborative learning in first-year chemical engineering fluid mechanics: A multi-cohort pedagogical evaluation", venue: "Education for Chemical Engineers", volume: "Accepted", doi: "", tags: ["Q1"] },
    { year: 2025, type: "Journal", authors: "Tan, C.H., Hii, C.L.*, Ibrahim, A., Tung, S.E.H., Koyande, A.K., Chuo, K.M.J., Guggilla, M., Degraeve, P.", title: "Algae processing: Harnessing a sustainable protein source to combat food insecurity", venue: "ACS Food Science & Technology", volume: "", doi: "10.1021/acsfoodscitech.5c00443" },
    { year: 2025, type: "Journal", authors: "Yang, D.L.J., Maexin, E.C., Koyande, A.K., Hong, W.T., Khoiroh, I.*", title: "Harnessing acrylic-PVDF binders in paint formulation for enhanced passive cooling performance", venue: "Applied Energy", volume: "377, 124510", doi: "10.1016/j.apenergy.2024.124510", tags: ["Q1"] },
    { year: 2023, type: "Journal", authors: "Joseph, W.R., Tan, J.Y., Koyande, A.K., Khoiroh, I.*, Joynson, J., Willis, S.", title: "Subambient passive radiative cooling effects of barium sulfate and calcium carbonate paints under Malaysia's tropical climate", venue: "Environmental Science: Advances", volume: "2, 1662–1679", doi: "10.1039/D3VA00161J" },
    { year: 2023, type: "Journal", authors: "Kamal, H., Habib, H.M., Ali, A., Show, P.L., Koyande, A.K., Kheadr, E., Ibrahim, W.H.*", title: "Food waste valorization potential: Fiber, sugar, and color profiles of 18 date seed varieties (Phoenix dactylifera, L.)", venue: "Journal of the Saudi Society of Agricultural Sciences", volume: "22(2), 133–138", doi: "10.1016/j.jssas.2022.11.001" },
    { year: 2022, type: "Journal", authors: "Peter, A.P., Yew, G.Y., Tang, D.Y.Y., Koyande, A.K., Chew, K.W.*, Show, P.L.*", title: "Microalgae's prospects in attaining sustainable economic and environmental development", venue: "Journal of Biotechnology", volume: "357, 18–27", doi: "10.1016/j.jbiotec.2022.08.009", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Peter, A.P., Chew, K.W., Koyande, A.K., Munawaroh, H.S.H., Bhatnagar, A., Tao, Y., Sun, C., Sun, F., Ma, Z., Show, P.L.*", title: "Integrated microalgae culture with food processing waste for wastewater remediation and enhanced biomass productivity", venue: "Chinese Chemical Letters", volume: "", doi: "10.1016/j.cclet.2022.08.001", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Shadman, S., Khalid, P.A., Hanafiah, M.M., Koyande, A.K., Islam, M.A., Bhuiyan, S.A., Woon, K.S., Show, P.L.*", title: "The carbon sequestration potential of urban public parks of densely populated cities to improve environmental sustainability", venue: "Sustainable Energy Technologies and Assessments", volume: "52, 102064", doi: "10.1016/j.seta.2022.102064", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Munawaroh, H.S.H., Hazmatulhaq, F., Gumilar, G.G., Pratiwi, R.N., Kurniawan, I., Ningrum, A., Hidayati, N.A., Koyande, A.K., Kumar, P.S., Show, P.L.*", title: "Microalgae as a potential sustainable solution to environment health", venue: "Chemosphere", volume: "295, 133740", doi: "10.1016/j.chemosphere.2022.133740", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Peter, A.P., Tan, X., Lim, J.Y., Chew, K.W., Koyande, A.K., Show, P.L.*", title: "Environmental analysis of Chlorella vulgaris cultivation in large scale closed system under waste nutrient source", venue: "Chemical Engineering Journal", volume: "433, 134254", doi: "10.1016/j.cej.2021.134254", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Shadman, S., Chin, C.M.M., Sakundarini, N., Yap, E.H., Fairuz, S., Wong, X.Y., Khalid, P.A., Karimi, F., Karaman, C., Mofijur, M., Koyande, A.K.*, Show, P.L.*", title: "A system dynamics approach to pollution remediation and mitigation based on increasing the share of renewable resources", venue: "Environmental Research", volume: "205, 112458", doi: "10.1016/j.envres.2021.112458", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Munawaroh, H.S.H.*, Sunarya, Y., Anwar, B., Priatna, E., Risa, H., Koyande, A.K.*, Show, P.L.*", title: "Protoporphyrin extracted from biomass waste as sustainable corrosion inhibitors of T22 carbon steel in acidic environments", venue: "Sustainability", volume: "14(6), 3622", doi: "10.3390/su14063622", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Pocha, C.K.R., Chia, S.R., Chia, W.Y., Koyande, A.K., Nomanbhay, S., Chew, K.W.*", title: "Utilization of agricultural lignocellulosic wastes for biofuels and green diesel production", venue: "Chemosphere", volume: "290, 133246", doi: "10.1016/j.chemosphere.2021.133246", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Rozina, Ahmad, M., Asif, S., Mubashir, M., Bokhari, A., Sultana, S., Mukhtar, A., Zafar, M., Bazmi, A.A., Ullah, S., Khan, M.S., Koyande, A.K., Mofijur, M., Show, P.L.*", title: "Conversion of the toxic and hazardous Zanthoxylum armatum seed oil into methyl ester using green and recyclable silver oxide nanoparticles", venue: "Fuel", volume: "310, 122296", doi: "10.1016/j.fuel.2021.122296", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Peter, A.P., Koyande, A.K., Chew, K.W., Ho, S.H., Chen, W.H., Chang, J.S., Krishnamoorthy, R., Banat, F., Show, P.L.*", title: "Continuous cultivation of microalgae in photobioreactors as a source of renewable energy: Current status and future challenges", venue: "Renewable and Sustainable Energy Reviews", volume: "154, 111852", doi: "10.1016/j.rser.2021.111852", tags: ["Q1"] },
    { year: 2022, type: "Journal", authors: "Khan, N.A., Bokhari, A., Mubashir, M., El Morabet, R., Khan, R.A., Alsubih, M., Azam, M., Saqib, S., Mukhtar, A., Koyande, A.K., Show, P.L.*", title: "Treatment of hospital wastewater with submerged aerobic fixed film reactor coupled with tube-settler", venue: "Chemosphere", volume: "131838", doi: "10.1016/j.chemosphere.2021.131838", tags: ["Q1"] },
    { year: 2021, type: "Journal", authors: "Nair, K., Shadman, S., Chin, C.M.M., Sakundarini, N., Yap, E.H., Koyande, A.K.*", title: "Developing a system dynamics model to study the impact of renewable energy in the short- and long-term energy security", venue: "Materials Science for Energy Technologies", volume: "4, 391–397", doi: "10.1016/j.mset.2021.09.001" },
    { year: 2021, type: "Journal", authors: "Peter, A.P., Chew, K.W., Koyande, A.K., Yuk-Heng, S., Ting, H.Y., Rajendran, S., Munawaroh, H.S.H., Yoo, C.K., Show, P.L.*", title: "Cultivation of Chlorella vulgaris on dairy waste using vision imaging for biomass growth monitoring", venue: "Bioresource Technology", volume: "125892", doi: "10.1016/j.biortech.2021.125892", tags: ["Q1"] },
    { year: 2021, type: "Journal", authors: "Koyande, A.K., Chew, K.W., Manickam, S., Chang, J.S., Show, P.L.*", title: "Challenges and opportunities in the emerging algal nanotechnology for the generation of high-value pharmaceuticals and nutraceuticals", venue: "Trends in Food Science & Technology", volume: "116, 290–302", doi: "10.1016/j.tifs.2021.07.026", tags: ["Q1"] },
    { year: 2021, type: "Journal", authors: "Asif, S., Mubashir, M., Klemeš, J.J., Saqib, S., Mukhtar, A., Bokhari, A., Lukose, J., Koyande, A.K., Chew, K.W., Show, P.L.*", title: "Enhanced production of non-edible Xanthium spinosum based biodiesel using waste biomass under dynamic conditions", venue: "Biomass Conversion and Biorefinery", volume: "", doi: "10.1007/s13399-021-01804-3", tags: ["Q1"] },
    { year: 2021, type: "Journal", authors: "Lanh, P.T., Nguyen, H.M., Duong, B.T.T., Hoa, N.T., Thom, L.T., Tam, L.T., Thu, H.T., Nha, V.V., Hong, D.D., Mouradov, A., Koyande, A.K., Show, P.L.*, Quyen, D.V.*", title: "Generation of microalga Chlamydomonas reinhardtii expressing VP28 protein as oral vaccine candidate for shrimps against White Spot Syndrome Virus (WSSV) infection", venue: "Aquaculture", volume: "540, 736737", doi: "10.1016/j.aquaculture.2021.736737", tags: ["Q1"] },
    { year: 2021, type: "Journal", authors: "Dawood, S., Koyande, A.K., Ahmad, M., Mubashir, M., Asif, S., Klemeš, J.J., Bokhari, A., Saqib, S., Lee, M., Qyyum, M.A.*, Show, P.L.*", title: "Synthesis of biodiesel from non-edible (Brachychiton populneus) oil in the presence of nickel oxide nanocatalyst: Parametric and optimisation studies", venue: "Chemosphere", volume: "278, 130469", doi: "10.1016/j.chemosphere.2021.130469", tags: ["Q1"] },
    { year: 2021, type: "Journal", authors: "Koyande, A.K., Chew, K.W., Show, P.L., Munawaroh, H.S.H., Chang, J.S.*", title: "Liquid triphasic systems as sustainable downstream processing of Chlorella sp. biorefinery for potential biofuels and feed production", venue: "Bioresource Technology", volume: "333, 125075", doi: "10.1016/j.biortech.2021.125075", tags: ["Q1"] },
    { year: 2021, type: "Journal", authors: "Yang, J., Lu, J., Zhu, Q., Tao, Y., Zhu, Q., Guo, C., Fang, Y., Chen, L., Koyande, A.K., Wang, S., Show, P.L.*", title: "Isolation and characterization of a novel Lactobacillus plantarum MMB-07 from traditional Suanyu for Acanthogobius hasta fermentation", venue: "Journal of Bioscience and Bioengineering", volume: "132(2), 161–166", doi: "10.1016/j.jbiosc.2020.12.016", tags: ["Q2"] },
    { year: 2020, type: "Journal", authors: "Lin, T.Y., Chai, W.S., Chen, S.J., Shih, J.Y., Koyande, A.K., Liu, B.L., Chang, Y.K.*", title: "Removal of soluble microbial products and dyes using heavy metal wastes decorated on eggshell", venue: "Chemosphere", volume: "128615", doi: "10.1016/j.chemosphere.2020.128615", tags: ["Q1"] },
    { year: 2020, type: "Journal", authors: "Tang, D.Y.Y., Yew, G.Y., Koyande, A.K., Chew, K.W., Vo, D.V.N., Show, P.L.*", title: "Green technology for the industrial production of biofuels and bioproducts from microalgae: a review", venue: "Environmental Chemistry Letters", volume: "18, 1967–1985", doi: "10.1007/s10311-020-01052-3", tags: ["Q1"] },
    { year: 2020, type: "Journal", authors: "Munawaroh, H.S.H., Gumilar, G.G., Nurjanah, F., Yuliani, G., Kurnia, D., Wulandari, A.P., Kurniawan, I., Ningrum, A., Koyande, A.K., Show, P.L.*", title: "In-vitro molecular docking analysis of microalgae extracted phycocyanin as an anti-diabetic candidate", venue: "Biochemical Engineering Journal", volume: "161, 107666", doi: "10.1016/j.bej.2020.107666", tags: ["Q1"] },
    { year: 2020, type: "Journal", authors: "Munawaroh, H.S.H., Gumilar, G.G., Alifia, C.R., Marthania, M., Stellasary, B., Yuliani, G., Wulandari, A.P., Kurniawan, I., Hidayat, R., Ningrum, A., Koyande, A.K., Show, P.L.*", title: "Photostabilization of phycocyanin from Spirulina platensis modified by formaldehyde", venue: "Process Biochemistry", volume: "94, 297–304", doi: "10.1016/j.procbio.2020.04.021", tags: ["Q2"] },
    { year: 2020, type: "Journal", authors: "Koyande, A.K., Tanzil, V., Dharan, H.M., Subramaniam, M., Robert, R.N., Lau, P.L., Khoiroh, I., Show, P.L.*", title: "Integration of osmotic shock assisted liquid biphasic system for protein extraction from microalgae Chlorella vulgaris", venue: "Biochemical Engineering Journal", volume: "157, 107532", doi: "10.1016/j.bej.2020.107532", tags: ["Q1"] },
    { year: 2020, type: "Journal", authors: "Koyande, A.K., Chew, K.W., Lim, J.W., Lam, M.K., Ho, Y.C., Show, P.L.*", title: "Biorefinery of Chlorella sorokiniana using ultra sonication assisted liquid triphasic flotation system", venue: "Bioresource Technology", volume: "303, 122931", doi: "10.1016/j.biortech.2020.122931", tags: ["Q1"] },
    { year: 2019, type: "Journal", authors: "Koyande, A.K., Show, P.L., Guo, R., Tang, B., Ogino, C., Chang, J.S.*", title: "Bio-processing of algal bio-refinery: a review on current advances and future perspectives", venue: "Bioengineered", volume: "10(1), 574–592", doi: "10.1080/21655979.2019.1679697", tags: ["Q2"] },
    { year: 2019, type: "Journal", authors: "Koyande, A.K., Chew, K.W., Lim, J.W., Lee, S.Y., Lam, M.K., Show, P.L.*", title: "Optimization of protein extraction from Chlorella vulgaris via novel sugaring-out assisted liquid biphasic electric flotation system", venue: "Engineering in Life Sciences", volume: "19(12), 968–977", doi: "10.1002/elsc.201900068" },
    { year: 2019, type: "Journal", authors: "Koyande, A.K., Chew, K.W., Rambabu, K., Tao, Y., Chu, D.T., Show, P.L.*", title: "Microalgae: a potential alternative to health supplementation for humans", venue: "Food Science and Human Wellness", volume: "8(1), 16–24", doi: "10.1016/j.fshw.2019.03.001", tags: ["Q1"] },
    { year: 2018, type: "Journal", authors: "Chung, C.Y., Selvarajoo, A.*, Sethu, V., Koyande, A.K., Lim, A.A.Z.C.", title: "Treatment of palm oil mill effluent (POME) by coagulation flocculation process using peanut–okra and wheat germ–okra", venue: "Clean Technologies and Environmental Policy", volume: "20, 1951–1970", doi: "10.1007/s10098-018-1619-y" },

    // Book chapters
    { year: 2024, type: "Book chapter", authors: "Koyande, A.K., Show, P.L.*", title: "Microalgae harvest technology", venue: "Handbook of Biorefinery Research and Technology: Production of Biofuels and Biochemicals", volume: "705–730", doi: "" },
    { year: 2023, type: "Book chapter", authors: "Koyande, A.K., Hong, T.R., Chew, K.W., Show, P.L.*", title: "Conventional designs for multiphase liquid separation", venue: "Principles of Multiple-Liquid Separation Systems", volume: "171–186", doi: "" },
    { year: 2021, type: "Book chapter", authors: "Koyande, A.K., Devadas, V.V., Chew, K.W., Show, P.L.*", title: "Industrial perspective of Industry 5.0", venue: "The Prospect of Industry 5.0 in Biomanufacturing", volume: "p. 305", doi: "" },
    { year: 2020, type: "Book chapter", authors: "Koyande, A.K., Abbas, M.A., Lee, S.Y., Show, P.L.*", title: "Electricity-assisted liquid biphasic system", venue: "Liquid Biphasic System: Fundamentals and Applications in Bioseparation Technology", volume: "p. 187", doi: "" },
    { year: 2020, type: "Book chapter", authors: "Koyande, A.K., Mistry, B., Lee, S.Y., Show, P.L.*", title: "Flotation-assisted liquid biphasic system", venue: "Liquid Biphasic System: Fundamentals and Applications in Bioseparation Technology", volume: "p. 105", doi: "" },

    // Conference & other articles (add year if different)
    { year: 2025, type: "Conference", authors: "Koyande, A.K.", title: "Fostering collaborative learning through gamification tools", venue: "NCENT Conference, KPTM Ipoh", volume: "", doi: "" }
  ],

  // ---------- TALKS & OUTREACH ----------
  // Online talks, webinars, sharing sessions and articles for a general audience. Newest first.
  // type: "Webinar", "Talk", "Workshop", "Article"
  talks: [
    { date: "Nov 2026", type: "Webinar", title: "Ask, Don't Tell: A Socratic AI Tutor in Action", host: "Digitally Enhanced Education Webinars", url: "https://www.youtube.com/watch?v=Zxskyeri4fw" },
    { date: "May 2026", type: "Article", title: "The key to reducing exam anxiety? Better communication", host: "Times Higher Education Campus (with Bhajan Lal Rahanu)", url: "https://www.timeshighereducation.com/campus/key-reducing-exam-anxiety-better-communication" },
    { date: "2025", type: "Article", title: "Test students' understanding, not their memory", host: "Times Higher Education Campus", url: "https://www.timeshighereducation.com/campus/test-students-understanding-not-their-memory" }
  ],

  // ---------- AWARDS & RECOGNITION ----------
  // category: "Research" or "Service" (Service shows in a separate list)
  awards: [
    { year: 2026, title: "World's Top 2% Scientists", by: "Elsevier & Stanford University", category: "Research" },
    { year: 2026, title: "Top 5% Scientists in the world", by: "SciRank Global registry", category: "Research" },
    { year: 2025, title: "World's Top 2% Scientists", by: "Elsevier & Stanford University", category: "Research" },
    { year: 2024, title: "World's Top 2% Scientists", by: "Elsevier & Stanford University", category: "Research" },
    { year: 2021, title: "IKM Research Prize in Polymer and Materials Science", by: "Institut Kimia Malaysia", category: "Research" },
    { year: 2020, title: "Postgraduate Award", by: "University of Nottingham Malaysia", category: "Research" },
    { year: 2020, title: "Vice-Chancellor's Medal", by: "University of Nottingham Malaysia", category: "Service" },
    { year: 2019, title: "Best Oral Presenter, 5th Postgraduate Colloquium for Environment Research (POCER)", by: "University of Nottingham Malaysia", category: "Research" },
    { year: 2017, title: "Best Paper Award, International Conference on Wastewater Management (ICWW-2017)", by: "Kumaraguru College of Technology, Tel Aviv University & Technical University of Liberec", category: "Research" },
    { year: 2016, title: "Nottingham Advantage Award — Sustainability in Action", by: "University of Nottingham", category: "Service" },
    { year: 2016, title: "Certificate of Distinction — Top 5 achievers, s-CPD scheme (2016–17)", by: "University of Nottingham Malaysia", category: "Service" },
    { year: 2024, title: "Vice-Chancellor's Medal for contribution to U-12 Pentangular Cricket Championship", by: "University of Nottingham Malaysia", category: "Service" },
    { year: 2025, title: "3rd place, Men's Open International, Gunung Jerai Night Half Marathon", by: "Kedah", category: "Service" },
    { year: 2023, title: "Captain, Nottingham Cricket Club — runners-up, Malaysia's largest intervarsity tournament", by: "", category: "Service" }
  ],

  // ---------- CV: EXPERIENCE ----------
  experience: [
    { years: "Oct 2024 – present", role: "Lecturer, Department of Chemical Engineering", place: "Universiti Teknologi PETRONAS, Malaysia" },
    { years: "Jan 2024 – Mar 2024", role: "Farm Manager cum Scientist (part-time) — Spirulina cultivation", place: "Biolina Corporation Sdn Bhd, Malaysia" },
    { years: "May 2022 – Feb 2024", role: "Postdoctoral Research Fellow — enhanced mineral weathering", place: "University of Nottingham Malaysia" },
    { years: "Aug 2021 – present", role: "Co-founder & Content Creator", place: "PhD Clinicus" },
    { years: "Apr 2018 – Apr 2022", role: "Research Assistant", place: "University of Nottingham Malaysia" },
    { years: "Oct 2017 – Jun 2018", role: "Business Development Executive", place: "Vision Earthcare Pvt Ltd, Mumbai, India" }
  ],
  education: [
    { years: "2018 – 2021", degree: "PhD in Chemical Engineering", place: "University of Nottingham Malaysia", note: "Thesis: Biorefinery of Chlorella sp. using integrated multiphasic systems for biofuel, feed and wound healing application" },
    { years: "2013 – 2017", degree: "MEng (Hons) Chemical and Environmental Engineering", place: "University of Nottingham Malaysia", note: "Second Class Upper Honours" }
  ],
  memberships: [
    "Associate Member, Institution of Chemical Engineers, UK (AMIChemE) — since 2017",
    "Graduate Member, Board of Engineers Malaysia — since 2022",
    "HRDC-accredited Trainer — since 2026",
    "Associate Member, Institute of Environmental Management and Assessment, UK (2016–2020)",
    "Student Member, DWA German Association for Water, Wastewater and Waste (2016–2018)"
  ],
  service: [
    "Coordinator, CAPSTONE Plant Design Project II, UTP",
    "Advisor of international students; Project Advisor, ChemRookies, UTP",
    "Judge, Science and Engineering Design Exhibition & Engineering Team Project, UTP",
    "Reviewer for Bioresource Technology, Bioengineered, Chemosphere and others",
    "Writer, Times Higher Education Campus (two articles)"
  ],
  collaborators: [
    "University of Nottingham Malaysia", "Institut Teknologi Sepuluh Nopember (Indonesia)", "BITS Pilani (India)",
    "Tatyasaheb Kore Institute of Engineering & Technology (India)", "MIT Academy of Engineering (India)",
    "Southampton Solent University (UK)", "Universidad Carlos III de Madrid (Spain)", "Chulalongkorn University (Thailand)"
  ],
  teaching: [
    "Chemical Engineering Fluid Mechanics",
    "Advanced Process Control",
    "Plant Design Project II (CAPSTONE)"
  ],

  // ---------- NEWS (newest first) ----------
  news: [
    { date: "Nov 2026", text: "Spoke at the Digitally Enhanced Education Webinars: Ask, Don't Tell — a Socratic AI tutor in action (see Talks)." },
    { date: "2026", text: "Awarded a RM 199,100 Fundamental Research Grant (FRG) from Yayasan UTP as Principal Investigator." },
    { date: "2026", text: "Listed among the World's Top 2% Scientists (Elsevier–Stanford) for the third year, and in the SciRank Global Top 5%." },
    { date: "Oct 2026", text: "Group website launched." },
    { date: "Aug 2026", text: "Paper on Kahoot!-supported collaborative learning accepted in Education for Chemical Engineers." },
    { date: "Aug 2026", text: "Review on freeze drying of edible insects accepted in Drying Technology." },
    { date: "2025", text: "Listed among the World's Top 2% Scientists (Elsevier–Stanford) for the second year." }
  ]
};
