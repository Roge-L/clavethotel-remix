import type { SaleContent } from "./types";

export const en: SaleContent = {
  languageName: "English",
  htmlLang: "en-CA",
  ogLocale: "en_CA",
  ogImage: "/sale/og-en.jpg",
  ogImageAlt:
    "For sale: bar, motel and liquor store in Clavet, Saskatchewan. $248,000 CAD.",
  shareCard: "/sale/share-en.jpg",
  qrCode: "/sale/qr-en.svg",

  title: "For Sale: Bar, Motel and Liquor Store near Saskatoon, $248,000",
  description:
    "One business with three revenue streams. About $2M in annual sales. About 15 minutes from Saskatoon. Vendor financing available to qualified buyers.",
  forSale: "For sale",
  cta: "Request the full information package",

  hero: {
    heading: "Own a bar, a motel and a liquor store",
    intro:
      "One business with three revenue streams. About $2M in annual sales. Recently renovated. About 15 minutes from Saskatoon.",
    photoAlt: "Clavet Motor Inn from the road at sunset",
  },
  price: {
    label: "Asking price",
    amount: "$248,000 CAD",
    financing: "Vendor financing available to qualified buyers",
  },

  numbers: {
    heading: "The numbers",
    items: [
      { value: "About $2M", label: "in annual sales" },
      {
        value: "About $170K",
        label: "a year in owner earnings, before rent",
      },
      {
        value: "Over $110K",
        label: "a year to an owner-operator, after rent",
      },
    ],
    disclaimer:
      "Figures are approximate. Qualified buyers receive full financials after they sign an NDA (a confidentiality agreement).",
  },
  streams: {
    heading: "Three ways to earn, one place",
    intro: "You buy all three together.",
    items: [
      {
        id: "bar",
        name: "Bar",
        detail:
          "A large bar with a dance floor, VLTs, a pool table, arcade games and a patio.",
      },
      { id: "motel", name: "Motel", detail: "10+ rooms. Full service." },
      {
        id: "liquor",
        name: "Liquor store",
        detail: "Built about 2 years ago.",
      },
    ],
    photoAlts: {
      bar: "The pool table in the bar",
      motel: "A motel room with a new bed and furniture",
      liquor: "The liquor store",
    },
  },
  deal: {
    heading: "You buy the business. You lease the building.",
    intro: "The land and building are not for sale.",
    terms: [
      { label: "Asking price", value: "$248,000 CAD" },
      {
        label: "Financing",
        value: "Vendor take-back financing, for qualified buyers",
      },
      { label: "Rent", value: "$5,000 a month" },
      { label: "Lease", value: "5 years" },
      {
        label: "Renewal",
        value:
          "At market rent, set by an independent appraiser. Any increase is capped at 15%.",
      },
    ],
  },
  upgrades: {
    heading: "Recent upgrades",
    items: [
      "Liquor store built about 2 years ago",
      "All-new flooring throughout the bar",
      "New beds and furniture in the motel rooms",
      "Ongoing upgrades to the bar washrooms",
      "Ongoing upgrades to the utilities over the last few years",
    ],
    photoAlt: "The new flooring in the bar",
  },
  location: {
    heading: "Where it is",
    detail:
      "Clavet, Saskatchewan. On Highway 16, about 15 minutes east of Saskatoon.",
  },
  buyers: {
    heading: "Is this for you?",
    items: [
      {
        name: "You want your own business",
        detail:
          "You live in Canada. You have savings. You are ready to work for yourself and change how you live.",
      },
      {
        name: "You already run one",
        detail:
          "You have a bar, a motel or another hospitality business, and you want another location.",
      },
    ],
  },
  steps: {
    heading: "How it works",
    items: [
      "Send us the form below.",
      "Sign an NDA, so private numbers stay private.",
      "Qualified buyers receive the full financials.",
    ],
  },

  form: {
    heading: "Request the full information package",
    intro: "Tell us a little about you. It takes about 2 minutes.",
    labels: {
      name: "Your name",
      email: "Email",
      phone: "Phone",
      location: "Where do you live?",
      residency: "Are you a Canadian citizen or permanent resident (PR)?",
      funds: "How much money do you have available to invest?",
      experience: "Do you have hospitality or bar experience?",
      experienceNote: "Tell us a little about it",
      timeline: "When do you want to buy?",
      nda: "Confidentiality agreement (NDA)",
    },
    locationHint: "City and province",
    hospitalityNote: "For example: 3 years as a bar manager",
    yes: "Yes",
    no: "No",
    choose: "Choose one",
    optional: "optional",
    funds: {
      under_50k: "Less than $50,000",
      "50k_100k": "$50,000 to $100,000",
      "100k_150k": "$100,000 to $150,000",
      "150k_250k": "$150,000 to $250,000",
      over_250k: "More than $250,000",
    },
    timeline: {
      now: "As soon as possible",
      "3_months": "In the next 3 months",
      "6_months": "In 3 to 6 months",
      "12_months": "In 6 to 12 months",
      looking: "I am only looking for now",
    },
    nda: "I agree to sign an NDA before I receive any financial information.",
    privacy: "We only use your details to talk with you about this sale.",
    submit: "Send my request",
    sending: "Sending…",
    fixErrors: "Please check the fields marked in red.",
    sendFailed: "We could not send your request. Please try again, or email",
    errors: {
      required: "Please fill this in.",
      email: "Please enter a valid email address.",
      phone: "Please enter a valid phone number.",
      choose: "Please choose one.",
      nda: "Please tick this box to continue.",
      tooLong: "This is too long. Please make it shorter.",
    },
  },
  thanks: {
    title: "Request received",
    heading: "Thank you. We have your request.",
    body: "We will contact you about the next step, which is signing the NDA.",
    back: "Back to the sale page",
  },
  share: {
    label: "Share this page",
    copied: "Link copied",
    picture: "Get a picture to post",
  },
  teaser: {
    link: "One-page summary to print",
    title: "One-page summary: bar, motel and liquor store for sale",
    print: "Print or save as PDF",
    back: "Back to the sale page",
    scan: "Scan to request the full information package",
  },
  stay: "The motel is open as usual. Book a room",
};
