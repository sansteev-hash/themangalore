import type { Post } from "./types";

/**
 * Second batch of articles (December 2026). Prices are indicative planning
 * figures; every statistic is linked to its source in `sources`.
 */
const d = "2026-12-11";

export const morePosts: Post[] = [
  {
    slug: "antibiotic-resistance-surgery-abroad-india",
    title:
      "Antibiotic resistance and surgery in India: what patients should ask",
    description:
      "Resistant infections are a real risk of hospital care abroad. What India's latest data shows, what to ask your hospital, and what to tell doctors at home.",
    keywords: [
      "antibiotic resistance India surgery",
      "hospital infection risk India",
      "superbug risk medical tourism",
      "CPE screening after hospital abroad",
    ],
    category: "Travel",
    published: "2026-12-16",
    updated: "2026-12-16",
    readingMinutes: 4,
    summary:
      "India's latest national data shows high antibiotic resistance in hospital samples. That does not tell you your own risk, but it is a good reason to ask about infection control before you book.",
    body: [
      {
        type: "p",
        text: "More people are choosing India for treatment. Ministry of Tourism figures reported this week show over 520,000 medical arrivals from January to October 2026, more than in all of 2025. If you are thinking of joining them, ask about one risk early: infections that common antibiotics no longer treat well.",
      },
      { type: "h2", text: "What the latest Indian data shows" },
      {
        type: "p",
        text: "In November 2026 the Indian Council of Medical Research (ICMR) released its resistance report for 2025. It drew on about 113,000 positive lab samples from 30 large hospitals, plus samples from 34 smaller ones. Press reports of its findings include:",
      },
      {
        type: "ul",
        items: [
          "Only 18.4% of E. coli samples responded to cefotaxime, a widely used antibiotic.",
          "Well under half of Klebsiella pneumoniae samples responded to carbapenems, a group of strong antibiotics often kept for serious infections.",
          "56.8% of Staphylococcus aureus samples were resistant to methicillin (MRSA).",
        ],
      },
      { type: "h2", text: "What it does not show" },
      {
        type: "p",
        text: "These are shares of samples that had already tested positive for bacteria. They are not the chance that a patient having planned surgery will get an infection. Results also vary with how ill patients are and how antibiotics are used locally.",
      },
      {
        type: "p",
        text: "Resistance is not only an Indian problem. In England, 22% of bloodstream infections from a group of key bacteria were resistant in 2025. But the risk is not equal everywhere: the US CDC says it may be higher in some countries or regions.",
      },
      { type: "h2", text: "Questions to ask the hospital" },
      {
        type: "p",
        text: "India's national accreditation standards for hospitals (NABH, 6th edition) call for an infection control programme, tracking of infection rates, steps to prevent surgical wound infections, and monitoring of antibiotic use. So these are fair questions:",
      },
      {
        type: "ol",
        items: [
          "Is your accreditation current, and does it cover this site?",
          "What is your infection rate for my operation, and how do you measure it?",
          "Who leads infection control, and who checks antibiotic use?",
          "Do you test new patients for resistant bacteria, and when do you use single rooms?",
          "Which antibiotics will I have, for how long, and why?",
          "If I get an infection, will you run lab tests to guide treatment? Who pays for the extra stay?",
        ],
      },
      {
        type: "p",
        text: "Ask for the answers in writing. A low infection rate is hard to compare if the hospital can't explain how it was counted. Our guide to [NABH and JCI accreditation](/blog/nabh-vs-jci-accreditation) explains how to check a certificate.",
      },
      { type: "h2", text: "What you can do yourself" },
      {
        type: "ul",
        items: [
          "Tell the team about recent hospital stays, antibiotics, allergies and any resistant infection you have had.",
          "Wash before surgery. UK guidance from NICE advises a shower or bath the day before or on the day.",
          "Don't shave the area. Razors may raise infection risk. If hair must go, staff should use clippers.",
          "Take antibiotics only as prescribed. The World Health Organization says they should treat infections after surgery, not be used to prevent them. If you are given some to take home, ask what they are for. Don't stop a prescribed course without speaking to your doctor.",
        ],
      },
      { type: "h2", text: "When you get home" },
      {
        type: "p",
        text: "Tell every doctor, dentist and hospital that you had care abroad. You can carry resistant bacteria without feeling ill, and knowing this helps staff choose tests and protect other patients.",
      },
      {
        type: "ul",
        items: [
          "United States: the CDC says people who stayed overnight in a health facility abroad in the past six months should be screened for a resistant group called CRE.",
          "United Kingdom: national guidance says hospitals should strongly consider screening patients likely to stay overnight if they were in any hospital, at home or abroad, in the past 12 months.",
        ],
      },
      {
        type: "p",
        text: "Screening is usually a stool sample or a rectal swab. You may be given a single room. That is a precaution, not a judgement on your choice.",
      },
      {
        type: "p",
        text: "Bring home full records in English, including lab results and the name, dose and dates of every antibiotic. Get medical help quickly for fever, spreading redness, pus, a wound that opens, or pain that gets worse.",
      },
      { type: "h2", text: "Is it still worth going?" },
      {
        type: "p",
        text: "That is for you and your own doctor to decide. Your general health, the type of operation and how long you can safely wait all matter. If you have a weak immune system, raise it before you book. Read our overview of [medical tourism risks](/blog/medical-tourism-risks-how-to-reduce) too, and include your infection questions when you [ask for a free quote](/#contact).",
      },
      {
        type: "note",
        text: "General information, not medical advice. Talk to your own doctor before planning treatment abroad, and never stop or change prescribed medicines without their advice.",
      },
    ],
    faq: [
      {
        q: "Does India's resistance data mean surgery there is unsafe?",
        a: "Not by itself. The figures describe bacteria in positive hospital samples, not the risk for a person having planned surgery. They are a good reason to ask each hospital about its own infection rates and controls.",
      },
      {
        q: "Will I be tested for resistant bacteria when I return home?",
        a: "Possibly, if you are admitted to hospital. US and UK guidance both cover screening for patients with a recent hospital stay abroad. Tell staff about your treatment even if they don't ask.",
      },
    ],
    sources: [
      {
        title: "Trav Talk: India's medical tourist arrivals, December 2026",
        url: "https://travtalkindia.com/indias-medical-tourist-arrivals-cross-2025-numbers-touch-5-2-lakh-in-10-months/",
      },
      {
        title:
          "Daijiworld: ICMR report on antibiotic resistance, November 2026",
        url: "https://daijiworld.com/news/newsDisplay?newsID=1335590",
      },
      {
        title: "The Indian Practitioner: ICMR resistance report, November 2026",
        url: "https://theindianpractitioner.com/icmr-report-warns-of-rising-antibiotic-resistance-as-common-drugs-lose-effectiveness-in-india/",
      },
      {
        title:
          "UK Health Security Agency: ESPAUR report 2025 to 2026, chapter 2",
        url: "https://www.gov.uk/government/publications/english-surveillance-programme-for-antimicrobial-utilisation-and-resistance-espaur/espaur-report-2025-to-2026-chapter-2-antimicrobial-resistance-amr",
      },
      {
        title: "CDC Yellow Book 2026: Medical tourism",
        url: "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html",
      },
      {
        title: "NABH: Hospital accreditation standards, 6th edition (2025)",
        url: "https://portal.nabh.co/images/Standards/NABH%20Hospital%20Accreditation%20Standard%206th%20Edition%20January%202025.pdf",
      },
      {
        title: "NICE: Personal preparation for surgery",
        url: "https://www.nice.org.uk/guidance/qs49/chapter/quality-statement-1-personal-preparation-for-surgery",
      },
      {
        title: "World Health Organization: Surgical site infections",
        url: "https://www.who.int/news-room/questions-and-answers/item/surgical-site-infections",
      },
      {
        title: "UK Health Security Agency: Framework of actions to contain CPE",
        url: "https://wwl.nhs.uk/media/FOI/202425/November%202024/10233%20-%20UKHSA.%20Framework_of_actions_to_contain_CPE%20(2).%20September%202022.pdf",
      },
      {
        title: "University Hospitals Plymouth NHS: CPE patient leaflet",
        url: "https://www.plymouthhospitals.nhs.uk/display-pil/pil-carbapenamaseproducing-enterobacteriaceae-at-risk-7581",
      },
    ],
  },
  {
    slug: "hip-replacement-cost-india",
    title: "Hip replacement in India: 2026 costs, recovery and travel planning",
    description:
      "What a hip replacement costs in India compared with the US and UK, what the price includes, how long to stay and when it is safe to fly home.",
    keywords: [
      "hip replacement cost India",
      "hip replacement abroad",
      "total hip replacement India price",
    ],
    category: "Treatment costs",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "A total hip replacement at an accredited Indian hospital typically costs about US$5,500–8,750, against about US$40,000 in the US. Here is what to expect and how to plan safely.",
    body: [
      {
        type: "p",
        text: "Hip replacement relieves pain and restores movement when arthritis or an old injury has worn the joint out. It is one of the most common planned operations that international patients travel to India for.",
      },
      { type: "h2", text: "How much does a hip replacement cost?" },
      {
        type: "table",
        caption: "Typical price for one total hip replacement, treatment only",
        head: ["Where", "Typical price (US$)"],
        rows: [
          ["United States", "about 40,000"],
          ["United Kingdom, private", "about 14,500"],
          ["India, accredited hospital", "about 5,500–8,750"],
        ],
      },
      {
        type: "p",
        text: "In 2026 price guides, Indian hospital quotes for one hip mostly fall between about US$5,500 and US$8,750. The final price depends on the implant (metal, ceramic or both), whether one or both hips are done, your health and your room type.",
      },
      { type: "h2", text: "Total or partial?" },
      {
        type: "p",
        text: "A total hip replacement replaces both the ball and the socket. A partial replacement (hemiarthroplasty) replaces only the ball, usually after a hip fracture in older people. Your surgeon will recommend one after looking at your X-rays or MRI.",
      },
      { type: "h2", text: "How long to stay, and when to fly" },
      {
        type: "ul",
        items: [
          "Hospital stay: usually about 4–6 days, with walking practice from the day after surgery.",
          "In India: plan at least three weeks, with daily physiotherapy after discharge.",
          "Flying: some NHS hospitals advise waiting up to three months after a hip replacement before any journey over four hours. Your surgeon decides, and may prescribe blood-thinning medicine and compression stockings for the flight.",
        ],
      },
      {
        type: "p",
        text: "See our guide to [flying after surgery](/blog/flying-after-surgery-blood-clots) and how we arrange [recovery in the hills](/#wellness).",
      },
      {
        type: "note",
        text: "General information, not medical advice. Talk to your own doctor about whether hip replacement, and travel for it, is right for you.",
      },
    ],
    sources: [
      {
        title:
          "PlacidWay: Hip replacement cost in India (verified quotes, 2026)",
        url: "https://www.placidway.com/search-medical-pricings/Hip-Replacement-Surgery-Partial-or-Total+Orthopedic-Knee-Surgery/India/1",
      },
      {
        title:
          "MedicalTourismCo: Hip replacement cost in India vs other countries",
        url: "https://www.medicaltourismco.com/?p=12250",
      },
      {
        title: "MedicalTourism.com: Hip replacement cost in India, 2026 guide",
        url: "https://www.better.medicaltourism.com/article/hip-replacement-cost-in-india-complete-2026-guide",
      },
      {
        title: "Royal Orthopaedic Hospital NHS: travel, surgery and DVT",
        url: "https://roh.nhs.uk/services-information/other-info/before-surgery/travel-surgery-and-dvt",
      },
    ],
  },
  {
    slug: "heart-bypass-surgery-cost-india",
    title: "Heart bypass surgery (CABG) in India: costs and what to expect",
    description:
      "Heart bypass costs in India compared with the US, UK, Thailand and Turkey, what happens before and after surgery, and how long to stay before flying.",
    keywords: [
      "heart bypass surgery cost India",
      "CABG cost India",
      "cardiac surgery abroad",
    ],
    category: "Treatment costs",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "Coronary artery bypass surgery (CABG) can cost US$70,000–150,000 in the US. In India, published estimates are a small fraction of that. Here is how prices compare and how to plan.",
    body: [
      {
        type: "p",
        text: "A coronary artery bypass graft (CABG) re-routes blood around blocked heart arteries using a blood vessel from elsewhere in your body. India's large heart hospitals perform it every day, and the price gap with Western countries is one of the widest in medical travel.",
      },
      {
        type: "table",
        caption: "Published estimates for heart bypass surgery (US$)",
        head: ["Country", "Estimate (US$)"],
        rows: [
          ["United States", "70,000–150,000"],
          ["United Kingdom, private", "25,000–40,000"],
          ["Thailand", "12,000–20,000"],
          ["Turkey", "10,000–18,000"],
          ["India", "5,000–8,000"],
        ],
      },
      {
        type: "p",
        text: "Other 2026 guides put India at US$6,000–12,000. Expect your quote to depend on how many grafts you need, whether surgery is on- or off-pump, your other health conditions and the length of your intensive care stay.",
      },
      { type: "h2", text: "What happens, step by step" },
      {
        type: "ol",
        items: [
          "Before you travel: the cardiologist reviews your angiogram, echo and blood tests, and talks to you by video.",
          "In India: further tests, then surgery, followed by about 1–2 days in intensive care and a week or so on the ward.",
          "Cardiac rehabilitation: walking, breathing exercises and, if your cardiologist agrees, gentle yoga-based rehab.",
          "Before flying: a final check-up. US health authorities suggest delaying air travel for 10–14 days after major surgery, especially chest surgery. Many patients stay longer.",
        ],
      },
      {
        type: "p",
        text: "Our [Heart & Harmony package](/#packages) combines surgery at an accredited hospital with supported recovery.",
      },
      {
        type: "note",
        text: "General information, not medical advice. Heart surgery decisions belong to you and your cardiologist.",
      },
    ],
    sources: [
      {
        title:
          "Go Vishva via Investment Guru India: global medical cost comparison",
        url: "https://investmentguruindia.com/newsdetail/medical-tourism-cost-comparison-a-global-guide-for-affordable-healthcare-abroad434479",
      },
      {
        title: "MedicalTourism.com: Medical tourism in India, 2026 guide",
        url: "https://www.better.medicaltourism.com/article/medical-tourism-in-india-complete-patient-guide-2026",
      },
      {
        title:
          "CDC: Medical tourism, travel to another country for medical care",
        url: "https://wwwnc.cdc.gov/travel/page/medical-tourism",
      },
    ],
  },
  {
    slug: "ivf-in-india-international-patients",
    title: "IVF in India for international patients: costs, timing and rules",
    description:
      "What an IVF cycle costs in India, how long to stay, what the price includes and the legal rules foreign couples should know before they travel.",
    keywords: [
      "IVF cost India",
      "IVF in India for foreigners",
      "fertility treatment abroad",
    ],
    category: "Treatment costs",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "A standard IVF cycle in India typically costs about US$1,800–3,000, far below Western prices. Plan three to four weeks in India, and check the legal rules first.",
    body: [
      {
        type: "p",
        text: "For couples facing high fertility costs at home, India offers experienced clinics, short waiting times and much lower prices. It also has clear laws on who can be treated, which is the first thing to check.",
      },
      { type: "h2", text: "What does IVF cost?" },
      {
        type: "p",
        text: "2026 guides put a standard IVF cycle in India at about US$1,800–3,000. Extras add to that: ICSI, genetic testing of embryos, freezing and storage, and donor eggs. Medicines are often priced separately, so ask for an all-in figure.",
      },
      {
        type: "ul",
        items: [
          "Embryo genetic testing: roughly US$180–300 per embryo tested.",
          "Freezing and storage: roughly US$360–600 a year.",
          "Several cycles: success rates depend on age and diagnosis, so budget for the possibility of more than one.",
        ],
      },
      { type: "h2", text: "How long will you stay?" },
      {
        type: "p",
        text: "International patients usually stay three to four weeks for a full cycle: stimulation, egg collection, fertilisation and embryo transfer. Some clinics start stimulation with your doctor at home to shorten the trip.",
      },
      { type: "h2", text: "Legal rules to check first" },
      {
        type: "p",
        text: "Foreign patients need a medical visa and an invitation letter from a registered clinic. Indian law permits IVF for married couples, and commercial surrogacy is prohibited for foreign tourists. Laws change, so confirm the current rules with the clinic before you plan.",
      },
      {
        type: "p",
        text: "Read our [e-Medical visa guide](/blog/india-e-medical-visa-guide) or [ask us for a quote](/#contact).",
      },
      {
        type: "note",
        text: "General information, not medical or legal advice. Success rates and eligibility depend on your own situation.",
      },
    ],
    sources: [
      {
        title: "KareTrip: IVF cost in India, complete financial guide",
        url: "https://karetrip.com/blogs/ivf-cost-india-complete-financial-guide",
      },
      {
        title: "PlacidWay: IVF cost in India",
        url: "https://www.placidway.com/search-medical-pricings/In-Vitro-Fertilization-IVF+Fertility-Treatment/India/1",
      },
      {
        title: "PlacidWay: Fertility treatment in India",
        url: "https://www.placidway.com/search-medical-pricings/Fertility-Treatment/India/1",
      },
    ],
  },
  {
    slug: "spine-surgery-india-guide",
    title: "Spine surgery in India: costs, procedures and questions to ask",
    description:
      "A guide to spine surgery in India for international patients: typical costs, common procedures, how long to stay and the questions to ask your surgeon.",
    keywords: [
      "spine surgery cost India",
      "back surgery abroad",
      "spinal fusion India",
    ],
    category: "Treatment costs",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "Spine surgery in India typically costs US$3,500–18,000 depending on the procedure. Many back problems don't need surgery, so a careful second opinion comes first.",
    body: [
      {
        type: "p",
        text: "Back and neck pain are common, and most of it improves without an operation. When surgery is needed, for example for a trapped nerve, spinal narrowing or instability, India's spine surgeons are highly experienced and prices are much lower than in the West.",
      },
      {
        type: "table",
        caption: "Indicative costs in India (US$)",
        head: ["Procedure", "Indicative cost"],
        rows: [
          ["Cervical laminectomy (decompression)", "about 5,000–5,500"],
          ["Most spine procedures", "3,500–18,000"],
        ],
      },
      {
        type: "p",
        text: "One 2026 guide estimates spine surgery in India at about a sixth of the cost in the US, UK or Europe, even with high-quality implants. Complex fusions and deformity corrections cost more.",
      },
      { type: "h2", text: "Questions to ask your surgeon" },
      {
        type: "ul",
        items: [
          "Have non-surgical options (physiotherapy, injections) been tried, and why is surgery right for me now?",
          "Which procedure do you recommend, and what are the alternatives?",
          "How many of these operations do you do each year?",
          "Will you use minimally invasive techniques, and what implants?",
          "How long will I stay in hospital and in India, and when can I fly?",
        ],
      },
      {
        type: "p",
        text: "Expect to stay about two weeks in India for a simple decompression, and longer after a fusion. A video consultation before you travel helps you decide. See [how it works](/#how).",
      },
      {
        type: "note",
        text: "General information, not medical advice. Get a specialist's opinion on whether surgery is right for you.",
      },
    ],
    sources: [
      {
        title:
          "My 1Health: Spine surgery costs in India for international patients (2026)",
        url: "https://my1health.com/articles/10-best-spine-surgery-hospitals-in-india",
      },
      {
        title: "IndiCure: Spine surgery cost in India",
        url: "https://www.indicure.com/spine-surgery-cost-india/",
      },
    ],
  },
  {
    slug: "eye-surgery-abroad-cataract-lasik",
    title: "Eye surgery abroad: cataract and LASIK in India",
    description:
      "How cataract surgery and LASIK in India compare on price, how quickly you can fly afterwards, and how to combine eye treatment with a short holiday.",
    keywords: [
      "cataract surgery India cost",
      "LASIK abroad",
      "eye surgery India",
    ],
    category: "Treatment costs",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "Eye procedures are short, recovery is quick, and you can usually fly within days. That makes cataract surgery and LASIK some of the easiest treatments to combine with a trip.",
    body: [
      {
        type: "p",
        text: "Cataract surgery replaces a cloudy lens with a clear artificial one. LASIK reshapes the cornea to reduce the need for glasses. Both are usually done as day procedures, and India's eye hospitals perform them in large numbers.",
      },
      {
        type: "table",
        caption: "LASIK, both eyes (US$)",
        head: ["Where", "Typical price"],
        rows: [
          ["United States", "4,000–6,000"],
          ["Popular destinations, including India", "1,000–2,000"],
        ],
      },
      { type: "h2", text: "How soon can you fly?" },
      {
        type: "p",
        text: "UK aviation guidance suggests allowing about one day after simple cataract or corneal laser surgery before flying. More complex eye surgery needs longer, and some retinal procedures with a gas bubble need several weeks. Your eye surgeon will check your eye before you go.",
      },
      { type: "h2", text: "Planning tips" },
      {
        type: "ul",
        items: [
          "Allow about a week in India: tests, the procedure, and a check-up the next day and a few days later.",
          "Ask which lens or laser technology is used, and what the price includes.",
          "Bring sunglasses, and plan quiet days: no swimming or dusty outings at first.",
        ],
      },
      { type: "note", text: "General information, not medical advice." },
    ],
    sources: [
      {
        title:
          "ThisDay: How Americans are saving thousands by getting treatment abroad",
        url: "https://www.thisdaylive.com/2026/03/01/how-americans-are-saving-thousands-by-getting-treatment-abroad",
      },
      {
        title: "Bury Directory: When can I fly after surgery? (CAA guidance)",
        url: "https://theburydirectory.co.uk/ext-when-can-i-fly-after-surgery",
      },
      {
        title: "Wrightington, Wigan and Leigh NHS: Surgery and travel",
        url: "https://www.wwl.nhs.uk/pdfreader/accessiblePDF/cnv-wwl-68ca8bcd0378f8.82505854",
      },
    ],
  },
  {
    slug: "nabh-vs-jci-accreditation",
    title:
      "NABH vs JCI: what hospital accreditation means for international patients",
    description:
      "What NABH and JCI accreditation are, what they check, how they differ, and why accredited hospitals matter when you travel for treatment.",
    keywords: [
      "NABH vs JCI",
      "JCI accredited hospitals India",
      "NABH accreditation meaning",
    ],
    category: "Travel",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "NABH is India's national hospital accreditation; JCI is an international one. Both check safety and quality. Here is how they differ and what to look for.",
    body: [
      {
        type: "p",
        text: "Accreditation is the simplest way to check a hospital you have never visited. It means independent assessors have checked the hospital against published standards, and keep checking it.",
      },
      {
        type: "table",
        caption: "NABH and JCI at a glance",
        head: ["", "NABH", "JCI"],
        rows: [
          [
            "What it is",
            "India's national hospital accreditation board, formed in 2005",
            "The international arm of the US Joint Commission",
          ],
          [
            "Where",
            "India",
            "More than 1,000 organisations in over 70 countries",
          ],
          [
            "Focus",
            "Patient safety, infection control, rights and records",
            "Patient safety and quality, to international standards",
          ],
        ],
      },
      { type: "h2", text: "What accreditation checks" },
      {
        type: "ul",
        items: [
          "Infection prevention: cleanliness of wards, theatres and diagnostic areas.",
          "Patient rights and a working complaints process.",
          "Clear, secure medical records, from test reports to discharge summaries.",
          "Safe medicines management and continuity of care.",
        ],
      },
      { type: "h2", text: "Which one should you look for?" },
      {
        type: "p",
        text: "NABH accreditation is a strong baseline for any Indian hospital. JCI adds an internationally familiar name, which many patients from the US, UK and Europe find reassuring. Some hospitals hold both. Either way, accreditation is a minimum: still check your surgeon's experience and speak to them before you decide.",
      },
      {
        type: "p",
        text: "Accreditation lapses if it isn't renewed, so always check the hospital's current status. See our [quality and safety standards](/#quality).",
      },
    ],
    sources: [
      {
        title: "NABH: FAQs for patients",
        url: "https://nabh.co/faqs-patients/",
      },
      {
        title:
          "Wikipedia: National Accreditation Board for Hospitals & Healthcare Providers",
        url: "https://en.wikipedia.org/wiki/NABH",
      },
      {
        title: "Joint Commission International: Who we are",
        url: "https://jointcommissioninternational.org/about-jci",
      },
      {
        title:
          "The Joint Commission: Facts about Joint Commission International",
        url: "https://www.jointcommission.org/resources/news-and-multimedia/fact-sheets/facts-about-joint-commission-international",
      },
    ],
  },
  {
    slug: "how-to-choose-medical-tourism-facilitator",
    title: "How to choose a medical tourism facilitator: a 10-point checklist",
    description:
      "What a good medical travel facilitator does, the warning signs of a bad one, and ten questions to ask before you hand over your reports or money.",
    keywords: [
      "medical tourism facilitator",
      "medical travel agency India",
      "choose medical tourism company",
    ],
    category: "Travel",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "A facilitator should make your treatment safer and simpler, never replace your doctors. Use this checklist to tell a trustworthy one from a risky one.",
    body: [
      {
        type: "p",
        text: "Medical travel facilitators arrange hospital quotes, visas, travel and local support. The good ones save you time and stress. But India's own policy analysts note that facilitators are not always well organised or accredited, and that some unprofessional agents exploit patients.",
      },
      { type: "h2", text: "Ten questions to ask" },
      {
        type: "ol",
        items: [
          "Which hospitals do you work with, and are they NABH- or JCI-accredited today?",
          "Can I speak directly to the treating surgeon before I pay anything?",
          "Will I get a written quote from the hospital itself?",
          "How are you paid? Do hospitals pay you a referral fee?",
          "What exactly does your package fee include?",
          "Are you empanelled with NABH as a Medical Value Travel Facilitator, or working towards it?",
          "Who will meet me, and who do I call at 3 a.m.?",
          "What happens if there is a complication or I need to stay longer?",
          "How do you store and share my medical records?",
          "What follow-up do you arrange after I go home?",
        ],
      },
      { type: "h2", text: "Warning signs" },
      {
        type: "ul",
        items: [
          "Medical advice from a salesperson. UK travel health guidance is blunt: medical advice from a travel agent or administrator is unacceptable.",
          "Pressure to pay a large deposit before you've spoken to a doctor.",
          "Prices with no written breakdown, or that change after you arrive.",
          "Vague answers about which hospital or surgeon you'll get.",
        ],
      },
      {
        type: "p",
        text: "We publish how we work, including our referral fees, on our [quality page](/#quality) and [how it works](/#how).",
      },
    ],
    sources: [
      {
        title: "NextIAS: Medical and wellness tourism in India (challenges)",
        url: "https://www.nextias.com/ca/current-affairs/04-05-2026/medical-tourism-india",
      },
      {
        title: "TravelHealthPro (UK): Travelling for treatment",
        url: "https://travelhealthpro.org.uk/factsheets/travelling-for-treatment-medical-tourism",
      },
      {
        title: "NABH: Medical Value Travel Facilitator programme",
        url: "https://nabh.co/?p=1651",
      },
    ],
  },
  {
    slug: "medical-tourism-risks-how-to-reduce",
    title: "Medical tourism risks and how to reduce them",
    description:
      "The real risks of travelling for treatment, from infection to blood clots and gaps in follow-up care, and the practical steps that make medical travel safer.",
    keywords: [
      "medical tourism risks",
      "is medical tourism safe",
      "treatment abroad safety",
    ],
    category: "Travel",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "Medical travel can be safe, but it carries real risks. US and UK health authorities list the main ones, and most can be reduced with good planning.",
    body: [
      {
        type: "p",
        text: "Millions of people travel for medical care each year, most without problems. Being honest about the risks is the first step to avoiding them.",
      },
      { type: "h2", text: "The main risks" },
      {
        type: "ul",
        items: [
          "Infection: infection-control standards vary between countries and facilities.",
          "Blood clots: long flights soon after surgery raise the risk.",
          "Communication: misunderstandings about your treatment or medicines.",
          "Continuity of care: you may need treatment at home if problems appear after you return.",
        ],
      },
      { type: "h2", text: "How to reduce them" },
      {
        type: "ol",
        items: [
          "Talk to your own doctor well before you travel. The US CDC also suggests seeing a travel medicine specialist 4–6 weeks before your trip.",
          "Check the surgeon's qualifications and the hospital's accreditation yourself.",
          "Get the treatment plan, risks and costs in writing, in a language you understand.",
          "Don't rush home. The CDC suggests delaying air travel for 10–14 days after major surgery, especially chest surgery.",
          "Bring home full records, and know who to call if something goes wrong.",
        ],
      },
      {
        type: "p",
        text: "See how we put these steps into practice on our [quality and safety page](/#quality).",
      },
    ],
    sources: [
      {
        title:
          "CDC: Medical tourism, travel to another country for medical care",
        url: "https://wwwnc.cdc.gov/travel/page/medical-tourism",
      },
      {
        title: "CDC Yellow Book 2026: Medical tourism",
        url: "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html",
      },
      {
        title: "TravelHealthPro (UK): Travelling for treatment",
        url: "https://travelhealthpro.org.uk/factsheets/travelling-for-treatment-medical-tourism",
      },
    ],
  },
  {
    slug: "flying-after-surgery-blood-clots",
    title: "Flying after surgery: blood clots, waiting times and safe travel",
    description:
      "How long to wait before flying after surgery, why long flights raise the risk of blood clots, and practical steps to travel home safely.",
    keywords: [
      "flying after surgery",
      "DVT after surgery flight",
      "when can I fly after knee replacement",
    ],
    category: "Travel",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "Surgery and long flights both raise the risk of blood clots. Guidance on waiting times varies by operation, so your surgeon's advice comes first.",
    body: [
      {
        type: "p",
        text: "A deep vein thrombosis (DVT) is a blood clot in a deep vein, usually in the leg. Sitting still for a long time slows blood flow and raises the risk, and surgery raises it further. A clot that travels to the lungs is a medical emergency.",
      },
      {
        type: "table",
        caption:
          "Typical guidance on waiting before flying (always follow your surgeon)",
        head: ["After", "Typical guidance"],
        rows: [
          ["Simple cataract or corneal laser surgery", "about 1 day"],
          ["Keyhole (laparoscopic) surgery", "about 1–2 days"],
          ["Major surgery, especially chest surgery", "10–14 days (US CDC)"],
          [
            "Any surgery, before a flight over 4 hours",
            "some UK hospitals advise about 4 weeks",
          ],
          [
            "Hip or knee replacement, journeys over 4 hours",
            "some UK hospitals advise up to 3 months",
          ],
        ],
      },
      {
        type: "p",
        text: "Advice differs between countries and hospitals. Many medical travellers fly sooner than these UK figures, with a blood-clot prevention plan from their surgeon. That is a medical decision, made for you individually.",
      },
      { type: "h2", text: "Reducing the risk on the flight" },
      {
        type: "ul",
        items: [
          "Ask your surgeon whether you need blood-thinning medicine or compression stockings.",
          "Choose an aisle seat, walk when you can and do ankle exercises while seated.",
          "Drink water, avoid alcohol and wear loose clothing.",
          "Tell your airline about recent surgery: each has its own rules.",
        ],
      },
      {
        type: "note",
        text: "Get emergency help if you have sudden chest pain, breathlessness, coughing blood, or a painful, swollen leg during or after travel.",
      },
    ],
    sources: [
      {
        title: "Royal Orthopaedic Hospital NHS: travel, surgery and DVT",
        url: "https://roh.nhs.uk/services-information/other-info/before-surgery/travel-surgery-and-dvt",
      },
      {
        title: "CDC: Medical tourism",
        url: "https://wwwnc.cdc.gov/travel/page/medical-tourism",
      },
      {
        title: "Bury Directory: When can I fly after surgery? (CAA guidance)",
        url: "https://theburydirectory.co.uk/ext-when-can-i-fly-after-surgery",
      },
      {
        title: "HCA Healthcare UK: When is it safe to fly after an operation?",
        url: "https://www.hcahealthcare.co.uk/blog/orthopaedics/when-is-it-safe-to-fly-following-an-operation",
      },
      {
        title: "NHS Fit for Travel: Deep vein thrombosis",
        url: "https://fitfortravel.nhs.uk/advice/general-travel-health-advice/deep-vein-thrombosis",
      },
    ],
  },
  {
    slug: "medical-tourism-insurance",
    title: "Insurance for medical tourism: what's covered and what isn't",
    description:
      "Why standard travel insurance won't cover planned treatment abroad, what medical tourism complication insurance does, and the questions to ask an insurer.",
    keywords: [
      "medical tourism insurance",
      "travel insurance surgery abroad",
      "complications insurance treatment abroad",
    ],
    category: "Travel",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "Ordinary travel insurance excludes treatment you travel to receive. Specialist complication cover exists, but read the small print.",
    body: [
      {
        type: "p",
        text: "Many people assume their travel insurance protects them on a medical trip. It usually doesn't: standard policies cover the unexpected, not a procedure you planned.",
      },
      { type: "h2", text: "What usually isn't covered" },
      {
        type: "ul",
        items: [
          "The planned treatment itself.",
          "Complications of that planned treatment, under most standard policies.",
          "Planned treatment under the UK's GHIC or Europe's EHIC.",
          "In Canada, provincial health plans may not cover complications abroad, and most travel policies won't cover planned procedures.",
        ],
      },
      { type: "h2", text: "Specialist medical travel insurance" },
      {
        type: "p",
        text: "Some insurers sell medical tourism or complication cover, alone or as an add-on. It may pay for extra hospital days, a longer stay or travel changes if something goes wrong. Policies usually limit how long after treatment they apply and how much they pay.",
      },
      { type: "h2", text: "Questions to ask an insurer" },
      {
        type: "ol",
        items: [
          "Does this policy know I'm travelling for treatment, and name the procedure?",
          "What complications are covered, for how long, and up to what amount?",
          "Does it cover extra nights, changed flights and a companion?",
          "Is medical evacuation included?",
          "Do I need to declare any pre-existing conditions?",
        ],
      },
    ],
    sources: [
      {
        title: "TravelHealthPro (UK): Travelling for treatment",
        url: "https://travelhealthpro.org.uk/factsheet/59/medical-tourism-travelling-for-treatment",
      },
      {
        title:
          "Government of Canada: Travelling outside Canada to receive medical care",
        url: "https://travel.gc.ca/travelling/health-safety/medical-care-outside-canada",
      },
      {
        title: "MedicalTourism.com: Medical tourism insurance explained",
        url: "https://www.magazine.medicaltourism.com/article/medical-tourism-insurance-explained",
      },
      {
        title: "GOV.UK: Foreign travel insurance",
        url: "https://gov.uk/foreign-travel-insurance",
      },
    ],
  },
  {
    slug: "medical-tourism-costs-india-thailand-turkey-mexico",
    title: "Medical tourism costs compared: India, Thailand, Turkey and Mexico",
    description:
      "How prices for heart bypass and knee replacement compare across India, Thailand, Turkey and Mexico, and what else to weigh beyond price.",
    keywords: [
      "medical tourism cost comparison",
      "India vs Thailand vs Turkey surgery cost",
      "cheapest country for surgery",
    ],
    category: "Treatment costs",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "India is often the lowest-cost option for complex surgery, but the right destination also depends on distance, specialty and aftercare.",
    body: [
      {
        type: "p",
        text: "One estimate puts the global medical tourism market at about US$76 billion in 2025, projected to pass US$84 billion in 2026. India, Thailand, Turkey and Mexico are among the most popular destinations.",
      },
      {
        type: "table",
        caption: "Published average estimates (US$)",
        head: ["Procedure", "USA", "India", "Thailand", "Turkey"],
        rows: [
          [
            "Heart bypass (CABG)",
            "70,000–150,000",
            "5,000–8,000",
            "12,000–20,000",
            "10,000–18,000",
          ],
          [
            "Knee replacement",
            "30,000–60,000",
            "4,500–7,000",
            "8,000–12,000",
            "—",
          ],
        ],
      },
      { type: "h2", text: "Beyond price" },
      {
        type: "ul",
        items: [
          "Distance: Mexico is close for Americans, and Turkey for Europeans. India is a longer trip, often with one connection.",
          "Specialty: industry analysts see India leading on cost for complex treatments, Turkey on competitive surgical pricing, and Mexico on proximity.",
          "Recovery: longer stays need a pleasant, affordable place to recover. That's where coastal cities like Mangaluru stand out.",
          "Aftercare: plan follow-up with your doctor at home whichever country you choose.",
        ],
      },
      {
        type: "p",
        text: "Whatever you compare, get itemised written quotes and add flights, accommodation and time off work yourself. See [why patients choose Mangaluru](/blog/medical-tourism-mangalore).",
      },
    ],
    sources: [
      {
        title:
          "Go Vishva via Investment Guru India: global medical cost comparison",
        url: "https://investmentguruindia.com/newsdetail/medical-tourism-cost-comparison-a-global-guide-for-affordable-healthcare-abroad434479",
      },
      {
        title:
          "ThisDay: How Americans are saving thousands by getting treatment abroad",
        url: "https://www.thisdaylive.com/2026/03/01/how-americans-are-saving-thousands-by-getting-treatment-abroad",
      },
      {
        title: "MedicalTourism.com: Turkey vs Mexico vs India cost comparison",
        url: "https://www.better.medicaltourism.com/article/medical-tourism-cost-comparison-turkey-vs-mexico-vs-india",
      },
    ],
  },
  {
    slug: "india-medical-tourism-2026-trends",
    title:
      "India medical tourism in 2026: numbers, policy and what it means for patients",
    description:
      "How many foreign patients came to India for treatment, the government's Heal in India push and 10 million patient target, and what it means for you.",
    keywords: [
      "India medical tourism 2026",
      "medical value travel India",
      "Heal in India",
    ],
    category: "Destination",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "About 5 lakh foreign patients came to India for treatment in 2025, and the government wants far more. Here is what's changing for international patients.",
    body: [
      {
        type: "p",
        text: "India calls it Medical Value Travel (MVT): combining advanced hospitals with traditional wellness systems such as Ayurveda and yoga. 2026 has been a busy year for the policy behind it.",
      },
      { type: "h2", text: "The numbers" },
      {
        type: "ul",
        items: [
          "In 2025 India recorded about 9.15 million foreign tourist arrivals, of whom 507,244 came specifically for medical treatment: about 5.5%.",
          "The Commerce Minister set a target of 10 million international medical value travellers a year, and said 3.5 million international patients used Indian healthcare over the previous seven years.",
        ],
      },
      { type: "h2", text: "What's changing" },
      {
        type: "ul",
        items: [
          "Heal in India: a national initiative and portal to help international patients find accredited providers.",
          "Regional Medical Hubs: the 2026-27 Union Budget proposed five, with facilitation centres for foreign patients.",
          "Smoother journeys: the roadmap includes cashless payments, faster insurance claims, pre-travel teleconsultations and trained interpreters.",
          "AYUSH visa: since July 2023, a dedicated visa for treatment under India's traditional medical systems.",
        ],
      },
      {
        type: "p",
        text: "For patients, that should mean easier visas, more accredited choices and better support, including beyond the big metros in cities like [Mangaluru](/blog/medical-tourism-mangalore).",
      },
    ],
    sources: [
      {
        title: "OpenGov Asia: India expands medical and wellness tourism",
        url: "https://opengovasia.com/india-expands-medical-and-wellness-tourism-through-integrated-healthcare-and-policy-support/",
      },
      {
        title: "GKToday: Piyush Goyal sets 10-million medical tourism target",
        url: "https://www.gktoday.in/piyush-goyal-sets-10-million-medical-tourism-target/",
      },
      {
        title: "ThePrint: Patients are choosing Indian hospitals",
        url: "https://theprint.in/economy/baghdad-to-nairobi-patients-are-choosing-indian-hospitals-medical-travellers-surged-2x-in-a-decade/3107671/",
      },
      {
        title: "PIB: Medical and Wellness Tourism in India (May 2026)",
        url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/may/doc202652862301.pdf",
      },
    ],
  },
  {
    slug: "panchakarma-explained",
    title: "Panchakarma explained: Ayurveda's five-step cleansing therapy",
    description:
      "What Panchakarma is, its preparation and five main procedures, what a programme feels like, and why it must be done under qualified Ayurveda doctors.",
    keywords: ["Panchakarma", "Panchakarma treatment India", "Ayurveda detox"],
    category: "Wellness",
    published: d,
    updated: d,
    readingMinutes: 5,
    summary:
      "Panchakarma means 'five actions': Ayurveda's classical cleansing programme. It is intensive and must be supervised by qualified doctors.",
    body: [
      {
        type: "p",
        text: "In Sanskrit, pancha means five and karma means action. Panchakarma is a set of five cleansing procedures used in Ayurveda, India's traditional system of medicine, with preparation before and a careful recovery after.",
      },
      { type: "h2", text: "The three stages" },
      {
        type: "ol",
        items: [
          "Preparation (purva karma): oleation, meaning medicated oils taken by mouth or massaged into the skin (abhyanga), followed by herbal steam (swedana).",
          "Main procedures (pradhana karma): chosen by the doctor for you, from the five classical procedures, which include therapeutic purgation (virechana), medicated enemas (basti) and nasal therapy (nasya).",
          "Recovery (paschat karma): a gradual return to normal food and routine.",
        ],
      },
      { type: "h2", text: "Safety comes first" },
      {
        type: "p",
        text: "Panchakarma is intensive. India's government health portal warns it can even be dangerous if not done by a qualified person in the proper way. Choose a hospital where BAMS-qualified Ayurveda doctors assess you first, keep taking your prescribed medicines unless your own doctor says otherwise, and tell the team about every health condition.",
      },
      { type: "h2", text: "What a programme feels like" },
      {
        type: "p",
        text: "Expect simple meals, early nights, daily treatments and plenty of rest. Programmes often last 14–21 days. Read our [winter cure guide](/blog/ayurveda-naturopathy-winter-cure-india) or see our [wellness programmes](/#wellness).",
      },
      {
        type: "note",
        text: "General information, not medical advice. Panchakarma isn't suitable for everyone: pregnancy and some heart and other conditions rule out some procedures.",
      },
    ],
    sources: [
      {
        title: "Vikaspedia (Government of India): Panchakarma",
        url: "https://en.vikaspedia.in/viewcontent/health/ayush/ayurveda-1/panchakarma",
      },
      {
        title: "Uka Tarsadia University: Panchakarma treatment",
        url: "https://www.utu.ac.in/mpah/panchakarmamain.html",
      },
      {
        title: "Subharti Ayurveda: Panchakarma therapy",
        url: "https://nyh.subharti.org/panchakarma-therapy.php",
      },
    ],
  },
  {
    slug: "what-to-pack-medical-trip-india",
    title: "What to pack for a medical trip to India: a practical checklist",
    description:
      "Documents, medical records, clothing and comfort items to pack for treatment in India, plus what to sort out before you leave home.",
    keywords: [
      "packing list medical travel",
      "what to bring surgery abroad",
      "medical trip India checklist",
    ],
    category: "Travel",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "The right paperwork matters more than the right clothes. Here is a checklist for patients and companions travelling to India for treatment.",
    body: [
      { type: "h2", text: "Documents" },
      {
        type: "ul",
        items: [
          "Passport (valid for at least six months) and printed e-Medical visa approval.",
          "The hospital's invitation letter, quote and treatment plan.",
          "Travel or medical travel insurance details, with the emergency number.",
          "Copies of everything, also saved on your phone and in email.",
        ],
      },
      { type: "h2", text: "Medical records and medicines" },
      {
        type: "ul",
        items: [
          "Recent scans (with the images, not just reports), blood tests, ECG and doctor's letters.",
          "A typed list of all medicines, doses, allergies and past operations.",
          "Enough of your regular medicines for the whole trip, in original packs.",
          "Compression stockings if your doctor advises them for the flight.",
        ],
      },
      { type: "h2", text: "Comfort and clothing" },
      {
        type: "ul",
        items: [
          "Loose cotton clothes that are easy to put on after surgery, and slip-on shoes.",
          "Modest clothing for temple visits, a sun hat and sunscreen.",
          "A universal plug adapter, phone charger and a power bank.",
          "Something to pass the time: books, downloads, headphones.",
        ],
      },
      { type: "h2", text: "Before you leave home" },
      {
        type: "p",
        text: "Talk to your own doctor about the trip, and declare any planned treatment and existing conditions to your insurer. See our [visa and travel guide](/#travel).",
      },
    ],
    sources: [
      {
        title: "CDC Yellow Book 2026: Medical tourism",
        url: "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html",
      },
      {
        title: "GOV.UK: Foreign travel insurance",
        url: "https://gov.uk/foreign-travel-insurance",
      },
    ],
  },
  {
    slug: "e-medical-attendant-visa-companions",
    title: "Bringing a companion: India's e-Medical Attendant visa explained",
    description:
      "Who can travel with a patient to India, how the e-Medical Attendant visa is linked to the patient's visa, and tips for companions during treatment.",
    keywords: [
      "e-Medical Attendant visa",
      "India medical attendant visa",
      "travel with patient India",
    ],
    category: "Travel",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "Up to two relatives can accompany a patient to India on e-Medical Attendant visas. Their visas depend on the patient's, so timing matters.",
    body: [
      {
        type: "p",
        text: "Recovering from surgery is easier with someone you love beside you. India's visa system allows for this with the e-Medical Attendant visa.",
      },
      { type: "h2", text: "Key rules" },
      {
        type: "ul",
        items: [
          "Up to two family members can apply for e-Medical Attendant visas linked to one patient's e-Medical visa.",
          "The attendant's visa runs with the patient's: if the patient's visa ends or is cancelled, so does the attendant's.",
          "Attendants travel with the patient or after them, not before.",
          "Each attendant enters the patient's visa details exactly in their own application.",
        ],
      },
      { type: "h2", text: "Tips for companions" },
      {
        type: "ul",
        items: [
          "Ask the hospital what attendants can do: most allow one person to stay in the patient's room.",
          "Look after yourself too: rest, eat well and take short breaks.",
          "Use the quieter days for gentle outings. Mangaluru's beaches and temple towns are close by.",
        ],
      },
      {
        type: "p",
        text: "See the full [e-Medical visa guide](/blog/india-e-medical-visa-guide). Always check the official Indian e-Visa portal before applying.",
      },
    ],
    sources: [
      {
        title:
          "KareTrip: How to apply for an Indian medical visa (e-Visa) in 2026",
        url: "https://karetrip.com/blogs/how-to-apply-for-an-indian-medical-e-visa",
      },
      {
        title: "DU Digital: Patient guide to the e-Medical visa",
        url: "https://dudigitalglobal.com/?p=43540",
      },
      {
        title: "Official Indian e-Visa portal",
        url: "https://indianvisaonline.gov.in/evisa/",
      },
    ],
  },
  {
    slug: "best-time-to-visit-mangalore-for-treatment",
    title: "Best time to visit Mangaluru for treatment and recovery",
    description:
      "Mangaluru month by month: the dry season, the monsoon, and festivals like Kambala and the tiger dance, so you can time treatment and recovery well.",
    keywords: [
      "best time to visit Mangalore",
      "Mangalore weather",
      "Kambala season",
    ],
    category: "Destination",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "October to March is the best time for surgery and recovery in Mangaluru: dry, sunny and full of coastal festivals.",
    body: [
      {
        type: "table",
        caption: "Mangaluru through the year",
        head: ["Months", "Weather", "Good for"],
        rows: [
          [
            "October–March",
            "Dry, warm and sunny",
            "Surgery, recovery, beach days, festivals",
          ],
          [
            "April–May",
            "Hot and humid",
            "Indoor treatment, early mornings outside",
          ],
          [
            "June–September",
            "Heavy monsoon rain",
            "Indoor Ayurveda programmes; travel is harder",
          ],
        ],
      },
      { type: "h2", text: "Festivals worth timing a trip around" },
      {
        type: "ul",
        items: [
          "Kambala buffalo races: the season begins in early December, peaks in January and ends in March, in villages around Dakshina Kannada and Udupi.",
          "Pili Vesha tiger dance: performed during Navaratri, usually September or October, in honour of the goddess Durga.",
          "Yakshagana: night-long dance-dramas, mostly in the dry season.",
        ],
      },
      {
        type: "p",
        text: "Always check outings with your doctor first. See our [Why Mangaluru page](/#mangaluru) for places to visit.",
      },
    ],
    sources: [
      {
        title: "Onmanorama: Karnataka's Kambala race season",
        url: "https://www.onmanorama.com/news/kerala/2026/04/18/kambala-race-kasaragod-karnataka.amp.html",
      },
      {
        title: "Wikipedia: Hulivesha (Pili Vesha)",
        url: "https://en.wikipedia.org/wiki/Hulivesha",
      },
    ],
  },
  {
    slug: "mangalorean-food-guide-for-patients",
    title: "Eating well in Mangaluru: a food guide for patients and families",
    description:
      "Mangalorean and Udupi food for recovering patients and their families: gentle dishes, coastal favourites, the famous Gadbad ice cream and food-safety tips.",
    keywords: [
      "Mangalorean food",
      "Udupi cuisine",
      "Gadbad ice cream Mangalore",
    ],
    category: "Destination",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "From gentle Udupi vegetarian meals to coastal fish curry and the Gadbad sundae, Mangaluru is a wonderful place to eat. Here is how to enjoy it safely while you recover.",
    body: [
      {
        type: "p",
        text: "Food is one of the joys of the coast. While you recover, your doctor's diet advice comes first. Mangaluru has plenty of gentle options, and much more for your family to try.",
      },
      { type: "h2", text: "Gentle dishes for recovery" },
      {
        type: "ul",
        items: [
          "Neer dosa: thin, soft rice crêpes that are easy to digest.",
          "Rice with simple dal or rasam: the heart of an Udupi vegetarian meal.",
          "Idli and upma for breakfast.",
          "Tender coconut water, sold fresh across the city.",
        ],
      },
      { type: "h2", text: "For your family to try" },
      {
        type: "ul",
        items: [
          "Mangalorean fish curry and kori rotti (chicken curry with crisp rice wafers).",
          "Ghee roast, goli baje fritters and Mangalore buns.",
          "The Gadbad: a tall ice-cream sundae born in Mangaluru, often called India's ice cream capital.",
        ],
      },
      { type: "h2", text: "Food-safety tips" },
      {
        type: "ul",
        items: [
          "Drink bottled or filtered water, and choose freshly cooked hot food.",
          "Avoid raw salads and cut fruit from street stalls until you're well.",
          "Tell restaurants about allergies. Many dishes use coconut and nuts.",
        ],
      },
      {
        type: "p",
        text: "Discover more about the city on our [Why Mangaluru page](/#mangaluru).",
      },
    ],
    sources: [
      {
        title: "Deccan Herald: India's ice cream capital",
        url: "https://deccanherald.com/lifestyle/food-and-drink/craving-gadbad-this-is-your-sign-to-know-about-the-ice-capital-of-india-4095590",
      },
    ],
  },
  {
    slug: "video-consultation-before-medical-travel",
    title: "Video consultations before medical travel: how to make them count",
    description:
      "Why you should speak to your surgeon by video before travelling for treatment, what to send in advance, and the questions to ask on the call.",
    keywords: [
      "teleconsultation before surgery abroad",
      "online consultation Indian surgeon",
      "second opinion India",
    ],
    category: "Travel",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "A video call with your surgeon is the best way to judge a hospital before you travel. India's own medical travel roadmap now includes pre-travel teleconsultation.",
    body: [
      {
        type: "p",
        text: "UK travel health guidance advises speaking directly to the health professional who will treat you, and checking their qualifications independently. A video consultation is the practical way to do that from home. India's 2026 roadmap for medical travel includes pre-travel teleconsultation for foreign patients.",
      },
      { type: "h2", text: "Send these before the call" },
      {
        type: "ul",
        items: [
          "Scan images (not only reports), recent blood tests and specialist letters.",
          "Your medicines, allergies and past operations.",
          "Your questions, written down.",
        ],
      },
      { type: "h2", text: "Questions to ask" },
      {
        type: "ol",
        items: [
          "What do you think is wrong, and what are all my options, including not operating?",
          "Which procedure do you recommend, and why?",
          "How many of these do you do each year?",
          "What are the main risks for someone like me?",
          "How long will I be in hospital and in India, and when can I fly?",
          "Who looks after me if there's a problem after I'm home?",
        ],
      },
      {
        type: "p",
        text: "Every Tideveda patient gets a video call with their surgeon before paying anything. [Start with a free quote](/#contact).",
      },
    ],
    sources: [
      {
        title: "TravelHealthPro (UK): Travelling for treatment",
        url: "https://travelhealthpro.org.uk/factsheets/travelling-for-treatment-medical-tourism",
      },
      {
        title: "GKToday: India's medical value tourism roadmap",
        url: "https://www.gktoday.in/piyush-goyal-sets-10-million-medical-tourism-target/",
      },
      {
        title: "CDC: Medical tourism",
        url: "https://wwwnc.cdc.gov/travel/page/medical-tourism",
      },
    ],
  },
  {
    slug: "gulf-residents-treatment-mangalore",
    title:
      "Treatment in Mangaluru for Gulf residents: flights, costs and planning",
    description:
      "Why UAE, Oman, Qatar, Kuwait, Bahrain and Saudi residents choose Mangaluru for treatment: direct flights, accredited hospitals and lower costs.",
    keywords: [
      "treatment in India from Dubai",
      "Mangalore hospital for Gulf patients",
      "medical travel UAE to India",
    ],
    category: "Destination",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "Mangaluru is a short direct flight from much of the Gulf, and its hospitals already treat many Gulf patients. Here is how to plan.",
    body: [
      {
        type: "p",
        text: "For Gulf residents, Mangaluru is unusually easy to reach. In the winter 2026 schedule, the airport has 58 international flights a week, 38 of them to the UAE (Dubai, Abu Dhabi and Ras Al Khaimah), with more to other Gulf cities.",
      },
      { type: "h2", text: "Why Gulf patients choose Mangaluru" },
      {
        type: "ul",
        items: [
          "Short, direct flights, so family can visit easily.",
          "Hospitals already experienced with Gulf patients: local reporting notes most foreign patients in the city come from the Gulf.",
          "Lower treatment and living costs than in the Gulf, and calmer than India's big metros.",
          "A large Mangalorean community across the Gulf, so it often feels like going home.",
        ],
      },
      { type: "h2", text: "Planning tips" },
      {
        type: "ol",
        items: [
          "Send your reports for a free review and written quotes.",
          "Check your visa needs. Indian passport holders don't need a visa, and other nationalities apply for the e-Medical visa.",
          "Ask your Gulf employer or insurer whether any treatment abroad is covered.",
          "Plan recovery time, and bring all your records home for your local doctor.",
        ],
      },
      {
        type: "p",
        text: "[Get a free quote](/#contact) or read about [Mangaluru's hospitals and recovery options](/blog/medical-tourism-mangalore).",
      },
    ],
    sources: [
      {
        title:
          "Deccan Chronicle: Air India Express launches Mangaluru–Ras Al Khaimah flights",
        url: "https://www.deccanchronicle.com/southern-states/karnataka/air-india-express-launches-direct-flights-from-mangaluru-to-ras-al-khaimah-1999131",
      },
      {
        title: "Udayavani: Health tourism increasing in Mangaluru",
        url: "https://www.udayavani.com/english-news/health-tourism-increasing-in-mangaluru",
      },
    ],
  },
  {
    slug: "ayush-visa-india-traditional-medicine",
    title: "India's AYUSH visa: travelling for Ayurveda, yoga and naturopathy",
    description:
      "What India's AYUSH visa is, who it's for, and how it differs from the e-Medical visa for guests coming for Ayurveda, yoga and naturopathy treatment.",
    keywords: [
      "AYUSH visa India",
      "visa for Ayurveda treatment India",
      "naturopathy visa India",
    ],
    category: "Wellness",
    published: d,
    updated: d,
    readingMinutes: 4,
    summary:
      "Since July 2023, India has offered a dedicated AYUSH visa for treatment under its traditional systems of medicine. Here is when to use it.",
    body: [
      {
        type: "p",
        text: "AYUSH stands for India's traditional systems of medicine: Ayurveda, Yoga and Naturopathy, Unani, Siddha and Sowa Rigpa, and Homoeopathy. In July 2023, India launched a dedicated AYUSH visa so foreign nationals and their attendants can travel for treatment under these systems.",
      },
      { type: "h2", text: "AYUSH visa or e-Medical visa?" },
      {
        type: "table",
        caption: "Which visa fits your trip",
        head: ["Your trip", "Visa to consider"],
        rows: [
          ["Surgery or treatment at a modern hospital", "e-Medical visa"],
          ["Ayurveda, naturopathy or yoga therapy programme", "AYUSH visa"],
          [
            "Surgery followed by a nature-cure recovery",
            "Ask your facilitator; usually the e-Medical visa",
          ],
        ],
      },
      {
        type: "p",
        text: "Visa categories and conditions change, so confirm the current options on the official Indian visa website before applying. You'll usually need a letter from a recognised treatment centre.",
      },
      {
        type: "p",
        text: "Planning a cure? Read our [winter cure guide](/blog/ayurveda-naturopathy-winter-cure-india) and [Panchakarma explained](/blog/panchakarma-explained).",
      },
    ],
    sources: [
      {
        title:
          "OpenGov Asia: India expands medical and wellness tourism (AYUSH visa)",
        url: "https://opengovasia.com/india-expands-medical-and-wellness-tourism-through-integrated-healthcare-and-policy-support/",
      },
      {
        title: "PIB: Medical and Wellness Tourism in India (May 2026)",
        url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/may/doc202652862301.pdf",
      },
      {
        title: "Official Indian e-Visa portal",
        url: "https://indianvisaonline.gov.in/evisa/",
      },
    ],
  },
];
