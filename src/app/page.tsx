const services = [
  {
    title: "Ürün Stratejisi",
    description:
      "Kullanıcı araştırması, iş hedefleri ve teknik gerçeklikleri tek çatı altında topluyorum.",
    points: ["Roadmap danışmanlığı", "MVP tanımı", "Ölçülebilir KPI setleri"],
  },
  {
    title: "Arayüz & Deneyim",
    description:
      "Bütünsel tasarım sistemleri ve erişilebilir komponent kütüphaneleri oluşturuyorum.",
    points: ["Design system kurulumu", "Mikro etkileşimler", "Performanslı UI"],
  },
  {
    title: "Üretim & Devreye Alma",
    description:
      "Next.js, React ve modern tooling ile uçtan uca teslim için teknik sorumluluk alıyorum.",
    points: [
      "Temiz kod & CI",
      "SEO / Lighthouse optimizasyonu",
      "Bakım dokümantasyonu",
    ],
  },
];

const caseStudies = [
  {
    label: "SaaS Platformu",
    title: "Fintech dashboard dönüşümü",
    result: "Kullanıcı akışlarında %32 daha kısa süre",
    tags: ["React 19", "Edge Functions", "Mikro servis"],
  },
  {
    label: "Marka Sitesi",
    title: "Global lansman landing'i",
    result: "İlk ayda +18k organik ziyaret",
    tags: ["Next.js 15", "Tailwind", "a11y"],
  },
  {
    label: "Ürün Deneyi",
    title: "AI destekli brief aracı",
    result: "Takım onboarding süresi -4 hafta",
    tags: ["AI workflow", "Experimentation", "DX"],
  },
];

const testimonials = [
  {
    quote:
      "İlker stratejik kararları tasarım diline çevirme konusunda rakipsiz. İlk sprintten itibaren ölçülebilir sonuç aldı.",
    name: "Selin Doruk",
    role: "Ürün Direktörü · Segmently",
  },
  {
    quote:
      "Teknik detaylara hâkimiyeti sayesinde tasarım ve geliştirme arasında boşluk kalmadı. Prod'a sorunsuz çıktık.",
    name: "Mehmet Kıraç",
    role: "CTO · Nova Labs",
  },
];

const stats = [
  { value: "8+", label: "yıllık deneyim" },
  { value: "45", label: "tamamlanan proje" },
  { value: "12", label: "ölçeklenen ürün" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <div className="absolute -top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 bg-fuchsia-500/30 blur-[160px]" />
        <div className="absolute top-1/3 right-0 h-[400px] w-[400px] bg-indigo-500/20 blur-[140px]" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold tracking-tight">
            İlker Taştan
          </span>
          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a className="hover:text-white transition-colors" href="#projeler">
              Projeler
            </a>
            <a className="hover:text-white transition-colors" href="#servisler">
              Servisler
            </a>
            <a className="hover:text-white transition-colors" href="#referans">
              Referanslar
            </a>
            <a className="hover:text-white transition-colors" href="#iletisim">
              İletişim
            </a>
          </nav>
          <a
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:border-white hover:bg-white/10"
            href="mailto:hello@ilkertastan.com"
          >
            Hızlı toplantı
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-16">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
              <span className="size-2 rounded-full bg-emerald-400" />
              Ürün odaklı tasarımcı & frontend
            </p>
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Düşük riskle yüksek etki yaratan dijital deneyimler
                tasarlıyorum.
              </h1>
              <p className="text-lg text-slate-300">
                Stratejiden prototipe, üretimden ölçüme kadar uçtan uca
                çalışıyorum. Bütünleşik tasarım ve modern frontend pratiklerini
                aynı masada buluşturarak ekiplerinizin hızını artırıyorum.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projeler"
                className="flex items-center gap-2 rounded-full bg-amber-700 px-5 py-3 text-sm font-semibold text-black transition hover:bg-amber-900"
              >
                Vaka çalışmalarım
              </a>
              <a
                href="#iletisim"
                className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
              >
                Birlikte çalışalım
              </a>
            </div>
            <div className="flex flex-wrap gap-6 border-t border-white/10 pt-6 text-sm text-slate-300">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-3xl font-semibold text-white">
                    {stat.value}
                  </p>
                  <p className="uppercase tracking-widest text-xs text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/40 p-8 shadow-2xl shadow-fuchsia-500/20">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Radarım
                </p>
                <span className="rounded-full bg-emerald-300/20 px-3 py-1 text-xs text-emerald-200">
                  2026 odak alanları
                </span>
              </div>
              <ul className="space-y-4 text-sm text-slate-100">
                {[
                  "AI destekli kreatif iş akışları",
                  "Gerçek zamanlı iş birliği deneyimleri",
                  "Headless CMS mimarileri",
                  "Performans ve erişilebilirlik skorları",
                  "Tasarımdan devreye otomasyon",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/5 p-4"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-fuchsia-400 to-indigo-400" />
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="servisler" className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200/70">
                SERVİSLER
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Stratejiden lansmana tutarlı teslim.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Hibrit rolüm sayesinde ürün, tasarım ve mühendislik ekipleri
              arasında tek iletişim noktası oluyorum.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-white/25"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-gradient-to-br from-fuchsia-500/60 to-indigo-500/60 p-2 text-white">
                    <svg
                      viewBox="0 0 20 20"
                      className="size-5 fill-current opacity-80"
                    >
                      <path d="M10 1.667 12.575 7.6l6.091.442-4.633 3.9 1.437 6.058L10 14.925l-5.47 3.075 1.436-6.058-4.632-3.9 6.09-.442z" />
                    </svg>
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm text-slate-300">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projeler" className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200/70">
                VAKALAR
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Ölçeklenen ürünlerden seçmeler.
              </h2>
            </div>
            <a
              className="inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-200 hover:text-white"
              href="mailto:hello@ilkertastan.com"
            >
              Detaylı portfolyo iste
              <svg viewBox="0 0 20 20" className="size-4 fill-current">
                <path d="M5 15 15 5m0 0H6m9 0v9" />
              </svg>
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((study) => (
              <article
                key={study.title}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/40 p-6"
              >
                <div className="absolute inset-0 opacity-60">
                  <div className="gradient-mask pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="relative space-y-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                    {study.label}
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {study.title}
                  </h3>
                  <p className="text-sm text-slate-300">{study.result}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="referans"
          className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:grid-cols-[1fr_1fr]"
        >
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200/70">
              REFERANSLAR
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Takımların hızını artıran süreç tasarımı.
            </h2>
            <p className="text-sm text-slate-300">
              Paralel sprint planlaması, tasarım incelemeleri ve release
              check-list’lerim ile ürün ekiplerine sürdürülebilir bir ritim
              kazandırıyorum.
            </p>
          </div>
          <div className="space-y-6">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="rounded-2xl border border-white/10 bg-slate-950/60 p-6"
              >
                <p className="text-base text-slate-100">{testimonial.quote}</p>
                <footer className="mt-4 text-sm text-slate-400">
                  {testimonial.name} · {testimonial.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section
          id="iletisim"
          className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200/70">
              İLETİŞİM
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Bir sonraki ürününüzü konuşalım.
            </h2>
            <p className="text-sm text-slate-300">
              Kısa bir tanışma çağrısında hedefleri dinleyip, kapsamı ve olası
              teslim yol haritasını paylaşıyorum. 48 saat içinde özet dokümana
              dönüştürüyorum.
            </p>
            <div className="space-y-3 text-sm text-slate-300">
              <p>
                <span className="text-slate-100">E-posta:</span>{" "}
                <a
                  className="underline-offset-2 hover:underline"
                  href="mailto:hello@ilkertastan.com"
                >
                  hello@ilkertastan.com
                </a>
              </p>
              <p>
                <span className="text-slate-100">Dribbble / Behance:</span>{" "}
                @ilkertastan
              </p>
              <p>
                <span className="text-slate-100">Konum:</span> İstanbul · Remote
                Friendly
              </p>
            </div>
          </div>
          <form className="space-y-5">
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Adınız
              </label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-white/40 focus:outline-none"
                placeholder="Şirket / kişi adı"
                type="text"
                name="name"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                E-posta
              </label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-white/40 focus:outline-none"
                placeholder="sizi@ornek.com"
                type="email"
                name="email"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Proje özeti
              </label>
              <textarea
                className="mt-2 h-28 w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-white/40 focus:outline-none"
                placeholder="Hedefler, kapsam, teslim tarihi..."
                name="message"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              İletişim talebini gönder
            </button>
            <p className="text-xs text-slate-400">
              Yanıt süresi: maksimum 1 iş günü · NDA talepleri kabul edilir.
            </p>
          </form>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} İlker Taştan. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-4">
            <a
              className="hover:text-white"
              href="https://www.linkedin.com/in/ilker-ta%C5%9Ftan-90402217a/?originalSubdomain=tr"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="hover:text-white"
              href="https://github.com/ilkertstn"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a className="hover:text-white" href="mailto:ilkertstn@gmail.com">
              Mail
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
