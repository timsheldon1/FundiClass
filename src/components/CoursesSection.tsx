"use client";

import { useState } from "react";

const courses = [
  {
    id: "smartphone-repair",
    emoji: "📱",
    title: "Smartphone Repair",
    tag: "Technical",
    price: "KES 200",
    tagline: "The skill that pays in every estate.",
    duration: "6 modules · ~60 min total",
    accent: "bg-orange-500",
    infoCard: { bg: "bg-yellow-300 text-yellow-900", text: "Starter tool kit: KES 2,000–4,000. Recouped in your first 5 repairs." },
    body: {
      intro: "From cracked screens to full motherboard diagnosis, this course walks you through the complete repair workflow used by Kenya's best technicians. Every module is a real job scenario — not a textbook problem.",
      why: "Kenya has over 50 million active SIM users and most Kenyans are on their second or third handset. Screens crack. Batteries die. Software corrupts. The repair economy runs 24/7 in every estate, every market, every bus stage — and it is almost entirely served by self-taught local fundis. FundiClass gives you the same training, structured and recognized.",
      earningPotential: "A screen replacement earns KES 500–1,500 per phone. A skilled tech doing 4 repairs a day, 6 days a week, earns KES 50,000–80,000 per month from a single bench. Add software jobs and part resales and you are running a full business.",
      curriculum: [
        { step: "01", title: "Phone anatomy & disassembly", desc: "Learn to open every major brand safely — Samsung, Infinix, Tecno, iPhone — without breaking ribbon cables or stripping screws. Understand what each component does before you touch it." },
        { step: "02", title: "Screen & digitizer replacement", desc: "The highest-volume job in any repair shop. We cover OEM vs aftermarket parts, adhesive re-application, backlight testing, and common failure modes by brand." },
        { step: "03", title: "Battery, charging & USB-C ports", desc: "Battery swelling, false charging indicators, fast-charge failures. You will solder and replace USB-C ports on the three most common boards in Kenya's market." },
        { step: "04", title: "Software flashing & data recovery", desc: "Stock ROM flashing, factory resets, IMEI repair, and bypassing bootloops. Includes using SP Flash Tool, Odin, and 3uTools — all free software you already have access to." },
        { step: "05", title: "Motherboard diagnosis & micro-soldering basics", desc: "Reading circuit diagrams, using a multimeter and hot air station, locating short circuits, and knowing when to refer a board out vs. fix it yourself." },
        { step: "06", title: "Pricing, workshop setup & customer trust", desc: "How to price jobs without undervaluing your labour. Setting up a clean, professional bench. Building a repeat-customer business through transparency and guarantees." },
      ],
      tools: ["Precision screwdriver set", "Suction cup + pry tools", "Hot air rework station", "Multimeter", "USB-C soldering iron", "SP Flash Tool / Odin (free)", "Parts sourcing contacts — Kamukunji"],
      community: "Join our WhatsApp group of 400+ active phone repair fundis sharing fault codes, sourcing tips, and customer referrals across Nairobi, Mombasa, and Kisumu.",
    },
    features: [
      { icon: "🔧", label: "Screen replacement" },
      { icon: "🔋", label: "Battery & charging repair" },
      { icon: "💾", label: "Software flashing & recovery" },
      { icon: "🔬", label: "Motherboard diagnosis" },
      { icon: "📡", label: "Network & IMEI repair" },
      { icon: "🛒", label: "Tools & parts sourcing" },
      { icon: "💰", label: "Pricing your services" },
      { icon: "🏅", label: "NITA certification pathway" },
      { icon: "📥", label: "Full offline cache" },
    ],
  },
  {
    id: "solar-installation",
    emoji: "☀️",
    title: "Solar Installation",
    tag: "Technical",
    price: "KES 300",
    tagline: "Power homes. Power futures.",
    duration: "8 modules · ~80 min total",
    accent: "bg-amber-400",
    infoCard: { bg: "bg-sky-200 text-sky-900", text: "Certified solar installers earn KES 800–2,000 per residential job in Nairobi." },
    body: {
      intro: "Learn to design, install, and commission off-grid solar systems for homes, schools, and SMEs across Kenya. This is one of the fastest-growing skilled trades in East Africa — and almost entirely under-served by trained local fundis.",
      why: "KPLC connectivity gaps mean that millions of Kenyan households still rely on kerosene and expensive prepaid power. Solar is no longer a luxury — it is the default choice for new rural builds and increasingly for urban homes managing KPLC outages. The government's last-mile connectivity push means demand for installers is outpacing supply by 3:1 in most counties.",
      earningPotential: "A basic 200W home system installation pays KES 2,500–5,000 in labour. A commercial 2kW installation for an SME pays KES 15,000–30,000. A skilled solar fundi completing 3 residential jobs per week earns KES 30,000–60,000 monthly — with virtually no cost of goods.",
      curriculum: [
        { step: "01", title: "Solar fundamentals & system types", desc: "How photovoltaic cells work, the difference between off-grid, hybrid, and on-grid systems, and which is appropriate for each client scenario in Kenya." },
        { step: "02", title: "Load calculation & system sizing", desc: "How to survey a home or business, add up the watt-hours, account for inefficiency, and specify the right panel, battery, and inverter combination." },
        { step: "03", title: "Panel selection, mounting & orientation", desc: "Roof vs ground mounting, azimuth and tilt angle for Nairobi's latitude, cable runs, shading analysis, and structural considerations for iron sheet and concrete roofs." },
        { step: "04", title: "Battery banks — lead acid, lithium & gel", desc: "Series vs parallel wiring, depth of discharge limits, equalization charging, safe venting requirements, and the real cost-per-cycle comparison between battery chemistries." },
        { step: "05", title: "Charge controllers & MPPT configuration", desc: "PWM vs MPPT controllers, wiring diagrams, programming battery profiles, and protecting the system against overcharge and reverse current." },
        { step: "06", title: "Inverter installation & AC distribution", desc: "Pure sine vs modified sine, selecting inverter capacity, wiring the AC output board, RCD protection, and testing the complete AC circuit safely." },
        { step: "07", title: "System testing, commissioning & fault diagnosis", desc: "Full system commissioning checklist, voltage and current verification, common post-installation faults, and how to troubleshoot a dead system without expensive equipment." },
        { step: "08", title: "Quoting, client handover & after-sales service", desc: "How to write a professional quote, explain ROI to a homeowner, do a proper system handover, and build a recurring maintenance contract business." },
      ],
      tools: ["Multimeter", "DC clamp meter", "Crimping tool & MC4 connectors", "Cable stripper", "Drill & mounting hardware", "Ladder & safety harness", "System sizing spreadsheet (provided)"],
      community: "Connect with 200+ solar fundis in our WhatsApp group. Share fault photos, supplier contacts, and job referrals. Members regularly pass leads between counties.",
    },
    features: [
      { icon: "📐", label: "System sizing & design" },
      { icon: "🔌", label: "Panel wiring & mounting" },
      { icon: "🔋", label: "Battery bank setup" },
      { icon: "⚡", label: "Inverter configuration" },
      { icon: "🔒", label: "Safety & earthing" },
      { icon: "🛠️", label: "Fault diagnosis" },
      { icon: "📋", label: "Client quoting & proposals" },
      { icon: "🏅", label: "NITA certification pathway" },
      { icon: "📥", label: "Full offline cache" },
    ],
  },
  {
    id: "motorcycle-ev",
    emoji: "🏍️",
    title: "Motorcycle & EV Mechanics",
    tag: "Technical",
    price: "KES 250",
    tagline: "Boda bodas never stop. Neither do you.",
    duration: "7 modules · ~70 min total",
    accent: "bg-rose-500",
    infoCard: { bg: "bg-rose-100 text-rose-900", text: "2M+ bodas in Kenya. Each one needs regular service every 2–3 months." },
    body: {
      intro: "Kenya has over two million motorcycle taxis in active daily use. Every single one requires regular maintenance — and the supply of trained mechanics lags badly behind demand. This course covers engine overhauls, electrical systems, and introduces EV tuk-tuk repair, positioning you for both today's market and the shift to electric.",
      why: "The boda boda economy employs over 1.5 million Kenyans and generates billions in transport revenue annually. A fundi who can service and repair motorcycles reliably is one of the most economically secure tradespeople in the country. Riders pay quickly, return regularly, and refer friends constantly — there is no cold outreach needed.",
      earningPotential: "An oil change + basic service earns KES 500–800. A full engine overhaul earns KES 3,000–8,000. A fundi servicing 6 bikes a day, 6 days a week makes KES 60,000–100,000 per month in labour alone. Add parts margins and a proper workshop and you have a six-figure business.",
      curriculum: [
        { step: "01", title: "Engine fundamentals — 4-stroke cycle", desc: "How the Honda CG125, TVS Apache, and Bajaj engines work. Cylinder head, valves, piston, crankshaft, and gearbox — explained visually and in Kiswahili." },
        { step: "02", title: "Routine service — oil, filters, brakes", desc: "The full service checklist every boda rider needs every 2,000km. Oil grades, filter types, brake pad inspection, chain tension, and tyre pressure standards for Kenyan roads." },
        { step: "03", title: "Carburetor & fuel system service", desc: "Stripping, cleaning, and jetting carburetors. Fuel tap faults, float needle wear, choke adjustment, and diagnosing a bike that starts cold but dies when warm." },
        { step: "04", title: "Electrical systems — charging, ignition & lighting", desc: "The boda electrical circuit from alternator to battery to lights. Testing charging voltage, diagnosing a dead battery vs a bad stator, and replacing indicator relays and CDI units." },
        { step: "05", title: "Transmission, clutch & gearbox", desc: "Clutch slip, clutch drag, missed gear syncing, and the five most common gearbox faults. Step-by-step clutch plate replacement on the three most common Kenya models." },
        { step: "06", title: "EV tuk-tuk basics — motors, controllers & batteries", desc: "Introduction to brushless DC motors, motor controllers, regenerative braking, and LiFePO4 battery management systems. Diagnosing an EV that won't move or won't charge." },
        { step: "07", title: "Workshop setup, job costing & customer retention", desc: "How to price jobs so you earn fairly and keep riders coming back. Simple job cards, spare parts inventory, and building a loyal customer base in your estate." },
      ],
      tools: ["Socket set (metric)", "Torque wrench", "Multimeter", "Carb cleaning kit", "Valve clearance feeler gauges", "Chain breaker & riveter", "Tyre levers"],
      community: "Active WhatsApp group with 350+ mechanics sharing boda fault codes, sourcing contacts, and customer referrals from Nairobi CBD to Kisumu Kondele.",
    },
    features: [
      { icon: "⚙️", label: "Engine overhaul" },
      { icon: "🔌", label: "Electrical systems" },
      { icon: "🏍️", label: "Brake & suspension" },
      { icon: "🔋", label: "EV battery basics" },
      { icon: "🛠️", label: "Common boda faults" },
      { icon: "📦", label: "Spare parts sourcing" },
      { icon: "💰", label: "Workshop pricing" },
      { icon: "🏅", label: "NITA certification pathway" },
      { icon: "📥", label: "Full offline cache" },
    ],
  },
  {
    id: "hydroponics",
    emoji: "🌱",
    title: "Hydroponic Farming",
    tag: "Agribusiness",
    price: "KES 200",
    tagline: "Grow more. Use less. Earn more.",
    duration: "5 modules · ~50 min total",
    accent: "bg-green-500",
    infoCard: { bg: "bg-green-100 text-green-900", text: "1m² raft system produces 25 lettuce heads/month at KES 60 each." },
    body: {
      intro: "Soil-less farming for urban plots, rooftops, and small greenhouses. Grow lettuce, kale, herbs, and tomatoes in tight spaces with 90% less water than conventional farming — and sell direct to restaurants, estates, and supermarkets.",
      why: "Kenya loses enormous fresh produce value to long supply chains and post-harvest losses. Urban consumers want local, fresh vegetables and are increasingly willing to pay a premium. Hydroponic farmers in Nairobi estates are selling to apartment blocks, schools, and restaurants without a middleman — and earning 3–4× what an equivalent soil farm would produce per square metre.",
      earningPotential: "A 10m² NFT system growing lettuce can produce 250 heads per month at KES 50–80 each. That is KES 12,500–20,000 monthly from a space smaller than a single room — with inputs costing KES 2,000–3,000.",
      curriculum: [
        { step: "01", title: "Hydroponics fundamentals & system types", desc: "NFT (Nutrient Film Technique), deep water culture, wick systems, and ebb-and-flow. Which system suits your space, budget, and target crop — with real Nairobi cost comparisons." },
        { step: "02", title: "Nutrient solution mixing & management", desc: "Macronutrients, micronutrients, and the EC/pH balance that keeps plants healthy. How to mix a two-part nutrient solution from locally available inputs without expensive imported brands." },
        { step: "03", title: "Seedling propagation & transplanting", desc: "Using rockwool, perlite, and coco coir as grow media. Germination chambers, hardening seedlings, transplant timing, and spacing standards by crop." },
        { step: "04", title: "Pest & disease management without soil", desc: "Common hydroponic pests — aphids, fungus gnats, root rot. Integrated pest management without heavy chemicals, using neem oil, sticky traps, and beneficial insects." },
        { step: "05", title: "Harvesting, packaging & market channels", desc: "Harvest timing by crop, post-harvest handling to extend shelf life, packaging for estate delivery, and how to pitch your produce to restaurants, supermarkets, and apartment blocks." },
      ],
      tools: ["NFT channels or grow buckets", "Submersible water pump", "pH & EC meter", "Net pots & grow media", "2-part nutrient solution", "LED grow light (optional for indoors)", "Plastic sheeting & PVC pipe"],
      community: "WhatsApp group with urban farmers across Nairobi, Nakuru, and Mombasa sharing harvest photos, buyer contacts, and pest control tips in real time.",
    },
    features: [
      { icon: "🧪", label: "Nutrient solution mixing" },
      { icon: "💧", label: "NFT & raft system setup" },
      { icon: "🌡️", label: "Climate & pH management" },
      { icon: "🌿", label: "Lettuce, herbs & tomatoes" },
      { icon: "📦", label: "Packaging & shelf life" },
      { icon: "🏪", label: "Selling to estates & hotels" },
      { icon: "📊", label: "Profit & loss tracking" },
      { icon: "🏅", label: "NITA certification pathway" },
      { icon: "📥", label: "Full offline cache" },
    ],
  },
  {
    id: "poultry",
    emoji: "🐔",
    title: "Automated Poultry Farming",
    tag: "Agribusiness",
    price: "KES 150",
    tagline: "Scale from 50 birds to 5,000.",
    duration: "5 modules · ~50 min total",
    accent: "bg-lime-500",
    infoCard: { bg: "bg-lime-100 text-lime-900", text: "100 broilers per cycle → KES 30,000–40,000 gross in 6 weeks." },
    body: {
      intro: "Broiler and layer management with automated feeding, watering, and climate control basics. Learn the systems that let you run a profitable poultry unit even while holding another job — and know exactly when to scale.",
      why: "Chicken is Kenya's most consumed meat and egg demand is growing 10% annually. The market is never saturated at the local level — every estate, every market, every school has consistent demand. The barrier to entry is knowledge, not capital. A 100-bird broiler unit requires as little as KES 30,000 to start and turns over in 6 weeks.",
      earningPotential: "100 broilers in 6 weeks: feed cost KES 18,000, DOC KES 4,000, total input KES 22,000–25,000. Gross revenue at KES 380 per bird live weight: KES 38,000. Net profit: KES 13,000–16,000 per cycle. Scale to 500 birds and you are earning KES 65,000–80,000 every 6 weeks.",
      curriculum: [
        { step: "01", title: "Broiler vs layer economics — choosing your enterprise", desc: "The real numbers behind each model. Time to market, capital requirements, price volatility, and which is better suited to your land size, location, and cash flow situation." },
        { step: "02", title: "Brooder setup & day-old chick management", desc: "Heat lamp configuration, brooder ring setup, target temperatures by age, and the critical first 7 days where most mortality occurs. What to look for in healthy vs stressed chicks." },
        { step: "03", title: "Feeding, water systems & FCR management", desc: "Feed conversion ratio explained. Nipple drinker installation, feeder height by age, feed phases (starter, grower, finisher), and how to reduce feed wastage by 20–30%." },
        { step: "04", title: "Vaccination schedules & disease prevention", desc: "The core Newcastle, Gumboro, and Marek's vaccination programme. Biosecurity at the farm gate, foot dips, visitor control, and what to do when birds start dying." },
        { step: "05", title: "Slaughter, processing & market linkage", desc: "On-farm slaughter vs contract processing, halal compliance for Muslim-majority markets, packaging for estate delivery, and direct relationships with kiosks, hotels, and restaurants." },
      ],
      tools: ["Heat lamp or gas brooder", "Nipple drinker system", "Tube feeders", "Thermometer / hygrometer", "Vaccination syringes", "Feed scale", "Record-keeping book"],
      community: "Join 500+ poultry farmers sharing vaccination tips, disease alerts, buyer contacts, and feed price updates across our county-based WhatsApp groups.",
    },
    features: [
      { icon: "🐣", label: "Brooding & day-old chick care" },
      { icon: "🌡️", label: "Temperature & ventilation" },
      { icon: "🤖", label: "Automated feeding systems" },
      { icon: "💊", label: "Vaccination schedules" },
      { icon: "🍗", label: "Broiler vs layer economics" },
      { icon: "📦", label: "Slaughter & market linkage" },
      { icon: "📊", label: "Cost & revenue tracking" },
      { icon: "🏅", label: "NITA certification pathway" },
      { icon: "📥", label: "Full offline cache" },
    ],
  },
  {
    id: "sourcing",
    emoji: "🛒",
    title: "Kamukunji & Gikomba Sourcing",
    tag: "Business",
    price: "KES 150",
    tagline: "Buy right. Sell everywhere.",
    duration: "4 modules · ~40 min total",
    accent: "bg-blue-600",
    infoCard: { bg: "bg-blue-100 text-blue-900", text: "Kamukunji prices are 40–60% cheaper than retail. The margin is in the sourcing." },
    body: {
      intro: "Learn to source stock at wholesale prices from Nairobi's biggest informal markets. Negotiate supplier relationships, manage stock turns, and protect your margins — skills that separate profitable traders from those who hustle hard but break even.",
      why: "Gikomba and Kamukunji together move billions of shillings of goods every week. Traders who understand how these markets work — when to buy, who to trust, how to negotiate, and how to move stock fast — consistently outperform those selling the same goods bought at retail. This is the knowledge that used to take 5 years to acquire. This course compresses it.",
      earningPotential: "A trader sourcing electronics accessories from Kamukunji at KES 80 and retailing at KES 200 makes 150% margin per item. At 30 items per day that is KES 3,600 net profit daily — before adding M-Pesa resale markup, WhatsApp group wholesale, and referral income.",
      curriculum: [
        { step: "01", title: "Market geography & timing", desc: "Gikomba's sections by product category. Kamukunji's electronics, hardware, and fabric zones. When each market is freshest (Wednesday arrivals at Gikomba), when prices drop (Friday afternoon clearance), and how to navigate safely." },
        { step: "02", title: "Supplier relationships & credit terms", desc: "How to build a genuine supplier relationship so you get first pick on new stock, credit terms after 3 months, and referrals to better suppliers. The language of wholesale negotiation in Kiswahili and Kikuyu." },
        { step: "03", title: "Quality assessment & counterfeit detection", desc: "Testing electronics for fake specs, checking fabric GSM, spotting re-tagged goods. The practical inspection techniques that protect your margins and your reputation with customers." },
        { step: "04", title: "Stock turns, pricing & working capital management", desc: "Dead stock is a cash flow killer. How to price for fast turns rather than maximum margin. Calculating your break-even per trip, managing petty cash, and when to take a markdown rather than hold." },
      ],
      tools: ["Market navigation guide (PDF, offline)", "Supplier contact template", "Simple stock & margin spreadsheet (mobile-friendly)", "WhatsApp broadcast list setup guide"],
      community: "A closed WhatsApp group of 300+ active traders sharing weekly price lists, supplier warnings, and bulk-buy opportunities from both markets.",
    },
    features: [
      { icon: "🗺️", label: "Market navigation & timing" },
      { icon: "🤝", label: "Supplier negotiation" },
      { icon: "📦", label: "Stock selection & quality" },
      { icon: "💳", label: "Payment & credit terms" },
      { icon: "🚛", label: "Transport & last-mile" },
      { icon: "📊", label: "Stock turn & margin math" },
      { icon: "📱", label: "WhatsApp reseller networks" },
      { icon: "🏅", label: "NITA certification pathway" },
      { icon: "📥", label: "Full offline cache" },
    ],
  },
  {
    id: "mpesa-ledger",
    emoji: "📊",
    title: "M-Pesa Business Ledger",
    tag: "Business",
    price: "KES 150",
    tagline: "Track it. Grow it. Keep it.",
    duration: "4 modules · ~40 min total",
    accent: "bg-violet-600",
    infoCard: { bg: "bg-violet-100 text-violet-900", text: "Most informal businesses fail in year 2 due to poor cash tracking — not lack of customers." },
    body: {
      intro: "Use your phone to track income, expenses, and profit with the precision of a formal accountant — without a laptop, an Excel subscription, or a finance degree. This course turns your M-Pesa statement into a business intelligence tool.",
      why: "Kenya's informal economy loses billions annually not to theft or bad markets, but to invisible leakage — money spent without record, stock moved without invoice, credit given without tracking. The fundis and traders who grow reliably are not the most talented or the hardest working — they are the ones who know their numbers.",
      earningPotential: "Businesses that track daily cash flow are 3× more likely to access mobile credit (M-Shwari, KCB M-Pesa, Fuliza) at favourable terms. Knowing your numbers also means you can negotiate supplier credit, apply for government tenders, and prove income for a bank loan.",
      curriculum: [
        { step: "01", title: "Reading your M-Pesa statement like a ledger", desc: "How to download, filter, and interpret your M-Pesa statement. Separating business income from personal transfers. Building a 30-day picture of your real cash position in under 20 minutes." },
        { step: "02", title: "Daily income & expense log — phone-first tools", desc: "Google Sheets on mobile, M-Ledger app, and plain WhatsApp broadcast discipline. The 3-minute end-of-day entry habit that replaces a part-time bookkeeper." },
        { step: "03", title: "Simple profit & loss — weekly and monthly", desc: "Revenue, cost of goods, gross profit, fixed expenses, and net profit. Explained without jargon. How to produce a one-page P&L in 10 minutes that tells you whether your business is actually growing." },
        { step: "04", title: "Cash flow, savings, and KRA basics", desc: "The difference between profit and cash. Why a profitable business can still run dry. Simple rules for saving (the 10-30-60 split), paying yourself a salary, and staying compliant with KRA's presumptive tax regime for small businesses." },
      ],
      tools: ["M-Pesa statement (already on your phone)", "Google Sheets mobile template (provided)", "M-Ledger app (free)", "FundiClass cash flow tracker (PDF, offline)"],
      community: "A private WhatsApp group for FundiClass business track students — sharing accounting questions, mobile credit tips, and KRA compliance updates.",
    },
    features: [
      { icon: "📱", label: "M-Pesa statement reading" },
      { icon: "📒", label: "Daily income & expense log" },
      { icon: "📈", label: "Simple profit & loss" },
      { icon: "💸", label: "Cash flow management" },
      { icon: "🏦", label: "Saving & reinvestment rules" },
      { icon: "🧾", label: "Invoice & receipt basics" },
      { icon: "📊", label: "KRA compliance basics" },
      { icon: "🏅", label: "NITA certification pathway" },
      { icon: "📥", label: "Full offline cache" },
    ],
  },
  {
    id: "digital-marketing",
    emoji: "📣",
    title: "Local Digital Marketing",
    tag: "Business",
    price: "KES 150",
    tagline: "Sell more without spending more.",
    duration: "5 modules · ~50 min total",
    accent: "bg-sky-500",
    infoCard: { bg: "bg-sky-100 text-sky-900", text: "A well-run WhatsApp Business catalog can replace a physical shopfront for under KES 500." },
    body: {
      intro: "WhatsApp catalogs, Facebook Marketplace listings, cheap SMS campaigns, and Google Business profiles. Reach estate customers, restaurant buyers, and wholesale clients without a big marketing budget — using tools that are already on your phone.",
      why: "Kenya has 22 million active WhatsApp users. Most of them are making buying decisions through their phones right now. Businesses that show up well on WhatsApp, Facebook, and Google are consistently outperforming those with better products but no digital presence. This course is not about becoming an influencer — it is about being findable and trustworthy online in your local market.",
      earningPotential: "A single well-photographed Facebook Marketplace listing for a KES 5,000 product, posted to 3 local groups, can generate 20–30 enquiries in 48 hours. A WhatsApp broadcast of 200 contacts with a seasonal promotion converts at 3–8% — that is 6–16 sales from one message, zero ad spend.",
      curriculum: [
        { step: "01", title: "WhatsApp Business catalog setup", desc: "Profile, catalogue, quick replies, and labels. How to present 20+ products with prices, descriptions, and ordering instructions — so customers self-serve instead of waiting for you to respond." },
        { step: "02", title: "Facebook Marketplace & group posting", desc: "Writing listings that rank in Marketplace search. Which local buy-and-sell groups in your city have the highest engagement. How to repost and rotate listings without getting flagged." },
        { step: "03", title: "Google Business profile — getting found locally", desc: "Claiming and optimising your Google Business listing so you appear in 'near me' searches. Adding photos, services, and opening hours. Getting your first 10 reviews from existing customers." },
        { step: "04", title: "Phone photography for product listings", desc: "Using your existing phone camera to take scroll-stopping product photos. Lighting with natural light, plain backgrounds from locally available materials, and the 5 angles that answer customer questions before they ask them." },
        { step: "05", title: "SMS campaigns, broadcast lists & measuring results", desc: "Affordable bulk SMS platforms (Africa's Talking, Wavesms) for KES 0.50 per message. Writing 160-character messages that convert. How to track which channel is actually bringing customers." },
      ],
      tools: ["WhatsApp Business (free)", "Facebook / Messenger (free)", "Google Business Profile (free)", "Africa's Talking SMS API (KES 0.50/msg)", "Canva mobile (free tier)", "Natural light setup guide (PDF, offline)"],
      community: "A WhatsApp group of FundiClass business students sharing winning listing formats, group recommendations, and customer conversion tips by product category.",
    },
    features: [
      { icon: "💬", label: "WhatsApp catalog setup" },
      { icon: "📘", label: "Facebook Marketplace listings" },
      { icon: "📍", label: "Google Business profile" },
      { icon: "📩", label: "SMS campaign basics" },
      { icon: "📸", label: "Phone photography for products" },
      { icon: "⭐", label: "Getting & using reviews" },
      { icon: "📊", label: "Tracking what works" },
      { icon: "🏅", label: "NITA certification pathway" },
      { icon: "📥", label: "Full offline cache" },
    ],
  },
];

const tagColor: Record<string, string> = {
  Technical:    "bg-orange-100 text-orange-700",
  Agribusiness: "bg-green-100 text-green-700",
  Business:     "bg-blue-100 text-blue-700",
};

const INITIAL_COUNT = 3;

export default function CoursesSection() {
  const [activeId, setActiveId] = useState(courses[0].id);
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? courses : courses.slice(0, INITIAL_COUNT);
  const active = courses.find((c) => c.id === activeId)!;

  return (
    <section id="courses" className="py-0">
      {/* Orange header banner */}
      <div className="bg-orange-500 py-6 px-6 lg:px-10 text-center">
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Check out our Courses
        </h2>
      </div>

      {/* Warm cream wrapper */}
      <div className="bg-[#ede8df] px-4 sm:px-6 lg:px-10 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#f5f1eb] border border-black/10 rounded-3xl overflow-hidden">
            {/* Full-width accent bar */}
            <div className={`${active.accent} h-1.5 w-full`} />

            <div className="flex flex-col lg:flex-row">

            {/* ── Left sidebar — static, no scroll ── */}
            <aside className="lg:w-70 shrink-0 p-6 flex flex-col gap-2">
              {visible.map((c) => {
                const isActive = c.id === activeId;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveId(c.id)}
                    className={`w-full flex items-center justify-between px-5 py-3.5 rounded-full text-left transition-colors ${
                      isActive
                        ? "bg-zinc-900 text-white"
                        : "border border-zinc-900/20 text-zinc-900 hover:border-zinc-900/50 bg-transparent"
                    }`}
                  >
                    <div>
                      <div className="font-black text-sm leading-tight">{c.title}</div>
                      <div className={`text-xs mt-0.5 ${isActive ? "text-white/55" : "text-zinc-500"}`}>
                        {c.price} via M-Pesa
                      </div>
                    </div>
                    <span className="text-base leading-none">
                      {isActive ? "→" : "↗"}
                    </span>
                  </button>
                );
              })}

              {/* Load More */}
              {!showAll && (
                <button
                  onClick={() => setShowAll(true)}
                  className="w-full border border-dashed border-zinc-400 text-zinc-500 hover:border-zinc-700 hover:text-zinc-800 text-sm font-bold py-3 rounded-full transition-colors"
                >
                  Load {courses.length - INITIAL_COUNT} more courses ↓
                </button>
              )}

              {/* Bottom CTA */}
              <div className="mt-auto pt-4 flex flex-col gap-3">
                <a
                  href="#waitlist"
                  className="w-full bg-green-500 hover:bg-green-400 transition-colors text-white font-black text-sm py-3.5 px-5 rounded-full text-center"
                >
                  Join Waitlist ↗
                </a>
                <p className="text-xs text-zinc-500 text-center font-medium">
                  📲 Pay via M-Pesa · KES 150–300
                </p>
              </div>
            </aside>

            {/* ── Right panel — scrollable ── */}
            <div className="flex-1 flex flex-col min-w-0 lg:max-h-190 lg:overflow-y-auto scrollbar-hidden">

              <div className="p-6 sm:p-8 flex flex-col gap-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-5xl leading-none">{active.emoji}</span>
                      <span className={`text-xs font-black px-3 py-1 rounded-full ${tagColor[active.tag]}`}>
                        {active.tag}
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">{active.duration}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-zinc-900 leading-tight mb-3">
                      {active.tagline}
                    </h3>
                    <p className="text-zinc-600 text-sm leading-relaxed">{active.body.intro}</p>
                  </div>
                  <div className={`${active.infoCard.bg} rounded-2xl p-4 text-xs font-medium leading-relaxed sm:w-47.5 shrink-0`}>
                    {active.infoCard.text}
                  </div>
                </div>

                <hr className="border-black/8" />

                {/* Why this skill */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-3">Why This Skill Pays</h4>
                  <p className="text-sm text-zinc-600 leading-relaxed">{active.body.why}</p>
                </div>

                {/* Earning potential */}
                <div className="bg-zinc-900 rounded-2xl p-5">
                  <h4 className="text-xs font-black uppercase tracking-widest text-white/40 mb-2">Earning Potential</h4>
                  <p className="text-sm text-white/80 leading-relaxed">{active.body.earningPotential}</p>
                </div>

                <hr className="border-black/8" />

                {/* Curriculum */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-4">What You Will Learn</h4>
                  <div className="flex flex-col gap-4">
                    {active.body.curriculum.map((item) => (
                      <div key={item.step} className="flex gap-4">
                        <span className="text-2xl font-black text-zinc-200 font-mono shrink-0 w-8 leading-tight pt-0.5">
                          {item.step}
                        </span>
                        <div>
                          <p className="font-black text-zinc-900 text-sm mb-1">{item.title}</p>
                          <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <hr className="border-black/8" />

                {/* Features grid */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-4">What's Included</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
                    {active.features.map((f) => (
                      <div key={f.label} className="flex items-center gap-3">
                        <span className="text-xl shrink-0">{f.icon}</span>
                        <span className="text-sm font-medium text-zinc-700">{f.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <hr className="border-black/8" />

                {/* Tools needed */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-3">Tools & Resources Needed</h4>
                  <ul className="flex flex-wrap gap-2">
                    {active.body.tools.map((t) => (
                      <li key={t} className="bg-zinc-100 text-zinc-700 text-xs font-medium px-3 py-1.5 rounded-full">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Community */}
                <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
                  <h4 className="text-xs font-black uppercase tracking-widest text-green-700 mb-2">Community</h4>
                  <p className="text-sm text-green-900 leading-relaxed">{active.body.community}</p>
                </div>

                {/* Bottom price bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                  <a
                    href="#waitlist"
                    className="text-sm font-black text-zinc-500 border-b border-zinc-400 hover:text-zinc-900 hover:border-zinc-900 transition-colors pb-0.5"
                  >
                    Join waitlist to enroll →
                  </a>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-zinc-400 font-medium">Enroll from</span>
                    <span className="text-3xl font-black text-zinc-900">{active.price}</span>
                    <span className="text-sm text-zinc-400 font-medium">via M-Pesa</span>
                  </div>
                </div>
              </div>
            </div>

            </div>{/* end flex row */}
          </div>{/* end card */}
        </div>
      </div>
    </section>
  );
}
