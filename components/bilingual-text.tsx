"use client"

import { useLanguage } from "@/lib/language-context"
import { TranslatedText } from "@/components/translated-text"
import type { LocalizedString } from "@/lib/literature-club-data"

interface BilingualTextProps extends LocalizedString {
  className?: string
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "div"
}

export function BilingualText({
  en,
  hi,
  className = "",
  as: Component = "span",
}: BilingualTextProps) {
  const { currentLanguage } = useLanguage()

  if (currentLanguage.code === "hi") {
    return <Component className={className}>{hi}</Component>
  }

  if (currentLanguage.code === "en") {
    return <Component className={className}>{en}</Component>
  }

  return (
    <TranslatedText as={Component} className={className}>
      {en}
    </TranslatedText>
  )
}
