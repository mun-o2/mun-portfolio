import { useEffect, useState } from "react";

const projects = [
  {
    number: "01",
    title: "MIZU",
    subtitle: "ウォーターサーバーのブランド体験",
    category: "Brand / Web",
    year: "2025",
    color: "bg-[#c7e2ef]",
    accent: "#185872",
    visual: "mizu",
  },
  {
    number: "02",
    title: "TAYORI",
    subtitle: "暮らしに寄り添う家計管理アプリ",
    category: "Product / UI",
    year: "2024",
    color: "bg-[#e8dfce]",
    accent: "#564837",
    visual: "tayori",
  },
  {
    number: "03",
    title: "SOU",
    subtitle: "土地の記憶を伝える宿泊ブランド",
    category: "Identity / Web",
    year: "2024",
    color: "bg-[#bdc8b5]",
    accent: "#293c29",
    visual: "sou",
  },
];

const skills = [
  ["01", "Design", "Branding / Art Direction / Graphic"],
  ["02", "Digital", "Web Design / UI Design / Prototype"],
  ["03", "Development", "HTML / CSS / React / Framer"],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
      <path
        d={diagonal ? "M3 13 13 3M6 3h7v7" : "M2 8h12m-4-4 4 4-4 4"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function ProjectVisual({ type }: { type: string }) {
  if (type === "mizu") {
    return (
      <div className="project-visual relative flex h-full items-center justify-center overflow-hidden">
        <div className="absolute left-[10%] top-[13%] text-[10px] tracking-[0.3em] text-[#185872]/60">
          PURE WATER
        </div>
        <div className="mizu-orbit absolute h-[72%] aspect-square rounded-full border border-[#185872]/20" />
        <div className="relative flex h-[72%] w-[38%] min-w-[120px] flex-col items-center justify-between rounded-[50%] bg-white/70 px-5 py-9 shadow-[0_30px_80px_rgba(24,88,114,0.12)] backdrop-blur-sm">
          <span className="text-[9px] tracking-[0.25em] text-[#185872]">MIZU</span>
          <div className="h-14 w-14 rounded-full bg-[#86bace]/50 blur-[1px]" />
          <span className="text-[8px] leading-4 text-[#185872]/60">
            still water
            <br />
            from japan
          </span>
        </div>
        <span className="absolute bottom-[10%] right-[10%] text-[9px] tracking-[0.2em] text-[#185872]/60">
          500 ml
        </span>
      </div>
    );
  }

  if (type === "tayori") {
    return (
      <div className="project-visual relative flex h-full items-center justify-center overflow-hidden">
        <div className="absolute h-[78%] w-[76%] rotate-[-5deg] rounded-[3px] bg-[#f7f3ea] shadow-[0_25px_60px_rgba(78,60,42,0.13)]" />
        <div className="relative grid h-[64%] w-[64%] rotate-[3deg] grid-cols-2 gap-3 rounded-[3px] bg-[#fffcf5] p-5 shadow-[0_25px_60px_rgba(78,60,42,0.15)]">
          <div className="col-span-2 flex items-start justify-between border-b border-[#564837]/20 pb-3">
            <span className="font-serif text-xl text-[#564837]">tayori</span>
            <span className="text-[8px] tracking-widest text-[#564837]/55">JUNE 2025</span>
          </div>
          <div className="rounded-full border border-[#564837]/20 p-2 text-center text-[8px] text-[#564837]/60">
            つかう
          </div>
          <div className="rounded-full bg-[#d86749] p-2 text-center text-[8px] text-white">
            ためる
          </div>
          <div className="col-span-2 flex items-end gap-2">
            {[45, 75, 56, 88, 66, 50].map((height, index) => (
              <span key={index} className="flex-1 bg-[#cdbda6]" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual relative flex h-full items-center justify-center overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-[#899781]" />
      <div className="absolute left-[14%] top-[17%] h-[58%] w-[72%] overflow-hidden bg-[#e9e5d8] shadow-[0_28px_60px_rgba(41,60,41,0.18)]">
        <div className="absolute bottom-0 left-0 h-[58%] w-full bg-[#455a43] [clip-path:polygon(0_58%,30%_10%,51%_48%,71%_0,100%_65%,100%_100%,0_100%)]" />
        <div className="absolute left-1/2 top-8 -translate-x-1/2 text-center text-[#293c29]">
          <p className="font-serif text-3xl tracking-[0.3em]">蒼</p>
          <p className="mt-2 text-[7px] tracking-[0.25em]">STAY WITH THE LAND</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Tokyo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };
    updateTime();
    const timer = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f4f1e9] text-[#1a1a18]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f4f1e9]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            className="font-display text-[22px] font-semibold tracking-[-0.04em]"
            onClick={closeMenu}
          >
            AO<span className="text-[#e45136]">.</span>
          </a>
          <nav className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.16em] md:flex">
            <a className="nav-link" href="#works">
              Works
            </a>
            <a className="nav-link" href="#about">
              About
            </a>
            <a className="nav-link" href="#contact">
              Contact
            </a>
          </nav>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label="メニューを開く"
            className="relative h-9 w-9 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`menu-line ${menuOpen ? "translate-y-[3px] rotate-45" : "-translate-y-[3px]"}`}
            />
            <span
              className={`menu-line ${menuOpen ? "-translate-y-[3px] -rotate-45" : "translate-y-[3px]"}`}
            />
          </button>
        </div>
        <div className={`mobile-menu md:hidden ${menuOpen ? "mobile-menu-open" : ""}`}>
          <nav className="flex flex-col px-5 pb-8 pt-4 text-4xl font-medium tracking-[-0.04em]">
            {["Works", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
                className="border-t border-black/10 py-4"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 pb-8 pt-32 sm:px-8 lg:px-12 lg:pb-10 lg:pt-40">
          <div className="hero-grid">
            <p className="eyebrow reveal-up">
              Independent designer
              <br />
              based in Tokyo
            </p>
            <h1 className="hero-title reveal-up [animation-delay:100ms]">
              <span>Meaningful</span>
              <span className="hero-indent">ideas, made</span>
              <span>
                beautiful<span className="text-[#e45136]">.</span>
              </span>
            </h1>
            <p className="hero-copy reveal-up [animation-delay:200ms]">
              ブランドとデジタルの領域を横断し、
              <br className="hidden sm:block" />
              心に残る体験をデザインします。
            </p>
          </div>

          <div className="mt-20 flex items-end justify-between border-t border-black/15 pt-5 text-[10px] uppercase tracking-[0.16em] lg:mt-12">
            <a href="#works" className="group flex items-center gap-3">
              Selected works
              <span className="transition-transform group-hover:translate-y-1">↓</span>
            </a>
            <p className="hidden text-right leading-5 sm:block">
              Tokyo, Japan
              <br />
              {time || "--:--"} JST
            </p>
          </div>
        </section>

        <section
          id="works"
          className="scroll-mt-20 bg-[#1c1d1a] px-5 py-24 text-[#f4f1e9] sm:px-8 lg:px-12 lg:py-36"
        >
          <div className="mx-auto max-w-[1344px]">
            <div className="mb-14 flex items-end justify-between border-b border-white/20 pb-6 lg:mb-20">
              <div>
                <p className="eyebrow mb-5 text-white/50">Selected works</p>
                <h2 className="section-title">つくったもの</h2>
              </div>
              <span className="hidden text-[10px] uppercase tracking-[0.18em] text-white/50 sm:block">
                2023—2025
              </span>
            </div>

            <div className="space-y-16 lg:space-y-24">
              {projects.map((project) => (
                <article key={project.number} className="project group">
                  <div className={`project-image ${project.color}`}>
                    <ProjectVisual type={project.visual} />
                    <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f1e9] text-[#1a1a18] opacity-0 transition-all duration-300 group-hover:opacity-100 lg:h-14 lg:w-14">
                      <Arrow diagonal />
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-[auto_1fr_auto] gap-4 border-t border-white/20 pt-4 lg:mt-6">
                    <span className="pt-1 text-[10px] tracking-[0.15em] text-white/45">
                      {project.number}
                    </span>
                    <div>
                      <h3 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/55">{project.subtitle}</p>
                    </div>
                    <div className="text-right text-[9px] uppercase leading-5 tracking-[0.14em] text-white/50 sm:text-[10px]">
                      <p>{project.category}</p>
                      <p>{project.year}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="mx-auto max-w-[1344px]">
            <div className="grid gap-12 lg:grid-cols-[1fr_2.1fr] lg:gap-20">
              <div>
                <p className="eyebrow">About me</p>
                <div className="mt-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#e45136] text-2xl text-[#f4f1e9]">
                  AO
                </div>
              </div>
              <div>
                <h2 className="about-heading">
                  まだ見たことのない景色を、
                  <br />
                  デザインの力で<span className="text-[#e45136]">。</span>
                </h2>
                <div className="mt-12 grid gap-8 border-t border-black/15 pt-7 md:grid-cols-2 lg:mt-16">
                  <p className="text-sm leading-[2] text-black/65">
                    東京を拠点に活動するデザイナー、青木
                    葵です。ブランドの核を見つけ、言葉とビジュアル、デジタル体験へ丁寧に翻訳します。
                  </p>
                  <p className="text-sm leading-[2] text-black/65">
                    小さな違和感やふとした感情を大切にしながら、ビジネスと人の間に長く愛される関係をつくることを目指しています。
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-24 lg:ml-[33%] lg:mt-32">
              {skills.map(([number, title, detail]) => (
                <div
                  key={number}
                  className="skill-row group grid grid-cols-[40px_1fr] items-center gap-3 border-t border-black/15 py-6 sm:grid-cols-[60px_1fr_1fr]"
                >
                  <span className="text-[10px] tracking-widest text-black/40">{number}</span>
                  <h3 className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">{title}</h3>
                  <p className="col-start-2 mt-1 text-xs tracking-wide text-black/50 sm:col-start-auto sm:mt-0 sm:text-right">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-20 bg-[#e45136] px-5 pb-8 pt-24 text-[#f8f4eb] sm:px-8 lg:px-12 lg:pt-32"
        >
          <div className="mx-auto max-w-[1344px]">
            <p className="eyebrow text-white/65">Have a project in mind?</p>
            <h2 className="contact-title mt-8">
              一緒につくりましょう<span className="text-[#1c1d1a]">。</span>
            </h2>
            <a
              href="mailto:hello@ao-design.jp"
              className="group mt-14 flex items-center justify-between border-y border-white/35 py-6 text-lg sm:text-2xl lg:mt-20 lg:py-8"
            >
              hello@ao-design.jp
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/50 transition-all group-hover:bg-[#f8f4eb] group-hover:text-[#e45136]">
                <Arrow diagonal />
              </span>
            </a>
            <footer className="mt-24 flex flex-wrap items-end justify-between gap-6 border-t border-white/20 pt-6 text-[9px] uppercase tracking-[0.15em] text-white/65 lg:mt-32">
              <p>© 2025 AO Aoki</p>
              <div className="flex gap-6">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Instagram
                </a>
                <a
                  href="https://www.behance.net/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Behance
                </a>
                <a href="#top" className="flex items-center gap-2 hover:text-white">
                  Back to top ↑
                </a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
