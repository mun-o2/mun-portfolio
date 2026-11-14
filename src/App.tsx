import { useEffect, useState } from "react";

const projects = [
  {
    id: "01",
    type: "Product / Engineering",
    title: "Campus Loop",
    jpTitle: "大学生活を、ひとつにつなぐ。",
    description:
      "授業、サークル、学食の混雑情報をまとめた学生向けアプリ。30名へのインタビューを起点に、企画からUI設計、フロントエンド開発まで担当しました。",
    tags: ["React", "TypeScript", "UI Design"],
    year: "2025",
    visual: "loop",
  },
  {
    id: "02",
    type: "Planning / Event",
    title: "Between",
    jpTitle: "専門のあいだに、対話をつくる。",
    description:
      "異なる学部の学生がひとつの問いを考えるトークイベント。コンセプト設計、登壇者との調整、当日の体験設計を行い、120名の参加につなげました。",
    tags: ["Planning", "Direction", "Community"],
    year: "2024",
    visual: "between",
  },
  {
    id: "03",
    type: "Web / Experiment",
    title: "Quiet Map",
    jpTitle: "静かな場所を、共有する。",
    description:
      "街の中でひとりになれる場所を記録し、共有するWebサービス。位置情報を使ったプロトタイプを48時間のハッカソンで制作しました。",
    tags: ["Next.js", "Map API", "Prototype"],
    year: "2024",
    visual: "map",
  },
];

const experiences = [
  {
    year: "2025",
    title: "プロダクト開発インターン",
    place: "Web Product Company",
    detail: "フロントエンド開発・ユーザーリサーチ",
  },
  {
    year: "2024",
    title: "学生企画コミュニティ",
    place: "Planning Team",
    detail: "イベント企画・プロジェクトリード",
  },
  {
    year: "2023",
    title: "情報系学部 入学",
    place: "University",
    detail: "情報デザイン・コンピュータサイエンス",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d={diagonal ? "M5 19 19 5M9 5h10v10" : "M4 12h16m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeLinecap="square"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function ProjectVisual({ type, index }: { type: string; index: string }) {
  if (type === "loop") {
    return (
      <div className="project-art project-art-light">
        <span className="visual-index">{index}</span>
        <div className="loop-rings">
          <span />
          <span />
          <span />
        </div>
        <div className="loop-card">
          <div className="flex items-center justify-between border-b border-black/15 pb-3">
            <span className="text-[9px] tracking-[0.2em]">CAMPUS LOOP</span>
            <span className="h-2 w-2 rounded-full bg-black" />
          </div>
          <p className="mt-5 text-[11px] text-black/45">TODAY / MONDAY</p>
          <p className="mt-1 text-2xl font-medium tracking-[-0.05em]">3 classes</p>
          <div className="mt-5 space-y-2">
            <span className="block h-2 w-full bg-black/10" />
            <span className="block h-2 w-3/4 bg-black/10" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "between") {
    return (
      <div className="project-art project-art-dark">
        <span className="visual-index">{index}</span>
        <div className="between-word" aria-hidden="true">
          BETWEEN
        </div>
        <div className="between-doors">
          <span />
          <span />
        </div>
        <p className="absolute bottom-7 left-7 text-[9px] leading-4 tracking-[0.24em] text-white/55">
          12 OCT 2024
          <br />
          TOKYO
        </p>
      </div>
    );
  }

  return (
    <div className="project-art project-art-grid">
      <span className="visual-index">{index}</span>
      <div className="map-cross map-cross-a" />
      <div className="map-cross map-cross-b" />
      <div className="map-marker">
        <span>35.6812° N</span>
        <span>139.7671° E</span>
      </div>
      <div className="absolute bottom-7 left-7 text-[10px] tracking-[0.2em]">
        QUIET PLACE
        <br />
        <span className="text-black/40"># 028</span>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Tokyo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );

    updateTime();
    const timer = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const currentProject = projects.find((project) => project.id === selectedProject);

  return (
    <div className="min-h-screen bg-[#f5f5f2] text-[#0b0b0b]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/15 bg-[#f5f5f2]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="group flex items-center gap-3" aria-label="トップへ">
            <span className="mini-door" />
            <span className="text-[11px] font-semibold tracking-[0.16em]">TOBIRA</span>
          </a>
          <nav className="hidden items-center gap-9 text-[10px] font-medium uppercase tracking-[0.18em] md:flex">
            <a href="#works" className="nav-link">
              Works
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#experience" className="nav-link">
              Experience
            </a>
          </nav>
          <a
            href="mailto:hello@example.com"
            className="hidden items-center gap-2 border-b border-black pb-1 text-[10px] font-medium uppercase tracking-[0.16em] md:flex"
          >
            Contact <Arrow diagonal />
          </a>
          <button
            type="button"
            className="relative h-10 w-10 md:hidden"
            aria-label="メニューを開く"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`menu-line ${menuOpen ? "translate-y-0 rotate-45" : "-translate-y-1"}`}
            />
            <span
              className={`menu-line ${menuOpen ? "translate-y-0 -rotate-45" : "translate-y-1"}`}
            />
          </button>
        </div>
        <div className={`mobile-menu md:hidden ${menuOpen ? "mobile-menu-open" : ""}`}>
          <nav className="px-5 pb-8 pt-5">
            {["Works", "About", "Experience", "Contact"].map((item, index) => (
              <a
                key={item}
                href={item === "Contact" ? "mailto:hello@example.com" : `#${item.toLowerCase()}`}
                className="flex items-center justify-between border-t border-black/15 py-4 text-3xl tracking-[-0.05em]"
                onClick={() => setMenuOpen(false)}
              >
                {item}
                <span className="text-[10px] tracking-widest">0{index + 1}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid min-h-[100svh] max-w-[1600px] grid-rows-[auto_1fr_auto] px-5 pb-7 pt-28 sm:px-8 lg:px-12 lg:pb-9 lg:pt-32">
          <div className="flex justify-between text-[9px] uppercase leading-4 tracking-[0.19em]">
            <p>
              Student Engineer
              <br />& Planner
            </p>
            <p className="text-right">
              Based in Tokyo
              <br />
              {time || "--:--"} JST
            </p>
          </div>

          <div className="hero-layout my-auto py-12 lg:py-8">
            <div className="relative z-10">
              <p className="mb-6 text-[10px] tracking-[0.22em] text-black/45">PORTFOLIO / 2025</p>
              <h1 className="hero-heading">
                <span>扉をひらき、</span>
                <span className="block">問いを実装する。</span>
              </h1>
              <p className="mt-8 max-w-sm text-sm leading-[2] text-black/55">
                テクノロジーと企画の力で、まだ名前のない可能性に入口をつくる大学生です。
              </p>
            </div>

            <button
              type="button"
              className={`hero-door-wrap ${doorOpen ? "door-is-open" : ""}`}
              onClick={() => setDoorOpen((open) => !open)}
              aria-label={doorOpen ? "扉を閉じる" : "扉を開く"}
            >
              <span className="door-light">
                <span>OPEN</span>
              </span>
              <span className="hero-door">
                <span className="door-number">01</span>
                <span className="door-handle" />
                <span className="door-label">OPEN THE NEXT</span>
              </span>
            </button>
          </div>

          <div className="flex items-end justify-between border-t border-black/15 pt-5">
            <a
              href="#works"
              className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.18em]"
            >
              Selected works
              <span className="transition-transform group-hover:translate-y-1">↓</span>
            </a>
            <p className="hidden max-w-[260px] text-right text-[10px] leading-[1.8] text-black/45 sm:block">
              Engineering ideas.
              <br />
              Planning experiences.
            </p>
          </div>
        </section>

        <section
          id="works"
          className="scroll-mt-16 bg-[#0b0b0b] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-36"
        >
          <div className="mx-auto max-w-[1504px]">
            <div className="mb-16 grid gap-7 border-b border-white/20 pb-8 lg:grid-cols-[1fr_2fr] lg:items-end lg:pb-10">
              <p className="section-kicker text-white/45">01 / Selected works</p>
              <h2 className="section-heading">思考を、かたちに。</h2>
            </div>

            <div>
              {projects.map((project) => (
                <article key={project.id} className="project-row">
                  <button
                    type="button"
                    className="group grid w-full gap-7 py-10 text-left lg:grid-cols-[70px_1.15fr_0.85fr] lg:items-center lg:gap-10 lg:py-14"
                    onClick={() => setSelectedProject(project.id)}
                  >
                    <span className="text-[10px] tracking-[0.18em] text-white/35">
                      {project.id}
                    </span>
                    <div>
                      <p className="mb-4 text-[9px] uppercase tracking-[0.2em] text-white/40">
                        {project.type}
                      </p>
                      <h3 className="text-[clamp(2.8rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.07em]">
                        {project.title}
                      </h3>
                      <p className="mt-5 text-sm text-white/55">{project.jpTitle}</p>
                    </div>
                    <div className="relative overflow-hidden">
                      <ProjectVisual type={project.visual} index={project.id} />
                      <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
                        <Arrow diagonal />
                      </span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-16 overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
        >
          <div className="mx-auto max-w-[1504px]">
            <div className="grid gap-14 lg:grid-cols-[1fr_2fr]">
              <div>
                <p className="section-kicker">02 / About</p>
                <div className="mt-10 hidden h-44 w-28 border border-black lg:block">
                  <div className="h-full w-full origin-left bg-black transition-transform duration-700 hover:[transform:perspective(500px)_rotateY(-50deg)]" />
                </div>
              </div>
              <div>
                <h2 className="about-heading">
                  エンジニアリングと企画。
                  <br />
                  ふたつの視点で、次の
                  <span className="inline-block border-b-2 border-black">入口</span>
                  をつくる。
                </h2>

                <div className="mt-16 grid gap-10 border-t border-black/20 pt-8 md:grid-cols-2 lg:mt-24">
                  <p className="text-sm leading-[2.1]">
                    大学で情報デザインとコンピュータサイエンスを学んでいます。コードを書くことと同じくらい、「なぜつくるのか」を考えることが好きです。
                  </p>
                  <p className="text-sm leading-[2.1] text-black/55">
                    観察から問いを見つけ、仲間を巻き込み、プロトタイプで確かめる。技術を目的にせず、人の行動が変わるきっかけを設計します。
                  </p>
                </div>

                <div className="mt-16 grid grid-cols-2 gap-px border border-black bg-black sm:grid-cols-4">
                  {[
                    ["Engineering", "React / TypeScript"],
                    ["Planning", "Research / Strategy"],
                    ["Design", "UI / Prototyping"],
                    ["Interest", "People / Cities"],
                  ].map(([title, detail]) => (
                    <div key={title} className="min-h-40 bg-[#f5f5f2] p-5">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-black/40">
                        {title}
                      </p>
                      <p className="mt-12 text-sm leading-6">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="scroll-mt-16 border-t border-black/15 px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
        >
          <div className="mx-auto max-w-[1504px]">
            <div className="grid gap-14 lg:grid-cols-[1fr_2fr]">
              <p className="section-kicker">03 / Experience</p>
              <div>
                <h2 className="section-heading">これまでと、これから。</h2>
                <div className="mt-14 lg:mt-20">
                  {experiences.map((item) => (
                    <div
                      key={item.year}
                      className="experience-row grid gap-4 border-t border-black/20 py-7 sm:grid-cols-[80px_1fr_1fr] sm:items-center"
                    >
                      <span className="text-[10px] tracking-[0.18em] text-black/40">
                        {item.year}
                      </span>
                      <div>
                        <h3 className="text-lg font-medium">{item.title}</h3>
                        <p className="mt-1 text-xs text-black/40">{item.place}</p>
                      </div>
                      <p className="text-xs leading-6 text-black/55 sm:text-right">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-black px-5 pb-8 pt-24 text-white sm:px-8 lg:px-12 lg:pt-36">
          <div className="mx-auto max-w-[1504px]">
            <p className="section-kicker text-white/40">04 / Contact</p>
            <h2 className="contact-heading mt-10">
              次の扉を、
              <br />
              一緒にひらく。
            </h2>
            <a
              href="mailto:hello@example.com"
              className="group mt-16 flex items-center justify-between border-y border-white/25 py-7 lg:mt-24 lg:py-9"
            >
              <span className="text-xl tracking-[-0.03em] sm:text-3xl">hello@example.com</span>
              <span className="flex h-12 w-12 items-center justify-center border border-white transition-colors group-hover:bg-white group-hover:text-black sm:h-16 sm:w-16">
                <Arrow diagonal />
              </span>
            </a>
            <footer className="mt-24 flex flex-wrap items-end justify-between gap-8 border-t border-white/15 pt-6 text-[9px] uppercase tracking-[0.17em] text-white/45 lg:mt-36">
              <div>
                <p className="mb-2 text-white">TOBIRA — PORTFOLIO</p>
                <p>Student Engineer & Planner</p>
              </div>
              <div className="flex gap-7">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  LinkedIn
                </a>
                <a href="#top" className="hover:text-white">
                  Back to top ↑
                </a>
              </div>
            </footer>
          </div>
        </section>
      </main>

      {currentProject && (
        <div
          className="project-modal fixed inset-0 z-[70] flex items-end bg-black/60 p-0 backdrop-blur-sm lg:items-center lg:justify-center lg:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[94svh] w-full overflow-y-auto bg-[#f5f5f2] p-5 sm:p-8 lg:grid lg:max-w-5xl lg:grid-cols-2 lg:gap-10 lg:p-10"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <ProjectVisual type={currentProject.visual} index={currentProject.id} />
            </div>
            <div className="flex flex-col pt-8 lg:pt-0">
              <div className="flex items-start justify-between border-b border-black/20 pb-5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                  {currentProject.type}
                </p>
                <button
                  type="button"
                  aria-label="閉じる"
                  className="h-8 w-8 text-xl font-light"
                  onClick={() => setSelectedProject(null)}
                >
                  ×
                </button>
              </div>
              <h2
                id="project-title"
                className="mt-8 text-5xl font-medium tracking-[-0.07em] sm:text-6xl"
              >
                {currentProject.title}
              </h2>
              <p className="mt-4 text-sm">{currentProject.jpTitle}</p>
              <p className="mt-10 text-sm leading-[2] text-black/55">
                {currentProject.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-10">
                {currentProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-black/25 px-3 py-2 text-[9px] uppercase tracking-[0.14em]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex justify-between border-t border-black/20 pt-5 text-[9px] uppercase tracking-[0.16em] text-black/45">
                <span>Project {currentProject.id}</span>
                <span>{currentProject.year}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
