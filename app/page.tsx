import Link from "next/link";

export default function Home() {
  const cards = [
    {
      title: "Start with Clarity",
      subtitle: "Step into a better learning path.",
      text: "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth.",
      emoji: "🤔",
      bg: "bg-[#f45b5f]",
      arrow: "↗",
    },
    {
      title: "Learn by Doing",
      subtitle: "Practical skills, real projects.",
      text: "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create-leading to true mastery.",
      emoji: "📝",
      bg: "bg-[#5a9aa8]",
      arrow: "↗",
    },
    {
      title: "Get Mentored & Supported",
      subtitle: "You're not learning alone.",
      text: "Stuck or need feedback? SkillShikshya's community of mentors and learners has your back with live support, interactive discussions, and expert insights. You're never on your own.",
      emoji: "🙋",
      bg: "bg-[#716ab4]",
      arrow: "↗",
    },
    {
      title: "Achieve & Showcase",
      subtitle: "Build your portfolio, get job-ready.",
      text: "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
      emoji: "💻",
      bg: "bg-[#b29266]",
      arrow: "↗",
    },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_10%,#f5f5f5_0%,#ececec_45%,#e6e6e6_100%)] px-6 py-10 text-[#2f2f34] md:px-10">
      <main className="mx-auto w-full max-w-6xl">
        <p className="mb-4 text-center text-xl font-medium md:text-4xl">
          Note: Hover the component to view the animation &amp; Click the arrow icon
        </p>

        <section className="mb-8">
          <p className="text-2xl font-semibold text-[#43444a] md:text-4xl">
            Your SkillShikshya Journey
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-[#2f2f34] md:text-6xl">
            <span className="text-[#1fa06f]">Step</span> In. <span className="text-[#1fa06f]">Skill</span> Up. <span className="text-[#1fa06f]">Stand</span> Out. <span className="align-middle text-3xl md:text-5xl">🚀</span>
          </h1>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`group relative overflow-hidden rounded-[26px] px-8 py-7 text-white shadow-[0_15px_40px_rgba(30,30,30,0.16)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_45px_rgba(0,0,0,0.24)] ${card.bg}`}
            >
              <a
                href="#"
                aria-label={`Open ${card.title}`}
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-2xl font-bold backdrop-blur-sm transition-all duration-300 hover:bg-white/25 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                {card.arrow}
              </a>

              <h2 className="max-w-[80%] text-4xl font-extrabold leading-tight md:text-5xl">
                {card.title}
              </h2>
              <p className="mt-2 text-2xl font-bold md:text-3xl">{card.subtitle}</p>
              <p className="mt-6 max-w-[95%] text-lg leading-relaxed text-white/95 md:text-[22px]">
                {card.text}
              </p>

              <div className="pointer-events-none absolute -bottom-4 -left-2 select-none text-[110px] opacity-90 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-3 md:text-[130px]">
                {card.emoji}
              </div>
            </article>
          ))}
        </section>

        <div className="mt-10 flex justify-center md:justify-end">
          <Link
            href="/hot"
            className="rounded-full bg-[#1fa06f] px-6 py-3 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17825b]"
          >
            View What&apos;s Hot Page
          </Link>
        </div>
      </main>
    </div>
  );
}
