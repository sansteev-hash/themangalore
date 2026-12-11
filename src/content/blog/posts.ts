import { morePosts } from "./more-posts";
import type { Post } from "./types";

/**
 * Blog articles, newest first. Prices are indicative planning figures;
 * every statistic is linked to its source in `sources`.
 */
const launchPosts: Post[] = [
  {
    slug: "knee-replacement-cost-india",
    title: "Knee replacement in India: 2026 costs, recovery and planning guide",
    description:
      "What a knee replacement costs in India versus the US and UK, how long to stay, how recovery works and how to plan the trip safely.",
    keywords: [
      "knee replacement cost India",
      "knee replacement abroad",
      "total knee replacement India price",
      "knee surgery in Mangalore",
    ],
    category: "Treatment costs",
    published: "2026-12-11",
    updated: "2026-12-11",
    readingMinutes: 7,
    summary:
      "A total knee replacement at an accredited Indian hospital typically costs US$5,000–9,000, against US$35,000–50,000 in the US. Here is what that price includes, how long you need to stay and how to plan recovery.",
    body: [
      {
        type: "p",
        text: "Knee replacement is one of the most common reasons people travel to India for surgery. The operation is the same one you would have at home, often with the same implant brands, but the price at an accredited Indian hospital is a fraction of a US bill. And there is no waiting list.",
      },
      { type: "h2", text: "How much does a knee replacement cost in India?" },
      {
        type: "p",
        text: "Published 2026 price guides put a total knee replacement at an accredited Indian hospital at roughly US$5,000–9,000 per knee for the treatment itself. In the US, the same operation commonly costs US$35,000–50,000 for patients paying their own way.",
      },
      {
        type: "table",
        caption: "Typical price for one total knee replacement, treatment only",
        head: ["Where", "Typical price (US$)"],
        rows: [
          ["United States, self-pay", "35,000–50,000"],
          ["Accredited hospital in India", "5,000–9,000"],
          [
            "Tideveda all-in package, Mangaluru",
            "from 8,500 incl. 21-day stay",
          ],
        ],
      },
      {
        type: "p",
        text: "Your final price depends on your reports: whether you need one knee or both, the implant you and your surgeon choose, and how many days you spend in hospital. Always get a written quote from the hospital before you book anything.",
      },
      { type: "h2", text: "What is usually included in the hospital price" },
      {
        type: "ul",
        items: [
          "Surgeon's and anaesthetist's fees",
          "The implant (ask which brand and model)",
          "Operating theatre and a room for about 4–6 days",
          "Standard medicines, tests and in-hospital physiotherapy",
        ],
      },
      {
        type: "p",
        text: "Extras such as a private deluxe room, a longer stay or treatment for other conditions are charged separately. A good quote lists what is and isn't included.",
      },
      { type: "h2", text: "How long should you plan to stay?" },
      {
        type: "p",
        text: "Plan at least three weeks in India for one knee, and be ready to stay longer. Long flights after joint surgery raise the risk of blood clots: some NHS hospitals advise waiting up to three months after a hip or knee replacement before any journey over four hours. Your surgeon decides when you can fly, and what blood-clot prevention you need. Read our guide to [flying after surgery](/blog/flying-after-surgery-blood-clots).",
      },
      {
        type: "ol",
        items: [
          "Days 1–2: arrival, tests and a consultation with your surgeon.",
          "Day 3: surgery. Most patients start walking with support the next day.",
          "Days 4–8: hospital stay with daily physiotherapy.",
          "Days 9–21 and beyond: recovery near the hospital, or at a nature-cure centre once your surgeon clears you, with physiotherapy every day and a final check-up before you fly.",
        ],
      },
      { type: "h2", text: "Choosing a safe hospital and surgeon" },
      {
        type: "ul",
        items: [
          "NABH accreditation at minimum, ideally JCI as well.",
          "A surgeon who does knee replacements every week, and who talks to you by video before you decide.",
          "A clear written plan: implant, length of stay, physiotherapy and follow-up.",
          "A plan for blood-clot prevention on the flight home.",
        ],
      },
      {
        type: "p",
        text: "Read how we [check hospitals and protect patients](/#quality) before you choose.",
      },
      { type: "h2", text: "Recovery by the sea and in the hills" },
      {
        type: "p",
        text: "After discharge, many of our guests recover away from the hospital. Gentle physiotherapy, yoga, simple food and quiet help the knee and the mind. In Mangaluru that can mean a [nature-cure or Ayurveda recovery stay](/#wellness) in the green hills inland, or a hotel near the beach. Either starts only when your surgeon says you are ready.",
      },
      {
        type: "note",
        text: "This article is general information, not medical advice. Talk to your own doctor about whether knee replacement, and travel for it, is right for you.",
      },
    ],
    faq: [
      {
        q: "Is knee replacement in India safe?",
        a: "At an accredited hospital with an experienced surgeon, the operation and implants are the same as in Western hospitals. Choose NABH- or JCI-accredited hospitals and speak to the surgeon before you decide.",
      },
      {
        q: "When can I fly home after a knee replacement?",
        a: "It depends on your risk of blood clots, so your surgeon decides. Guidance varies: some UK hospitals advise avoiding flights over four hours for up to three months after a hip or knee replacement. Many travellers stay longer in India or follow a blood-clot prevention plan agreed with their surgeon.",
      },
    ],
    sources: [
      {
        title:
          "MedicalTourism.com: Medical tourism in India, complete patient guide 2026",
        url: "https://www.better.medicaltourism.com/article/medical-tourism-in-india-complete-patient-guide-2026",
      },
      {
        title: "CashPay Health: India destination guide",
        url: "https://cashpay-health-directory.vercel.app/destinations/india",
      },
      {
        title: "Royal Orthopaedic Hospital NHS: travel, surgery and DVT",
        url: "https://roh.nhs.uk/services-information/other-info/before-surgery/travel-surgery-and-dvt",
      },
    ],
  },
  {
    slug: "nhs-waiting-list-treatment-abroad-india",
    title: "Stuck on an NHS waiting list? A UK guide to treatment in India",
    description:
      "NHS England's waiting list is about 7.4 million. Here is how UK patients plan safe, affordable surgery in India, what it costs and what to ask.",
    keywords: [
      "NHS waiting list treatment abroad",
      "surgery abroad UK",
      "hip replacement abroad UK",
      "private surgery India from UK",
    ],
    category: "Travel",
    published: "2026-12-11",
    updated: "2026-12-11",
    readingMinutes: 6,
    summary:
      "With about 7.4 million cases on NHS England's waiting list, more UK patients are looking abroad. Here is how treatment in India compares with UK private care, and how to plan it safely.",
    body: [
      {
        type: "p",
        text: "At the end of September 2026, about 7.4 million treatment pathways were waiting to start on NHS England's waiting list. For a painful hip or knee, months of waiting mean months of lost sleep, work and independence. Many people then look at UK private care, find the price hard to afford, and start to look abroad.",
      },
      { type: "h2", text: "Your three options" },
      {
        type: "table",
        caption: "Ways to get planned surgery sooner",
        head: ["Option", "Typical cost", "Wait"],
        rows: [
          ["Stay on the NHS list", "Free", "Months, sometimes over a year"],
          [
            "UK private hospital",
            "High: often well over £10,000 for a joint",
            "Weeks",
          ],
          [
            "Accredited hospital in India",
            "Usually a fraction of UK private prices",
            "Weeks",
          ],
        ],
      },
      {
        type: "p",
        text: "UK private prices vary widely by hospital and procedure, so compare written quotes. For heart surgery the gap is larger: a bypass that costs about US$25,000–40,000 privately in the UK is typically US$6,000–12,000 at an accredited Indian hospital.",
      },
      { type: "h2", text: "Will the NHS pay for treatment in India?" },
      {
        type: "p",
        text: "Generally not. NHS routes for planned treatment abroad, such as the S2 route, cover the EEA and Switzerland, not India. Treatment in India is usually self-funded. Some private insurers cover treatment abroad, so check your policy.",
      },
      { type: "h2", text: "How to plan it safely" },
      {
        type: "ol",
        items: [
          "Tell your GP. Ask for copies of your scans, blood tests and referral letter, and talk about follow-up care when you return.",
          "Choose accredited hospitals: NABH at minimum, JCI preferred for UK patients.",
          "Speak to the surgeon by video before you pay anything, and get a written treatment plan and quote.",
          "Apply for India's e-Medical visa with the hospital's invitation letter. See our [e-Medical visa guide](/blog/india-e-medical-visa-guide).",
          "Plan two to three weeks for joint surgery, and fly home only when your surgeon clears you.",
        ],
      },
      { type: "h2", text: "Getting there from the UK" },
      {
        type: "p",
        text: "From London, Manchester or Birmingham, most routes to Mangaluru connect once in the Gulf, often through Dubai or Abu Dhabi. Mangaluru has direct flights to several Gulf cities, so the second leg is short. Read more about [why patients choose Mangaluru](/blog/medical-tourism-mangalore).",
      },
      {
        type: "note",
        text: "This article is general information, not medical or financial advice. Your GP and treating surgeon should guide every medical decision.",
      },
    ],
    sources: [
      {
        title:
          "NHS England: RTT waiting times statistical press notice, September 2026",
        url: "https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/2026/11/Sep26-RTT-SPN-publication-PDF-391K-ojyW5x.pdf",
      },
      {
        title:
          "Go Vishva via Investment Guru India: medical tourism cost comparison",
        url: "https://investmentguruindia.com/newsdetail/medical-tourism-cost-comparison-a-global-guide-for-affordable-healthcare-abroad434479",
      },
      {
        title:
          "MedicalTourism.com: Medical tourism in India, complete patient guide 2026",
        url: "https://www.better.medicaltourism.com/article/medical-tourism-in-india-complete-patient-guide-2026",
      },
    ],
  },
  {
    slug: "india-e-medical-visa-guide",
    title: "India's e-Medical visa: a step-by-step guide for patients (2026)",
    description:
      "How to apply for India's e-Medical visa and e-Medical Attendant visa: documents, the hospital letter, 60-day stay, entries and registration rules.",
    keywords: [
      "India medical visa",
      "e-Medical visa India",
      "e-Medical Attendant visa",
      "India visa for treatment",
    ],
    category: "Travel",
    published: "2026-12-11",
    updated: "2026-12-11",
    readingMinutes: 5,
    summary:
      "India's e-Medical visa lets you travel for treatment, generally for a 60-day stay with three entries, and up to two relatives can come on linked attendant visas. Here is how to apply.",
    body: [
      {
        type: "p",
        text: "If you are travelling to India for treatment, the visa to apply for is the e-Medical visa. It is applied for online, usually takes a few days, and is designed for patients who may need to come back for follow-up care.",
      },
      { type: "h2", text: "Key rules at a glance" },
      {
        type: "table",
        caption:
          "e-Medical visa basics (check the official portal before you apply)",
        head: ["Rule", "What it means"],
        rows: [
          ["Stay", "Generally up to 60 days from your arrival in India"],
          ["Entries", "Generally up to three entries within that period"],
          [
            "Companions",
            "Up to two relatives on e-Medical Attendant visas linked to yours",
          ],
          [
            "Hospital letter",
            "Required: an invitation from a recognised Indian hospital",
          ],
          [
            "Longer stays",
            "Ask the Foreigners Regional Registration Office (FRRO) about extension and registration",
          ],
        ],
      },
      { type: "h2", text: "Documents you need" },
      {
        type: "ul",
        items: [
          "A passport valid for at least six months from arrival, with blank pages.",
          "A recent passport-style photo and a scan of your passport's photo page.",
          "The hospital's invitation letter, stating your condition and planned treatment.",
          "For attendants: proof of relationship and your e-Medical visa details.",
        ],
      },
      { type: "h2", text: "How to apply, step by step" },
      {
        type: "ol",
        items: [
          "Get your written quote and treatment plan, then ask the hospital for its invitation letter. Tideveda arranges this for you.",
          "Apply on the official Indian e-Visa portal, choosing the e-Medical visa.",
          "Upload your photo, passport page and the hospital letter, then pay the fee online.",
          "Wait for your Electronic Travel Authorisation (ETA) by email. Print it and carry it.",
          "Once your visa is approved, each companion applies for an e-Medical Attendant visa, entering your visa details exactly.",
          "Book flights after approval, or choose flexible fares.",
        ],
      },
      { type: "h2", text: "Tips that avoid delays" },
      {
        type: "ul",
        items: [
          "Make sure names and passport numbers match exactly across every form.",
          "Attendants must travel with the patient or after them, never before.",
          "Keep printed copies of the ETA, hospital letter and your quote.",
          "The conditions printed on your visa grant always override general guides, including this one.",
        ],
      },
      {
        type: "p",
        text: "Planning your whole trip? See our [visa and travel guide](/#travel) and [how it works](/#how).",
      },
    ],
    sources: [
      {
        title: "Official Indian e-Visa portal",
        url: "https://indianvisaonline.gov.in/evisa/",
      },
      {
        title:
          "KareTrip: How to apply for an Indian medical visa (e-Visa) in 2026",
        url: "https://karetrip.com/blogs/how-to-apply-for-an-indian-medical-e-visa",
      },
      {
        title: "Visamind: India e-Medical visa",
        url: "https://www.visamind.com/en/india/visas/e-medical",
      },
    ],
  },
  {
    slug: "medical-tourism-mangalore",
    title:
      "Medical tourism in Mangaluru (Mangalore): why patients choose India's coastal city",
    description:
      "Accredited hospitals, direct Gulf flights, calm beaches and nature-cure recovery: why Mangaluru is a smart, quieter choice for medical travel to India.",
    keywords: [
      "medical tourism Mangalore",
      "Mangaluru hospitals for foreigners",
      "medical treatment in Mangalore",
      "health tourism Karnataka",
    ],
    category: "Destination",
    published: "2026-12-11",
    updated: "2026-12-11",
    readingMinutes: 6,
    summary:
      "Most medical travellers think of Delhi, Mumbai or Chennai. Mangaluru offers accredited care and direct Gulf flights, with a calm coast and nature-cure recovery close by.",
    body: [
      {
        type: "p",
        text: "Mangaluru, still often called Mangalore, is a port city on the coast of Karnataka. It sits between the Arabian Sea and the Western Ghats. It is smaller and calmer than India's metros, yet it has large accredited hospitals and several medical colleges. Patients from the Gulf, and some from Europe and the US, already come here for treatment.",
      },
      { type: "h2", text: "Why Mangaluru works for medical travel" },
      {
        type: "ul",
        items: [
          "Accredited care: several NABH-accredited multi-specialty and heart hospitals with international patient desks.",
          "A doctor city: medical colleges train doctors here, so there is a deep pool of English-speaking specialists and nurses.",
          "Easy to reach: about 58 international flights a week in winter 2026, 38 of them to the UAE.",
          "Calm to heal: less traffic and noise than big metros, sea air, and lower hotel costs.",
          "Recovery in nature: long-running naturopathy and Ayurveda hospitals in the hills near Ujire, Dharmasthala and Udupi.",
        ],
      },
      { type: "h2", text: "Best time to come" },
      {
        type: "p",
        text: "October to March is dry, sunny and pleasant: the best time for surgery and recovery. From June to September the monsoon brings very heavy rain. That suits indoor Ayurveda programmes, but makes travel and beach days harder.",
      },
      { type: "h2", text: "What to do while you recover" },
      {
        type: "p",
        text: "Once your doctor agrees, gentle outings help recovery. You could watch the sunset at Panambur Beach, take the short ferry to Tannirbhavi, visit Kadri temple or the painted St Aloysius Chapel, or take a day trip to Udupi or the basalt rocks of St Mary's Island. From about November to March, villages nearby hold Kambala buffalo races.",
      },
      { type: "h2", text: "A city with character" },
      {
        type: "p",
        text: 'Mangaluru is often called India\'s ice cream capital and is the home of the Gadbad sundae. The red clay "Mangalore tiles" on heritage roofs across India are named after it. Canara Bank, Karnataka Bank and Vijaya Bank were all founded here, which is why the region is called the cradle of Indian banking.',
      },
      {
        type: "p",
        text: "See more on our [Why Mangaluru page](/#mangaluru), or [get a free quote](/#contact).",
      },
    ],
    sources: [
      {
        title:
          "Deccan Chronicle: Air India Express launches direct flights from Mangaluru to Ras Al Khaimah",
        url: "https://www.deccanchronicle.com/southern-states/karnataka/air-india-express-launches-direct-flights-from-mangaluru-to-ras-al-khaimah-1999131",
      },
      {
        title: "Udayavani: Health tourism increasing in Mangaluru",
        url: "https://www.udayavani.com/english-news/health-tourism-increasing-in-mangaluru",
      },
      {
        title: "Onmanorama: Karnataka's Kambala race season",
        url: "https://www.onmanorama.com/news/kerala/2026/04/18/kambala-race-kasaragod-karnataka.amp.html",
      },
      {
        title: "Deccan Herald: India's ice cream capital",
        url: "https://deccanherald.com/lifestyle/food-and-drink/craving-gadbad-this-is-your-sign-to-know-about-the-ice-capital-of-india-4095590",
      },
      {
        title:
          "The Wire: A saga comes to an end in the cradle of Indian banking",
        url: "https://thewire.in/banking/k-r-shenoy-corporation-bank",
      },
    ],
  },
  {
    slug: "dental-implants-india-cost",
    title:
      "Dental implants in India: costs, timing and what Europeans should know",
    description:
      "How dental implant prices in India compare with Germany and Eastern Europe, how many trips you need, and how to combine treatment with a winter stay.",
    keywords: [
      "dental implants India cost",
      "dental implants abroad",
      "Zahnimplantat Ausland",
      "dental tourism India",
    ],
    category: "Treatment costs",
    published: "2026-12-11",
    updated: "2026-12-11",
    readingMinutes: 5,
    summary:
      "An implant that costs around €2,000 in Germany costs much less abroad. India competes best when treatment is combined with a longer, warmer stay. Here is how it works.",
    body: [
      {
        type: "p",
        text: "Dental implants are expensive in much of Western Europe, and public insurance often covers only part of the cost. In Germany, for example, a patient who chooses an implant receives the insurer's fixed subsidy for standard care and pays the rest themselves.",
      },
      { type: "h2", text: "How prices compare" },
      {
        type: "table",
        caption: "Indicative price of one dental implant with crown",
        head: ["Where", "Indicative price"],
        rows: [
          ["Germany", "around €2,000"],
          ["Poland or Hungary", "around €700"],
          ["India (Tideveda estimate)", "about US$600–900"],
        ],
      },
      {
        type: "p",
        text: "On price alone, India and Eastern Europe are close, and Poland is only a short flight from Germany. India makes sense when you want more than a dental appointment: a full-mouth treatment, combined with two or three weeks of winter sun, nature cure or Ayurveda.",
      },
      { type: "h2", text: "How many trips will you need?" },
      {
        type: "p",
        text: "Implants are usually done in two stages. The implant is placed first, then the bone heals around it over several months before the final crown is fitted. That often means two trips. In some cases a dentist can fit a temporary or immediate crown at the first visit. Your dentist will explain what suits your jaw and bone.",
      },
      { type: "h2", text: "Questions to ask any clinic" },
      {
        type: "ul",
        items: [
          "Which implant brand and system do you use, and is it available in my home country for repairs?",
          "Who places the implant, and how many do they place each month?",
          "What does the price include: scans, bone grafts, temporary teeth, the final crown?",
          "What guarantee do you give, and how is aftercare handled once I'm home?",
        ],
      },
      {
        type: "p",
        text: "Our [Smile by the Sea package](/#packages) combines dental work with a stay on the coast. European guests can add it to the [winter cure](/blog/ayurveda-naturopathy-winter-cure-india).",
      },
      {
        type: "note",
        text: "Prices are indicative and change with your treatment plan. This article is general information, not dental advice.",
      },
    ],
    sources: [
      {
        title: "Pillintrip: Medical tourism for Germany residents",
        url: "https://pillintrip.com/article/medical-tourism-for-germany-residents-a-simple-guide-to-affordable-healthcare-abroad",
      },
      {
        title: "Europäisches Verbraucherzentrum: Zahnbehandlungen im Ausland",
        url: "https://www.evz.de/themen/gesundheit/kosmetische-behandlungen/zahnbehandlungen/",
      },
    ],
  },
  {
    slug: "ayurveda-naturopathy-winter-cure-india",
    title:
      "Ayurveda and naturopathy in India: a winter cure guide for Europeans",
    description:
      "What naturopathy and Ayurveda involve, a typical day, why October to March is ideal, what it costs and how to choose a centre on India's west coast.",
    keywords: [
      "Ayurveda India retreat",
      "naturopathy India",
      "Ayurveda Kur Indien",
      "winter wellness retreat India",
    ],
    category: "Wellness",
    published: "2026-12-11",
    updated: "2026-12-11",
    readingMinutes: 6,
    summary:
      "Europeans, especially Germans, have long travelled to India's west coast for Ayurveda. Here is what a two- or three-week winter cure involves and how to choose a good centre.",
    body: [
      {
        type: "p",
        text: "When Europe turns grey, India's west coast is dry, warm and green. That makes October to March the classic season for a cure. Germans in particular have long come for Ayurveda: Kerala Tourism has reported them as the largest group of foreigners taking Ayurvedic treatment there.",
      },
      { type: "h2", text: "Naturopathy and Ayurveda: what's the difference?" },
      {
        type: "table",
        caption: "Two Indian healing traditions",
        head: ["", "Naturopathy (nature cure)", "Ayurveda"],
        rows: [
          [
            "Idea",
            "Help the body heal itself with natural means",
            "Restore balance in body and mind",
          ],
          [
            "Typical treatments",
            "Diet, fasting, water, mud, sun, yoga, massage",
            "Oil massages, Shirodhara, Panchakarma, herbal medicines",
          ],
          [
            "Doctors",
            "BNYS-qualified naturopathy doctors",
            "BAMS-qualified Ayurveda doctors",
          ],
        ],
      },
      { type: "h2", text: "A typical day" },
      {
        type: "ol",
        items: [
          "Early morning: yoga and breathing practice.",
          "Morning: doctor's round, then treatments such as massage, hydrotherapy or mud packs.",
          "Midday: a simple vegetarian lunch planned for your programme.",
          "Afternoon: rest, reading, a walk or a further treatment.",
          "Evening: light dinner, meditation and early sleep.",
        ],
      },
      { type: "h2", text: "How to choose a good centre" },
      {
        type: "ul",
        items: [
          "Programmes designed by qualified doctors after a consultation, not a set menu.",
          "Clean, simple rooms and a calm setting away from traffic.",
          "Honesty about what a cure can and can't do. It supports your health; it doesn't replace your medicines.",
          "Clear prices for treatments, room and food, in writing before you arrive.",
        ],
      },
      { type: "h2", text: "What it costs" },
      {
        type: "p",
        text: "Our 21-day winter cure, with nature cure, Ayurveda, beach days and personal support, starts from about €1,900 without flights. Public health insurance in most European countries does not pay for this, so check with your insurer.",
      },
      {
        type: "p",
        text: "Read about the programme in [Deutsch](/de), [Français](/fr), [Italiano](/it), [Español](/es) or [Nederlands](/nl), or see our [wellness programmes](/#wellness).",
      },
      {
        type: "note",
        text: "Keep taking prescribed medicines unless your own doctor tells you otherwise. This article is general information, not medical advice.",
      },
    ],
    sources: [
      {
        title:
          "Kerala Tourism newsletter: Ayurveda getting popular among Germans",
        url: "https://keralatourism.org/newsletter/news/2012/ayurveda-gremans/1582",
      },
      {
        title: "German Federal Ministry of Health: health insurance abroad",
        url: "https://www.bundesgesundheitsministerium.de/krankenversicherung-im-ausland/seite",
      },
    ],
  },
];

/** All articles, newest first. */
export const posts: Post[] = [...morePosts, ...launchPosts];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
