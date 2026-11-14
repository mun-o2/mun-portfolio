import { useEffect, useRef, useState } from "react";

type ProcessIllustrationType = "discover" | "idea" | "prototype" | "build" | "reflect";

type ProcessStep = {
  title: string;
  illustration: ProcessIllustrationType;
  summary: string;
  thinking: string;
  decisions: string;
  improvements: string;
  media: string[];
};

function processStep(
  title: string,
  illustration: ProcessIllustrationType,
  overrides: Partial<Omit<ProcessStep, "title" | "illustration">> = {},
): ProcessStep {
  return {
    title,
    illustration,
    summary: "この工程の概要を入力してください。",
    thinking: "この段階で考えたことを入力してください。",
    decisions: "試行錯誤したことや、判断した理由を入力してください。",
    improvements: "実際に変更・改善した内容を入力してください。",
    media: ["Figma画面を追加", "スケッチ・制作途中の画像を追加"],
    ...overrides,
  };
}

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
    process: [
      processStep("きっかけ・課題発見", "discover"),
      processStep("アイデア・企画", "idea"),
      processStep("設計・試作", "prototype"),
      processStep("実装・制作", "build"),
      processStep("改善・振り返り", "reflect"),
    ],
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
    process: [
      processStep("目的の整理", "discover"),
      processStep("アイデア・企画", "idea"),
      processStep("体験の設計", "prototype"),
      processStep("改善・振り返り", "reflect"),
    ],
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
    process: [
      processStep("きっかけ・課題発見", "discover"),
      processStep("アイデア・企画", "idea"),
      processStep("設計・試作", "prototype"),
      processStep("実装・制作", "build"),
      processStep("改善・振り返り", "reflect"),
    ],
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
    year: "2024",
    title: "公立はこだて未来大学 システム情報科学部 入学",
    place: "University",
    detail: "システム・認知心理学・人工知能",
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
            <span className="text-meta tracking-[0.2em]">CAMPUS LOOP</span>
            <span className="h-2 w-2 rounded-full bg-black" />
          </div>
          <p className="text-meta mt-5 text-black/45">TODAY / MONDAY</p>
          <p className="text-body mt-1 font-medium tracking-[-0.03em]">3 classes</p>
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
        <p className="text-meta absolute bottom-7 left-7 leading-4 tracking-[0.24em] text-white/55">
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
      <div className="text-meta absolute bottom-7 left-7 tracking-[0.2em]">
        QUIET PLACE
        <br />
        <span className="text-black/40"># 028</span>
      </div>
    </div>
  );
}

function ProcessIllustration({ type }: { type: ProcessIllustrationType }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 3.2,
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <div className={`process-doodle process-doodle-${type}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none">
        {type === "discover" && (
          <>
            <path
              d="M33 43c2-13 12-23 25-21 12 2 20 13 18 25-2 11-11 18-21 19l-7 10-2-12c-10-5-15-12-13-21Z"
              {...common}
            />
            <path d="M51 35c8-4 15 1 15 8 0 8-9 9-11 15M53 67h.5" {...common} />
            <path d="m23 25-7-7m65 8 7-6M23 64l-9 5" {...common} />
          </>
        )}
        {type === "idea" && (
          <>
            <path
              d="M33 45c0-12 8-22 20-22 13 0 22 9 22 22 0 8-4 13-10 18-3 3-4 7-4 10H46c0-4-2-8-5-11-5-5-8-10-8-17Z"
              {...common}
            />
            <path
              d="M46 80c5 2 10 2 15 0M48 87c4 1 8 1 11-1M54 11V4M25 20l-6-6m63 7 6-6"
              {...common}
            />
            <path d="m47 47 6-7 2 12 7-8" {...common} />
          </>
        )}
        {type === "prototype" && (
          <>
            <path d="M20 28c15-4 31-5 47-2l12 8-2 43c-17 2-35 2-53-1l-4-48Z" {...common} />
            <path d="m67 26-1 13 13-5M31 40h25M31 50h36M31 60h18" {...common} />
            <path d="m56 69 7-7 9 9" {...common} />
          </>
        )}
        {type === "build" && (
          <>
            <path d="M18 72 49 19l33 53H18Z" {...common} />
            <path d="m38 63 11-20 12 20M49 19v24" {...common} />
            <path d="M27 79c17 5 34 5 50 0M12 51h13m50 0h13" {...common} />
          </>
        )}
        {type === "reflect" && (
          <>
            <path d="M71 28a29 29 0 1 0 8 28M68 16l5 13 14-5" {...common} />
            <path d="m34 52 10 10 22-25" {...common} />
            <path d="M24 81c17 7 34 8 51 2" {...common} />
          </>
        )}
      </svg>
    </div>
  );
}

function ProcessSlider({ steps }: { steps: ProcessStep[] }) {
  const [activeStep, setActiveStep] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const selected = steps[activeStep];

  const goToStep = (index: number) => {
    const nextIndex = Math.max(0, Math.min(index, steps.length - 1));
    setActiveStep(nextIndex);
    const track = trackRef.current;
    const target = track?.children[nextIndex] as HTMLElement | undefined;
    if (track && target) {
      track.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    }
  };

  const updateActiveStep = () => {
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track) return;
      const cards = Array.from(track.children) as HTMLElement[];
      const index = cards.reduce(
        (closest, card, cardIndex) => {
          const distance = Math.abs(card.offsetLeft - track.scrollLeft);
          return distance < closest.distance ? { index: cardIndex, distance } : closest;
        },
        { index: 0, distance: Number.POSITIVE_INFINITY },
      ).index;
      setActiveStep(index);
    });
  };

  useEffect(
    () => () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  return (
    <section className="process-section mt-16 border-t border-black/20 pt-10 sm:mt-24 sm:pt-14">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-meta uppercase tracking-[0.2em] text-black/40">Making process</p>
          <h3 className="text-display mt-4 font-medium tracking-[-0.055em]">制作プロセス</h3>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            className="process-arrow"
            aria-label="前の工程を見る"
            disabled={activeStep === 0}
            onClick={() => goToStep(activeStep - 1)}
          >
            <span className="rotate-180">
              <Arrow />
            </span>
          </button>
          <button
            type="button"
            className="process-arrow"
            aria-label="次の工程を見る"
            disabled={activeStep === steps.length - 1}
            onClick={() => goToStep(activeStep + 1)}
          >
            <Arrow />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="process-track mt-10"
        onScroll={updateActiveStep}
        aria-label="制作工程"
      >
        {steps.map((step, index) => (
          <button
            key={`${step.title}-${index}`}
            type="button"
            className={`process-card ${activeStep === index ? "process-card-active" : ""}`}
            onClick={() => goToStep(index)}
            aria-current={activeStep === index ? "step" : undefined}
          >
            <div className="process-illustration-frame">
              <ProcessIllustration type={step.illustration} />
            </div>
            <div className="mt-6">
              <p className="text-meta tracking-[0.18em] text-black/35">
                {String(index + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </p>
              <h4 className="text-body mt-3 font-medium">{step.title}</h4>
              <p className="text-body mt-4 leading-[1.9] text-black/50">{step.summary}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-7 flex items-center justify-between gap-5">
        <div className="flex gap-2" aria-label={`工程 ${activeStep + 1} / ${steps.length}`}>
          {steps.map((step, index) => (
            <button
              key={`${step.title}-indicator-${index}`}
              type="button"
              className={`process-indicator ${activeStep === index ? "process-indicator-active" : ""}`}
              onClick={() => goToStep(index)}
              aria-label={`${index + 1}番目の工程へ移動`}
            />
          ))}
        </div>
        <p className="text-meta text-black/35 sm:hidden">横にスワイプ</p>
      </div>

      <div
        key={activeStep}
        className="process-detail mt-12 border-t border-black/20 pt-10 sm:mt-16"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-meta tracking-[0.18em] text-black/35">
              STEP {String(activeStep + 1).padStart(2, "0")}
            </p>
            <h4 className="text-display mt-4 font-medium tracking-[-0.055em]">{selected.title}</h4>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-meta uppercase tracking-[0.16em] text-black/40">考えたこと</p>
              <p className="text-body mt-4 leading-[2]">{selected.thinking}</p>
            </div>
            <div>
              <p className="text-meta uppercase tracking-[0.16em] text-black/40">試行錯誤・判断</p>
              <p className="text-body mt-4 leading-[2]">{selected.decisions}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-meta uppercase tracking-[0.16em] text-black/40">変更・改善</p>
              <p className="text-body mt-4 leading-[2]">{selected.improvements}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {selected.media.map((label, index) => (
            <div
              key={`${label}-${index}`}
              className={`process-media-placeholder process-media-${index + 1}`}
            >
              <span className="process-media-door" aria-hidden="true" />
              <p className="text-meta relative z-10 tracking-[0.12em] text-black/45">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const currentProject = projects.find((project) => project.id === selectedProject);

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#1d1c19]">
      <header className="fixed inset-x-0 top-0 z-50 bg-[#f7f5ef]/90 backdrop-blur-md">
        <div className="topbar mx-auto h-[76px] max-w-[1600px] border-b border-black/15 px-5 sm:px-8 lg:px-12">
          <a href="#top" className="group flex items-center gap-3" aria-label="トップへ">
            <span className="mini-door" />
            <span className="text-meta font-semibold tracking-[0.16em]">mun</span>
          </a>
          <nav className="topbar-nav text-meta hidden items-center font-medium uppercase tracking-[0.18em] md:flex">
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
            className="topbar-contact text-meta hidden items-center gap-2 border-b border-black pb-1 font-medium uppercase tracking-[0.16em] md:flex"
          >
            Contact <Arrow diagonal />
          </a>
          <button
            type="button"
            className="topbar-menu relative h-10 w-10 md:hidden"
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
        <div
          className={`mobile-menu border-b border-black/15 md:hidden ${menuOpen ? "mobile-menu-open" : ""}`}
        >
          <nav className="px-5 pb-8 pt-5">
            {["Works", "About", "Experience", "Contact"].map((item, index) => (
              <a
                key={item}
                href={item === "Contact" ? "mailto:hello@example.com" : `#${item.toLowerCase()}`}
                className="text-display flex items-center justify-between border-t border-black/15 py-4 tracking-[-0.05em]"
                onClick={() => setMenuOpen(false)}
              >
                {item}
                <span className="text-meta tracking-widest">0{index + 1}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid min-h-[100svh] max-w-[1600px] grid-rows-[auto_1fr_auto] px-5 pb-7 pt-28 sm:px-8 lg:px-12 lg:pb-9 lg:pt-32">
          <div className="text-meta flex justify-between uppercase leading-4 tracking-[0.19em]">
            <p>
              Student Engineer
              <br />& Planner
            </p>
          </div>

          <div className="hero-layout my-auto py-12 lg:py-8">
            <div className="relative z-10">
              <p className="text-meta mb-6 tracking-[0.22em] text-black/45">PORTFOLIO / 2026</p>
              <h1 className="hero-heading">
                <span>扉をひらき、</span>
                <span className="block">問いを実装する。</span>
              </h1>
              <p className="text-body mt-8 max-w-sm leading-[2] text-black/55">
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
              className="text-meta group flex items-center gap-4 uppercase tracking-[0.18em]"
            >
              Selected works
              <span className="transition-transform group-hover:translate-y-1">↓</span>
            </a>
            <p className="text-meta hidden max-w-[260px] text-right leading-[1.8] text-black/45 sm:block">
              Engineering ideas.
              <br />
              Planning experiences.
            </p>
          </div>
        </section>

        <section
          id="works"
          className="scroll-mt-16 bg-[#1d1c19] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-36"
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
                    <span className="text-meta tracking-[0.18em] text-white/35">{project.id}</span>
                    <div>
                      <p className="text-meta mb-4 uppercase tracking-[0.2em] text-white/40">
                        {project.type}
                      </p>
                      <h3 className="text-display font-medium leading-[0.95] tracking-[-0.055em]">
                        {project.title}
                      </h3>
                      <p className="text-body mt-5 text-white/55">{project.jpTitle}</p>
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
                  <p className="text-body leading-[2.1]">
                    大学では知能システムについて学んでいます。コードを書くことと同じくらい、「なぜつくるのか」を考えることが好きです。
                  </p>
                  <p className="text-body leading-[2.1] text-black/55">
                    観察から発想を生み出し、技術を目的にせず、人の行動が変わるきっかけを設計します。
                  </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-px border border-black bg-black sm:grid-cols-3">
                  {[
                    ["Engineering", "React / TypeScript"],
                    ["Planning", "Research / Strategy"],
                    ["Interest", "People / Cities"],
                  ].map(([title, detail]) => (
                    <div key={title} className="min-h-40 bg-[#f7f5ef] p-5">
                      <p className="text-meta uppercase tracking-[0.18em] text-black/40">{title}</p>
                      <p className="text-body mt-12 leading-6">{detail}</p>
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
                      <span className="text-meta tracking-[0.18em] text-black/40">{item.year}</span>
                      <div>
                        <h3 className="text-body font-medium">{item.title}</h3>
                        <p className="text-meta mt-1 text-black/40">{item.place}</p>
                      </div>
                      <p className="text-meta leading-6 text-black/55 sm:text-right">
                        {item.detail}
                      </p>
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
            <h2 className="contact-heading mt-10">新たな扉を作る</h2>
            <a
              href="mailto:hello@example.com"
              className="group mt-16 flex items-center justify-between border-y border-white/25 py-7 lg:mt-24 lg:py-9"
            >
              <span className="text-body tracking-[-0.02em]">hello@example.com</span>
              <span className="flex h-12 w-12 items-center justify-center border border-white transition-colors group-hover:bg-white group-hover:text-black sm:h-16 sm:w-16">
                <Arrow diagonal />
              </span>
            </a>
            <footer className="text-meta mt-24 flex flex-wrap items-end justify-between gap-8 border-t border-white/15 pt-6 uppercase tracking-[0.17em] text-white/45 lg:mt-36">
              <div>
                <p className="mb-2 text-white">mun— PORTFOLIO</p>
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
            className="project-modal-panel max-h-[94svh] w-full overflow-y-auto bg-[#f7f5ef] p-5 sm:p-8 lg:max-w-7xl lg:p-10"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="grid lg:grid-cols-2 lg:gap-10">
              <div className="aspect-[4/3] overflow-hidden rounded-[14px]">
                <ProjectVisual type={currentProject.visual} index={currentProject.id} />
              </div>
              <div className="flex flex-col pt-8 lg:pt-0">
                <div className="flex items-start justify-between border-b border-black/20 pb-5">
                  <p className="text-meta uppercase tracking-[0.2em] text-black/45">
                    {currentProject.type}
                  </p>
                  <button
                    type="button"
                    aria-label="閉じる"
                    className="text-body h-8 w-8 font-light"
                    onClick={() => setSelectedProject(null)}
                  >
                    ×
                  </button>
                </div>
                <h2
                  id="project-title"
                  className="text-display mt-8 font-medium tracking-[-0.055em]"
                >
                  {currentProject.title}
                </h2>
                <p className="text-body mt-4">{currentProject.jpTitle}</p>
                <p className="text-body mt-10 leading-[2] text-black/55">
                  {currentProject.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-10">
                  {currentProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-meta rounded-full border border-black/25 px-3 py-2 uppercase tracking-[0.14em]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="text-meta mt-7 flex justify-between border-t border-black/20 pt-5 uppercase tracking-[0.16em] text-black/45">
                  <span>Project {currentProject.id}</span>
                  <span>{currentProject.year}</span>
                </div>
              </div>
            </div>
            <ProcessSlider key={currentProject.id} steps={currentProject.process} />
          </div>
        </div>
      )}
    </div>
  );
}
