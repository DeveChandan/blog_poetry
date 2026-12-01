"use client"

import type React from "react"
import { motion, type Variants } from "framer-motion"
import { ArrowRight, BookOpen, CalendarDays, Mic, Youtube } from "lucide-react"
import { BilingualText } from "@/components/bilingual-text"
import { CLUB_REGISTRATION, type LocalizedString } from "@/lib/literature-club-data"

const FEATURES: {
  icon: React.ComponentType<{ className?: string }>
  title: LocalizedString
  subtitle: LocalizedString
}[] = [
  {
    icon: Youtube,
    title: { en: "YouTube", hi: "YouTube" },
    subtitle: { en: "performances", hi: "पर प्रस्तुति" },
  },
  {
    icon: Mic,
    title: { en: "Podcast", hi: "Podcast" },
    subtitle: { en: "appearances", hi: "में सहभागिता" },
  },
  {
    icon: BookOpen,
    title: { en: "Publishing", hi: "प्रकाशन" },
    subtitle: { en: "opportunities", hi: "का अवसर" },
  },
]

const PERKS: LocalizedString[] = [
  { en: "Participation is completely free", hi: "भागीदारी पूरी तरह नि:शुल्क है" },
  { en: "6 creators selected every month", hi: "प्रत्येक माह 6 रचनाकारों का चयन" },
]

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export default function LiteratureClubRegistration({
  formUrl,
  hasQrImage,
}: {
  formUrl: string
  /** Whether the QR image file exists in /public (checked on the server). */
  hasQrImage: boolean
}) {
  const showQr = hasQrImage && formUrl === CLUB_REGISTRATION.formUrl
  const deadlinePassed = Date.now() > new Date(CLUB_REGISTRATION.deadline).getTime()

  return (
    <motion.section
      id="register"
      className="max-w-[1150px] mx-auto px-4 sm:px-6 pb-6 scroll-mt-24"
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
    >
      <div className="relative overflow-hidden rounded-2xl border-2 border-[#e2a93b]/80 bg-gradient-to-br from-[#40200d] via-[#2a1408] to-[#170a04] shadow-[0_0_40px_rgba(226,169,59,0.18)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_75%,rgba(245,158,11,0.22),transparent_45%)] pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto]">
          {/* ─── Main content ─── */}
          <div className="relative px-5 py-7 sm:px-10 sm:py-8 lg:py-5 lg:pl-40 lg:pr-6">
            {/* Quill & inkwell, lit by a candle-like glow (multiply removes the white backdrop) */}
            <div
              className="hidden lg:block absolute -left-2 bottom-2 w-44 h-52 pointer-events-none"
              aria-hidden="true"
            >
              <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,#f6d79a_0%,#e0a24a_45%,transparent_72%)] opacity-80 blur-md" />
              <img
                src="/vintage_quill.png"
                alt=""
                className="relative w-full h-full object-contain mix-blend-multiply"
              />
            </div>

            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-px w-14 bg-gradient-to-r from-transparent to-[#e2a93b]" />
              <span className="text-[11px] sm:text-sm font-sans font-bold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#f0b54a] text-center sm:whitespace-nowrap">
                <BilingualText
                  en={`Global Creator Registration ${CLUB_REGISTRATION.cohortYear}`}
                  hi={`Global Creator Registration ${CLUB_REGISTRATION.cohortYear}`}
                />
              </span>
              <span className="hidden sm:block h-px w-14 bg-gradient-to-l from-transparent to-[#e2a93b]" />
            </div>

            <h2 className="mt-2 text-center font-serif font-bold text-[1.7rem] sm:text-4xl lg:text-[2.2rem] xl:text-[2.5rem] leading-tight text-[#fbeed3]">
              Join RSUNKAHI{" "}
              <span className="whitespace-nowrap italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500">
                Literature Club
              </span>
            </h2>

            <p className="mt-3 text-center font-sans text-base sm:text-[17px] text-[#fff3dc]/90 leading-relaxed max-w-xl mx-auto">
              <BilingualText
                en="If you are a poet, shayar, ghazal writer, author, storyteller or lyricist, this is the perfect stage to take your work to a wider audience."
                hi="यदि आप कवि, शायर, ग़ज़लकार, लेखक, कहानीकार या गीतकार हैं, तो अपनी रचना को व्यापक श्रोताओं तक पहुँचाने का यह एक श्रेष्ठ मंच है।"
              />
            </p>

            {/* Features */}
            <div className="mt-5 grid grid-cols-3 divide-x divide-[#e2a93b]/40 max-w-xl mx-auto">
              {FEATURES.map(({ icon: Icon, title, subtitle }) => (
                <div
                  key={title.en}
                  className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 px-2 text-center sm:text-left"
                >
                  <Icon className="w-8 h-8 sm:w-9 sm:h-9 text-[#f0b54a] flex-shrink-0" />
                  <span className="font-sans text-xs sm:text-[15px] leading-snug text-[#fbeed3]">
                    <BilingualText {...title} />
                    <br />
                    <BilingualText {...subtitle} />
                  </span>
                </div>
              ))}
            </div>

            {/* Deadline */}
            {!deadlinePassed && (
              <div className="mt-5 mx-auto w-fit max-w-full flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-2xl border-2 border-[#e2a93b]/80 px-5 py-2.5">
                <span className="flex items-center gap-2.5 font-sans text-sm sm:text-base font-semibold text-[#fbeed3]">
                  <CalendarDays className="w-6 h-6 text-[#f0b54a]" />
                  <BilingualText en="Last date to register" hi="नामांकन की अंतिम तिथि" />
                </span>
                <span className="hidden sm:block h-7 w-px bg-[#e2a93b]/60" />
                <span className="font-sans text-xl sm:text-3xl font-extrabold text-[#fde6b5]">
                  <BilingualText {...CLUB_REGISTRATION.deadlineLabel} />
                </span>
              </div>
            )}

            {/* CTA + perks */}
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
              <a
                href={formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-b from-[#fcd27a] to-[#f0a92e] hover:from-[#fdd98d] hover:to-[#e29a1f] text-[#2a1408] font-sans font-extrabold text-lg sm:text-xl shadow-[0_6px_20px_rgba(240,169,46,0.35)] transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                <BilingualText en="Register Now" hi="अभी पंजीकरण करें" />
                <ArrowRight className="w-6 h-6" />
              </a>
              <ul className="space-y-1.5 font-sans text-sm sm:text-base text-[#fbeed3]">
                {PERKS.map((perk) => (
                  <li key={perk.en} className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#f0b54a] flex-shrink-0" />
                    <BilingualText {...perk} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ─── QR / link column ─── */}
          <div className="relative flex flex-col items-center justify-center gap-3 lg:gap-2.5 px-5 pb-8 pt-2 sm:px-8 lg:px-6 lg:py-5 lg:w-[300px] lg:border-l lg:border-[#e2a93b]/40">
            {showQr && (
              <>
                <span className="px-5 py-2 lg:py-1.5 rounded-2xl lg:whitespace-nowrap bg-gradient-to-b from-[#fcd27a] to-[#f0a92e] text-[#2a1408] font-sans font-bold text-sm sm:text-base lg:text-sm text-center leading-snug shadow">
                  <BilingualText
                    en="Scan the QR code to register"
                    hi="पंजीकरण के लिए QR कोड स्कैन करें"
                  />
                </span>
                <div className="rounded-2xl bg-white p-3 lg:p-2 shadow-lg">
                  <img
                    src={CLUB_REGISTRATION.qrImage}
                    alt="QR code for the RSUNKAHI Literature Club registration form"
                    width={180}
                    height={180}
                    className="w-40 h-40 lg:w-32 lg:h-32"
                  />
                </div>
              </>
            )}
            <p className="font-sans text-sm sm:text-base lg:text-sm font-semibold text-[#fbeed3] text-center">
              {showQr ? (
                <BilingualText en="Or register here" hi="या यहाँ क्लिक करके पंजीकरण करें" />
              ) : (
                <BilingualText en="Register here" hi="यहाँ क्लिक करके पंजीकरण करें" />
              )}
            </p>
            <a
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3 lg:px-6 lg:py-2.5 rounded-full bg-gradient-to-b from-[#fcd27a] to-[#f0a92e] hover:from-[#fdd98d] hover:to-[#e29a1f] text-[#2a1408] font-sans font-extrabold text-base sm:text-lg lg:text-base shadow-[0_6px_20px_rgba(240,169,46,0.35)] transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              <BilingualText en="Register Now" hi="अभी पंजीकरण करें" />
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
