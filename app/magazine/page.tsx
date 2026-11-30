import type { Metadata } from "next"
import MagazineClient from "@/components/magazine-client"

export const metadata: Metadata = {
  title: "RSUNKAHI Quarterly Magazine | Coming Soon",
  description:
    "RSUNKAHI Quarterly Magazine — समकालीन रचनाकारों की चयनित रचनाओं की त्रैमासिक पत्रिका। Coming Soon.",
}

export default function QuarterlyMagazineComingSoonPage() {
  return <MagazineClient />
}
