"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import {
  Mic,
  Video,
  BookOpen,
  Users,
  Sparkles,
  MapPin,
  Play,
  X,
  MessageCircle,
  ExternalLink,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Youtube,
  Newspaper,
  Info,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { TranslatedText } from "@/components/translated-text"
import { BilingualText } from "@/components/bilingual-text"
import LiteratureClubRegistration from "@/components/literature-club-registration"
import {
  CLUB_OFFERINGS,
  CLUB_REGISTRATION,
  type LocalizedString,
  type OfferingId,
} from "@/lib/literature-club-data"

export interface Creator {
  _id: string
  name: string
  city: string
  category: string
  intro: string
  photo: string
  performanceUrl: string
  youtubeId?: string
}

export interface ClubVideo {
  _id: string
  title: string
  description?: string
  youtubeId: string
  playlist?: string
  thumbnail?: string
}

export interface ClubSettings {
  literatureClubWhatsappUrl?: string
  literatureClubPlaylistId?: string
  literatureClubFormUrl?: string
  youtube?: string
  email?: string
}

const OFFERING_ICONS: Record<OfferingId, React.ComponentType<{ className?: string }>> = {
  "monthly-stage": Mic,
  "youtube-podcast": Video,
  publishing: BookOpen,
  community: Users,
  "quarterly-magazine": Newspaper,
}

const STEPS: LocalizedString[] = [
  {
    en: "Register through our online form.",
    hi: "हमारे ऑनलाइन फ़ॉर्म के माध्यम से पंजीकरण करें।",
  },
  {
    en: "Submit a 60-second audition video.",
    hi: "60 सेकंड का ऑडिशन वीडियो भेजें।",
  },
  {
    en: "Get shortlisted by our selection team.",
    hi: "हमारी चयन टीम द्वारा शॉर्टलिस्ट हों।",
  },
  {
    en: "Present your creation in a 10-minute session.",
    hi: "10 मिनट के सत्र में अपनी रचना प्रस्तुत करें।",
  },
  {
    en: "Explore opportunities for YouTube, podcast and book publication.",
    hi: "यूट्यूब, पॉडकास्ट और पुस्तक प्रकाशन के अवसर प्राप्त करें।",
  },
]

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

function extractPlaylistId(input?: string): string {
  if (!input) return ""
  const trimmed = input.trim()
  const listMatch = trimmed.match(/[?&]list=([^&#]+)/)
  if (listMatch && listMatch[1]) return listMatch[1]
  if (/^[A-Za-z0-9_-]{10,}$/.test(trimmed)) return trimmed
  return ""
}

const SectionHeading = ({
  eyebrow,
  title,
}: {
  eyebrow?: LocalizedString
  title: LocalizedString
}) => (
  <div className="text-center mb-10">
    {eyebrow && (
      <span className="inline-block text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.22em] text-[#8b5e34] dark:text-amber-400/90 mb-2">
        <BilingualText {...eyebrow} />
      </span>
    )}
    <div className="vintage-col-header">
      <span className="line" />
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3c2a1e] dark:text-[#f0ebd9] px-3">
        <BilingualText {...title} />
      </h2>
      <span className="line" />
    </div>
  </div>
)

export default function LiteratureClubClient({
  creators,
  videos,
  settings,
  hasQrImage,
}: {
  creators: Creator[]
  videos: ClubVideo[]
  settings: ClubSettings | null
  hasQrImage: boolean
}) {
  const [activeVideo, setActiveVideo] = useState<{ title: string; youtubeId: string } | null>(null)
  const [selectedOfferingIdx, setSelectedOfferingIdx] = useState<number | null>(null)
  const { currentLanguage } = useLanguage()
  const isRtl = Boolean(currentLanguage.rtl)

  const playlistId = extractPlaylistId(settings?.literatureClubPlaylistId)
  const whatsappUrl = settings?.literatureClubWhatsappUrl?.trim()
  const formUrl = settings?.literatureClubFormUrl?.trim() || CLUB_REGISTRATION.formUrl

  const selectedOffering =
    selectedOfferingIdx !== null ? CLUB_OFFERINGS[selectedOfferingIdx] : null

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeVideo) setActiveVideo(null)
        else if (selectedOfferingIdx !== null) setSelectedOfferingIdx(null)
      } else if (selectedOfferingIdx !== null && !activeVideo) {
        if (e.key === "ArrowRight") {
          setSelectedOfferingIdx((prev) =>
            prev !== null ? (prev + 1) % CLUB_OFFERINGS.length : null
          )
        } else if (e.key === "ArrowLeft") {
          setSelectedOfferingIdx((prev) =>
            prev !== null
              ? (prev - 1 + CLUB_OFFERINGS.length) % CLUB_OFFERINGS.length
              : null
          )
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeVideo, selectedOfferingIdx])

  useEffect(() => {
    if (activeVideo || selectedOfferingIdx !== null) {
      const prevOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = prevOverflow
      }
    }
  }, [activeVideo, selectedOfferingIdx])

  return (
    <div
      className="vintage-master-container min-h-screen pb-20"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* ─── TOP BREADCRUMB ─── */}
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6 pt-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-sans font-semibold text-[#3c2a1e]/80 dark:text-[#e6dfcd]/80 hover:text-[#3c2a1e] dark:hover:text-[#f0ebd9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <BilingualText en="Back to Home" hi="होम पर वापस जाएँ" />
        </Link>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1: INTRODUCTION
         ══════════════════════════════════════════════════════════ */}
      <motion.section
        className="max-w-[1150px] mx-auto px-4 sm:px-6 pt-2 pb-4"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        {/* Compact hero so the registration banner below is visible on first view */}
        <div className="relative overflow-hidden rounded-2xl border border-[#c5a059]/35 bg-gradient-to-br from-[#381c10] via-[#231108] to-[#140804] px-5 py-4 sm:px-8 sm:py-5 shadow-2xl text-center">
          <div className="absolute -left-12 -top-12 w-48 h-48 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto">
            <div className="flex items-center justify-center gap-3 sm:gap-4 w-full">
              <span className="hidden sm:block h-px flex-1 max-w-[110px] bg-gradient-to-r from-transparent to-[#d4af37]" />
              <Image
                src="/vintage-mic.svg"
                alt=""
                width={36}
                height={45}
                className="w-7 sm:w-9 h-auto drop-shadow-[0_4px_12px_rgba(245,158,11,0.45)]"
                priority
              />
              <span className="font-serif font-bold text-[#f3ddb3] text-lg sm:text-2xl md:text-[1.7rem] whitespace-nowrap">
                <span className="tracking-[0.12em]">RSUNKAHI</span>{" "}
                <span className="italic text-amber-300">Literature Club</span>
              </span>
              <span className="hidden sm:block h-px flex-1 max-w-[110px] bg-gradient-to-l from-transparent to-[#d4af37]" />
            </div>

            <h1 className="mt-2 text-xl sm:text-2xl md:text-[1.75rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 leading-snug">
              <BilingualText
                en="Every Voice Gets a Stage, Every Creation Gets Recognition."
                hi="हर आवाज़ को मंच, हर रचना को पहचान।"
              />
            </h1>

            <p className="mt-2.5 font-sans text-sm sm:text-[15px] text-[#fff7ed]/90 leading-relaxed">
              <BilingualText
                en="RSUNKAHI Literature Club is a digital literary initiative dedicated to discovering, encouraging and celebrating creative voices."
                hi="RSUNKAHI लिटरेचर क्लब एक डिजिटल साहित्यिक पहल है, जो रचनात्मक आवाज़ों को खोजने, प्रोत्साहित करने और उन्हें उत्सव के रूप में मनाने के लिए समर्पित है।"
              />
            </p>
            <p className="hidden [@media(min-width:640px)_and_(min-height:860px)]:block font-sans text-sm text-amber-100/75 leading-relaxed mt-1">
              <BilingualText
                en="We bring together poets, shayars, writers and storytellers, offering them opportunities to present their original creations and connect with a wider audience."
                hi="हम कवियों, शायरों, लेखकों और कहानीकारों को एक मंच पर लाते हैं, तथा उन्हें अपनी मौलिक रचनाएँ प्रस्तुत करने और व्यापक श्रोता व पाठक वर्ग से जुड़ने के अवसर प्रदान करते हैं।"
              />
            </p>
          </div>
        </div>
      </motion.section>

      {/* ─── REGISTRATION BANNER (Google Form + QR) ─── */}
      <LiteratureClubRegistration formUrl={formUrl} hasQrImage={hasQrImage} />

      {/* ══════════════════════════════════════════════════════════
          SECTION 2: WHAT WE OFFER (Hidden Details Revealed on Click)
         ══════════════════════════════════════════════════════════ */}
      <motion.section
        className="max-w-[1150px] mx-auto px-4 sm:px-6 py-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={fadeInUp}
      >
        <SectionHeading
          eyebrow={{ en: "Opportunities & Platforms", hi: "अवसर एवं मंच" }}
          title={{ en: "What We Offer", hi: "हम क्या प्रदान करते हैं" }}
        />

        <p className="text-center font-sans text-sm sm:text-base text-[#3c2a1e]/75 dark:text-[#e6dfcd]/75 -mt-6 mb-8 max-w-2xl mx-auto">
          <BilingualText
            en="Select any card below to read complete details, benefits, and participation guidelines."
            hi="पूर्ण विवरण, लाभ और सहभागिता की जानकारी पढ़ने के लिए नीचे किसी भी कार्ड पर क्लिक करें।"
          />
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CLUB_OFFERINGS.map((item, idx) => {
            const Icon = OFFERING_ICONS[item.id]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedOfferingIdx(idx)}
                className="group text-left h-full rounded-2xl overflow-hidden border border-[#3c2a1e]/15 dark:border-[#e6dfcd]/15 bg-[#fcf8ef] dark:bg-[#261f17] shadow-md hover:shadow-xl hover:border-[#c5a059]/60 transition-all duration-300 hover:-translate-y-1 flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]"
              >
                <div
                  className={`relative h-36 w-full bg-gradient-to-br ${item.gradient} p-5 flex flex-col justify-between overflow-hidden`}
                >
                  <div className="absolute -right-6 -bottom-6 opacity-15 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-32 h-32 text-amber-200" />
                  </div>
                  <span className="inline-block self-start px-3 py-1 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase bg-black/30 text-amber-200 border border-amber-300/20">
                    <BilingualText {...item.badge} />
                  </span>
                  <div
                    className={`w-11 h-11 rounded-xl bg-black/30 border border-amber-300/25 flex items-center justify-center ${item.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#3c2a1e] dark:text-[#f0ebd9] group-hover:text-[#92400e] dark:group-hover:text-amber-300 transition-colors">
                      <BilingualText {...item.title} />
                    </h3>
                    <p className="mt-2 font-sans text-sm sm:text-base text-[#3c2a1e]/80 dark:text-[#e6dfcd]/80 leading-relaxed">
                      <BilingualText {...item.summary} />
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#3c2a1e]/10 dark:border-[#e6dfcd]/10 flex items-center justify-between text-xs font-sans font-bold uppercase tracking-wider text-[#b45309] dark:text-amber-400">
                    <BilingualText en="View Details" hi="विस्तार से पढ़ें" />
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </motion.section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3: HOW IT WORKS
         ══════════════════════════════════════════════════════════ */}
      <motion.section
        className="max-w-[1150px] mx-auto px-4 sm:px-6 py-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={fadeInUp}
      >
        <SectionHeading
          eyebrow={{ en: "5 Simple Steps", hi: "5 सरल चरण" }}
          title={{ en: "How It Works", hi: "यह कैसे काम करता है" }}
        />

        <div className="rounded-2xl border border-[#3c2a1e]/15 dark:border-[#e6dfcd]/15 bg-[#fcf8ef] dark:bg-[#261f17] shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Left Visual */}
          <div className="md:col-span-5 relative min-h-[220px] md:min-h-full bg-[#2c1a0e]">
            <Image
              src="/vintage-desk.png"
              alt="Open notebook and vintage pen"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end p-6">
              <p className="text-amber-100 font-serif italic text-lg">
                <BilingualText
                  en="“From your notebook to the literary stage...”"
                  hi="“आपकी डायरी से साहित्यिक मंच तक का सफ़र...”"
                />
              </p>
            </div>
          </div>

          {/* Right Steps */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            {STEPS.map((step, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-3 rounded-xl bg-[#ebdcb9]/30 dark:bg-[#1f1a14]/60 border border-[#3c2a1e]/10 dark:border-[#e6dfcd]/10"
              >
                <span className="w-8 h-8 rounded-full bg-[#3c2a1e] dark:bg-[#d4af37] text-[#f4e8d4] dark:text-[#1f1a14] font-sans font-bold text-sm flex items-center justify-center flex-shrink-0 shadow">
                  {index + 1}
                </span>
                <p className="font-sans text-sm sm:text-base font-medium text-[#3c2a1e] dark:text-[#e6dfcd] pt-1">
                  <BilingualText {...step} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4: A PROMISE TO CREATORS
         ══════════════════════════════════════════════════════════ */}
      <motion.section
        className="max-w-[1150px] mx-auto px-4 sm:px-6 py-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={fadeInUp}
      >
        <SectionHeading
          eyebrow={{ en: "Our Core Value", hi: "हमारा मूल सिद्धांत" }}
          title={{ en: "A Promise to Creators", hi: "रचनाकारों से हमारा वादा" }}
        />

        <div className="rounded-2xl border-2 border-[#c5a059]/40 bg-gradient-to-br from-[#f4ead8] via-[#efe1c6] to-[#e6d2ad] dark:from-[#2c2317] dark:via-[#241c12] dark:to-[#1b140d] p-7 sm:p-10 md:p-12 shadow-lg text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3c2a1e]/10 dark:bg-amber-500/15 text-[#3c2a1e] dark:text-amber-300 text-xs sm:text-sm font-sans font-bold mb-4">
              <ShieldCheck className="w-4 h-4" />
              <BilingualText
                en="Talent deserves opportunity, not a fee."
                hi="प्रतिभा अवसर की हकदार है, किसी शुल्क की नहीं।"
              />
            </div>

            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#8c5a2b] dark:text-amber-400">
              <BilingualText
                en="No Performance Fee. Ever."
                hi="कोई प्रस्तुति शुल्क नहीं। कभी भी नहीं।"
              />
            </h3>

            <p className="mt-4 font-sans text-base sm:text-lg text-[#3c2a1e]/90 dark:text-[#e6dfcd]/90 leading-relaxed">
              <BilingualText
                en="At RSUNKAHI Literature Club, selected creators do not have to pay for their performance. We believe artists deserve respect, encouragement, and meaningful opportunities."
                hi="RSUNKAHI लिटरेचर क्लब में चयनित रचनाकारों को अपनी प्रस्तुति के लिए कोई शुल्क नहीं देना होता। हमारा मानना है कि कलाकार सम्मान, प्रोत्साहन और सार्थक अवसरों के हकदार हैं।"
              />
            </p>
          </div>
        </div>
      </motion.section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5: FEATURED CREATORS (Dynamic)
         ══════════════════════════════════════════════════════════ */}
      <motion.section
        className="max-w-[1150px] mx-auto px-4 sm:px-6 py-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={fadeInUp}
      >
        <SectionHeading
          eyebrow={{ en: "Voices of RSUNKAHI", hi: "RSUNKAHI की आवाज़ें" }}
          title={{ en: "Featured Creators", hi: "प्रमुख रचनाकार" }}
        />

        {creators.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#3c2a1e]/30 dark:border-[#e6dfcd]/30 bg-[#fcf8ef]/60 dark:bg-[#261f17]/60 p-10 text-center">
            <Sparkles className="w-10 h-10 mx-auto text-[#b45309] dark:text-amber-400 mb-3 opacity-80" />
            <h3 className="text-xl font-serif font-bold text-[#3c2a1e] dark:text-[#f0ebd9]">
              <BilingualText
                en="Upcoming Featured Creators"
                hi="आगामी प्रमुख रचनाकार"
              />
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#3c2a1e]/75 dark:text-[#e6dfcd]/75 max-w-lg mx-auto mt-2">
              <BilingualText
                en="Our selected poets, shayars, and storytellers from the monthly literary sessions will be spotlighted here."
                hi="मासिक साहित्यिक सत्रों से चयनित हमारे कवि, शायर और कहानीकार यहाँ प्रस्तुत किए जाएँगे।"
              />
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {creators.map((creator) => (
              <div
                key={creator._id}
                className="rounded-2xl overflow-hidden border border-[#3c2a1e]/15 dark:border-[#e6dfcd]/15 bg-[#fcf8ef] dark:bg-[#261f17] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#c5a059] bg-[#ebdcb9] flex-shrink-0 shadow">
                      {creator.photo ? (
                        <img
                          src={creator.photo}
                          alt={creator.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl font-serif font-bold text-[#3c2a1e]">
                          {creator.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-[#3c2a1e] dark:text-[#f0ebd9] leading-tight">
                        {creator.name}
                      </h3>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-sans font-semibold bg-[#3c2a1e]/10 dark:bg-amber-500/20 text-[#8c5a2b] dark:text-amber-300">
                        <TranslatedText>{creator.category}</TranslatedText>
                      </span>
                      {creator.city && (
                        <p className="text-xs font-sans text-[#3c2a1e]/70 dark:text-[#e6dfcd]/70 flex items-center gap-1 mt-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          <TranslatedText>{creator.city}</TranslatedText>
                        </p>
                      )}
                    </div>
                  </div>

                  {creator.intro && (
                    <p className="mt-4 font-sans text-sm text-[#3c2a1e]/85 dark:text-[#e6dfcd]/85 leading-relaxed">
                      <TranslatedText>{creator.intro}</TranslatedText>
                    </p>
                  )}
                </div>

                {(creator.youtubeId || creator.performanceUrl) && (
                  <div className="px-6 pb-5 pt-2">
                    {creator.youtubeId ? (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideo({
                            title: `${creator.name} — ${creator.category}`,
                            youtubeId: creator.youtubeId!,
                          })
                        }
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d97706] to-[#b45309] text-white font-sans text-sm font-bold shadow hover:from-[#b45309] hover:to-[#92400e] transition-all cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <BilingualText en="Watch Performance" hi="प्रस्तुति देखें" />
                      </button>
                    ) : (
                      <a
                        href={creator.performanceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d97706] to-[#b45309] text-white font-sans text-sm font-bold shadow hover:from-[#b45309] hover:to-[#92400e] transition-all"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <BilingualText en="Watch Performance" hi="प्रस्तुति देखें" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </motion.section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6: WATCH OUR PERFORMANCES (Playlist & Embedded Videos)
         ══════════════════════════════════════════════════════════ */}
      <motion.section
        className="max-w-[1150px] mx-auto px-4 sm:px-6 py-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={fadeInUp}
      >
        <SectionHeading
          eyebrow={{
            en: "RSUNKAHI Literature Club – Monthly Sessions",
            hi: "RSUNKAHI लिटरेचर क्लब – मासिक सत्र",
          }}
          title={{ en: "Watch Our Performances", hi: "हमारी प्रस्तुतियाँ देखें" }}
        />

        {playlistId && (
          <div className="mb-8 rounded-2xl overflow-hidden border border-[#3c2a1e]/20 dark:border-[#e6dfcd]/20 bg-black shadow-xl">
            <div className="bg-[#2c1a0e] px-5 py-3 flex items-center justify-between text-amber-100">
              <div className="flex items-center gap-2 font-sans font-bold text-sm sm:text-base">
                <Youtube className="w-5 h-5 text-red-500" />
                <BilingualText
                  en="RSUNKAHI Literature Club – Monthly Sessions"
                  hi="RSUNKAHI लिटरेचर क्लब – मासिक सत्र"
                />
              </div>
              <a
                href={`https://www.youtube.com/playlist?list=${playlistId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans underline hover:text-amber-300 flex items-center gap-1"
              >
                <BilingualText en="Open Playlist" hi="प्लेलिस्ट खोलें" />{" "}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="relative w-full aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/videoseries?list=${playlistId}`}
                title="RSUNKAHI Literature Club – Monthly Sessions"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        )}

        {videos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <div
                key={video._id}
                className="rounded-2xl overflow-hidden border border-[#3c2a1e]/15 dark:border-[#e6dfcd]/15 bg-[#fcf8ef] dark:bg-[#261f17] shadow-md flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveVideo({
                      title: video.title,
                      youtubeId: video.youtubeId,
                    })
                  }
                  className="group relative w-full aspect-video bg-black overflow-hidden cursor-pointer text-left"
                  aria-label={`Play ${video.title}`}
                >
                  <img
                    src={
                      video.thumbnail ||
                      `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
                    }
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-base sm:text-lg text-[#3c2a1e] dark:text-[#f0ebd9] line-clamp-2">
                      <TranslatedText>{video.title}</TranslatedText>
                    </h3>
                    {video.description && (
                      <p className="font-sans text-xs sm:text-sm text-[#3c2a1e]/75 dark:text-[#e6dfcd]/75 mt-1.5 line-clamp-2">
                        <TranslatedText>{video.description}</TranslatedText>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !playlistId && (
            <div className="rounded-2xl border border-[#3c2a1e]/15 bg-[#fcf8ef] dark:bg-[#261f17] p-8 text-center">
              <Youtube className="w-10 h-10 mx-auto text-red-600 mb-3" />
              <p className="font-sans text-sm sm:text-base text-[#3c2a1e]/80 dark:text-[#e6dfcd]/80">
                <BilingualText
                  en="Monthly session videos for RSUNKAHI Literature Club – Monthly Sessions will appear here."
                  hi="RSUNKAHI लिटरेचर क्लब – मासिक सत्र के वीडियो यहाँ दिखाई देंगे।"
                />
              </p>
              <Link
                href="/videos"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2 rounded-full bg-[#3c2a1e] text-[#f4e8d4] font-sans text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <BilingualText
                  en="Explore All RSUNKAHI Videos"
                  hi="सभी RSUNKAHI वीडियो देखें"
                />
              </Link>
            </div>
          )
        )}
      </motion.section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 7: REGISTRATION CTA (Join WhatsApp Group)
         ══════════════════════════════════════════════════════════ */}
      <motion.section
        className="max-w-[1150px] mx-auto px-4 sm:px-6 pt-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={fadeInUp}
      >
        <div className="relative overflow-hidden rounded-2xl border border-[#c5a059]/40 bg-gradient-to-br from-[#381c10] via-[#231108] to-[#140804] p-8 sm:p-12 text-center shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.18),transparent_60%)] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 leading-snug">
              <BilingualText
                en="Are your creations also looking for a stage?"
                hi="क्या आपकी रचनाएँ भी एक मंच की तलाश में हैं?"
              />
            </h2>

            <p className="mt-4 font-sans text-base sm:text-lg text-[#fff7ed]/90">
              <BilingualText
                en="Join RSUNKAHI Literature Club and let your words reach new audiences."
                hi="RSUNKAHI लिटरेचर क्लब से जुड़ें और अपने शब्दों को नए पाठकों व श्रोताओं तक पहुँचाएँ।"
              />
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-[#0b2916] font-sans font-bold text-base shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <BilingualText
                    en="Join WhatsApp Group"
                    hi="व्हाट्सएप ग्रुप से जुड़ें"
                  />
                </a>
              ) : (
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-[#0b2916] font-sans font-bold text-base shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <BilingualText
                    en="Join WhatsApp Group / Contact Us"
                    hi="व्हाट्सएप ग्रुप से जुड़ें / संपर्क करें"
                  />
                </Link>
              )}

              {formUrl && (
                <a
                  href={formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#b45309] hover:to-[#92400e] text-white font-sans font-bold text-base shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <BilingualText
                    en="Online Registration Form"
                    hi="ऑनलाइन पंजीकरण फ़ॉर्म"
                  />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ─── HIDDEN DETAILS MODAL FOR OFFERINGS ─── */}
      <AnimatePresence>
        {selectedOffering && selectedOfferingIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOfferingIdx(null)}
            className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="offering-modal-title"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] rounded-2xl overflow-hidden bg-[#fcf8ef] dark:bg-[#211a13] border border-[#c5a059]/40 shadow-2xl flex flex-col"
            >
              {/* Modal Header */}
              {(() => {
                const Icon = OFFERING_ICONS[selectedOffering.id]
                return (
                  <div
                    className={`relative bg-gradient-to-br ${selectedOffering.gradient} p-6 sm:p-7 text-white flex-shrink-0`}
                  >
                    <div className="absolute -right-6 -bottom-6 opacity-15 pointer-events-none">
                      <Icon className="w-36 h-36 text-amber-200" />
                    </div>
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase bg-black/35 text-amber-200 border border-amber-300/25 mb-3">
                          <BilingualText {...selectedOffering.badge} />
                        </span>
                        <h3
                          id="offering-modal-title"
                          className="text-2xl sm:text-3xl font-serif font-bold text-amber-50 leading-snug"
                        >
                          <BilingualText {...selectedOffering.title} />
                        </h3>
                        <p className="mt-1.5 font-sans text-sm sm:text-base text-amber-100/90">
                          <BilingualText {...selectedOffering.summary} />
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedOfferingIdx(null)}
                        className="p-2 rounded-full bg-black/30 hover:bg-black/50 text-amber-100 transition-colors flex-shrink-0 cursor-pointer"
                        aria-label="Close details"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )
              })()}

              {/* Modal Scrollable Body */}
              <div className="p-6 sm:p-7 overflow-y-auto space-y-5 font-sans text-[#3c2a1e] dark:text-[#e6dfcd]">
                {selectedOffering.introParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base leading-relaxed text-[#3c2a1e]/90 dark:text-[#e6dfcd]/90"
                  >
                    <BilingualText {...para} />
                  </p>
                ))}

                {/* Highlights Bullet List */}
                <div className="rounded-xl bg-[#ebdcb9]/35 dark:bg-[#2c2317] border border-[#c5a059]/25 p-5">
                  <h4 className="text-base sm:text-lg font-serif font-bold text-[#3c2a1e] dark:text-amber-200 mb-3">
                    <BilingualText {...selectedOffering.highlightsHeading} />
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedOffering.highlights.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base">
                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#b45309] dark:text-amber-400 flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed text-[#3c2a1e]/90 dark:text-[#e6dfcd]/90">
                          <BilingualText {...bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Secondary Heading & Body (e.g., How to participate / How it works) */}
                {selectedOffering.secondaryHeading && selectedOffering.secondaryParagraphs && (
                  <div className="space-y-2">
                    <h4 className="text-base sm:text-lg font-serif font-bold text-[#3c2a1e] dark:text-amber-200">
                      <BilingualText {...selectedOffering.secondaryHeading} />
                    </h4>
                    {selectedOffering.secondaryParagraphs.map((para, i) => (
                      <p
                        key={i}
                        className="text-sm sm:text-base leading-relaxed text-[#3c2a1e]/85 dark:text-[#e6dfcd]/85"
                      >
                        <BilingualText {...para} />
                      </p>
                    ))}
                  </div>
                )}

                {/* Closing Paragraphs */}
                {selectedOffering.closingParagraphs &&
                  selectedOffering.closingParagraphs.map((para, i) => (
                    <p
                      key={i}
                      className={`text-sm sm:text-base leading-relaxed ${
                        i === selectedOffering.closingParagraphs!.length - 1
                          ? "font-semibold text-[#8c5a2b] dark:text-amber-300"
                          : "text-[#3c2a1e]/85 dark:text-[#e6dfcd]/85"
                      }`}
                    >
                      <BilingualText {...para} />
                    </p>
                  ))}

                {/* Editorial Note */}
                {selectedOffering.note && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-[#3c2a1e]/5 dark:bg-amber-500/10 border border-[#3c2a1e]/15 dark:border-amber-400/20 p-3.5 text-xs sm:text-sm text-[#3c2a1e]/80 dark:text-amber-100/85">
                    <Info className="w-4 h-4 text-[#b45309] dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <BilingualText {...selectedOffering.note} />
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer Navigation */}
              <div className="px-5 py-4 border-t border-[#3c2a1e]/15 dark:border-[#e6dfcd]/15 bg-[#f4ead8]/70 dark:bg-[#19130c] flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedOfferingIdx(
                        (selectedOfferingIdx - 1 + CLUB_OFFERINGS.length) %
                          CLUB_OFFERINGS.length
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#3c2a1e]/20 dark:border-[#e6dfcd]/20 text-xs sm:text-sm font-sans font-semibold text-[#3c2a1e] dark:text-[#e6dfcd] hover:bg-[#3c2a1e]/10 dark:hover:bg-[#e6dfcd]/10 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <BilingualText en="Prev" hi="पिछला" />
                  </button>
                  <span className="text-xs font-sans font-medium text-[#3c2a1e]/65 dark:text-[#e6dfcd]/65 px-1">
                    {selectedOfferingIdx + 1} / {CLUB_OFFERINGS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedOfferingIdx(
                        (selectedOfferingIdx + 1) % CLUB_OFFERINGS.length
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#3c2a1e]/20 dark:border-[#e6dfcd]/20 text-xs sm:text-sm font-sans font-semibold text-[#3c2a1e] dark:text-[#e6dfcd] hover:bg-[#3c2a1e]/10 dark:hover:bg-[#e6dfcd]/10 transition-colors cursor-pointer"
                  >
                    <BilingualText en="Next" hi="अगला" />
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {selectedOffering.pageHref && selectedOffering.pageLabel && (
                    <Link
                      href={selectedOffering.pageHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#b45309] hover:to-[#92400e] text-white font-sans text-xs sm:text-sm font-bold shadow transition-all"
                    >
                      <BilingualText {...selectedOffering.pageLabel} />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedOfferingIdx(null)}
                    className="px-4 py-2 rounded-full bg-[#3c2a1e] dark:bg-[#d4af37] text-[#f4e8d4] dark:text-[#1f1a14] font-sans text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <BilingualText en="Close" hi="बंद करें" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── INLINE VIDEO MODAL FOR CREATOR PERFORMANCES ─── */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl overflow-hidden bg-[#1f1a14] border border-amber-500/30 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-amber-500/20 text-amber-100">
                <h4 id="video-modal-title" className="font-serif font-bold text-lg">
                  {activeVideo.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close video"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative w-full aspect-video bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
