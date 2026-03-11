"use client";

import Link from "next/link";
import { useState } from "react";

export default function HotPage() {
  const [activeHotCard, setActiveHotCard] = useState("all");

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_10%,#f5f5f5_0%,#ececec_45%,#e6e6e6_100%)] px-6 py-10 text-[#2f2f34] md:px-10">
      <main className="mx-auto w-full max-w-6xl">
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-base font-semibold text-[#2f2f34] shadow-[0_10px_20px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-0.5"
          >
            ← Back to Journey Page
          </Link>
        </div>

        <p className="mb-4 text-center text-xl font-medium md:text-4xl">
          Note: Click the cards to view the animation
        </p>

        <p className="text-2xl font-medium text-[#44454a] md:text-4xl">
          Explore our classes and master trending skills!
        </p>
        <h1 className="mt-2 text-4xl font-black tracking-tight md:text-6xl">
          Dive Into <span className="text-[#1fa06f]">What&apos;s Hot Right Now!</span>{" "}
          <span className="align-middle">🔥</span>
        </h1>

        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-[2.1fr_1fr_1fr]">
          <button
            type="button"
            onClick={() => setActiveHotCard("all")}
            className={`group relative overflow-hidden rounded-[26px] bg-[#c83045] px-7 py-6 text-left text-white shadow-[0_14px_30px_rgba(35,35,35,0.16)] transition-all duration-400 ${
              activeHotCard === "all"
                ? "-translate-y-1 scale-[1.01] shadow-[0_20px_38px_rgba(35,35,35,0.25)]"
                : "hover:-translate-y-1 hover:shadow-[0_20px_38px_rgba(35,35,35,0.22)]"
            }`}
          >
            <div className="flex items-center justify-end text-xl font-bold md:text-3xl">
              View all Courses
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 text-4xl md:text-6xl">
              <span className="rounded-xl bg-white/15 px-4 py-2 backdrop-blur-sm transition-transform duration-300 group-hover:-rotate-6">⚛️</span>
              <span className="rounded-xl bg-white/15 px-4 py-2 backdrop-blur-sm transition-transform duration-300 group-hover:rotate-6">#️⃣</span>
              <span className="rounded-xl bg-white/15 px-4 py-2 backdrop-blur-sm transition-transform duration-300 group-hover:-rotate-3">🟩</span>
              <span className="rounded-xl bg-white/15 px-4 py-2 backdrop-blur-sm transition-transform duration-300 group-hover:rotate-3">🎨</span>
            </div>

            <div className="mt-10 flex items-end gap-3 md:gap-4">
              <p className="text-8xl font-black leading-none md:text-[150px]">23</p>
              <div className="pb-2 md:pb-3">
                <p className="text-6xl font-black leading-none md:text-7xl">+</p>
                <p className="text-5xl font-extrabold leading-none md:text-6xl">All Courses</p>
                <p className="mt-2 max-w-[18rem] text-xl leading-snug text-white/90 md:text-3xl">
                  courses you&apos;re powering through right now.
                </p>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveHotCard("upcoming")}
            className={`group relative overflow-hidden rounded-[26px] bg-[#e7dde1] px-5 py-6 text-left text-[#c83045] transition-all duration-400 ${
              activeHotCard === "upcoming"
                ? "-translate-y-1 scale-[1.02] shadow-[0_16px_28px_rgba(68,20,28,0.20)]"
                : "hover:-translate-y-1 hover:shadow-[0_14px_24px_rgba(68,20,28,0.16)]"
            }`}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-5xl font-black leading-[0.95] [writing-mode:vertical-rl] [text-orientation:mixed] md:text-6xl">
                  Upcoming Courses
                </h2>
                <p className="max-w-24 text-3xl font-medium leading-tight [writing-mode:vertical-rl] [text-orientation:mixed] md:text-4xl">
                  exciting new courses waiting to boost your skills.
                </p>
              </div>
              <div className="mt-5 flex items-end">
                <span className="text-8xl font-black leading-none md:text-[150px]">05</span>
                <span className="mb-4 text-6xl font-black md:text-7xl">+</span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveHotCard("ongoing")}
            className={`group relative overflow-hidden rounded-[26px] bg-[#e7dde1] px-5 py-6 text-left text-[#c83045] transition-all duration-400 ${
              activeHotCard === "ongoing"
                ? "-translate-y-1 scale-[1.02] shadow-[0_16px_28px_rgba(68,20,28,0.20)]"
                : "hover:-translate-y-1 hover:shadow-[0_14px_24px_rgba(68,20,28,0.16)]"
            }`}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-5xl font-black leading-[0.95] [writing-mode:vertical-rl] [text-orientation:mixed] md:text-6xl">
                  Ongoing Courses
                </h2>
                <p className="max-w-24 text-3xl font-medium leading-tight [writing-mode:vertical-rl] [text-orientation:mixed] md:text-4xl">
                  currently happening-don&apos;t miss out on the action!
                </p>
              </div>
              <div className="mt-5 flex items-end">
                <span className="text-8xl font-black leading-none md:text-[150px]">10</span>
                <span className="mb-4 text-6xl font-black md:text-7xl">+</span>
              </div>
            </div>
          </button>
        </section>
      </main>
    </div>
  );
}
