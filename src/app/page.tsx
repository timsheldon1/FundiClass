import WaitlistForm from "@/components/WaitlistForm";
import CoursesSection from "@/components/CoursesSection";
import HeroSlideshow from "@/components/HeroSlideshow";
import PlatformSection from "@/components/PlatformSection";
import FeatureCard from "@/components/FeatureCard";
import ValuesSection from "@/components/ValuesSection";
import NavBar from "@/components/NavBar";

/* ─── Data ─────────────────────────────────────────────────────────── */

const marqueeItems = [
  "Smartphone Repair", "Solar Installation", "Motorcycle Mechanics",
  "Hydroponic Farming", "Poultry Farming", "M-Pesa Bookkeeping",
  "Kamukunji Sourcing", "Digital Marketing", "EV Taptap Repair",
  "Greenhouse Management", "NITA Certification", "Offline Learning",
];

const features = [
  {
    num: "01",
    title: "Offline-first video cache",
    desc: "Visit any cyber café or Wi-Fi hotspot once. The full lesson is cached to your phone. Watch it later — on a matatu, at home, or on-site — with zero data.",
  },
  {
    num: "02",
    title: "Pay via M-Pesa STK Push",
    desc: "KES 150–300 per course. A prompt goes straight to your Safaricom number. No credit card, no bank account, no hassle.",
  },
  {
    num: "03",
    title: "WhatsApp micro-quizzes",
    desc: "WhatsApp bundles are cheaper. We send troubleshooting checklists and quizzes via text menu so you learn without burning your data.",
  },
  {
    num: "04",
    title: "NITA micro-certification",
    desc: "Every completed course feeds a National Industrial Training Authority pathway — a credential Kenya's employers actually recognize.",
  },
];


/* ─── Page ──────────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">

      {/* ── Nav ── */}
      <NavBar />

      {/* ── Hero ── */}
      <section className="bg-[#ede8df] pt-16 px-4 sm:px-6 lg:px-8 pb-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-3 min-h-[calc(100vh-4rem)]">

          {/* ── Left card ── */}
          <div className="lg:w-[42%] shrink-0 bg-[#f5f1eb] border border-black/10 rounded-3xl p-8 sm:p-10 flex flex-col">
            {/* Pill label — top left */}
            <div className="self-start border border-black/20 rounded-full px-4 py-1.5 text-xs font-medium text-zinc-600">
              FundiClass.co.ke
            </div>

            {/* Push headline to bottom */}
            <div className="flex-1" />

            {/* Headline anchored to bottom */}
            <div>
              <h1 className="animate-fade-up text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-black text-zinc-900 leading-none tracking-tight mb-6">
                Vocational<br />
                training for<br />
                Kenya&apos;s street<br />
                <span className="text-orange-500">entrepreneurs.</span>
              </h1>
              <p className="animate-fade-up-delay-1 text-base text-zinc-500 leading-relaxed max-w-sm mb-8">
                Practical skills for Jua Kali workers, youth, and upcoming
                technicians. Pay via M-Pesa. Cache once at a hotspot. Watch
                anywhere — even without data.
              </p>
              <div className="animate-fade-up-delay-2 flex flex-wrap gap-3">
                <a
                  href="#waitlist"
                  className="btn bg-orange-500 hover:bg-orange-400 text-white font-bold px-7 py-3 rounded-full text-sm"
                >
                  Join Waitlist — Free
                </a>
                <a
                  href="#courses"
                  className="btn bg-zinc-900 hover:bg-zinc-700 text-white font-bold px-7 py-3 rounded-full text-sm"
                >
                  Explore Courses
                </a>
              </div>
            </div>
          </div>

          {/* ── Right visual panel — auto-rotating slideshow ── */}
          <div className="flex-1">
            <HeroSlideshow />
          </div>

        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="border-y border-zinc-100 bg-white py-4 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap w-max">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-4">
              {item}
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 inline-block" />
            </span>
          ))}
        </div>
      </div>

      {/* ── Platform section ── */}
      <PlatformSection />

      {/* ── How it works ── */}
      <section id="how-it-works" className="bg-white overflow-hidden">
        {/* Header row */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="text-orange-500 text-sm font-bold uppercase tracking-widest mb-4">
              How It Works
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 leading-tight max-w-lg">
              Built around Kenya&apos;s reality — not Silicon Valley&apos;s.
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-xs leading-relaxed shrink-0">
            Four features designed for low-data Android, M-Pesa, and the Kenyan hustle.
          </p>
        </div>

        {/* Steps — full-width alternating rows */}
        {features.map((f, idx) => {
          const themes = [
            { bg: "bg-white",      num: "text-zinc-100",   title: "text-zinc-900", desc: "text-zinc-500",    rowBorder: "border-zinc-100",    divider: "border-zinc-200"    },
            { bg: "bg-orange-500", num: "text-orange-400", title: "text-zinc-900", desc: "text-zinc-800/70", rowBorder: "border-orange-400",  divider: "border-orange-400/40" },
            { bg: "bg-[#0f0f0f]",  num: "text-white/10",   title: "text-white",   desc: "text-white/50",    rowBorder: "border-white/10",    divider: "border-white/10"    },
            { bg: "bg-green-500",  num: "text-green-400",  title: "text-zinc-900", desc: "text-zinc-800/70", rowBorder: "border-green-400",   divider: "border-green-400/40" },
          ];
          const t = themes[idx];
          return (
            <div key={f.num} className={`${t.bg} border-t ${t.rowBorder}`}>
              <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-0 grid lg:grid-cols-[180px_1fr_1fr] lg:items-center gap-6 lg:gap-0">
                {/* Step number */}
                <span
                  className={`font-black font-mono leading-none select-none ${t.num} text-[7rem] lg:text-[10rem]`}
                  aria-hidden
                >
                  {f.num}
                </span>
                {/* Title */}
                <div className={`lg:px-12 lg:py-14 lg:border-x ${t.divider}`}>
                  <h3 className={`text-2xl lg:text-3xl font-black leading-snug ${t.title}`}>
                    {f.title}
                  </h3>
                </div>
                {/* Description */}
                <div className="lg:pl-12">
                  <p className={`text-base leading-relaxed ${t.desc}`}>{f.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ── Course tracks ── */}
      <CoursesSection />

      {/* ── Feature card ── */}
      <section className="py-16 px-6 lg:px-10 bg-[#f5f1eb]">
        <div className="max-w-7xl mx-auto">
          <FeatureCard />
        </div>
      </section>

      {/* ── Values ── */}
      <ValuesSection />

      {/* ── Languages strip ── */}
      <section className="py-16 px-6 lg:px-10 bg-white border-y border-zinc-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-black text-zinc-900 mb-1">Sheng. Kiswahili. English.</h3>
            <p className="text-zinc-500 text-sm">Content in the language you actually think in — no translation needed.</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            {["🇰🇪 Nairobi", "📍 Mombasa", "📍 Kisumu", "📍 Nakuru", "📍 Eldoret"].map((loc) => (
              <span key={loc} className="bg-zinc-100 text-zinc-700 text-xs font-bold px-4 py-2 rounded-full">
                {loc}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Waitlist ── */}
      <section id="waitlist" className="py-28 px-6 lg:px-10 bg-[#f9f9f7]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div className="md:sticky md:top-24">
            <p className="text-orange-500 text-sm font-bold uppercase tracking-widest mb-5">
              Early Access
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 leading-tight mb-6">
              Be first.<br />Get the first<br />course free.
            </h2>
            <p className="text-zinc-500 leading-relaxed mb-8 max-w-sm">
              Leave your details and we&apos;ll WhatsApp you the moment FundiClass
              opens for enrollment. No spam — ever.
            </p>
            <ul className="space-y-3">
              {[
                "First course free for waitlist members",
                "Discounted annual pass",
                "Early access to NITA certification pathway",
              ].map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-sm font-medium text-zinc-700">
                  <span className="w-5 h-5 rounded-full bg-green-500 text-white text-xs flex items-center justify-center shrink-0 font-black">✓</span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0f0f0f] py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12 pb-12 border-b border-white/10">
            <div>
              <div className="font-black text-2xl mb-2">
                <span className="text-orange-500">Fundi</span>
                <span className="text-white">Class</span>
                <span className="text-white/30 text-base font-normal ml-1">.co.ke</span>
              </div>
              <p className="text-white/40 text-sm">Kenya&apos;s school of real skills.</p>
            </div>
            <div className="flex gap-8 text-sm font-medium text-white/40">
              <a href="#courses" className="hover:text-white transition-colors">Courses</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              <a href="#waitlist" className="hover:text-white transition-colors">Waitlist</a>
              <span className="cursor-pointer hover:text-white transition-colors">Privacy</span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/25 text-xs">
              © 2025 FundiClass. Built in Kenya, for Kenya. 🇰🇪
            </p>
            <p className="text-white/25 text-xs">
              Jua Kali — we see you.
            </p>
          </div>
        </div>
      </footer>

    </main>
  );
}
