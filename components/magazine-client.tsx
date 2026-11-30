"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  BookOpen,
  Feather,
  Clock,
  Sparkles,
  ChevronDown,
  CheckCircle2,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { BilingualText } from "@/components/bilingual-text"
import { CLUB_OFFERINGS } from "@/lib/literature-club-data"

export default function MagazineClient() {
  const [showDetails, setShowDetails] = useState(false)
  const { currentLanguage } = useLanguage()
  const isRtl = Boolean(currentLanguage.rtl)

  const magazineData = CLUB_OFFERINGS.find((o) => o.id === "quarterly-magazine")!

  return (
    <div
      className="vintage-master-container min-h-screen py-10 px-4 sm:px-6 flex flex-col justify-between"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="max-w-4xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-sans font-semibold text-[#3c2a1e]/80 dark:text-[#e6dfcd]/80 hover:text-[#3c2a1e] dark:hover:text-[#f0ebd9] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <BilingualText en="Back to Home" hi="होम पर वापस जाएँ" />
        </Link>

        <div className="relative overflow-hidden rounded-2xl border border-[#c5a059]/40 bg-gradient-to-br from-[#fdfbf7] via-[#f7f0e4] to-[#ece0cd] dark:from-[#2c2317] dark:via-[#221a11] dark:to-[#19130c] p-8 sm:p-12 md:p-14 shadow-2xl text-center">
          <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d97706]/15 border border-[#d97706]/30 text-[#92400e] dark:text-amber-300 text-xs sm:text-sm font-sans font-bold uppercase tracking-widest mb-6">
              <Clock className="w-4 h-4" />
              <BilingualText en="Coming Soon" hi="शीघ्र आ रहा है" />
            </div>

            <div className="w-28 sm:w-36 mb-6">
              <Image
                src="/magazine-3d-mockup.svg"
                alt="RSUNKAHI Quarterly Magazine"
                width={150}
                height={175}
                className="w-full h-auto drop-shadow-[0_12px_24px_rgba(60,42,30,0.28)]"
                priority
              />
            </div>

            <span className="text-xs sm:text-sm font-serif font-bold tracking-[0.28em] text-[#6b4226] dark:text-amber-300/90 uppercase">
              RSUNKAHI
            </span>
            <h1 className="mt-1 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2b160a] dark:text-[#f0ebd9]">
              <BilingualText en="Quarterly Magazine" hi="त्रैमासिक पत्रिका" />
            </h1>

            <svg viewBox="0 0 200 14" className="w-40 h-3 my-4 text-[#c5a059]" fill="none">
              <path
                d="M5 7h60c14 0 22-4 35-4s21 4 35 4h60"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.85"
              />
              <circle cx="100" cy="7" r="2.5" fill="currentColor" />
            </svg>

            <p className="text-lg sm:text-xl font-bold text-[#3c2a1e] dark:text-amber-200 leading-relaxed">
              <BilingualText
                en="Selected creations featured in RSUNKAHI Quarterly Magazine."
                hi="समकालीन रचनाकारों की चयनित रचनाओं की त्रैमासिक पत्रिका"
              />
            </p>

            <p className="mt-4 font-sans text-sm sm:text-base text-[#3c2a1e]/80 dark:text-[#e6dfcd]/80 leading-relaxed">
              <BilingualText {...magazineData.introParagraphs[0]} />{" "}
              <BilingualText {...magazineData.introParagraphs[1]} />
            </p>

            {/* Collapsible Details Section */}
            <div className="w-full mt-6">
              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                aria-expanded={showDetails}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#c5a059]/50 bg-[#fcf8ef]/80 dark:bg-[#1f1a14]/80 text-[#3c2a1e] dark:text-amber-200 font-sans font-bold text-xs sm:text-sm hover:bg-[#ebdcb9]/60 dark:hover:bg-[#33271a] transition-colors cursor-pointer"
              >
                <BilingualText
                  en={showDetails ? "Hide Magazine Details" : "What You Can Discover & Submission Info"}
                  hi={showDetails ? "विवरण छिपाएँ" : "पत्रिका की विशेषताएँ और प्रकाशन अवसर देखें"}
                />
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showDetails ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {showDetails && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden text-left"
                  >
                    <div className="mt-5 rounded-2xl border border-[#c5a059]/30 bg-[#fcf8ef]/90 dark:bg-[#1f1a14]/85 p-6 space-y-5 font-sans">
                      <div>
                        <h2 className="text-lg font-serif font-bold text-[#3c2a1e] dark:text-amber-200 mb-3">
                          <BilingualText {...magazineData.highlightsHeading} />
                        </h2>
                        <ul className="space-y-2.5">
                          {magazineData.highlights.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base">
                              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#b45309] dark:text-amber-400 flex-shrink-0 mt-0.5" />
                              <span className="text-[#3c2a1e]/90 dark:text-[#e6dfcd]/90 leading-relaxed">
                                <BilingualText {...item} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {magazineData.secondaryHeading && magazineData.secondaryParagraphs && (
                        <div className="pt-2 border-t border-[#3c2a1e]/10 dark:border-[#e6dfcd]/10">
                          <h2 className="text-lg font-serif font-bold text-[#3c2a1e] dark:text-amber-200 mb-2">
                            <BilingualText {...magazineData.secondaryHeading} />
                          </h2>
                          {magazineData.secondaryParagraphs.map((para, i) => (
                            <p
                              key={i}
                              className="text-sm sm:text-base text-[#3c2a1e]/85 dark:text-[#e6dfcd]/85 leading-relaxed"
                            >
                              <BilingualText {...para} />
                            </p>
                          ))}
                        </div>
                      )}

                      {magazineData.closingParagraphs &&
                        magazineData.closingParagraphs.map((para, i) => (
                          <p
                            key={i}
                            className="text-sm sm:text-base font-medium text-[#8c5a2b] dark:text-amber-300 leading-relaxed"
                          >
                            <BilingualText {...para} />
                          </p>
                        ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/literature-club"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#b45309] hover:to-[#92400e] text-white font-sans font-bold text-sm sm:text-base shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4" />
                <BilingualText en="Join Literature Club" hi="लिटरेचर क्लब से जुड़ें" />
              </Link>
              <Link
                href="/books"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#3c2a1e]/25 dark:border-[#e6dfcd]/25 bg-[#fcf8ef] dark:bg-[#1f1a14] text-[#3c2a1e] dark:text-[#f0ebd9] font-sans font-bold text-sm sm:text-base hover:bg-[#3c2a1e]/5 dark:hover:bg-[#e6dfcd]/10 transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <BilingualText en="Browse Published Books" hi="प्रकाशित किताबें देखें" />
              </Link>
              <Link
                href="/poems"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#3c2a1e]/25 dark:border-[#e6dfcd]/25 bg-[#fcf8ef] dark:bg-[#1f1a14] text-[#3c2a1e] dark:text-[#f0ebd9] font-sans font-bold text-sm sm:text-base hover:bg-[#3c2a1e]/5 dark:hover:bg-[#e6dfcd]/10 transition-all"
              >
                <Feather className="w-4 h-4" />
                <BilingualText en="Read Poems" hi="कविताएँ पढ़ें" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
