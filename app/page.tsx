
"use client";

import { useState } from "react";

const images = {
  hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90",
  wedding: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=90",
  bride: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=90",
  portrait: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=90",
  fashion: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=90",
  couple: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=90",
  child: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=1000&q=90",
  studio: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=90",
};

const projects = [
  { title: "A Day to Remember", category: "عروسی", image: images.wedding, type: "WEDDING", size: "large" },
  { title: "The Beauty Within", category: "پرتره", image: images.portrait, type: "PORTRAIT", size: "small" },
  { title: "Forever Together", category: "فرمالیته", image: images.couple, type: "LOVE STORY", size: "small" },
  { title: "Beyond Fashion", category: "مدلینگ", image: images.fashion, type: "FASHION", size: "large" },
  { title: "Little Sunshine", category: "کودک", image: images.child, type: "CHILDREN", size: "small" },
  { title: "The Bride", category: "عروسی", image: images.bride, type: "BRIDAL", size: "small" },
];

const services = [
  { number: "01", title: "عکاسی عروسی", subtitle: "Wedding Photography", icon: "♡", description: "روایت تصویری زیباترین روز زندگی شما." },
  { number: "02", title: "فرمالیته", subtitle: "Pre Wedding", icon: "✳", description: "داستان عاشقانه شما، در قاب‌هایی متفاوت." },
  { number: "03", title: "پرتره", subtitle: "Portrait Photography", icon: "◉", description: "زیبایی و شخصیت شما، بدون هیچ اغراقی." },
  { number: "04", title: "مدلینگ و فشن", subtitle: "Fashion Photography", icon: "✧", description: "نگاهی هنری به دنیای مد و زیبایی." },
  { number: "05", title: "کودک و خانواده", subtitle: "Family & Kids", icon: "☼", description: "ثبت لحظه‌هایی که دیگر تکرار نمی‌شوند." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [category, setCategory] = useState("همه");
  const [sent, setSent] = useState(false);

  const filtered = category === "همه"
    ? projects
    : projects.filter((p) => p.category === category);

  return (
    <main dir="rtl" className="hamix min-h-screen overflow-hidden bg-[#FAF8F4] text-[#292421]">

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .hamix { font-family: 'Vazirmatn', sans-serif; }
        .serif { font-family: Georgia, serif; }

        .soft-card { border-radius: 30px; overflow: hidden; }
        .pill { border-radius: 100px; }
        .rounded-image { border-radius: 30px; overflow: hidden; }

        .floating-header {
          position: fixed;
          z-index: 100;
          top: 18px;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 48px);
          max-width: 1450px;
          border-radius: 100px;
          background: rgba(255,255,255,.91);
          border: 1px solid rgba(255,255,255,.85);
          box-shadow: 0 8px 35px rgba(52,35,28,.07);
          backdrop-filter: blur(22px);
        }

        .hero-photo {
          transition: transform 1.3s cubic-bezier(.2,.7,.2,1);
        }
        .hero-card:hover .hero-photo { transform: scale(1.035); }

        .gallery-photo {
          transition: transform .9s cubic-bezier(.2,.7,.2,1);
        }
        .gallery-card:hover .gallery-photo { transform: scale(1.06); }

        .service-card {
          transition: transform .35s ease, background .35s ease, box-shadow .35s ease;
        }
        .service-card:hover {
          transform: translateY(-7px);
          background: #fff;
          box-shadow: 0 18px 45px rgba(75,46,38,.08);
        }

        .reveal { animation: reveal .8s ease both; }
        .reveal2 { animation: reveal .9s .15s ease both; }
        .reveal3 { animation: reveal .9s .3s ease both; }

        @keyframes reveal {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .marquee {
          animation: marquee 28s linear infinite;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(50%); }
        }

        .booking-overlay { animation: fade .25s ease; }
        @keyframes fade { from { opacity: 0; } to { opacity: 1; } }

        .round-button {
          transition: .3s ease;
        }
        .round-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(118,47,70,.18);
        }

        ::selection { background: #82394D; color: white; }

        @media(max-width: 768px) {
          .floating-header {
            top: 10px;
            width: calc(100% - 24px);
          }
          .hero-card { min-height: 610px; }
          .hero-photo { object-position: 58% center; }
          .soft-card { border-radius: 23px; }
          .rounded-image { border-radius: 23px; }
        }
      `}</style>

      {/* HEADER */}
      <header className="floating-header">
        <div className="flex h-[72px] items-center justify-between px-5 md:px-9">
          <a href="#home" className="flex flex-col leading-none">
            <span className="serif text-[27px] font-bold tracking-[3px]">
              HAMIX<span className="text-[#82394D]">.</span>
            </span>
            <span className="mt-1 text-[8px] tracking-[3px] text-[#95877D]">
              PHOTOGRAPHY STUDIO
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[12px] text-[#625952] lg:flex">
            <a href="#home" className="transition hover:text-[#82394D]">خانه</a>
            <a href="#about" className="transition hover:text-[#82394D]">درباره ما</a>
            <a href="#services" className="transition hover:text-[#82394D]">خدمات</a>
            <a href="#portfolio" className="transition hover:text-[#82394D]">گالری</a>
            <a href="#contact" className="transition hover:text-[#82394D]">تماس</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setBookingOpen(true)}
              className="round-button pill bg-[#82394D] px-6 py-3 text-[11px] font-semibold text-white"
            >
              رزرو عکاسی <span className="mr-2">↗</span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E3DC] text-xl lg:hidden"
              aria-label="منو"
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="absolute right-0 top-[82px] flex w-full flex-col gap-5 rounded-[25px] border border-[#EEE8E1] bg-white p-7 text-sm shadow-xl lg:hidden">
            {[
              ["خانه", "#home"],
              ["درباره ما", "#about"],
              ["خدمات", "#services"],
              ["گالری", "#portfolio"],
              ["تماس", "#contact"],
            ].map(([name, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{name}</a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="mx-auto max-w-[1600px] px-3 pt-[112px] md:px-7 md:pt-[125px]">
        <div className="hero-card soft-card relative flex min-h-[690px] items-center overflow-hidden bg-[#B8A59A] md:min-h-[760px]">
          <img
            src={images.hero}
            alt="عکاسی حرفه‌ای عروسی"
            className="hero-photo absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#211B19]/75 via-[#211B19]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />

          <div className="relative z-10 max-w-3xl px-7 py-20 text-white md:px-20">
            <div className="reveal mb-8 flex items-center gap-3">
              <span className="h-[2px] w-10 rounded-full bg-[#E6C5B5]" />
              <span className="text-[10px] tracking-[3px] text-white/80">
                THE ART OF MOMENTS
              </span>
            </div>

            <h1 className="reveal2 text-5xl font-black leading-[1.65] md:text-8xl">
              زیبایی را
              <br />
              <span className="font-light text-[#E8C9BA]">زندگی کن.</span>
            </h1>

            <p className="reveal3 mt-5 max-w-md text-sm leading-9 text-white/80 md:text-base">
              لحظه‌های ناب شما، با نگاهی هنری و روایتی متفاوت برای همیشه ماندگار می‌شوند.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#portfolio"
                className="round-button pill bg-white px-8 py-4 text-xs font-bold text-[#292421]"
              >
                تماشای گالری <span className="mr-2">↗</span>
              </a>
              <button
                onClick={() => setBookingOpen(true)}
                className="pill border border-white/60 px-8 py-4 text-xs text-white transition hover:bg-white hover:text-[#292421]"
              >
                رزرو جلسه
              </button>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 hidden items-center gap-3 text-[10px] tracking-[3px] text-white/80 md:flex">
            <span className="serif text-2xl">01</span>
            <span className="h-px w-10 bg-white/50" />
            <span>HAMIX STUDIO</span>
          </div>

          <div className="absolute bottom-7 right-7 rounded-full border border-white/30 bg-black/15 px-5 py-3 text-[10px] text-white backdrop-blur-md">
            EVERY MOMENT HAS A STORY
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-7 text-[10px] text-[#93877D]">
          <span>آتلیه عکاسی و فیلم‌برداری HAMIX</span>
          <span className="serif tracking-[3px]">ART · LOVE · MEMORIES</span>
        </div>
      </section>

      {/* INTRO */}
      <section id="about" className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-12 md:py-36">
        <div>
          <span className="pill inline-flex bg-[#F0E7E0] px-5 py-3 text-[10px] tracking-[2px] text-[#82394D]">
            ✳ &nbsp; OUR STORY
          </span>

          <h2 className="mt-8 text-4xl font-bold leading-[1.8] md:text-6xl">
            بعضی لحظه‌ها
            <br />
            <span className="font-light text-[#82394D]">ارزش ابدی دارند.</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-10 text-[#82766E]">
            ما در HAMIX به دنبال ثبت عکس‌های معمولی نیستیم. هر لبخند، هر نگاه و هر احساسی برای ما یک داستان منحصربه‌فرد است. داستانی که با هنر، نور و خلاقیت روایت می‌شود.
          </p>

          <a href="#services" className="mt-8 inline-flex items-center gap-3 text-xs font-bold text-[#82394D]">
            دنیای HAMIX را کشف کن <span className="text-lg">↙</span>
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-[550px]">
          <div className="absolute -left-5 -top-5 h-36 w-36 rounded-full bg-[#EBDCD1]" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[38px]">
            <img src={images.bride} alt="عکاسی عروس" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-7 -right-5 rounded-[25px] bg-white px-7 py-6 shadow-xl">
            <span className="serif text-3xl text-[#82394D]">HAMIX.</span>
            <p className="mt-1 text-[9px] tracking-[2px] text-[#998D83]">A DIFFERENT VISION</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#F0ECE6] px-5 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] tracking-[3px] text-[#82394D]">WHAT WE CREATE</span>
              <h2 className="mt-5 text-4xl font-bold md:text-6xl">
                خدمات <span className="font-light text-[#82394D]">ما</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-9 text-[#82766E]">
              هر داستانی شایسته یک قاب اختصاصی است. برای هر لحظه، یک تجربه متفاوت خلق می‌کنیم.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <button
                key={service.number}
                onClick={() => setBookingOpen(true)}
                className={`service-card rounded-[28px] bg-[#F8F6F1] p-7 text-right md:p-9 ${i === 0 ? "lg:col-span-2" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F0E6DF] text-2xl text-[#82394D]">
                    {service.icon}
                  </span>
                  <span className="serif text-sm text-[#B3A69C]">{service.number}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold">{service.title}</h3>
                <span className="serif mt-2 block text-[10px] tracking-[2px] text-[#A3978D]">
                  {service.subtitle}
                </span>
                <p className="mt-5 text-xs leading-8 text-[#82766E]">{service.description}</p>
                <div className="mt-7 flex items-center justify-between border-t border-[#EAE3DC] pt-5">
                  <span className="text-[10px] text-[#82394D]">اطلاعات بیشتر</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#82394D] text-white">↙</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="portfolio" className="mx-auto max-w-[1500px] px-5 py-28 md:px-12 md:py-36">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] tracking-[3px] text-[#82394D]">SELECTED STORIES · 2026</span>
            <h2 className="mt-5 text-4xl font-bold md:text-6xl">
              گالری <span className="font-light text-[#82394D]">داستان‌ها</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-9 text-[#82766E]">
            نگاهی به قاب‌هایی که با عشق و خلاقیت ساخته شده‌اند.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {["همه", "عروسی", "فرمالیته", "پرتره", "مدلینگ", "کودک"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`pill px-6 py-3 text-[11px] transition ${
                category === cat
                  ? "bg-[#82394D] text-white"
                  : "border border-[#E5DDD5] bg-white text-[#766B63] hover:border-[#82394D]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <article
              key={project.title}
              className={`gallery-card group overflow-hidden rounded-[30px] bg-white p-2 ${
                i === 0 || i === 3 ? "lg:row-span-2" : ""
              }`}
            >
              <div className={`relative overflow-hidden rounded-[24px] ${
                i === 0 || i === 3 ? "aspect-[4/5]" : "aspect-[4/5]"
              }`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="gallery-photo h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <span className="absolute right-5 top-5 pill bg-white/85 px-4 py-2 text-[9px] tracking-[2px] text-[#82394D] backdrop-blur-md">
                  {project.type}
                </span>
                <div className="absolute bottom-5 right-6 left-6 flex items-end justify-between text-white">
                  <div>
                    <h3 className="text-lg font-bold">{project.category}</h3>
                    <p className="serif mt-1 text-[10px] tracking-[2px] text-white/75">{project.title}</p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-lg transition group-hover:bg-white group-hover:text-[#82394D]">↗</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURE */}
      <section className="mx-4 overflow-hidden rounded-[35px] bg-[#82394D] px-6 py-20 text-white md:mx-8 md:rounded-[45px] md:px-16 md:py-28">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-[10px] tracking-[3px] text-white/60">THE HAMIX EXPERIENCE</span>
            <h2 className="mt-7 text-4xl font-bold leading-[1.8] md:text-6xl">
              خاطراتی برای
              <br />
              <span className="font-light text-[#F1D7CA]">تمام عمر.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-9 text-white/75">
              تجربه عکاسی در HAMIX از اولین مشاوره تا تحویل تصاویر، با دقت و توجه به سلیقه شما طراحی می‌شود.
            </p>
            <button
              onClick={() => setBookingOpen(true)}
              className="round-button mt-9 pill bg-white px-8 py-4 text-xs font-bold text-[#82394D]"
            >
              تجربه خودت را شروع کن ↗
            </button>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="overflow-hidden rounded-[35px] border-[8px] border-white/15">
              <img src={images.fashion} alt="عکاسی فشن" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-[25px] bg-[#F7EDE5] px-7 py-5 text-[#82394D] shadow-xl">
              <span className="serif text-3xl">H.</span>
              <p className="mt-1 text-[9px] tracking-[2px]">CREATIVE STUDIO</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden py-12">
        <div className="marquee flex w-max items-center gap-12 whitespace-nowrap text-[#D5C7BB]">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="serif flex items-center gap-12 text-5xl tracking-[5px] md:text-7xl">
              HAMIX STUDIO <span className="text-[#82394D]">✳</span> LOVE & LIGHT
            </span>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-4 mb-5 overflow-hidden rounded-[35px] bg-[#EDE5DC] px-5 py-24 text-center md:mx-8 md:rounded-[45px] md:py-32">
        <span className="pill inline-block bg-white px-5 py-3 text-[9px] tracking-[3px] text-[#82394D]">
          LET'S CREATE SOMETHING BEAUTIFUL
        </span>
        <h2 className="mx-auto mt-8 max-w-3xl text-4xl font-bold leading-[1.8] md:text-6xl">
          داستان بعدی،
          <br />
          <span className="font-light text-[#82394D]">داستان شماست.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-9 text-[#82766E]">
          برای ثبت لحظه‌های خاص زندگی‌تان، از همین‌جا شروع کنیم.
        </p>
        <button
          onClick={() => setBookingOpen(true)}
          className="round-button pill mt-9 bg-[#82394D] px-10 py-5 text-xs font-semibold text-white"
        >
          درخواست رزرو <span className="mr-2">↗</span>
        </button>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="px-6 pb-8 pt-16 md:px-12">
        <div className="mx-auto grid max-w-[1450px] grid-cols-1 gap-12 border-b border-[#E7DED6] pb-14 md:grid-cols-3">
          <div>
            <span className="serif text-5xl font-bold tracking-[4px]">
              HAMIX<span className="text-[#82394D]">.</span>
            </span>
            <p className="mt-5 max-w-xs text-xs leading-8 text-[#8A7D73]">
              هنر ثبت لحظه‌ها، زیبایی روایت احساسات و ماندگاری خاطرات.
            </p>
          </div>
          <div>
            <h3 className="mb-6 text-sm font-bold">دسترسی سریع</h3>
            <div className="flex flex-col gap-4 text-xs text-[#82766E]">
              <a href="#home">خانه</a>
              <a href="#about">درباره ما</a>
              <a href="#services">خدمات</a>
              <a href="#portfolio">نمونه‌کارها</a>
            </div>
          </div>
          <div>
            <h3 className="mb-6 text-sm font-bold">با ما در ارتباط باشید</h3>
            <p className="text-xs leading-8 text-[#82766E]">
              برای اطلاع از شرایط رزرو و دریافت مشاوره با ما تماس بگیرید.
            </p>
            <button onClick={() => setBookingOpen(true)} className="mt-5 rounded-full border border-[#82394D] px-6 py-3 text-xs text-[#82394D]">
              درخواست مشاوره ↗
            </button>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1450px] flex-col justify-between gap-3 pt-7 text-[9px] text-[#A69A90] md:flex-row">
          <span>© 2026 HAMIX STUDIO</span>
          <span className="serif tracking-[3px]">MADE WITH LOVE.</span>
        </div>
      </footer>

      {/* BOOKING */}
      {bookingOpen && (
        <div
          onClick={() => setBookingOpen(false)}
          className="booking-overlay fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-[#211B19]/65 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-[530px] rounded-[32px] bg-[#FAF8F4] p-7 shadow-2xl md:rounded-[40px] md:p-11"
          >
            <button
              onClick={() => { setBookingOpen(false); setSent(false); }}
              className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#F0EAE3] text-xl"
            >
              ×
            </button>

            {!sent ? (
              <>
                <span className="text-[10px] tracking-[3px] text-[#82394D]">HAMIX BOOKING</span>
                <h2 className="mt-5 text-3xl font-bold">بیایید شروع کنیم.</h2>
                <p className="mt-3 text-xs leading-8 text-[#82766E]">
                  برای هماهنگی جلسه عکاسی، اطلاعات زیر را تکمیل کنید.
                </p>

                <form
                  className="mt-8 space-y-4"
                  onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                >
                  <input required placeholder="نام و نام خانوادگی" className="w-full rounded-2xl border border-[#E8DFD6] bg-white px-5 py-4 text-sm outline-none transition focus:border-[#82394D]" />
                  <input required type="tel" placeholder="شماره تماس" className="w-full rounded-2xl border border-[#E8DFD6] bg-white px-5 py-4 text-sm outline-none transition focus:border-[#82394D]" />
                  <select required defaultValue="" className="w-full rounded-2xl border border-[#E8DFD6] bg-white px-5 py-4 text-sm text-[#82766E] outline-none focus:border-[#82394D]">
                    <option value="" disabled>نوع عکاسی را انتخاب کنید</option>
                    {services.map((s) => <option key={s.number}>{s.title}</option>)}
                  </select>
                  <textarea rows={3} placeholder="توضیحات بیشتر (اختیاری)" className="w-full resize-none rounded-2xl border border-[#E8DFD6] bg-white px-5 py-4 text-sm outline-none focus:border-[#82394D]" />
                  <button className="round-button w-full rounded-2xl bg-[#82394D] py-5 text-sm font-bold text-white">
                    ثبت درخواست رزرو ↗
                  </button>
                </form>
                <p className="mt-4 text-center text-[10px] text-[#A69A90]">
                  فرم فعلاً نمایشی است و برای ارسال واقعی باید به بک‌اند متصل شود.
                </p>
              </>
            ) : (
              <div className="py-12 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F0E7E0] text-3xl text-[#82394D]">✓</span>
                <h2 className="mt-7 text-2xl font-bold">ممنون از اعتمادتون!</h2>
                <p className="mt-4 text-sm leading-8 text-[#82766E]">درخواست شما به صورت آزمایشی ثبت شد. برای ثبت واقعی باید اتصال سرور انجام شود.</p>
                <button onClick={() => { setBookingOpen(false); setSent(false); }} className="pill mt-8 bg-[#82394D] px-9 py-4 text-xs text-white">
                  بستن
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
