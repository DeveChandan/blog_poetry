export interface LocalizedString {
  en: string
  hi: string
}

export type OfferingId =
  | "monthly-stage"
  | "youtube-podcast"
  | "publishing"
  | "community"
  | "quarterly-magazine"

export interface ClubOfferingData {
  id: OfferingId
  badge: LocalizedString
  title: LocalizedString
  summary: LocalizedString
  gradient: string
  accent: string
  introParagraphs: LocalizedString[]
  highlightsHeading: LocalizedString
  highlights: LocalizedString[]
  secondaryHeading?: LocalizedString
  secondaryParagraphs?: LocalizedString[]
  closingParagraphs?: LocalizedString[]
  note?: LocalizedString
  pageHref?: string
  pageLabel?: LocalizedString
}

/**
 * Current registration drive. `formUrl` is the default Google Form; the
 * "Online Registration Form" URL in admin settings overrides it. The QR image
 * encodes `formUrl` only, so it is hidden when a different URL is in use.
 */
export const CLUB_REGISTRATION = {
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSdL9hMZBcnK3Z0FhBqXRTxPj69TafiEgPSbaeuq0sm39_KNKw/viewform",
  qrImage: "/literature-club-register-qr.svg",
  cohortYear: 2027,
  /** Last day to register (end of day, IST). */
  deadline: "2026-12-15T23:59:59+05:30",
  deadlineLabel: { en: "15 December 2026", hi: "15 दिसंबर 2026" } as LocalizedString,
}

export const CLUB_OFFERINGS: ClubOfferingData[] = [
  {
    id: "monthly-stage",
    badge: {
      en: "6 Creators / Month",
      hi: "प्रति माह 6 रचनाकार",
    },
    title: {
      en: "Monthly Literary Stage",
      hi: "मासिक साहित्यिक मंच",
    },
    summary: {
      en: "Six selected creators get a platform every month.",
      hi: "हर महीने छह चयनित रचनाकारों को अपनी प्रस्तुति के लिए मंच मिलता है।",
    },
    gradient: "from-[#3a1d10] via-[#5a2c16] to-[#231008]",
    accent: "text-amber-300",
    introParagraphs: [
      {
        en: "A monthly gathering where poets, shayars, writers and storytellers come together to share their work, express their creativity and connect with fellow literature lovers.",
        hi: "एक मासिक साहित्यिक संगम, जहाँ कवि, शायर, लेखक और कहानीकार अपनी रचनाएँ साझा करने, अपनी रचनात्मकता व्यक्त करने और अन्य साहित्य प्रेमियों से जुड़ने के लिए एक साथ आते हैं।",
      },
    ],
    highlightsHeading: {
      en: "What you can look forward to",
      hi: "आप किस बात की उम्मीद कर सकते हैं",
    },
    highlights: [
      {
        en: "An opportunity to perform your original literary work.",
        hi: "अपनी मौलिक साहित्यिक रचना प्रस्तुत करने का अवसर।",
      },
      {
        en: "A welcoming stage for poetry, ghazals, stories and spoken word.",
        hi: "कविता, ग़ज़ल, कहानी और स्पोकन वर्ड के लिए एक आत्मीय और स्वागतपूर्ण मंच।",
      },
      {
        en: "Interaction with fellow creators and literature enthusiasts.",
        hi: "सहयोगी रचनाकारों और साहित्य प्रेमियों के साथ संवाद व परिचय।",
      },
      {
        en: "A chance to become part of the RSUNKAHI creative community.",
        hi: "RSUNKAHI रचनात्मक समुदाय का हिस्सा बनने का अवसर।",
      },
    ],
    secondaryHeading: {
      en: "How to participate",
      hi: "भाग कैसे लें",
    },
    secondaryParagraphs: [
      {
        en: "Each month, six creators will be selected through our registration and selection process. Selected participants will receive details about the upcoming literary gathering.",
        hi: "प्रत्येक माह हमारी पंजीकरण और चयन प्रक्रिया के माध्यम से छह रचनाकारों का चयन किया जाएगा। चयनित प्रतिभागियों को आगामी साहित्यिक संगम का विवरण भेजा जाएगा।",
      },
    ],
  },
  {
    id: "youtube-podcast",
    badge: {
      en: "Digital Productions",
      hi: "डिजिटल प्रस्तुतियाँ",
    },
    title: {
      en: "YouTube & Podcast",
      hi: "यूट्यूब और पॉडकास्ट",
    },
    summary: {
      en: "Opportunities to be featured in digital productions.",
      hi: "डिजिटल प्रस्तुतियों में शामिल होने के अवसर।",
    },
    gradient: "from-[#1e293b] via-[#334155] to-[#0f172a]",
    accent: "text-amber-300",
    introParagraphs: [
      {
        en: "Every creator has a story worth sharing. RSUNKAHI provides opportunities for selected poets, writers, shayars and storytellers to bring their creative voices to a wider audience through digital platforms.",
        hi: "हर रचनाकार के पास साझा करने योग्य एक कहानी होती है। RSUNKAHI चयनित कवियों, लेखकों, शायरों और कहानीकारों को डिजिटल प्लेटफ़ॉर्म के माध्यम से अपनी रचनात्मक आवाज़ को व्यापक दर्शकों तक पहुँचाने का अवसर प्रदान करता है।",
      },
    ],
    highlightsHeading: {
      en: "Your voice deserves to be heard",
      hi: "आपकी आवाज़ सुनी जानी चाहिए",
    },
    highlights: [
      {
        en: "Perform your original poetry, ghazals or stories on the RSUNKAHI YouTube channel.",
        hi: "RSUNKAHI यूट्यूब चैनल पर अपनी मौलिक कविताएँ, ग़ज़लें या कहानियाँ प्रस्तुत करें।",
      },
      {
        en: "Share your creative journey and inspirations through podcast conversations.",
        hi: "पॉडकास्ट संवादों के माध्यम से अपनी रचनात्मक यात्रा और प्रेरणाएँ साझा करें।",
      },
      {
        en: "Participate in literary discussions and special creator features.",
        hi: "साहित्यिक चर्चाओं और विशेष रचनाकार फ़ीचर में भाग लें।",
      },
      {
        en: "Connect with literature lovers beyond the monthly gathering.",
        hi: "मासिक संगम से परे भी साहित्य प्रेमियों से जुड़ें।",
      },
    ],
    closingParagraphs: [
      {
        en: "Selected creators may be invited for digital features based on the content, theme and format of each production.",
        hi: "प्रत्येक प्रस्तुति की विषय-वस्तु, थीम और प्रारूप के आधार पर चयनित रचनाकारों को डिजिटल फ़ीचर के लिए आमंत्रित किया जा सकता है।",
      },
    ],
    note: {
      en: "Note: All opportunities are subject to editorial selection, production schedules and availability.",
      hi: "नोट: सभी अवसर संपादकीय चयन, प्रोडक्शन शेड्यूल और उपलब्धता के अधीन हैं।",
    },
  },
  {
    id: "publishing",
    badge: {
      en: "Anthologies & Books",
      hi: "संकलन एवं पुस्तकें",
    },
    title: {
      en: "Publishing Opportunities",
      hi: "प्रकाशन के अवसर",
    },
    summary: {
      en: "Selected creations may find a place in published books.",
      hi: "चयनित रचनाओं को प्रकाशित पुस्तकों में स्थान मिल सकता है।",
    },
    gradient: "from-[#4a2e16] via-[#6e4723] to-[#2b1a0c]",
    accent: "text-amber-200",
    introParagraphs: [
      {
        en: "From a few heartfelt lines to a compelling story, every literary creation has the potential to reach new readers.",
        hi: "दिल से निकली कुछ पंक्तियों से लेकर एक प्रभावशाली कहानी तक, हर साहित्यिक रचना में नए पाठकों तक पहुँचने की क्षमता होती है।",
      },
      {
        en: "RSUNKAHI aims to provide selected creators with opportunities to contribute their original work to literary anthologies and books.",
        hi: "RSUNKAHI का उद्देश्य चयनित रचनाकारों को साहित्यिक संकलनों और पुस्तकों में अपनी मौलिक रचनाओं का योगदान देने के अवसर प्रदान करना है।",
      },
    ],
    highlightsHeading: {
      en: "Share your work with the world",
      hi: "अपनी रचना दुनिया के साथ साझा करें",
    },
    highlights: [
      {
        en: "Submit original poetry, ghazals, short stories and other literary creations.",
        hi: "मौलिक कविताएँ, ग़ज़लें, लघुकथाएँ और अन्य साहित्यिक रचनाएँ भेजें।",
      },
      {
        en: "Get considered for inclusion in RSUNKAHI anthologies and special book projects.",
        hi: "RSUNKAHI संकलनों और विशेष पुस्तक परियोजनाओं में शामिल होने के लिए विचारित हों।",
      },
      {
        en: "Become part of collaborative literary publications.",
        hi: "सहयोगात्मक साहित्यिक प्रकाशनों का हिस्सा बनें।",
      },
      {
        en: "Give your work an opportunity to reach a wider readership.",
        hi: "अपनी रचना को व्यापक पाठक वर्ग तक पहुँचने का अवसर दें।",
      },
    ],
    secondaryHeading: {
      en: "How it works",
      hi: "यह कैसे काम करता है",
    },
    secondaryParagraphs: [
      {
        en: "Submissions will be invited for specific publishing projects. Selected works will be reviewed and shortlisted according to the project's editorial guidelines.",
        hi: "विशिष्ट प्रकाशन परियोजनाओं के लिए रचनाएँ आमंत्रित की जाएँगी। चयनित रचनाओं की समीक्षा परियोजना के संपादकीय दिशानिर्देशों के अनुसार की जाएगी और उन्हें शॉर्टलिस्ट किया जाएगा।",
      },
    ],
    note: {
      en: "Note: Selection does not guarantee publication. Submission guidelines, rights and publishing terms will be communicated for each project.",
      hi: "नोट: चयन होने से प्रकाशन की गारंटी नहीं होती। प्रत्येक परियोजना के लिए सबमिशन दिशानिर्देश, अधिकार और प्रकाशन शर्तें साझा की जाएँगी।",
    },
  },
  {
    id: "community",
    badge: {
      en: "Poets & Writers",
      hi: "कवि एवं लेखक",
    },
    title: {
      en: "Literary Community",
      hi: "साहित्यिक समुदाय",
    },
    summary: {
      en: "Connect with fellow creators and literature enthusiasts.",
      hi: "साथी रचनाकारों और साहित्य प्रेमियों से जुड़ें।",
    },
    gradient: "from-[#2d3a27] via-[#3e5235] to-[#1b2417]",
    accent: "text-amber-200",
    introParagraphs: [
      {
        en: "RSUNKAHI Literature Club is more than a platform to perform. It is a community where literary voices meet, creative ideas grow and meaningful connections are formed through the love of literature.",
        hi: "RSUNKAHI लिटरेचर क्लब केवल मंच पर प्रस्तुति देने का स्थान नहीं है। यह एक ऐसा समुदाय है जहाँ साहित्यिक आवाज़ें मिलती हैं, रचनात्मक विचार पनपते हैं और साहित्य के प्रेम के माध्यम से सार्थक संबंध बनते हैं।",
      },
    ],
    highlightsHeading: {
      en: "A community that grows with you",
      hi: "एक समुदाय जो आपके साथ बढ़ता है",
    },
    highlights: [
      {
        en: "Connect with poets, writers, shayars and storytellers.",
        hi: "कवियों, लेखकों, शायरों और कहानीकारों से जुड़ें।",
      },
      {
        en: "Discover new voices, perspectives and literary styles.",
        hi: "नई आवाज़ों, दृष्टिकोणों और साहित्यिक शैलियों को जानें।",
      },
      {
        en: "Exchange ideas, experiences and creative inspiration.",
        hi: "विचार, अनुभव और रचनात्मक प्रेरणा साझा करें।",
      },
      {
        en: "Participate in literary gatherings and community initiatives.",
        hi: "साहित्यिक आयोजनों और सामुदायिक पहलों में भाग लें।",
      },
      {
        en: "Be part of a growing network of literature enthusiasts.",
        hi: "साहित्य प्रेमियों के एक बढ़ते हुए नेटवर्क का हिस्सा बनें।",
      },
    ],
    closingParagraphs: [
      {
        en: "Whether you are an established writer or just beginning your literary journey, there is a place for you in our community.",
        hi: "चाहे आप एक स्थापित लेखक हों या अपनी साहित्यिक यात्रा की अभी शुरुआत कर रहे हों, हमारे समुदाय में आपके लिए जगह है।",
      },
      {
        en: "Come for the literature. Stay for the connections.",
        hi: "साहित्य के लिए आइए। आत्मीय जुड़ाव के लिए रुकिए।",
      },
    ],
  },
  {
    id: "quarterly-magazine",
    badge: {
      en: "Quarterly Magazine • Coming Soon",
      hi: "त्रैमासिक पत्रिका • शीघ्र आ रहा है",
    },
    title: {
      en: "RSUNKAHI Quarterly Magazine",
      hi: "RSUNKAHI त्रैमासिक पत्रिका",
    },
    summary: {
      en: "Selected creations featured in RSUNKAHI Quarterly Magazine.",
      hi: "चयनित रचनाओं को RSUNKAHI त्रैमासिक पत्रिका में प्रकाशित किया जाएगा।",
    },
    gradient: "from-[#6b4226] via-[#8c5832] to-[#3c2414]",
    accent: "text-amber-100",
    introParagraphs: [
      {
        en: "A literary magazine celebrating the power of words, the beauty of imagination and the voices of emerging and established creators.",
        hi: "शब्दों की शक्ति, कल्पना की सुंदरता तथा उभरते और स्थापित रचनाकारों की आवाज़ का उत्सव मनाने वाली एक साहित्यिक पत्रिका।",
      },
      {
        en: "Published quarterly, the magazine will bring together selected literary creations and perspectives from the RSUNKAHI community.",
        hi: "त्रैमासिक रूप से प्रकाशित होने वाली यह पत्रिका RSUNKAHI समुदाय की चयनित साहित्यिक रचनाओं और विचारों को एक मंच पर लाएगी।",
      },
    ],
    highlightsHeading: {
      en: "What you can discover",
      hi: "आप क्या खोज सकते हैं",
    },
    highlights: [
      {
        en: "Original Hindi and Urdu poetry, ghazals and nazms.",
        hi: "मौलिक हिंदी और उर्दू कविताएँ, ग़ज़लें और नज़्में।",
      },
      {
        en: "Short stories, literary essays and creative writing.",
        hi: "लघुकथाएँ, साहित्यिक निबंध और रचनात्मक लेखन।",
      },
      {
        en: "Creator profiles and conversations with literary voices.",
        hi: "रचनाकार परिचय और साहित्यिक आवाज़ों के साथ संवाद।",
      },
      {
        en: "Special literary themes, reflections and community contributions.",
        hi: "विशेष साहित्यिक विषय, विचार और सामुदायिक योगदान।",
      },
    ],
    secondaryHeading: {
      en: "An opportunity to be published",
      hi: "प्रकाशित होने का अवसर",
    },
    secondaryParagraphs: [
      {
        en: "Creators will be invited to submit their original work for consideration in upcoming editions. Selected contributions will be featured in the magazine, subject to editorial review and publication guidelines.",
        hi: "आगामी अंकों में विचार के लिए रचनाकारों को अपनी मौलिक कृतियाँ भेजने हेतु आमंत्रित किया जाएगा। चयनित रचनाएँ संपादकीय समीक्षा और प्रकाशन दिशानिर्देशों के अधीन पत्रिका में प्रकाशित की जाएँगी।",
      },
    ],
    closingParagraphs: [
      {
        en: "The first edition is coming soon. Submission announcements and publication details will be shared on the RSUNKAHI website and social media channels.",
        hi: "पहला अंक शीघ्र आ रहा है। सबमिशन की घोषणाएँ और प्रकाशन विवरण RSUNKAHI वेबसाइट और सोशल मीडिया चैनलों पर साझा किए जाएँगे।",
      },
    ],
    pageHref: "/magazine",
    pageLabel: {
      en: "Explore Magazine Page",
      hi: "पत्रिका पृष्ठ देखें",
    },
  },
]
