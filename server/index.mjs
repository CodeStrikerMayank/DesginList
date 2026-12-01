#!/usr/bin/env node

// server/src/index.ts
import { serveStdio, StdioServerTransport } from "@modelcontextprotocol/server/stdio";

// data/generated/catalog.json
var catalog_default = [
  {
    best_for: "Premium products, portfolios, studios, single-product launches",
    family: "Clean & Structured",
    file: "styles/01-minimalism.json",
    id: "01",
    name: "Minimalism",
    palette: [
      "#FAFAF8",
      "#111111",
      "#8A8A85",
      "#E6E4DF",
      "#C9A27E"
    ],
    slug: "minimalism",
    tagline: "Say more with less.",
    typefaces: [
      "Inter",
      "Helvetica Now",
      "Neue Montreal"
    ]
  },
  {
    best_for: "Agencies, conferences, architecture, data-heavy sites",
    family: "Clean & Structured",
    file: "styles/02-swiss-design.json",
    id: "02",
    name: "Swiss Design",
    palette: [
      "#FFFFFF",
      "#111111",
      "#E30613",
      "#F2F2F2",
      "#9B9B9B"
    ],
    slug: "swiss-design",
    tagline: "The grid is the hero.",
    typefaces: [
      "Helvetica Neue",
      "Inter",
      "Neue Haas Grotesk"
    ]
  },
  {
    best_for: "SaaS feature sections, product launches, portfolios, dashboards",
    family: "Clean & Structured",
    file: "styles/03-bento-grid.json",
    id: "03",
    name: "Bento Grid",
    palette: [
      "#0B0B0F",
      "#17171D",
      "#7C5CFF",
      "#3DDC97",
      "#F5F5F7"
    ],
    slug: "bento-grid",
    tagline: "Everything in its box.",
    typefaces: [
      "SF Pro",
      "Inter",
      "Geist"
    ]
  },
  {
    best_for: "Blogs, publications, long-form stories, brand journals",
    family: "Clean & Structured",
    file: "styles/04-editorial-design.json",
    id: "04",
    name: "Editorial Design",
    palette: [
      "#F4EFE6",
      "#1A1A1A",
      "#B23A2B",
      "#D9D0C1",
      "#6B6358"
    ],
    slug: "editorial-design",
    tagline: "Read it like a magazine.",
    typefaces: [
      "Playfair Display",
      "GT Super",
      "Canela",
      "Inter"
    ]
  },
  {
    best_for: "Fashion, jewellery, hotels, perfume, fine dining",
    family: "Clean & Structured",
    file: "styles/05-luxury-typography.json",
    id: "05",
    name: "Luxury Typography",
    palette: [
      "#0E0D0B",
      "#F3EDE2",
      "#C6A15B",
      "#2A2723",
      "#8C8475"
    ],
    slug: "luxury-typography",
    tagline: "Type that whispers money.",
    typefaces: [
      "Cormorant Garamond",
      "Didot",
      "Bodoni Moda",
      "a fine sans"
    ]
  },
  {
    best_for: "Creative studios, museums, education, posters & events",
    family: "Clean & Structured",
    file: "styles/06-bauhaus.json",
    id: "06",
    name: "Bauhaus",
    palette: [
      "#F2EBDD",
      "#D7263D",
      "#F4B400",
      "#1E4CA1",
      "#111111"
    ],
    slug: "bauhaus",
    tagline: "Circle, square, triangle.",
    typefaces: [
      "Futura",
      "Josefin Sans",
      "Archivo Black"
    ]
  },
  {
    best_for: "Smart-home controls, music players, calculators, widgets",
    family: "Soft & Tactile",
    file: "styles/07-neumorphism.json",
    id: "07",
    name: "Neumorphism",
    palette: [
      "#E0E5EC",
      "#A3B1C6",
      "#FFFFFF",
      "#4D5B7C",
      "#6C63FF"
    ],
    slug: "neumorphism",
    tagline: "Soft plastic, pressed into the page.",
    typefaces: [
      "Nunito",
      "Poppins",
      "Manrope"
    ]
  },
  {
    best_for: "Fintech cards, music & weather apps, dashboards, OS-style UIs",
    family: "Soft & Tactile",
    file: "styles/08-glassmorphism.json",
    id: "08",
    name: "Glassmorphism",
    palette: [
      "#1B1640",
      "#FF5ACD",
      "#5B8CFF",
      "#FFFFFF",
      "#FFFFFF"
    ],
    slug: "glassmorphism",
    tagline: "Frosted glass over colour.",
    typefaces: [
      "SF Pro",
      "Inter",
      "Plus Jakarta Sans"
    ]
  },
  {
    best_for: "Kids & education, habit trackers, playful fintech, onboarding",
    family: "Soft & Tactile",
    file: "styles/09-claymorphism.json",
    id: "09",
    name: "Claymorphism",
    palette: [
      "#EFE7FF",
      "#FF8FB1",
      "#7CC6FE",
      "#FFD36E",
      "#3B2A63"
    ],
    slug: "claymorphism",
    tagline: "Puffy, squishy, friendly 3D.",
    typefaces: [
      "Fredoka",
      "Baloo 2",
      "Nunito"
    ]
  },
  {
    best_for: "Audio/music tools, camera apps, retro-tech products, games",
    family: "Soft & Tactile",
    file: "styles/10-skeuomorphism.json",
    id: "10",
    name: "Skeuomorphism",
    palette: [
      "#2B2B2E",
      "#C9CCD1",
      "#6E4B2A",
      "#F2D16B",
      "#E04A3A"
    ],
    slug: "skeuomorphism",
    tagline: "Make it look real.",
    typefaces: [
      "SF Pro",
      "Helvetica Neue",
      "Lucida Grande"
    ]
  },
  {
    best_for: "Wellness, meditation, skincare, spiritual & beauty brands",
    family: "Soft & Tactile",
    file: "styles/11-ethereal.json",
    id: "11",
    name: "Ethereal",
    palette: [
      "#F7F3FF",
      "#D9C8FF",
      "#FFD9E8",
      "#CDEBFF",
      "#5E5873"
    ],
    slug: "ethereal",
    tagline: "Light, mist and quiet glow.",
    typefaces: [
      "Cormorant",
      "Fraunces Light",
      "Inter Light"
    ]
  },
  {
    best_for: "AI products, SaaS launches, crypto, developer tools",
    family: "Soft & Tactile",
    file: "styles/12-aurora-gradient.json",
    id: "12",
    name: "Aurora Gradient",
    palette: [
      "#07070C",
      "#6A5BFF",
      "#00D1B2",
      "#FF4FD8",
      "#F2F2F7"
    ],
    slug: "aurora-gradient",
    tagline: "Living colour mesh.",
    typefaces: [
      "Geist",
      "Inter",
      "Satoshi"
    ]
  },
  {
    best_for: "Startups, indie tools, creator brands, Gen-Z products",
    family: "Bold & Expressive",
    file: "styles/13-neo-brutalism.json",
    id: "13",
    name: "Neo-Brutalism",
    palette: [
      "#FFE94A",
      "#FF6B9E",
      "#4D7CFE",
      "#00C48C",
      "#111111"
    ],
    slug: "neo-brutalism",
    tagline: "Loud, raw, unapologetic.",
    typefaces: [
      "Archivo Black",
      "Space Grotesk",
      "Lexend Mega"
    ]
  },
  {
    best_for: "Fashion drops, festivals, music, creative agencies, youth brands",
    family: "Bold & Expressive",
    file: "styles/14-maximalism.json",
    id: "14",
    name: "Maximalism",
    palette: [
      "#FF3D7F",
      "#FFD400",
      "#2B59FF",
      "#00B37E",
      "#FF7A00"
    ],
    slug: "maximalism",
    tagline: "More is more.",
    typefaces: [
      "Abril Fatface",
      "Monoton",
      "Space Grotesk (mix!)"
    ]
  },
  {
    best_for: "Kids brands, snacks & drinks, creative events, social apps",
    family: "Bold & Expressive",
    file: "styles/15-memphis.json",
    id: "15",
    name: "Memphis",
    palette: [
      "#FFF4E0",
      "#FF6F91",
      "#3EC1D3",
      "#FFC93C",
      "#7A5CFA"
    ],
    slug: "memphis",
    tagline: "80s confetti geometry.",
    typefaces: [
      "Fredoka",
      "Righteous",
      "Poppins Black"
    ]
  },
  {
    best_for: "Travel blogs, personal portfolios, community & lifestyle brands",
    family: "Bold & Expressive",
    file: "styles/16-scrapbook.json",
    id: "16",
    name: "Scrapbook",
    palette: [
      "#E9DCC4",
      "#FFFDF6",
      "#F2A7A0",
      "#9CC9B5",
      "#2E2A26"
    ],
    slug: "scrapbook",
    tagline: "Cut, tape, stick, scribble.",
    typefaces: [
      "Caveat",
      "Permanent Marker",
      "Special Elite"
    ]
  },
  {
    best_for: "Design tools, whiteboard apps, agencies, tutorials, pitch pages",
    family: "Bold & Expressive",
    file: "styles/17-conceptual-sketch.json",
    id: "17",
    name: "Conceptual Sketch",
    palette: [
      "#FBFAF5",
      "#2B4C7E",
      "#1F1F1F",
      "#FFE45E",
      "#E85D4A"
    ],
    slug: "conceptual-sketch",
    tagline: "Ideas, still in pencil.",
    typefaces: [
      "Caveat",
      "Kalam",
      "Architects Daughter"
    ]
  },
  {
    best_for: "Gaming, creative agencies, indie products, playful portfolios",
    family: "Retro & Digital",
    file: "styles/18-pixel-art.json",
    id: "18",
    name: "Pixel Art",
    palette: [
      "#F1F1F4",
      "#2A1FE0",
      "#111111",
      "#FF4FB8",
      "#E23B3B"
    ],
    slug: "pixel-art",
    tagline: "8-bit charm, modern layout.",
    typefaces: [
      "Press Start 2P",
      "VT323",
      "Silkscreen",
      "PP NeueBit"
    ]
  },
  {
    best_for: "Fashion, beauty, music, Gen-Z apps, merch drops",
    family: "Retro & Digital",
    file: "styles/19-y2k-aesthetic.json",
    id: "19",
    name: "Y2K Aesthetic",
    palette: [
      "#E8E4FF",
      "#FF9DE2",
      "#8FD3FF",
      "#C9B6FF",
      "#B8C0CC"
    ],
    slug: "y2k-aesthetic",
    tagline: "Chrome, bubbles and futuristic optimism.",
    typefaces: [
      "Monoton",
      "Syne",
      "Michroma",
      "chrome effects"
    ]
  },
  {
    best_for: "Music & playlists, art projects, streetwear, meme savvy brands",
    family: "Retro & Digital",
    file: "styles/20-vaporwave.json",
    id: "20",
    name: "Vaporwave",
    palette: [
      "#FF71CE",
      "#01CDFE",
      "#05FFA1",
      "#B967FF",
      "#FFFB96"
    ],
    slug: "vaporwave",
    tagline: "Statues, sunsets and old Windows.",
    typefaces: [
      "VT323",
      "MS Sans Serif-style",
      "wide-spaced serif"
    ]
  },
  {
    best_for: "Music, gaming, events, nightlife, retro-themed launches",
    family: "Retro & Digital",
    file: "styles/21-synthwave.json",
    id: "21",
    name: "Synthwave",
    palette: [
      "#0D0221",
      "#FF2A6D",
      "#05D9E8",
      "#F9C80E",
      "#7B2CBF"
    ],
    slug: "synthwave",
    tagline: "Neon sunsets on an endless grid.",
    typefaces: [
      "Monoton",
      "Orbitron",
      "Audiowide"
    ]
  },
  {
    best_for: "Developer tools, hackathons, security, music & digital art",
    family: "Retro & Digital",
    file: "styles/22-cybercore.json",
    id: "22",
    name: "Cybercore",
    palette: [
      "#050505",
      "#39FF14",
      "#00F0FF",
      "#FF00E5",
      "#C0C0C0"
    ],
    slug: "cybercore",
    tagline: "The early internet, overclocked.",
    typefaces: [
      "JetBrains Mono",
      "VT323",
      "Orbitron"
    ]
  },
  {
    best_for: "Games, esports, tech launches, streetwear, sci-fi content",
    family: "Retro & Digital",
    file: "styles/23-cyberpunk.json",
    id: "23",
    name: "Cyberpunk",
    palette: [
      "#0A0A12",
      "#FCEE0A",
      "#FF003C",
      "#00F0FF",
      "#1E1E2E"
    ],
    slug: "cyberpunk",
    tagline: "High tech, low life, neon rain.",
    typefaces: [
      "Orbitron",
      "Rajdhani",
      "Chakra Petch"
    ]
  },
  {
    best_for: "Art & culture, creative agencies, fragrances, music, storytelling",
    family: "Artful & Heritage",
    file: "styles/24-surrealism.json",
    id: "24",
    name: "Surrealism",
    palette: [
      "#9EC9F0",
      "#F4D9B8",
      "#E86A4A",
      "#2D3A6B",
      "#FFF8EC"
    ],
    slug: "surrealism",
    tagline: "Dream logic as interface.",
    typefaces: [
      "DM Serif Display",
      "Syne",
      "Fraunces"
    ]
  },
  {
    best_for: "Hotels & bars, weddings, events & galas, premium spirits",
    family: "Artful & Heritage",
    file: "styles/25-art-deco.json",
    id: "25",
    name: "Art Deco",
    palette: [
      "#0B1A17",
      "#D4AF37",
      "#0F4C3A",
      "#F3E9D2",
      "#1C1C1C"
    ],
    slug: "art-deco",
    tagline: "Gatsby-era glamour.",
    typefaces: [
      "Poiret One",
      "Limelight",
      "Josefin Sans"
    ]
  },
  {
    best_for: "Tea, whisky, perfumers, bookshops, heritage & antique brands",
    family: "Artful & Heritage",
    file: "styles/26-victorian.json",
    id: "26",
    name: "Victorian",
    palette: [
      "#2B0F14",
      "#5B1A24",
      "#1F3B2D",
      "#C9A54C",
      "#F2E6CC"
    ],
    slug: "victorian",
    tagline: "Ornate, gilded, storied.",
    typefaces: [
      "UnifrakturMaguntia",
      "Playfair Display",
      "IM Fell"
    ]
  },
  {
    best_for: "Home d\xE9cor, ceramics, yoga retreats, travel, handmade goods",
    family: "Artful & Heritage",
    file: "styles/27-bohemian.json",
    id: "27",
    name: "Bohemian",
    palette: [
      "#F3E5D0",
      "#C8633F",
      "#8A9A5B",
      "#E0A84E",
      "#5A3A2E"
    ],
    slug: "bohemian",
    tagline: "Sun-baked, handmade, free.",
    typefaces: [
      "DM Serif Display",
      "Fraunces",
      "Caveat"
    ]
  },
  {
    best_for: "Ceramics, tea houses, architecture, skincare, mindful products",
    family: "Artful & Heritage",
    file: "styles/28-wabi-sabi.json",
    id: "28",
    name: "Wabi-Sabi",
    palette: [
      "#EEE9E0",
      "#C8BFB0",
      "#8B7E6A",
      "#4A4238",
      "#A65E3A"
    ],
    slug: "wabi-sabi",
    tagline: "Beauty in imperfection.",
    typefaces: [
      "Shippori Mincho",
      "Cormorant",
      "Noto Serif JP"
    ]
  }
];

// data/generated/styles.json
var styles_default = [
  {
    bestFor: [
      "Premium products",
      "portfolios",
      "studios",
      "single-product launches"
    ],
    best_for_text: "Premium products, portfolios, studios, single-product launches",
    category: "Clean & Structured",
    defaults: {
      fontId: "inter-modern",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 0,
        shadow: "none"
      },
      paletteId: "clean-paper"
    },
    id: "minimalism",
    name: "Minimalism",
    numId: "01",
    paletteHexes: [
      "#FAFAF8",
      "#111111",
      "#8A8A85",
      "#E6E4DF",
      "#C9A27E"
    ],
    prompt_template: "Design a landing page for [PRODUCT] in a strict Minimalist style. Off-white background (#FAFAF8), near-black text (#111). One centered hero: a single product image on a soft shadow, a 2-line headline in a light 56px sans-serif with tight tracking, one quiet text link as the CTA. Navigation: 3 small links, 12px, letter spaced. At least 120px vertical padding between sections, max 3 elements per section, no cards, no gradients, no icons. Use one warm accent (#C9A27E) only for hover states. Hierarchy comes from size and spacing only.",
    rules: [
      "Huge whitespace, few elements per view",
      "One accent colour (or none)",
      "Thin type, small caps nav, quiet borders",
      "A single hero object or line of copy",
      "Motion is slow and subtle"
    ],
    signature_moves: [
      "Huge whitespace, few elements per view",
      "One accent colour (or none)",
      "Thin type, small caps nav, quiet borders",
      "A single hero object or line of copy",
      "Motion is slow and subtle"
    ],
    tagline: "Say more with less.",
    typefaces: [
      "Inter",
      "Helvetica Now",
      "Neue Montreal"
    ],
    variant: "minimalism",
    what_it_means: "Minimalism strips an interface down to what matters: one idea per screen, generous whitespace, a restrained palette and quiet typography. Every element must earn its place, so hierarchy comes from spacing and scale rather than decoration."
  },
  {
    bestFor: [
      "Agencies",
      "conferences",
      "architecture",
      "data-heavy sites"
    ],
    best_for_text: "Agencies, conferences, architecture, data-heavy sites",
    category: "Clean & Structured",
    defaults: {
      fontId: "inter-modern",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 0,
        shadow: "none"
      },
      paletteId: "clean-paper"
    },
    id: "swiss-design",
    name: "Swiss Design",
    numId: "02",
    paletteHexes: [
      "#FFFFFF",
      "#111111",
      "#E30613",
      "#F2F2F2",
      "#9B9B9B"
    ],
    prompt_template: "Design a homepage for [EVENT / STUDIO] in classic Swiss (International Typographic) style. Build on a visible 12-column grid with thin hairline rules. Use one grotesk typeface (Helvetica Neue or Inter) only, flush-left and ragged-right, with dramatic size contrast: a 140px bold headline next to 11px captions. Palette: white, black and signal red (#E30613) only. Add one large geometric shape (a red circle) placed asymmetrically. Use numbered sections (01, 02, 03) as graphic elements. No shadows, no rounded corners, no images except optional black-and-white photography.",
    rules: [
      "Visible modular grid and strong alignment",
      "Flush-left, ragged-right Helvetica-style type",
      "Asymmetric composition, huge type scale jumps",
      "Red, black and white with geometric shapes",
      "Numbers and labels used as graphic elements"
    ],
    signature_moves: [
      "Visible modular grid and strong alignment",
      "Flush-left, ragged-right Helvetica-style type",
      "Asymmetric composition, huge type scale jumps",
      "Red, black and white with geometric shapes",
      "Numbers and labels used as graphic elements"
    ],
    tagline: "The grid is the hero.",
    typefaces: [
      "Helvetica Neue",
      "Inter",
      "Neue Haas Grotesk"
    ],
    variant: "swiss-design",
    what_it_means: "Also called the International Typographic Style (1950s Switzerland). It is built on a rigid modular grid, flush-left sans-serif type, asymmetric layouts and objective clarity. Big numbers, bold rules and red/black/white palettes make information feel engineered."
  },
  {
    bestFor: [
      "SaaS feature sections",
      "product launches",
      "portfolios",
      "dashboards"
    ],
    best_for_text: "SaaS feature sections, product launches, portfolios, dashboards",
    category: "Clean & Structured",
    defaults: {
      fontId: "plus-jakarta",
      geometry: {
        blur: 8,
        borderWidth: 1,
        gap: 20,
        radius: 24,
        shadow: "soft"
      },
      paletteId: "bento-midnight"
    },
    id: "bento-grid",
    name: "Bento Grid",
    numId: "03",
    paletteHexes: [
      "#0B0B0F",
      "#17171D",
      "#7C5CFF",
      "#3DDC97",
      "#F5F5F7"
    ],
    prompt_template: "Create a features section for [PRODUCT] using a Bento Grid layout. Dark background (#0B0B0F), tiles in #17171D with 24px radius, 16px gaps, on a 4-column grid with mixed spans (one 2x2 hero tile, two 2x1 tiles, three 1x1 tiles). Each tile holds exactly one idea: a big stat, a feature with an icon, a mini chart, or a UI screenshot. Use Inter/Geist, white headings, grey (#9A9AA5) body. Give each tile a subtle accent glow (violet #7C5CFF or mint #3DDC97). Hover: tile lifts 4px and the border brightens. Make it responsive: tiles stack to 1 column on mobile.",
    rules: [
      "Rounded tiles of mixed sizes on one grid",
      "One idea per tile: stat, icon, screenshot",
      "Consistent gaps (12-20px) and corner radius",
      "Often dark mode with one accent per tile",
      "Great for feature overviews and dashboards"
    ],
    signature_moves: [
      "Rounded tiles of mixed sizes on one grid",
      "One idea per tile: stat, icon, screenshot",
      "Consistent gaps (12-20px) and corner radius",
      "Often dark mode with one accent per tile",
      "Great for feature overviews and dashboards"
    ],
    tagline: "Everything in its box.",
    typefaces: [
      "SF Pro",
      "Inter",
      "Geist"
    ],
    variant: "bento-grid",
    what_it_means: "Named after the Japanese lunch box, Bento layouts arrange features into a tidy grid of rounded tiles of different sizes. Each tile tells one small story (a stat, a feature, a visual), so a whole product can be scanned at a glance. Popularised by Apple keynotes and modern SaaS sites."
  },
  {
    bestFor: [
      "Blogs",
      "publications",
      "long-form stories",
      "brand journals"
    ],
    best_for_text: "Blogs, publications, long-form stories, brand journals",
    category: "Clean & Structured",
    defaults: {
      fontId: "playfair-editorial",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 4,
        shadow: "none"
      },
      paletteId: "editorial-sand"
    },
    id: "editorial-design",
    name: "Editorial Design",
    numId: "04",
    paletteHexes: [
      "#F4EFE6",
      "#1A1A1A",
      "#B23A2B",
      "#D9D0C1",
      "#6B6358"
    ],
    prompt_template: "Design a long-form article page for [PUBLICATION] in a print-magazine Editorial style. Warm paper background (#F4EFE6), ink text (#1A1A1A), one red accent (#B23A2B). Masthead with issue number and date separated by thin rules. Headline in a high-contrast serif (Playfair Display, 80px, tight leading) with an italic deck below. Body text in 3 columns with a large drop cap, a pull quote breaking across columns, and a full-bleed photo with a small caption. Bylines and section labels in a small letter-spaced sans-serif. No cards, no rounded corners, no shadows.",
    rules: [
      "Large contrasting serif headlines",
      "Multi-column body, drop caps, pull quotes",
      "Thin rules, issue numbers, bylines, captions",
      "Full-bleed photography with art direction",
      "Mix of serif display + clean sans for meta"
    ],
    signature_moves: [
      "Large contrasting serif headlines",
      "Multi-column body, drop caps, pull quotes",
      "Thin rules, issue numbers, bylines, captions",
      "Full-bleed photography with art direction",
      "Mix of serif display + clean sans for meta"
    ],
    tagline: "Read it like a magazine.",
    typefaces: [
      "Playfair Display",
      "GT Super",
      "Canela",
      "Inter"
    ],
    variant: "editorial-design",
    what_it_means: "Editorial design borrows from print magazines and newspapers: expressive serif headlines, multi-column text, drop caps, pull quotes, captions and rules. It treats the web page as a crafted spread, prioritising reading rhythm and storytelling over app-like components."
  },
  {
    bestFor: [
      "Fashion",
      "jewellery",
      "hotels",
      "perfume"
    ],
    best_for_text: "Fashion, jewellery, hotels, perfume, fine dining",
    category: "Clean & Structured",
    defaults: {
      fontId: "cinzel-luxury",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 0,
        shadow: "none"
      },
      paletteId: "obsidian-gold"
    },
    id: "luxury-typography",
    name: "Luxury Typography",
    numId: "05",
    paletteHexes: [
      "#0E0D0B",
      "#F3EDE2",
      "#C6A15B",
      "#2A2723",
      "#8C8475"
    ],
    prompt_template: "Design a homepage for [LUXURY BRAND] using Luxury Typography as the main visual. Deep black background (#0E0D0B), ivory text (#F3EDE2) and a muted gold accent (#C6A15B) for thin 1px rules and small details. Hero: the brand name in an oversized high-contrast serif (Cormorant Garamond / Didot, 160px+), with one word in italic. Navigation and labels in tiny uppercase with 0.4em letter-spacing. Centered, symmetric composition with huge margins. A single thin-outline CTA button. Very slow fade-in animations. No icons, no bright colours, no rounded shapes.",
    rules: [
      "Oversized, high-contrast serif display type",
      "Wide-tracked uppercase labels",
      "Black / ivory palette with metallic accent",
      "Lots of negative space, centered symmetry",
      "Slow fades and refined micro-interactions"
    ],
    signature_moves: [
      "Oversized, high-contrast serif display type",
      "Wide-tracked uppercase labels",
      "Black / ivory palette with metallic accent",
      "Lots of negative space, centered symmetry",
      "Slow fades and refined micro-interactions"
    ],
    tagline: "Type that whispers money.",
    typefaces: [
      "Cormorant Garamond",
      "Didot",
      "Bodoni Moda",
      "a fine sans"
    ],
    variant: "luxury-typography",
    what_it_means: "Luxury typographic design lets elegant letterforms carry the brand. Think oversized high-contrast serifs, refined italics, wide letter spaced capitals and a near-monochrome palette with a touch of gold. Restraint, slow pacing and impeccable spacing signal exclusivity."
  },
  {
    bestFor: [
      "Creative studios",
      "museums",
      "education",
      "posters & events"
    ],
    best_for_text: "Creative studios, museums, education, posters & events",
    category: "Clean & Structured",
    defaults: {
      fontId: "dm-sans",
      geometry: {
        blur: 0,
        borderWidth: 2,
        gap: 16,
        radius: 0,
        shadow: "hard"
      },
      paletteId: "bauhaus-primary"
    },
    id: "bauhaus",
    name: "Bauhaus",
    numId: "06",
    paletteHexes: [
      "#F2EBDD",
      "#D7263D",
      "#F4B400",
      "#1E4CA1",
      "#111111"
    ],
    prompt_template: "Design a hero section for [STUDIO / EVENT] in a Bauhaus style. Cream background (#F2EBDD). Compose the layout from large flat geometric shapes: a red (#D7263D) circle, a yellow (#F4B400) quarter-circle, a blue (#1E4CA1) square and a black triangle, overlapping on a hidden grid. Typography: a heavy geometric sans-serif (Futura / Archivo Black) in uppercase, with one word rotated 90\xB0. Use thick black bars as dividers. No gradients, no shadows, no rounded cards. Buttons are flat rectangles in primary colours. Hover states swap colours between shapes.",
    rules: [
      "Primary colours: red, yellow, blue + black",
      "Circles, squares, triangles as layout blocks",
      "Geometric sans-serif, often rotated type",
      "Flat colour, no gradients or shadows",
      "Function-first, asymmetric balance"
    ],
    signature_moves: [
      "Primary colours: red, yellow, blue + black",
      "Circles, squares, triangles as layout blocks",
      "Geometric sans-serif, often rotated type",
      "Flat colour, no gradients or shadows",
      "Function-first, asymmetric balance"
    ],
    tagline: "Circle, square, triangle.",
    typefaces: [
      "Futura",
      "Josefin Sans",
      "Archivo Black"
    ],
    variant: "bauhaus",
    what_it_means: "Rooted in the 1919 German art school, Bauhaus design reduces everything to primary colours and primary shapes. Bold geometric blocks, sans-serif type and functional composition create posters turned-interfaces that feel playful yet disciplined."
  },
  {
    bestFor: [
      "Smart-home controls",
      "music players",
      "calculators",
      "widgets"
    ],
    best_for_text: "Smart-home controls, music players, calculators, widgets",
    category: "Soft & Tactile",
    defaults: {
      fontId: "dm-sans",
      geometry: {
        blur: 0,
        borderWidth: 0,
        gap: 16,
        radius: 16,
        shadow: "soft"
      },
      paletteId: "neumorphic-ash"
    },
    id: "neumorphism",
    name: "Neumorphism",
    numId: "07",
    paletteHexes: [
      "#E0E5EC",
      "#A3B1C6",
      "#FFFFFF",
      "#4D5B7C",
      "#6C63FF"
    ],
    prompt_template: "Design a smart-home control app screen in Neumorphism style. Background and all elements use the same soft grey (#E0E5EC). Shape everything with dual shadows: -8px -8px 16px #FFFFFF and 8px 8px 16px #A3B1C6. Include: a large circular thermostat dial with an inset track, 4 room toggle cards, a pressed (inset-shadow) active state, a pill slider for lights. Rounded corners 24-32px. Text in dark slate (#4D5B7C), one accent (#6C63FF) for active values to keep contrast accessible. Font: Nunito or Manrope. No borders, no gradients except subtle ones on knobs.",
    rules: [
      "Element colour = background colour",
      "Dual shadows: light top-left, dark bottom-right",
      "Inset shadows for pressed/active states",
      "Soft rounded controls: dials, toggles, sliders",
      "Low contrast; add one accent for accessibility"
    ],
    signature_moves: [
      "Element colour = background colour",
      "Dual shadows: light top-left, dark bottom-right",
      "Inset shadows for pressed/active states",
      "Soft rounded controls: dials, toggles, sliders",
      "Low contrast; add one accent for accessibility"
    ],
    tagline: "Soft plastic, pressed into the page.",
    typefaces: [
      "Nunito",
      "Poppins",
      "Manrope"
    ],
    variant: "neumorphism",
    what_it_means: "Neumorphism (new skeuomorphism) makes elements look extruded from, or pressed into, the background itself. The element shares the background colour and is shaped only by a light shadow on one side and a dark shadow on the other. It feels calm and tactile, but needs care for contrast and accessibility."
  },
  {
    bestFor: [
      "Fintech cards",
      "music & weather apps",
      "dashboards",
      "OS-style UIs"
    ],
    best_for_text: "Fintech cards, music & weather apps, dashboards, OS-style UIs",
    category: "Soft & Tactile",
    defaults: {
      fontId: "outfit-contemporary",
      geometry: {
        blur: 16,
        borderWidth: 1,
        gap: 16,
        radius: 20,
        shadow: "soft"
      },
      paletteId: "glass-aurora"
    },
    id: "glassmorphism",
    name: "Glassmorphism",
    numId: "08",
    paletteHexes: [
      "#1B1640",
      "#FF5ACD",
      "#5B8CFF",
      "#FFFFFF",
      "#FFFFFF"
    ],
    prompt_template: "Design a finance dashboard for [APP] in Glassmorphism style. Background: deep indigo (#1B1640) with 3 large blurred gradient blobs (pink #FF5ACD, blue #5B8CFF, orange). Panels are frosted glass: background rgba(255,255,255,0.12), backdrop-filter: blur(20px), 1px border rgba(255,255,255,0.3), 24px radius, soft shadow. Include a glass credit card, a balance card with a line chart, and a recent transactions list. White text with 70% opacity for secondary text. Font: Inter / Plus Jakarta Sans. Make sure text contrast stays readable over the blur.",
    rules: [
      "Background blur (backdrop-filter) on panels",
      "Semi-transparent white fills (10-25%)",
      "1px light border to catch the 'edge'",
      "Vivid gradient blobs behind the glass",
      "Layered depth with soft shadows"
    ],
    signature_moves: [
      "Background blur (backdrop-filter) on panels",
      "Semi-transparent white fills (10-25%)",
      "1px light border to catch the 'edge'",
      "Vivid gradient blobs behind the glass",
      "Layered depth with soft shadows"
    ],
    tagline: "Frosted glass over colour.",
    typefaces: [
      "SF Pro",
      "Inter",
      "Plus Jakarta Sans"
    ],
    variant: "glassmorphism",
    what_it_means: "Glassmorphism layers translucent, frosted panels over vivid, blurred backgrounds. Background blur, a thin bright border and subtle transparency create depth and a sense of hierarchy, as if the interface were made of sheets of frosted glass floating above colour."
  },
  {
    bestFor: [
      "Kids & education",
      "habit trackers",
      "playful fintech",
      "onboarding"
    ],
    best_for_text: "Kids & education, habit trackers, playful fintech, onboarding",
    category: "Soft & Tactile",
    defaults: {
      fontId: "outfit-contemporary",
      geometry: {
        blur: 0,
        borderWidth: 0,
        gap: 20,
        radius: 24,
        shadow: "soft"
      },
      paletteId: "clay-soft"
    },
    id: "claymorphism",
    name: "Claymorphism",
    numId: "09",
    paletteHexes: [
      "#EFE7FF",
      "#FF8FB1",
      "#7CC6FE",
      "#FFD36E",
      "#3B2A63"
    ],
    prompt_template: "Design a mobile habit-tracker landing page in Claymorphism style. Pastel lavender background (#EFE7FF). All cards and buttons look like puffy clay: border-radius 32px+, an outer drop shadow (12px 12px 24px rgba(120,80,180,.3)) PLUS inner highlights (inset 6px 6px 12px rgba(255,255,255,.7)) and inner shade (inset -6px -6px 12px rgba(0,0,0,.12)). Candy colours: pink #FF8FB1, sky #7CC6FE, butter #FFD36E. Add 3D clay-style blobs and a smiling mascot. Rounded chunky font (Fredoka / Baloo 2), deep purple text (#3B2A63). Buttons squish (scale 0.95) on press.",
    rules: [
      "Very round corners (30px+) and pill buttons",
      "Outer shadow + inner light + inner dark shadow",
      "Pastel, candy-like colours",
      "3D clay-style illustrations and blobs",
      "Chunky rounded fonts"
    ],
    signature_moves: [
      "Very round corners (30px+) and pill buttons",
      "Outer shadow + inner light + inner dark shadow",
      "Pastel, candy-like colours",
      "3D clay-style illustrations and blobs",
      "Chunky rounded fonts"
    ],
    tagline: "Puffy, squishy, friendly 3D.",
    typefaces: [
      "Fredoka",
      "Baloo 2",
      "Nunito"
    ],
    variant: "claymorphism",
    what_it_means: "Claymorphism makes UI elements look like soft inflated clay: big rounded shapes, pastel colours, and a combination of outer drop shadows with inner highlights and inner shadows. It feels playful and approachable, often paired with 3D clay illustrations."
  },
  {
    bestFor: [
      "Audio/music tools",
      "camera apps",
      "retro-tech products",
      "games"
    ],
    best_for_text: "Audio/music tools, camera apps, retro-tech products, games",
    category: "Soft & Tactile",
    defaults: {
      fontId: "source-serif-literary",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 8,
        shadow: "soft"
      },
      paletteId: "obsidian-gold"
    },
    id: "skeuomorphism",
    name: "Skeuomorphism",
    numId: "10",
    paletteHexes: [
      "#2B2B2E",
      "#C9CCD1",
      "#6E4B2A",
      "#F2D16B",
      "#E04A3A"
    ],
    prompt_template: "Design a vintage synthesizer/audio plugin interface for [APP] in full Skeuomorphism. A brushed aluminium faceplate (layered linear gradients with fine noise) set inside walnut wood side panels. Include realistic rotary knobs with metallic radial highlights and tick marks, a glowing amber VU meter with a needle, chunky toggle switches, and embossed engraved labels (text-shadow 0 1px 0 rgba(255,255,255,.5)). Use realistic top down lighting, screws in the corners, and soft drop shadows so every control looks touchable. Font: Helvetica Neue, small caps labels.",
    rules: [
      "Realistic textures: metal, leather, wood, paper",
      "Detailed lighting, gradients and highlights",
      "Physical metaphors: knobs, switches, notebooks",
      "Embossed/debossed text and stitching",
      "Rich depth and drop shadows"
    ],
    signature_moves: [
      "Realistic textures: metal, leather, wood, paper",
      "Detailed lighting, gradients and highlights",
      "Physical metaphors: knobs, switches, notebooks",
      "Embossed/debossed text and stitching",
      "Rich depth and drop shadows"
    ],
    tagline: "Make it look real.",
    typefaces: [
      "SF Pro",
      "Helvetica Neue",
      "Lucida Grande"
    ],
    variant: "skeuomorphism",
    what_it_means: "Skeuomorphism imitates real-world materials and objects: leather, brushed metal, wood, paper, glossy buttons and realistic lighting. It was the signature of early iPhone apps and is making a comeback as 'tactile' design, giving users instantly familiar, satisfying controls."
  },
  {
    bestFor: [
      "Wellness",
      "meditation",
      "skincare",
      "spiritual & beauty brands"
    ],
    best_for_text: "Wellness, meditation, skincare, spiritual & beauty brands",
    category: "Soft & Tactile",
    defaults: {
      fontId: "fraunces-warm",
      geometry: {
        blur: 12,
        borderWidth: 1,
        gap: 16,
        radius: 16,
        shadow: "soft"
      },
      paletteId: "ethereal-cloud"
    },
    id: "ethereal",
    name: "Ethereal",
    numId: "11",
    paletteHexes: [
      "#F7F3FF",
      "#D9C8FF",
      "#FFD9E8",
      "#CDEBFF",
      "#5E5873"
    ],
    prompt_template: "Design a landing page for [WELLNESS / MEDITATION APP] in an Ethereal style. Background: a soft misty gradient of lavender (#D9C8FF), blush (#FFD9E8) and sky (#CDEBFF) dissolving into near-white (#F7F3FF), with a large glowing white orb and gentle light-leak halos. Add subtle film grain. Headline in a thin, airy serif (Cormorant / Fraunces Light, 72px) in muted plum (#5E5873); body in Inter Light. Translucent pill buttons with soft glow. Elements slowly float (6-10s ease-in-out loops). No hard edges, no strong contrast, plenty of breathing room.",
    rules: [
      "Soft pastel gradients that dissolve to white",
      "Glowing orbs, halos and light leaks",
      "Thin, airy serif or light sans type",
      "Film grain / noise for softness",
      "Slow floating motion"
    ],
    signature_moves: [
      "Soft pastel gradients that dissolve to white",
      "Glowing orbs, halos and light leaks",
      "Thin, airy serif or light sans type",
      "Film grain / noise for softness",
      "Slow floating motion"
    ],
    tagline: "Light, mist and quiet glow.",
    typefaces: [
      "Cormorant",
      "Fraunces Light",
      "Inter Light"
    ],
    variant: "ethereal",
    what_it_means: "Ethereal design feels weightless and dreamlike: soft pastel gradients that fade into mist, glowing orbs, grain, delicate thin serifs and lots of air. It evokes calm, spirituality and wellness, using light itself as the main visual element."
  },
  {
    bestFor: [
      "AI products",
      "SaaS launches",
      "crypto",
      "developer tools"
    ],
    best_for_text: "AI products, SaaS launches, crypto, developer tools",
    category: "Soft & Tactile",
    defaults: {
      fontId: "outfit-contemporary",
      geometry: {
        blur: 10,
        borderWidth: 1,
        gap: 16,
        radius: 16,
        shadow: "glow"
      },
      paletteId: "glass-aurora"
    },
    id: "aurora-gradient",
    name: "Aurora Gradient",
    numId: "12",
    paletteHexes: [
      "#07070C",
      "#6A5BFF",
      "#00D1B2",
      "#FF4FD8",
      "#F2F2F7"
    ],
    prompt_template: "Design a hero section for [AI PRODUCT] in an Aurora Gradient style. Near-black background (#07070C) with a large, softly blurred aurora mesh gradient (violet #6A5BFF, teal #00D1B2, magenta #FF4FD8) flowing behind the headline and slowly animating (20s loop). Add fine noise to prevent banding. Headline in Geist/Inter semibold 72px, white, tight tracking, with a small pill announcement badge above it. A glowing primary button with a gradient border, and a product screenshot below with a light-beam glow on its top edge. Keep UI minimal so the light is the hero.",
    rules: [
      "Large blurred mesh gradients, often animated",
      "Dark base so colours glow",
      "Clean sans type and minimal UI on top",
      "Subtle grain to avoid banding",
      "Glowing borders and light beams"
    ],
    signature_moves: [
      "Large blurred mesh gradients, often animated",
      "Dark base so colours glow",
      "Clean sans type and minimal UI on top",
      "Subtle grain to avoid banding",
      "Glowing borders and light beams"
    ],
    tagline: "Living colour mesh.",
    typefaces: [
      "Geist",
      "Inter",
      "Satoshi"
    ],
    variant: "aurora-gradient",
    what_it_means: "Aurora (or mesh-gradient) design uses large, blurred, flowing gradients that resemble the northern lights, usually on dark backgrounds. The gradient is the brand: it moves slowly, glows behind content and gives modern AI and tech products an energetic, premium feel."
  },
  {
    bestFor: [
      "Startups",
      "indie tools",
      "creator brands",
      "Gen-Z products"
    ],
    best_for_text: "Startups, indie tools, creator brands, Gen-Z products",
    category: "Bold & Expressive",
    defaults: {
      fontId: "syne-expressive",
      geometry: {
        blur: 0,
        borderWidth: 2,
        gap: 16,
        radius: 0,
        shadow: "hard"
      },
      paletteId: "neo-brutalist"
    },
    id: "neo-brutalism",
    name: "Neo-Brutalism",
    numId: "13",
    paletteHexes: [
      "#FFE94A",
      "#FF6B9E",
      "#4D7CFE",
      "#00C48C",
      "#111111"
    ],
    prompt_template: "Design a landing page for [STARTUP] in Neo-Brutalism style. Bright yellow background (#FFE94A). Every card, button and image gets a 3px solid black border and a hard offset shadow (6px 6px 0 #000, no blur). Use flat clashing colours: pink #FF6B9E, blue #4D7CFE, green #00C48C. Typography: Archivo Black for huge headlines, Space Grotesk for body. Add tilted sticker badges, a marquee ticker strip, and chunky buttons that move 3px down-right and lose their shadow on press. Squared or lightly rounded (8px) corners. No gradients, no blur, no subtle greys.",
    rules: [
      "Thick black borders (2-4px) on everything",
      "Hard offset shadows: 6px 6px 0 \\#000",
      "Flat, saturated, clashing colours",
      "Chunky grotesk type, stickers, tilted badges",
      "Visible structure, no gradients, no blur"
    ],
    signature_moves: [
      "Thick black borders (2-4px) on everything",
      "Hard offset shadows: 6px 6px 0 \\#000",
      "Flat, saturated, clashing colours",
      "Chunky grotesk type, stickers, tilted badges",
      "Visible structure, no gradients, no blur"
    ],
    tagline: "Loud, raw, unapologetic.",
    typefaces: [
      "Archivo Black",
      "Space Grotesk",
      "Lexend Mega"
    ],
    variant: "neo-brutalism",
    what_it_means: "Neo-Brutalism takes the raw honesty of brutalist web design and adds colour. Thick black outlines, hard offset shadows with zero blur, clashing flat colours and chunky type make interfaces look deliberately unpolished, confident and fun."
  },
  {
    bestFor: [
      "Fashion drops",
      "festivals",
      "music",
      "creative agencies"
    ],
    best_for_text: "Fashion drops, festivals, music, creative agencies, youth brands",
    category: "Bold & Expressive",
    defaults: {
      fontId: "bricolage-punchy",
      geometry: {
        blur: 0,
        borderWidth: 2,
        gap: 16,
        radius: 12,
        shadow: "hard"
      },
      paletteId: "electric-rose"
    },
    id: "maximalism",
    name: "Maximalism",
    numId: "14",
    paletteHexes: [
      "#FF3D7F",
      "#FFD400",
      "#2B59FF",
      "#00B37E",
      "#FF7A00"
    ],
    prompt_template: "Design a homepage for [FESTIVAL / FASHION DROP] in a Maximalist style. Layer multiple bold patterns (checkerboard, polka dots, stripes) in clashing colours: hot pink #FF3D7F, yellow #FFD400, cobalt #2B59FF, green #00B37E, orange #FF7A00. Mix 3 typefaces (a fat serif like Abril Fatface, a display font like Monoton, a grotesk for body). Overlap rotated photo cut-outs, stickers, starbursts and a scrolling marquee. Keep one huge headline as the focal point so it reads despite the chaos. Add playful hover wiggles. Embrace density, but keep the CTA obvious.",
    rules: [
      "Layered patterns: stripes, dots, checks",
      "Many colours and several typefaces at once",
      "Collage, stickers, overlapping elements",
      "Oversized, rotated and outlined type",
      "Dense composition with a clear focal point"
    ],
    signature_moves: [
      "Layered patterns: stripes, dots, checks",
      "Many colours and several typefaces at once",
      "Collage, stickers, overlapping elements",
      "Oversized, rotated and outlined type",
      "Dense composition with a clear focal point"
    ],
    tagline: "More is more.",
    typefaces: [
      "Abril Fatface",
      "Monoton",
      "Space Grotesk (mix!)"
    ],
    variant: "maximalism",
    what_it_means: "Maximalism rejects restraint. It layers bold patterns, clashing colours, multiple typefaces, stickers, collage and texture into rich, dense compositions. Done well, it feels curated chaos: joyful, energetic and impossible to ignore."
  },
  {
    bestFor: [
      "Kids brands",
      "snacks & drinks",
      "creative events",
      "social apps"
    ],
    best_for_text: "Kids brands, snacks & drinks, creative events, social apps",
    category: "Bold & Expressive",
    defaults: {
      fontId: "bricolage-punchy",
      geometry: {
        blur: 0,
        borderWidth: 2,
        gap: 16,
        radius: 999,
        shadow: "hard"
      },
      paletteId: "neo-brutalist"
    },
    id: "memphis",
    name: "Memphis",
    numId: "15",
    paletteHexes: [
      "#FFF4E0",
      "#FF6F91",
      "#3EC1D3",
      "#FFC93C",
      "#7A5CFA"
    ],
    prompt_template: "Design a landing page for [FUN BRAND] in a 1980s Memphis style. Cream background (#FFF4E0) scattered with confetti decorations: black squiggles, zig-zag lines, polka-dot triangles, half circles and terrazzo specks in pink #FF6F91, teal #3EC1D3, yellow #FFC93C and purple #7A5CFA. Shapes have thick black outlines. Headline in a chunky rounded geometric font (Fredoka / Righteous) with a coloured offset shadow. Product image sits on a geometric plinth. Buttons are pill-shaped with black borders. Decorations gently bob on hover.",
    rules: [
      "Squiggles, zig-zags, dots, triangles as decoration",
      "Bright pastels + black outlines",
      "Terrazzo and grid patterns",
      "Playful, slightly off-kilter layouts",
      "Rounded geometric type"
    ],
    signature_moves: [
      "Squiggles, zig-zags, dots, triangles as decoration",
      "Bright pastels + black outlines",
      "Terrazzo and grid patterns",
      "Playful, slightly off-kilter layouts",
      "Rounded geometric type"
    ],
    tagline: "80s confetti geometry.",
    typefaces: [
      "Fredoka",
      "Righteous",
      "Poppins Black"
    ],
    variant: "memphis",
    what_it_means: "Inspired by the Memphis Group (Milan, 1981), this style is a playful explosion of squiggles, zig-zags, confetti shapes, terrazzo, bright pastels and bold black outlines. It is cheeky, retro and anti-serious, great for brands that want personality."
  },
  {
    bestFor: [
      "Travel blogs",
      "personal portfolios",
      "community & lifestyle brands"
    ],
    best_for_text: "Travel blogs, personal portfolios, community & lifestyle brands",
    category: "Bold & Expressive",
    defaults: {
      fontId: "fraunces-warm",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 6,
        shadow: "soft"
      },
      paletteId: "wabi-sabi-tea"
    },
    id: "scrapbook",
    name: "Scrapbook",
    numId: "16",
    paletteHexes: [
      "#E9DCC4",
      "#FFFDF6",
      "#F2A7A0",
      "#9CC9B5",
      "#2E2A26"
    ],
    prompt_template: "Design a travel-journal homepage for [BRAND / PERSON] in a Scrapbook style. Kraft-paper background (#E9DCC4) with subtle paper texture. Place 3 polaroid photos (white frames, 6px padding, slightly rotated -6\xB0 to 8\xB0) held by semi-transparent washi-tape strips in pink #F2A7A0 and mint #9CC9B5. Add a yellow sticky note, a torn-paper text block, a postage stamp and hand-drawn doodle arrows. Headline in Permanent Marker, notes in Caveat, body in a typewriter font. Nothing perfectly aligned; elements wiggle slightly on hover.",
    rules: [
      "Paper textures: kraft, notebook, torn edges",
      "Polaroids and photos held with tape",
      "Handwritten fonts, doodles, arrows",
      "Stickers, stamps, tickets, sticky notes",
      "Slight rotations; nothing perfectly aligned"
    ],
    signature_moves: [
      "Paper textures: kraft, notebook, torn edges",
      "Polaroids and photos held with tape",
      "Handwritten fonts, doodles, arrows",
      "Stickers, stamps, tickets, sticky notes",
      "Slight rotations; nothing perfectly aligned"
    ],
    tagline: "Cut, tape, stick, scribble.",
    typefaces: [
      "Caveat",
      "Permanent Marker",
      "Special Elite"
    ],
    variant: "scrapbook",
    what_it_means: "Scrapbook design recreates a handmade journal: polaroid photos, torn paper, washi tape, stamps, doodles and handwritten notes on textured paper. It feels personal, nostalgic and human, perfect for storytelling and community-driven brands."
  },
  {
    bestFor: [
      "Design tools",
      "whiteboard apps",
      "agencies",
      "tutorials"
    ],
    best_for_text: "Design tools, whiteboard apps, agencies, tutorials, pitch pages",
    category: "Bold & Expressive",
    defaults: {
      fontId: "space-grotesk",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 0,
        shadow: "none"
      },
      paletteId: "clean-paper"
    },
    id: "conceptual-sketch",
    name: "Conceptual Sketch",
    numId: "17",
    paletteHexes: [
      "#FBFAF5",
      "#2B4C7E",
      "#1F1F1F",
      "#FFE45E",
      "#E85D4A"
    ],
    prompt_template: "Design a landing page for [CREATIVE TOOL] in a Conceptual Sketch style, as if drawn in a designer's notebook. Off-white dot-grid paper background (#FBFAF5). All boxes, buttons and cards use hand-drawn wobbly borders (irregular border-radius like 255px 15px 225px 15px / 15px 225px 15px 255px) in ink black. Image placeholders are wireframe boxes with an X. Add handwritten annotations in blue pencil (#2B4C7E) with curved arrows pointing at features, yellow highlighter marks (#FFE45E) behind key words, and a red circled callout (#E85D4A). Fonts: Caveat / Architects Daughter.",
    rules: [
      "Hand-drawn wobbly borders and arrows",
      "Graph or dot-grid paper backgrounds",
      "Wireframe placeholders (crossed image boxes)",
      "Handwritten annotations and highlights",
      "Blue-pencil / marker colour palette"
    ],
    signature_moves: [
      "Hand-drawn wobbly borders and arrows",
      "Graph or dot-grid paper backgrounds",
      "Wireframe placeholders (crossed image boxes)",
      "Handwritten annotations and highlights",
      "Blue-pencil / marker colour palette"
    ],
    tagline: "Ideas, still in pencil.",
    typefaces: [
      "Caveat",
      "Kalam",
      "Architects Daughter"
    ],
    variant: "conceptual-sketch",
    what_it_means: "Conceptual Sketch design looks like a designer's notebook or whiteboard: hand-drawn wobbly boxes, wireframe placeholders, pencil annotations, arrows and grid paper. It signals thinking-in progress and creativity, and is popular for tools, agencies and educational content."
  },
  {
    bestFor: [
      "Gaming",
      "creative agencies",
      "indie products",
      "playful portfolios"
    ],
    best_for_text: "Gaming, creative agencies, indie products, playful portfolios",
    category: "Retro & Digital",
    defaults: {
      fontId: "pixel-arcade",
      geometry: {
        blur: 0,
        borderWidth: 2,
        gap: 12,
        radius: 0,
        shadow: "hard"
      },
      paletteId: "emerald-matrix"
    },
    id: "pixel-art",
    name: "Pixel Art",
    numId: "18",
    paletteHexes: [
      "#F1F1F4",
      "#2A1FE0",
      "#111111",
      "#FF4FB8",
      "#E23B3B"
    ],
    prompt_template: "Design an agency homepage for [STUDIO] in a Pixel Art style on a modern, clean layout. Light grey background (#F1F1F4). A giant headline in a blocky pixel font (Press Start 2P / PP NeueBit) in electric blue (#2A1FE0), with a black pixel subheading underneath. Navigation and labels in a monospaced bitmap font (VT323). Decorate with pixel-art icons drawn on a visible grid: a red 3D-ish pixel heart, pixel clouds, sparkles. Hot-pink (#FF4FB8) pixel button with a hard 1-step shadow. Stats row with big pixel numbers (20+, 85+, 42+). Use image-rendering: pixelated; no anti-aliased curves.",
    rules: [
      "Bitmap / pixel fonts for headlines and nav",
      "Icons and illustrations built on a visible pixel grid",
      "Stepped (non-anti-aliased) shapes, hard edges",
      "Limited palette, often on a clean light background",
      "Retro game UI: health bars, score counters"
    ],
    signature_moves: [
      "Bitmap / pixel fonts for headlines and nav",
      "Icons and illustrations built on a visible pixel grid",
      "Stepped (non-anti-aliased) shapes, hard edges",
      "Limited palette, often on a clean light background",
      "Retro game UI: health bars, score counters"
    ],
    tagline: "8-bit charm, modern layout.",
    typefaces: [
      "Press Start 2P",
      "VT323",
      "Silkscreen",
      "PP NeueBit"
    ],
    variant: "pixel-art",
    what_it_means: "Pixel Art design brings back the blocky graphics of 8- and 16-bit games: bitmap fonts, chunky pixel icons, stepped edges and limited palettes. On modern clean layouts (like the reference post) it feels nostalgic, playful and handcrafted while staying readable."
  },
  {
    bestFor: [
      "Fashion",
      "beauty",
      "music",
      "Gen-Z apps"
    ],
    best_for_text: "Fashion, beauty, music, Gen-Z apps, merch drops",
    category: "Retro & Digital",
    defaults: {
      fontId: "space-grotesk",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 999,
        shadow: "glow"
      },
      paletteId: "y2k-chrome"
    },
    id: "y2k-aesthetic",
    name: "Y2K Aesthetic",
    numId: "19",
    paletteHexes: [
      "#E8E4FF",
      "#FF9DE2",
      "#8FD3FF",
      "#C9B6FF",
      "#B8C0CC"
    ],
    prompt_template: "Design a merch-drop landing page for [BRAND] in a Y2K aesthetic. Background: soft holographic iridescent gradient (pink #FF9DE2, baby blue #8FD3FF, lilac #C9B6FF). Headline in liquid chrome lettering (silver gradient fill, white highlights, dark outline, slight bevel). Glossy pill buttons with a white top highlight and inner glow. Decorate with 4-point sparkles \u2726 , chrome blob shapes, a butterfly and a translucent early 2000s window panel with a title bar. Fonts: a wide futuristic display face (Michroma / Syne) plus a clean sans. Add gentle shimmer animations.",
    rules: [
      "Liquid chrome / metallic text",
      "Holographic iridescent gradients (pink, blue, lilac)",
      "Glossy pill buttons with highlights",
      "Sparkles \u2726, stars, butterflies, blobby 3D shapes",
      "Translucent windows and early-web UI nods"
    ],
    signature_moves: [
      "Liquid chrome / metallic text",
      "Holographic iridescent gradients (pink, blue, lilac)",
      "Glossy pill buttons with highlights",
      "Sparkles \u2726, stars, butterflies, blobby 3D shapes",
      "Translucent windows and early-web UI nods"
    ],
    tagline: "Chrome, bubbles and futuristic optimism.",
    typefaces: [
      "Monoton",
      "Syne",
      "Michroma",
      "chrome effects"
    ],
    variant: "y2k-aesthetic",
    what_it_means: "Y2K design channels the late-90s/early-2000s vision of the future: liquid chrome type, iridescent holographic gradients, glossy bubble buttons, sparkles, blobby shapes and translucent tech. It is shiny, optimistic and nostalgic for Gen-Z audiences."
  },
  {
    bestFor: [
      "Music & playlists",
      "art projects",
      "streetwear",
      "meme savvy brands"
    ],
    best_for_text: "Music & playlists, art projects, streetwear, meme savvy brands",
    category: "Retro & Digital",
    defaults: {
      fontId: "outfit-contemporary",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 8,
        shadow: "glow"
      },
      paletteId: "sunset-vaporwave"
    },
    id: "vaporwave",
    name: "Vaporwave",
    numId: "20",
    paletteHexes: [
      "#FF71CE",
      "#01CDFE",
      "#05FFA1",
      "#B967FF",
      "#FFFB96"
    ],
    prompt_template: "Design a music/playlist page for [ARTIST] in a Vaporwave aesthetic. Pastel sunset gradient sky (pink #FF71CE to purple #B967FF), a perspective checkerboard floor, palm-tree silhouettes and a classical marble bust. Overlay a Windows-95-style window (grey bevelled title bar in #01CDFE) containing the track list and a retro media player. Headline in full-width spaced letters (' \uFF36 \uFF21 \uFF30 \uFF2F \uFF32 ') with Japanese katakana underneath. Use VT323 for UI text, add VHS scanlines, slight chromatic aberration and a pixel cursor.",
    rules: [
      "Pink + teal + purple pastel gradients",
      "Retro OS windows, cursors, low-res graphics",
      "Classical statues, palms, checkerboard floors",
      "Wide-spaced text ('\uFF21 \uFF25 \uFF33 \uFF34 \uFF28 \uFF25 \uFF34 \uFF29 \uFF23') & Japanese \u2192 VHS noise, scanlines, glitch"
    ],
    signature_moves: [
      "Pink + teal + purple pastel gradients",
      "Retro OS windows, cursors, low-res graphics",
      "Classical statues, palms, checkerboard floors",
      "Wide-spaced text ('\uFF21 \uFF25 \uFF33 \uFF34 \uFF28 \uFF25 \uFF34 \uFF29 \uFF23') & Japanese \u2192 VHS noise, scanlines, glitch"
    ],
    tagline: "Statues, sunsets and old Windows.",
    typefaces: [
      "VT323",
      "MS Sans Serif-style",
      "wide-spaced serif"
    ],
    variant: "vaporwave",
    what_it_means: "Vaporwave is an ironic, dreamy internet aesthetic built from 80s-90s consumer tech: Greek statues, pastel pink and teal, checkerboard floors, palm trees, Windows 95 windows, Japanese text and glitchy VHS effects. It feels nostalgic, surreal and slightly melancholic."
  },
  {
    bestFor: [
      "Music",
      "gaming",
      "events",
      "nightlife"
    ],
    best_for_text: "Music, gaming, events, nightlife, retro-themed launches",
    category: "Retro & Digital",
    defaults: {
      fontId: "space-grotesk",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 6,
        shadow: "glow"
      },
      paletteId: "sunset-vaporwave"
    },
    id: "synthwave",
    name: "Synthwave",
    numId: "21",
    paletteHexes: [
      "#0D0221",
      "#FF2A6D",
      "#05D9E8",
      "#F9C80E",
      "#7B2CBF"
    ],
    prompt_template: "Design a hero for [GAME / MUSIC EVENT] in Synthwave (outrun) style. Night sky gradient from deep purple (#0D0221) to magenta at the horizon with tiny stars. A big sunset sun with a yellow-to-pink gradient (#F9C80E to #FF2A6D) cut by horizontal stripes on its lower half. Below the horizon, a glowing magenta perspective grid floor (CSS transform: perspective + rotateX) that scrolls toward the viewer. Headline in Monoton / Orbitron with neon cyan (#05D9E8) glow and a chrome italic subtitle. Neon-outline buttons. Add subtle scanlines.",
    rules: [
      "Striped gradient sun on the horizon",
      "Glowing magenta perspective grid floor",
      "Neon glow text (text-shadow blooms)",
      "Chrome / gradient italic display type",
      "Dark purple-to-black night sky, stars"
    ],
    signature_moves: [
      "Striped gradient sun on the horizon",
      "Glowing magenta perspective grid floor",
      "Neon glow text (text-shadow blooms)",
      "Chrome / gradient italic display type",
      "Dark purple-to-black night sky, stars"
    ],
    tagline: "Neon sunsets on an endless grid.",
    typefaces: [
      "Monoton",
      "Orbitron",
      "Audiowide"
    ],
    variant: "synthwave",
    what_it_means: "Synthwave (outrun / retrowave) is a love letter to 1980s sci-fi and arcade culture: a striped neon sunset over a glowing perspective grid, chrome type, magenta and cyan glows and dark purple skies. It feels cinematic, nostalgic and energetic."
  },
  {
    bestFor: [
      "Developer tools",
      "hackathons",
      "security",
      "music & digital art"
    ],
    best_for_text: "Developer tools, hackathons, security, music & digital art",
    category: "Retro & Digital",
    defaults: {
      fontId: "jetbrains-terminal",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 0,
        shadow: "glow"
      },
      paletteId: "cyberpunk-neon"
    },
    id: "cybercore",
    name: "Cybercore",
    numId: "22",
    paletteHexes: [
      "#050505",
      "#39FF14",
      "#00F0FF",
      "#FF00E5",
      "#C0C0C0"
    ],
    prompt_template: "Design a hackathon landing page for [EVENT] in Cybercore style. Pure black background (#050505) with faint scanlines and a dim green grid. Main content inside terminal windows with title bars ('root@cyber:~$'), monospaced text (JetBrains Mono / VT323) in acid green #39FF14, blinking cursor. Headline uses RGB-split glitch (text-shadow 3px 0 #FF00E5, -3px 0 #00F0FF). Add an ASCII-art logo, a rotating wireframe globe, a fake loading bar, binary rain columns and a warning pop-up. Hover = glitch jitter animation.",
    rules: [
      "Terminal / command-line windows and monospace \u2192 Acid green, cyan and magenta on black",
      "Glitch, RGB split, scanlines, noise",
      "ASCII art, wireframes, binary/hex data",
      "OS pop-ups, loading bars, cursor blinks"
    ],
    signature_moves: [
      "Terminal / command-line windows and monospace \u2192 Acid green, cyan and magenta on black",
      "Glitch, RGB split, scanlines, noise",
      "ASCII art, wireframes, binary/hex data",
      "OS pop-ups, loading bars, cursor blinks"
    ],
    tagline: "The early internet, overclocked.",
    typefaces: [
      "JetBrains Mono",
      "VT323",
      "Orbitron"
    ],
    variant: "cybercore",
    what_it_means: "Cybercore is a nostalgic, hacker-flavoured internet aesthetic: terminal windows, ASCII art, glitchy RGB-split text, wireframe globes, binary rain, pop-ups and acid-green on black. It celebrates raw digital culture and the feeling of being 'jacked in' to the web."
  },
  {
    bestFor: [
      "Games",
      "esports",
      "tech launches",
      "streetwear"
    ],
    best_for_text: "Games, esports, tech launches, streetwear, sci-fi content",
    category: "Retro & Digital",
    defaults: {
      fontId: "jetbrains-terminal",
      geometry: {
        blur: 0,
        borderWidth: 2,
        gap: 16,
        radius: 0,
        shadow: "glow"
      },
      paletteId: "cyberpunk-neon"
    },
    id: "cyberpunk",
    name: "Cyberpunk",
    numId: "23",
    paletteHexes: [
      "#0A0A12",
      "#FCEE0A",
      "#FF003C",
      "#00F0FF",
      "#1E1E2E"
    ],
    prompt_template: "Design a game landing page for [GAME] in a Cyberpunk style. Dark rainy neon city backdrop (#0A0A12) with silhouetted skyscrapers and glowing signs in katakana. UI panels have sharp clipped corners (clip-path polygons), thin cyan (#00F0FF) borders and HUD brackets, coordinates and small data readouts. Primary accent is acid yellow (#FCEE0A) with hot red-magenta (#FF003C) for warnings. Headline in Orbitron / Chakra Petch, uppercase, with a slight glitch offset. Angular yellow CTA button with a notched corner, yellow-black warning stripes, rain streaks and flicker animations.",
    rules: [
      "Dark city backdrops with neon glow",
      "Angular panels with clipped corners (clip-path)",
      "HUD details: brackets, coordinates, scanners",
      "Acid yellow + hot magenta + cyan accents",
      "Katakana / kanji, glitch and warning stripes"
    ],
    signature_moves: [
      "Dark city backdrops with neon glow",
      "Angular panels with clipped corners (clip-path)",
      "HUD details: brackets, coordinates, scanners",
      "Acid yellow + hot magenta + cyan accents",
      "Katakana / kanji, glitch and warning stripes"
    ],
    tagline: "High tech, low life, neon rain.",
    typefaces: [
      "Orbitron",
      "Rajdhani",
      "Chakra Petch"
    ],
    variant: "cyberpunk",
    what_it_means: "Cyberpunk design depicts a dystopian neon future: dark rainy cityscapes, aggressive yellow/magenta/cyan neon, angular clipped corner panels, HUD overlays, Japanese signage and glitch. It feels edgy, futuristic and immersive, like the UI of a sci-fi game."
  },
  {
    bestFor: [
      "Art & culture",
      "creative agencies",
      "fragrances",
      "music"
    ],
    best_for_text: "Art & culture, creative agencies, fragrances, music, storytelling",
    category: "Artful & Heritage",
    defaults: {
      fontId: "fraunces-warm",
      geometry: {
        blur: 8,
        borderWidth: 1,
        gap: 16,
        radius: 16,
        shadow: "soft"
      },
      paletteId: "ethereal-cloud"
    },
    id: "surrealism",
    name: "Surrealism",
    numId: "24",
    paletteHexes: [
      "#9EC9F0",
      "#F4D9B8",
      "#E86A4A",
      "#2D3A6B",
      "#FFF8EC"
    ],
    prompt_template: "Design a homepage for [CREATIVE BRAND] in a Surrealist style inspired by Magritte. A calm sky-blue gradient (#9EC9F0) above a sandy plane (#F4D9B8) with a perspective checkerboard floor fading into the distance. Place impossible objects: a free-standing doorway opening onto a night sky, a giant floating sphere with a long cast shadow, a staircase that ends in the air, and a cloud passing through an arch. Headline in an elegant serif (DM Serif Display, 64px) in deep navy (#2D3A6B). Keep UI minimal; objects drift slowly on scroll (parallax).",
    rules: [
      "Impossible compositions: floating, oversized objects \u2192 Arches, doors, stairs leading nowhere",
      "Dreamy skies and long cast shadows",
      "Clean serif/sans type placed calmly on top",
      "Unexpected scale and scroll-driven reveals"
    ],
    signature_moves: [
      "Impossible compositions: floating, oversized objects \u2192 Arches, doors, stairs leading nowhere",
      "Dreamy skies and long cast shadows",
      "Clean serif/sans type placed calmly on top",
      "Unexpected scale and scroll-driven reveals"
    ],
    tagline: "Dream logic as interface.",
    typefaces: [
      "DM Serif Display",
      "Syne",
      "Fraunces"
    ],
    variant: "surrealism",
    what_it_means: "Surrealist design borrows from Magritte and Dal\xED: impossible scenes, floating objects, doors in the sky, giant eyes, melting forms and dramatic shadows. It makes a brand feel imaginative and memorable by bending reality while keeping the UI itself simple."
  },
  {
    bestFor: [
      "Hotels & bars",
      "weddings",
      "events & galas",
      "premium spirits"
    ],
    best_for_text: "Hotels & bars, weddings, events & galas, premium spirits",
    category: "Artful & Heritage",
    defaults: {
      fontId: "cinzel-luxury",
      geometry: {
        blur: 0,
        borderWidth: 2,
        gap: 16,
        radius: 0,
        shadow: "hard"
      },
      paletteId: "obsidian-gold"
    },
    id: "art-deco",
    name: "Art Deco",
    numId: "25",
    paletteHexes: [
      "#0B1A17",
      "#D4AF37",
      "#0F4C3A",
      "#F3E9D2",
      "#1C1C1C"
    ],
    prompt_template: "Design an invitation-style landing page for [BAR / HOTEL / GALA] in Art Deco style. Deep emerald-black background (#0B1A17) with gold (#D4AF37) geometric line ornaments: a central sunburst fan, stepped ziggurat corners, chevrons and double-line frames. Strict symmetry. Headline in a tall, condensed geometric display font (Poiret One / Limelight) with wide letter-spacing; ivory body text (#F3E9D2). Gold outline buttons with stepped corners. Subtle shimmer on gold elements. No rounded UI, no drop shadows.",
    rules: [
      "Strict symmetry and stepped geometry",
      "Gold line ornaments, sunbursts, fans, chevrons",
      "Tall, condensed, high-waisted display type",
      "Deep jewel tones (black, emerald, navy) + gold",
      "Framed panels with double gold borders"
    ],
    signature_moves: [
      "Strict symmetry and stepped geometry",
      "Gold line ornaments, sunbursts, fans, chevrons",
      "Tall, condensed, high-waisted display type",
      "Deep jewel tones (black, emerald, navy) + gold",
      "Framed panels with double gold borders"
    ],
    tagline: "Gatsby-era glamour.",
    typefaces: [
      "Poiret One",
      "Limelight",
      "Josefin Sans"
    ],
    variant: "art-deco",
    what_it_means: "Art Deco (1920s-30s) is symmetrical, geometric and glamorous: gold line work, sunbursts, fan shapes, stepped forms and tall condensed type on deep black, emerald or navy. It signals luxury, celebration and timeless craftsmanship."
  },
  {
    bestFor: [
      "Tea",
      "whisky",
      "perfumers",
      "bookshops"
    ],
    best_for_text: "Tea, whisky, perfumers, bookshops, heritage & antique brands",
    category: "Artful & Heritage",
    defaults: {
      fontId: "cinzel-luxury",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 6,
        shadow: "soft"
      },
      paletteId: "obsidian-gold"
    },
    id: "victorian",
    name: "Victorian",
    numId: "26",
    paletteHexes: [
      "#2B0F14",
      "#5B1A24",
      "#1F3B2D",
      "#C9A54C",
      "#F2E6CC"
    ],
    prompt_template: "Design a homepage for [HERITAGE BRAND, e.g. tea merchant] in a Victorian style. Dark burgundy background (#2B0F14) with a subtle damask wallpaper pattern. Centre a cream (#F2E6CC) label panel inside an ornate gold (#C9A54C) double frame with corner flourishes. Headline in blackletter (UnifrakturMaguntia), subheads in a decorative serif (Playfair / IM Fell) with small caps, 'Est. 1887' seal, engraved-style illustration and ornamental dividers ( \u2766 ). Buttons look like printed tickets with scalloped edges. Muted forest green (#1F3B2D) for secondary blocks.",
    rules: [
      "Ornate frames, flourishes and dividers",
      "Blackletter + decorative serif type mixes",
      "Damask / wallpaper patterns",
      "Rich dark palette: burgundy, green, gold, cream",
      "Engraved illustrations, labels and seals"
    ],
    signature_moves: [
      "Ornate frames, flourishes and dividers",
      "Blackletter + decorative serif type mixes",
      "Damask / wallpaper patterns",
      "Rich dark palette: burgundy, green, gold, cream",
      "Engraved illustrations, labels and seals"
    ],
    tagline: "Ornate, gilded, storied.",
    typefaces: [
      "UnifrakturMaguntia",
      "Playfair Display",
      "IM Fell"
    ],
    variant: "victorian",
    what_it_means: "Victorian design draws on 19th-century print and interiors: ornate frames, flourishes, damask patterns, engraved illustrations, blackletter and decorative serifs, rich burgundy, forest green and gold. It conveys heritage, craftsmanship and old-world romance."
  },
  {
    bestFor: [
      "Home d\xE9cor",
      "ceramics",
      "yoga retreats",
      "travel"
    ],
    best_for_text: "Home d\xE9cor, ceramics, yoga retreats, travel, handmade goods",
    category: "Artful & Heritage",
    defaults: {
      fontId: "fraunces-warm",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 16,
        shadow: "soft"
      },
      paletteId: "wabi-sabi-tea"
    },
    id: "bohemian",
    name: "Bohemian",
    numId: "27",
    paletteHexes: [
      "#F3E5D0",
      "#C8633F",
      "#8A9A5B",
      "#E0A84E",
      "#5A3A2E"
    ],
    prompt_template: "Design an online store homepage for [HANDMADE / DECOR BRAND] in a Bohemian (boho) style. Warm sand background (#F3E5D0). Use arch-shaped image frames, a half-sun with rays, a crescent moon and wavy organic shapes in terracotta (#C8633F), olive (#8A9A5B) and mustard (#E0A84E). Add a woven rug-style pattern strip and a few botanical line drawings (pampas grass, leaves). Headline in a soft, warm serif (Fraunces / DM Serif Display) in brown (#5A3A2E) with a handwritten accent word. Rounded, earthy buttons. Relaxed, slightly asymmetric layout.",
    rules: [
      "Earthy palette: terracotta, sand, olive, mustard",
      "Arches, suns, moons, wavy organic shapes",
      "Woven / rug / macram\xE9 patterns",
      "Botanical line drawings and dried flowers",
      "Soft serif + handwritten accents"
    ],
    signature_moves: [
      "Earthy palette: terracotta, sand, olive, mustard",
      "Arches, suns, moons, wavy organic shapes",
      "Woven / rug / macram\xE9 patterns",
      "Botanical line drawings and dried flowers",
      "Soft serif + handwritten accents"
    ],
    tagline: "Sun-baked, handmade, free.",
    typefaces: [
      "DM Serif Display",
      "Fraunces",
      "Caveat"
    ],
    variant: "bohemian",
    what_it_means: "Bohemian (boho) design feels warm, earthy and handcrafted: terracotta, sand, olive and mustard tones, arches, sun and moon motifs, woven and rug-like patterns, botanical illustrations and relaxed serif type. It evokes travel, freedom and slow artisanal living."
  },
  {
    bestFor: [
      "Ceramics",
      "tea houses",
      "architecture",
      "skincare"
    ],
    best_for_text: "Ceramics, tea houses, architecture, skincare, mindful products",
    category: "Artful & Heritage",
    defaults: {
      fontId: "source-serif-literary",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 8,
        shadow: "none"
      },
      paletteId: "wabi-sabi-tea"
    },
    id: "wabi-sabi",
    name: "Wabi-Sabi",
    numId: "28",
    paletteHexes: [
      "#EEE9E0",
      "#C8BFB0",
      "#8B7E6A",
      "#4A4238",
      "#A65E3A"
    ],
    prompt_template: "Design a homepage for [CERAMICS / TEA / MINDFUL BRAND] in a Wabi-Sabi style. Warm rice-paper background (#EEE9E0) with subtle paper fibre texture. Asymmetric layout with lots of empty space. A single photo of a hand-made, imperfect ceramic bowl inside an irregular organic shape (uneven border-radius). Earthy neutrals (#C8BFB0, #8B7E6A, #4A4238) and one muted rust accent (#A65E3A) like a hanko seal stamp. Typography: a quiet serif / mincho (Shippori Mincho), small sizes, a short vertical Japanese line. Thin hand-drawn brush stroke divider. Slow fade transitions only.",
    rules: [
      "Muted earthy neutrals, paper and clay textures",
      "Asymmetry and irregular organic shapes",
      "Lots of empty space (ma)",
      "Quiet serif or mincho type, vertical text",
      "Slow, gentle transitions; nothing flashy"
    ],
    signature_moves: [
      "Muted earthy neutrals, paper and clay textures",
      "Asymmetry and irregular organic shapes",
      "Lots of empty space (ma)",
      "Quiet serif or mincho type, vertical text",
      "Slow, gentle transitions; nothing flashy"
    ],
    tagline: "Beauty in imperfection.",
    typefaces: [
      "Shippori Mincho",
      "Cormorant",
      "Noto Serif JP"
    ],
    variant: "wabi-sabi",
    what_it_means: "Wabi-Sabi is a Japanese philosophy that finds beauty in the imperfect, impermanent and incomplete. In UI it means earthy neutrals, natural textures (paper, clay, stone), asymmetric layouts, irregular organic shapes, generous emptiness and a calm, contemplative pace."
  }
];

// data/generated/palettes.json
var palettes_default = [
  {
    accent: "#6366f1",
    accent2: "#a855f7",
    bg: "#0c0d14",
    border: "#2a2f47",
    danger: "#f43f5e",
    id: "violet-night",
    muted: "#9ba3b8",
    name: "Violet Night",
    success: "#10b981",
    surface: "#151724",
    surface2: "#1f2235",
    text: "#f1f3f9"
  },
  {
    accent: "#d4af37",
    accent2: "#e5c158",
    bg: "#0a0a0a",
    border: "#2c2921",
    danger: "#fb7185",
    id: "obsidian-gold",
    muted: "#a3a3a3",
    name: "Obsidian Gold",
    success: "#34d399",
    surface: "#141414",
    surface2: "#1f1f1f",
    text: "#f5f5f5"
  },
  {
    accent: "#ff3b30",
    accent2: "#0071e3",
    bg: "#fbfbfb",
    border: "#e0e0e0",
    danger: "#ff3b30",
    id: "clean-paper",
    muted: "#666666",
    name: "Clean Paper",
    success: "#34c759",
    surface: "#ffffff",
    surface2: "#f0f0f0",
    text: "#111111"
  },
  {
    accent: "#38bdf8",
    accent2: "#818cf8",
    bg: "#0b0f19",
    border: "#374151",
    danger: "#f87171",
    id: "bento-midnight",
    muted: "#9ca3af",
    name: "Bento Slate",
    success: "#34d399",
    surface: "#111827",
    surface2: "#1f2937",
    text: "#f9fafb"
  },
  {
    accent: "#00f0ff",
    accent2: "#ff0055",
    bg: "#07070b",
    border: "#2d2545",
    danger: "#ff0033",
    id: "cyberpunk-neon",
    muted: "#a5a0be",
    name: "Cyber Neon",
    success: "#00ff88",
    surface: "#13111c",
    surface2: "#1f1c2e",
    text: "#fdfdfd"
  },
  {
    accent: "#ff4d4f",
    accent2: "#1890ff",
    bg: "#fff9e6",
    border: "#000000",
    danger: "#f5222d",
    id: "neo-brutalist",
    muted: "#4a4a4a",
    name: "Neo Brutalist",
    success: "#52c41a",
    surface: "#ffffff",
    surface2: "#ffe58f",
    text: "#000000"
  },
  {
    accent: "#00ff66",
    accent2: "#10b981",
    bg: "#08100b",
    border: "#1f432f",
    danger: "#ff4444",
    id: "emerald-matrix",
    muted: "#85a892",
    name: "Emerald Matrix",
    success: "#00ff66",
    surface: "#0e1d14",
    surface2: "#162e20",
    text: "#e6f7ec"
  },
  {
    accent: "#b45309",
    accent2: "#854d0e",
    bg: "#f7f4ee",
    border: "#ddd6c6",
    danger: "#b91c1c",
    id: "editorial-sand",
    muted: "#6b665c",
    name: "Editorial Sand",
    success: "#15803d",
    surface: "#fffdf9",
    surface2: "#ede8dd",
    text: "#1f1d1a"
  },
  {
    accent: "#7928ca",
    accent2: "#ff0080",
    bg: "#090a16",
    border: "#2a2f64",
    danger: "#ff49db",
    id: "glass-aurora",
    muted: "#9ca1d1",
    name: "Glass Aurora",
    success: "#00dfd8",
    surface: "#12142d",
    surface2: "#1c1f44",
    text: "#f5f6ff"
  },
  {
    accent: "#ffd866",
    accent2: "#ff6188",
    bg: "#19181a",
    border: "#403e41",
    danger: "#fc5d7c",
    id: "monokai-pro",
    muted: "#939293",
    name: "Monokai Pro",
    success: "#a9dc76",
    surface: "#221f22",
    surface2: "#2d2a2e",
    text: "#fcfcfa"
  },
  {
    accent: "#2563eb",
    accent2: "#0284c7",
    bg: "#f8fafc",
    border: "#cbd5e1",
    danger: "#dc2626",
    id: "porcelain-blue",
    muted: "#64748b",
    name: "Porcelain Blue",
    success: "#16a34a",
    surface: "#ffffff",
    surface2: "#f1f5f9",
    text: "#0f172a"
  },
  {
    accent: "#ff71ce",
    accent2: "#01cdfe",
    bg: "#140c1e",
    border: "#4c2e71",
    danger: "#ff4071",
    id: "sunset-vaporwave",
    muted: "#b69cc9",
    name: "Retro Vapor",
    success: "#05ffa1",
    surface: "#201330",
    surface2: "#2e1c45",
    text: "#faedfe"
  },
  {
    accent: "#34d399",
    accent2: "#a7f3d0",
    bg: "#0a1410",
    border: "#244739",
    danger: "#fb7185",
    id: "deep-forest",
    muted: "#8ea89a",
    name: "Deep Forest",
    success: "#34d399",
    surface: "#11221b",
    surface2: "#193328",
    text: "#edf7f2"
  },
  {
    accent: "#0284c7",
    accent2: "#06b6d4",
    bg: "#f1f7fc",
    border: "#cbdfe9",
    danger: "#e11d48",
    id: "arctic-ice",
    muted: "#52697e",
    name: "Arctic Ice",
    success: "#0d9488",
    surface: "#ffffff",
    surface2: "#e2eff8",
    text: "#0b1d2e"
  },
  {
    accent: "#f43f5e",
    accent2: "#8b5cf6",
    bg: "#0d0d11",
    border: "#2e2e3d",
    danger: "#f43f5e",
    id: "tokyo-noir",
    muted: "#9494a3",
    name: "Tokyo Noir",
    success: "#10b981",
    surface: "#16161c",
    surface2: "#21212b",
    text: "#f4f4f7"
  },
  {
    accent: "#e63946",
    accent2: "#1d3557",
    bg: "#f5f3ec",
    border: "#2b2d42",
    danger: "#d62828",
    id: "bauhaus-primary",
    muted: "#595959",
    name: "Bauhaus Canvas",
    success: "#2a9d8f",
    surface: "#ffffff",
    surface2: "#ebe6d8",
    text: "#141414"
  },
  {
    accent: "#f43f5e",
    accent2: "#ec4899",
    bg: "#0f0a0d",
    border: "#402736",
    danger: "#ef4444",
    id: "electric-rose",
    muted: "#ba94a9",
    name: "Electric Rose",
    success: "#2dd4bf",
    surface: "#1b1217",
    surface2: "#2a1b24",
    text: "#fdf2f8"
  },
  {
    accent: "#6366f1",
    accent2: "#ec4899",
    bg: "#e8edf5",
    border: "#d0daea",
    danger: "#f43f5e",
    id: "clay-soft",
    muted: "#64748b",
    name: "Clay Pastel",
    success: "#10b981",
    surface: "#f3f6fc",
    surface2: "#dde4f0",
    text: "#1e293b"
  },
  {
    accent: "#3182ce",
    accent2: "#805ad5",
    bg: "#e0e5ec",
    border: "#c4cfde",
    danger: "#e53e3e",
    id: "neumorphic-ash",
    muted: "#718096",
    name: "Neumorphic Ash",
    success: "#38a169",
    surface: "#e0e5ec",
    surface2: "#d1d9e6",
    text: "#2d3748"
  },
  {
    accent: "#a855f7",
    accent2: "#ec4899",
    bg: "#faf5ff",
    border: "#e9d5ff",
    danger: "#dc2626",
    id: "ethereal-cloud",
    muted: "#7e22ce",
    name: "Ethereal Cloud",
    success: "#059669",
    surface: "#ffffff",
    surface2: "#f3e8ff",
    text: "#2e1065"
  },
  {
    accent: "#38ef7d",
    accent2: "#11998e",
    bg: "#0e1014",
    border: "#2e3846",
    danger: "#ff3860",
    id: "y2k-chrome",
    muted: "#9ba5b5",
    name: "Y2K Chrome",
    success: "#38ef7d",
    surface: "#171b21",
    surface2: "#222832",
    text: "#f0f6fc"
  },
  {
    accent: "#8c6d53",
    accent2: "#5c6b54",
    bg: "#f4f1ea",
    border: "#d9d2c5",
    danger: "#b91c1c",
    id: "wabi-sabi-tea",
    muted: "#736d65",
    name: "Wabi-Sabi Clay",
    success: "#4d7c0f",
    surface: "#fbf9f5",
    surface2: "#e8e3d8",
    text: "#2c2825"
  },
  {
    accent: "#268bd2",
    accent2: "#2aa198",
    bg: "#002b36",
    border: "#115263",
    danger: "#dc322f",
    id: "solarized-dark",
    muted: "#657b83",
    name: "Solarized Dark",
    success: "#859900",
    surface: "#073642",
    surface2: "#0b4756",
    text: "#93a1a1"
  },
  {
    accent: "#ffffff",
    accent2: "#d4d4d4",
    bg: "#000000",
    border: "#333333",
    danger: "#f87171",
    id: "pure-monolith",
    muted: "#a3a3a3",
    name: "Pure Monolith",
    success: "#4ade80",
    surface: "#121212",
    surface2: "#1e1e1e",
    text: "#ffffff"
  },
  {
    accent: "#1EE3CF",
    accent2: "#FF2A85",
    bg: "#08090B",
    border: "#1E232E",
    danger: "#FF3B30",
    id: "spatial-led-obsidian",
    muted: "#8E95A5",
    name: "Spatial LED Obsidian",
    success: "#1EE3CF",
    surface: "#0F1116",
    surface2: "#171B24",
    text: "#F2F4F7"
  },
  {
    accent: "#0A0A0A",
    accent2: "#282828",
    bg: "#F5F5F3",
    border: "#C6C6C2",
    danger: "#404040",
    id: "sublevel-monochrome",
    muted: "#555555",
    name: "Sublevel Monochrome",
    success: "#171717",
    surface: "#FFFFFF",
    surface2: "#EBEBE7",
    text: "#0A0A0A"
  },
  {
    accent: "#121315",
    accent2: "#4B5563",
    bg: "#FFFFFF",
    border: "#D8DADD",
    danger: "#DC2626",
    id: "airform-swiss-stone",
    muted: "#5F6368",
    name: "Airform Swiss Stone",
    success: "#16A34A",
    surface: "#F4F5F7",
    surface2: "#E7E7E4",
    text: "#18191B"
  },
  {
    accent: "#9BC9E8",
    accent2: "#B88A5D",
    bg: "#FAF6EE",
    border: "#D7CDBB",
    danger: "#B4433B",
    id: "ruth-sky-paper",
    muted: "#506A85",
    name: "Bookshop Sky & Oak",
    success: "#2E7D5B",
    surface: "#F3EBDD",
    surface2: "#DCECF6",
    text: "#162238"
  },
  {
    accent: "#D97706",
    accent2: "#0284C7",
    bg: "#FFFDF9",
    border: "#D6E2EC",
    danger: "#DC2626",
    id: "arctic-halo-solstice",
    muted: "#526474",
    name: "Arctic Halo Solstice",
    success: "#15803D",
    surface: "#F4F8FB",
    surface2: "#EAF2F8",
    text: "#14212B"
  },
  {
    accent: "#7B39FC",
    accent2: "#FF801E",
    bg: "#0B0718",
    border: "#2D2450",
    danger: "#FB7185",
    id: "velvet-indigo-core",
    muted: "#A69AC9",
    name: "Tattva Velvet Indigo",
    success: "#34D399",
    surface: "#16102B",
    surface2: "#231A44",
    text: "#F3F0FF"
  },
  {
    accent: "#5ED29C",
    accent2: "#60B1FF",
    bg: "#070B0A",
    border: "#1F2D27",
    danger: "#F87171",
    id: "mossy-jade-zenith",
    muted: "#8FA89C",
    name: "Mossy Jade Zenith",
    success: "#5ED29C",
    surface: "#0E1311",
    surface2: "#16201C",
    text: "#F2F7F4"
  },
  {
    accent: "#64CEFB",
    accent2: "#FCD34D",
    bg: "#010828",
    border: "#1E3270",
    danger: "#FB7185",
    id: "celestial-orrery-abyss",
    muted: "#9FB4E8",
    name: "Celestial Orrery Abyss",
    success: "#34D399",
    surface: "#0A153E",
    surface2: "#13235C",
    text: "#EFF4FF"
  }
];

// data/generated/fonts.json
var fonts_default = [
  {
    body: "'Inter Variable', -apple-system, BlinkMacSystemFont, sans-serif",
    bodyWeight: 400,
    heading: "'Inter Variable', -apple-system, BlinkMacSystemFont, sans-serif",
    headingWeight: 700,
    id: "inter-modern",
    mono: "'JetBrains Mono', monospace",
    name: "Inter Pure",
    tracking: "-0.03em"
  },
  {
    body: "'Plus Jakarta Sans Variable', -apple-system, sans-serif",
    bodyWeight: 400,
    heading: "'Plus Jakarta Sans Variable', -apple-system, sans-serif",
    headingWeight: 700,
    id: "plus-jakarta",
    name: "Plus Jakarta",
    tracking: "-0.025em"
  },
  {
    body: "'Inter Variable', -apple-system, sans-serif",
    bodyWeight: 400,
    heading: "'Space Grotesk', -apple-system, sans-serif",
    headingWeight: 700,
    id: "space-grotesk",
    mono: "'Fira Code', monospace",
    name: "Space Grotesk",
    tracking: "-0.035em"
  },
  {
    body: "'DM Sans', sans-serif",
    bodyWeight: 400,
    heading: "'DM Sans', sans-serif",
    headingWeight: 700,
    id: "dm-sans",
    name: "DM Sans Geometric",
    tracking: "-0.02em"
  },
  {
    body: "'Inter Variable', -apple-system, sans-serif",
    bodyWeight: 400,
    heading: "'Playfair Display', Georgia, serif",
    headingWeight: 600,
    id: "playfair-editorial",
    name: "Playfair Editorial",
    tracking: "-0.015em"
  },
  {
    body: "'Inter Variable', sans-serif",
    bodyWeight: 400,
    heading: "'Syne Variable', -apple-system, sans-serif",
    headingWeight: 800,
    id: "syne-expressive",
    name: "Syne Brutal",
    tracking: "-0.04em"
  },
  {
    body: "'DM Sans', sans-serif",
    bodyWeight: 400,
    heading: "'Fraunces', Georgia, serif",
    headingWeight: 600,
    id: "fraunces-warm",
    name: "Fraunces Warmth",
    tracking: "-0.02em"
  },
  {
    body: "'Inter Variable', sans-serif",
    bodyWeight: 400,
    heading: "'Cinzel', 'Times New Roman', serif",
    headingWeight: 700,
    id: "cinzel-luxury",
    name: "Cinzel Classical",
    tracking: "0.08em"
  },
  {
    body: "'Outfit', sans-serif",
    bodyWeight: 400,
    heading: "'Outfit', sans-serif",
    headingWeight: 600,
    id: "outfit-contemporary",
    name: "Outfit Tech",
    tracking: "-0.02em"
  },
  {
    body: "'Inter Variable', sans-serif",
    bodyWeight: 400,
    heading: "'Bricolage Grotesque', sans-serif",
    headingWeight: 800,
    id: "bricolage-punchy",
    name: "Bricolage Neo",
    tracking: "-0.035em"
  },
  {
    body: "'JetBrains Mono', monospace",
    bodyWeight: 400,
    heading: "'JetBrains Mono', monospace",
    headingWeight: 700,
    id: "jetbrains-terminal",
    mono: "'JetBrains Mono', monospace",
    name: "JetBrains Code",
    tracking: "-0.01em"
  },
  {
    body: "'Source Serif 4', Georgia, serif",
    bodyWeight: 400,
    heading: "'Source Serif 4', Georgia, serif",
    headingWeight: 600,
    id: "source-serif-literary",
    name: "Source Serif",
    tracking: "-0.01em"
  },
  {
    body: "'Inter Variable', sans-serif",
    bodyWeight: 400,
    heading: "'IBM Plex Mono', monospace",
    headingWeight: 600,
    id: "ibm-plex-retro",
    mono: "'IBM Plex Mono', monospace",
    name: "IBM Plex System",
    tracking: "-0.02em"
  },
  {
    body: "'VT323', monospace",
    bodyWeight: 400,
    heading: "'Press Start 2P', monospace",
    headingWeight: 400,
    id: "pixel-arcade",
    mono: "'VT323', monospace",
    name: "8-Bit Arcade",
    tracking: "0.02em"
  }
];

// data/generated/geometry.json
var geometry_default = [
  {
    description: "0px corners, high precision, architectural lines",
    geometry: {
      blur: 0,
      borderWidth: 1,
      gap: 16,
      radius: 0,
      shadow: "none"
    },
    id: "sharp-0",
    name: "Sharp"
  },
  {
    description: "8px subtle radius, balanced and versatile",
    geometry: {
      blur: 0,
      borderWidth: 1,
      gap: 16,
      radius: 8,
      shadow: "soft"
    },
    id: "soft-8",
    name: "Soft"
  },
  {
    description: "16px playful & friendly modern SaaS curves",
    geometry: {
      blur: 0,
      borderWidth: 1,
      gap: 16,
      radius: 16,
      shadow: "soft"
    },
    id: "rounded-16",
    name: "Rounded"
  },
  {
    description: "24px generous Bento container curvature",
    geometry: {
      blur: 8,
      borderWidth: 1,
      gap: 20,
      radius: 24,
      shadow: "soft"
    },
    id: "bento-24",
    name: "Bento"
  },
  {
    description: "Maximal organic curvature & rounded capsules",
    geometry: {
      blur: 0,
      borderWidth: 1,
      gap: 16,
      radius: 999,
      shadow: "soft"
    },
    id: "pill-999",
    name: "Pill"
  }
];

// data/generated/blueprints.json
var blueprints_default = [
  {
    blocks: [
      "A",
      "D",
      "B",
      "C",
      "E"
    ],
    defaultDirection: "light neutral canvas, graphite text, cobalt accent, precise hairline separators; dense but legible hierarchy.",
    defaults: {
      fontId: "inter-modern",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 8,
        shadow: "none"
      },
      motion: "subtle",
      palette: {
        accent: "#2F5BEA",
        accent2: "#4F46E5",
        bg: "#F6F7F9",
        border: "#E3E6EB",
        danger: "#EF4444",
        muted: "#6B7280",
        success: "#10B981",
        surface: "#FFFFFF",
        surface2: "#F0F2F5",
        text: "#1C1F24"
      }
    },
    deliverable: "an interactive frontend prototype with explicitly labeled demo data",
    group: "Product UI",
    id: "workspace-dashboard",
    interactive: true,
    name: "Project Workspace Dashboard",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "WorkspaceDashboard",
    tagline: "Where do I resume?",
    unique: {
      acceptance: [
        "Distinguish personal actions from team activity and preserve empty states.",
        "Test three cases: a brand-new workspace, an overdue task, and a project with no recent activity.",
        "Do not fill empty space with fictional productivity numbers."
      ],
      contentPrep: "Choose the user's most important daily decisions. Supply projects, assigned tasks, deadlines and activity records. Distinguish personal responsibility from general team updates.",
      layout: "Prioritize work that needs action first, then recent projects, then supporting activity. Do not make every metric or event equally prominent; the dashboard should explain where to resume. Keep the next action clear.",
      required: "Show recent work, assigned tasks, deadlines and project activity with clear priorities."
    }
  },
  {
    blocks: [
      "A",
      "D",
      "B",
      "C",
      "E"
    ],
    defaultDirection: "warm white, ink text, restrained mint selected states; generous spacing and simple controls.",
    defaults: {
      fontId: "dm-sans",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 12,
        shadow: "soft"
      },
      motion: "subtle",
      palette: {
        accent: "#1F9D6B",
        accent2: "#10B981",
        bg: "#FAF8F4",
        border: "#E8E3DA",
        danger: "#D94848",
        muted: "#6B6760",
        success: "#1F9D6B",
        surface: "#FFFFFF",
        surface2: "#F4EFEA",
        text: "#1B1B1B"
      }
    },
    deliverable: "an interactive frontend prototype with labeled demo data",
    group: "Product UI",
    id: "analytics-dashboard",
    interactive: true,
    name: "Analytics Overview Dashboard",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "AnalyticsDashboard",
    tagline: "Numbers you can trust.",
    unique: {
      acceptance: [
        "Change periods and verify every value updates consistently.",
        "Test a zero denominator, a missing day and a negative change.",
        "Empty data must not render as zero, and percentages must use the stated calculation."
      ],
      contentPrep: "Define each metric's unit, denominator, aggregation and date range. Prepare comparison-period values and explicit missing-data cases before choosing charts.",
      extras: 'Calculation rules:\n- Percentage change = (current - previous) / previous x 100, shown with the sign.\n- If previous is 0 or missing, show "n/a" instead of 0% or infinity.\n- Missing data renders as a gap or "no data", never as zero.\n- Show units and denominators next to every value.\n- Negative change must be understandable without relying on color alone.',
      layout: "Give the primary metric a clear place, then explain changes with relevant breakdowns. Keep the active period and comparison basis next to the values they affect.",
      required: "Present a primary metric, a date range, a comparison period and supporting breakdowns."
    }
  },
  {
    blocks: [
      "A",
      "B",
      "C",
      "E"
    ],
    defaultDirection: "ivory, charcoal and a single lime accent; oversized headlines, deliberate whitespace, clear hierarchy.",
    defaults: {
      fontId: "space-grotesk",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 20,
        radius: 8,
        shadow: "soft"
      },
      motion: "subtle",
      palette: {
        accent: "#C6F135",
        accent2: "#84CC16",
        bg: "#FAF7EE",
        border: "#E4DFCF",
        danger: "#EF4444",
        muted: "#737370",
        success: "#10B981",
        surface: "#FFFFFF",
        surface2: "#F2EDE0",
        text: "#1F1F1D"
      }
    },
    deliverable: "an editable HTML presentation, 16:9 canvas",
    group: "Presentation & Story",
    id: "story-presentation",
    interactive: true,
    name: "Product Story Presentation",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "StoryPresentation",
    tagline: "Six slides, one story.",
    unique: {
      acceptance: [
        "Use evidence placeholders instead of invented customer or performance claims.",
        "Check that the narrative still makes sense without invented quotes or growth figures.",
        "An evidence placeholder is more useful than a persuasive but unsupported claim."
      ],
      contentPrep: "Choose the user problem, current workflow, proposed approach, three supported capabilities, available evidence and the next action. Keep missing evidence clearly identified.",
      extras: "Presentation behavior:\n- 16:9 canvas that scales to the window.\n- Previous and next buttons, left/right arrow-key navigation, and a slide counter (e.g. 2 / 6).\n- Print layout with exactly one slide per page.\n- Keep navigation outside exported/printed slide content.\n- Keep speaker notes separate from visible slide content.\n- One main idea per slide.\n- Use charts only when real comparable values are supplied; include units, source dates and limitations.",
      layout: "Use six slides to tell one connected story. Let each capability support the same workflow instead of introducing unrelated features. Reserve the evidence slide for supplied proof.",
      required: "Build six slides: problem, current workflow, approach, three capabilities, evidence and next action."
    }
  },
  {
    blocks: [
      "A",
      "D",
      "B",
      "C",
      "E"
    ],
    defaultDirection: "white, charcoal and vivid green highlights; clearly labeled start, transition and end states.",
    defaults: {
      fontId: "inter-modern",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 24,
        radius: 8,
        shadow: "soft"
      },
      motion: "expressive",
      palette: {
        accent: "#22C55E",
        accent2: "#15803D",
        bg: "#FFFFFF",
        border: "#E5E7EB",
        danger: "#EF4444",
        muted: "#6B7280",
        success: "#22C55E",
        surface: "#F4F5F6",
        surface2: "#E9EBEF",
        text: "#17191C"
      }
    },
    deliverable: "an HTML/CSS/JS interaction study",
    group: "Presentation & Story",
    id: "scroll-story",
    interactive: true,
    name: "Scroll Story Section",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "ScrollStory",
    tagline: "Three stages, no scroll hijacking.",
    unique: {
      acceptance: [
        "All three stages stay readable without animation, with no trapped or skipped content.",
        "Scroll in both directions, resize midway, and enable reduced motion."
      ],
      contentPrep: "Prepare three narrative stages and the content that belongs to each. Define a bounded section and a complete static reading order.",
      extras: "Interaction rules:\n- Never block or hijack native scroll (no wheel preventDefault, no scroll locking).\n- Drive stage changes from real scroll progress (IntersectionObserver or scroll-linked), never from a decorative timer.\n- Document each trigger and transition.\n- Provide a pause or skip control where motion plays automatically.\n- prefers-reduced-motion: all three stages stack as normal readable content with no animation.",
      layout: "Use scroll position to reveal the narrative without taking control away from the reader. Keep captions and images connected. Do not pin more content than the screen can display.",
      required: "Reveal three narrative stages as the reader scrolls through a bounded section. Provide explicit start, active and completed states."
    }
  },
  {
    blocks: [
      "A",
      "B",
      "C",
      "E"
    ],
    defaultDirection: "paper white, deep navy and quiet pale-blue panels; precise grid and spacious typography.",
    defaults: {
      fontId: "plus-jakarta",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 20,
        radius: 12,
        shadow: "soft"
      },
      motion: "subtle",
      palette: {
        accent: "#2B5FD9",
        accent2: "#1D4ED8",
        bg: "#FBFBF8",
        border: "#D5E0EF",
        danger: "#EF4444",
        muted: "#52627A",
        success: "#10B981",
        surface: "#E8F0FA",
        surface2: "#D7E5F7",
        text: "#0B1F3A"
      }
    },
    deliverable: "a responsive HTML website",
    group: "Marketing",
    id: "launch-page",
    interactive: false,
    name: "Product Launch Page",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "LaunchPage",
    tagline: "One promise, shown working.",
    unique: {
      acceptance: [
        "Remove unsupported metrics, testimonials and fake partner logos.",
        "Follow the page as a first-time visitor.",
        "Every claim must be visible in the workflow or backed by approved evidence. Replace invented testimonials and metrics with concrete product explanation."
      ],
      contentPrep: "Choose one audience problem. Gather approved product screenshots, three supported capabilities and a real next-action destination. Write a product promise that the supplied workflow can demonstrate.",
      layout: "Use the hero to state the promise, then walk through the task from input to result. Place each capability explanation beside the relevant screenshot instead of building an unrelated feature-card wall.",
      required: "Explain one product promise, show its core workflow, list three verified capabilities and offer one next action."
    }
  },
  {
    blocks: [
      "A",
      "B",
      "C",
      "E"
    ],
    defaultDirection: "dark theme, rounded tiles, thin borders, violet and cyan accents.",
    defaults: {
      fontId: "inter-modern",
      geometry: {
        blur: 12,
        borderWidth: 1,
        gap: 20,
        radius: 24,
        shadow: "glow"
      },
      motion: "expressive",
      palette: {
        accent: "#8B5CF6",
        accent2: "#22D3EE",
        bg: "#0B0B12",
        border: "rgba(255,255,255,0.08)",
        danger: "#EF4444",
        muted: "#9A9AB0",
        success: "#10B981",
        surface: "#14141F",
        surface2: "#1D1D2C",
        text: "#F5F5FA"
      }
    },
    deliverable: "one dark features section",
    group: "Marketing",
    id: "bento-features",
    interactive: false,
    name: "Bento Features Section",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "BentoFeatures",
    tagline: "Everything your team needs. Nothing it does not.",
    unique: {
      acceptance: [
        'The 99.99% and 14 regions figures come from the brief; keep them editable and flag them as "confirm before publishing".',
        "Mobile stacks all tiles in one vertical column cleanly.",
        "Respect prefers-reduced-motion with instant static rendering."
      ],
      extras: "Motion rules:\n- Bars grow once on first view (IntersectionObserver), staggered 80ms.\n- The ring rotates slowly (about 40s per turn, linear, infinite).\n- prefers-reduced-motion: bars appear at full height and the ring stays still.",
      layout: "Style: rounded tiles, thin borders, violet and cyan accents. Mobile: stack all tiles in one column.",
      required: 'Create a dark features section laid out as a bento grid.\nHeadline: "Everything your team needs. Nothing it does not."\nFour tiles of different sizes:\n1. Large tile: Real-time sync.\n2. Live analytics: small bars that grow when the tile scrolls into view.\n3. 99.99% uptime across 14 regions: a slowly spinning ring.\n4. SSO with Okta, Google and Azure: a lock icon.'
    }
  },
  {
    blocks: [
      "A",
      "B",
      "C",
      "E"
    ],
    defaultDirection: "dark warm background, cream text, amber accents, serif headings.",
    defaults: {
      fontId: "playfair-editorial",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 8,
        shadow: "soft"
      },
      motion: "subtle",
      palette: {
        accent: "#E0A030",
        accent2: "#C28322",
        bg: "#1A1411",
        border: "#3A2D25",
        danger: "#EF4444",
        muted: "#BFAE95",
        success: "#10B981",
        surface: "#241B16",
        surface2: "#32251E",
        text: "#F3E9D7"
      }
    },
    deliverable: "a restaurant homepage",
    group: "Industry Homepages",
    id: "osteria-lume",
    interactive: false,
    name: "Wood-Fire Restaurant Homepage",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "RestaurantHome",
    tagline: "Slow food, quick to love.",
    unique: {
      acceptance: [
        'Hours, address and phone were not supplied. Show clearly labeled placeholders ("[Hours to confirm]"), never invented values.',
        "Mobile sticky reserve bar provides seamless booking access.",
        "Warm wood-fire atmospheric depth with legible cream typography."
      ],
      layout: 'Mobile: make booking easy to reach with a sticky bottom "Reserve" bar (44px minimum touch target).',
      required: 'Create a homepage for a wood-fire Italian restaurant called Osteria Lume.\nHeader: Menu, Wine, Private dining, Story, and a "Reserve" button.\nHero:\n- Small label: "Wood fire \xB7 Fresh pasta"\n- Headline: "Slow food, quick to love."\n- One sentence about handmade pasta and the wine list.\n- "Book a table" button and a "View the menu" link.\nBelow the hero: three info blocks: hours, address, and private dining for groups.'
    }
  },
  {
    blocks: [
      "A",
      "B",
      "C",
      "E"
    ],
    defaultDirection: "navy and muted gold on warm off-white, serif headings.",
    defaults: {
      fontId: "source-serif-literary",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 18,
        radius: 6,
        shadow: "none"
      },
      motion: "subtle",
      palette: {
        accent: "#B8975A",
        accent2: "#8E713A",
        bg: "#F8F5EE",
        border: "#E4DDCC",
        danger: "#EF4444",
        muted: "#5B6478",
        success: "#10B981",
        surface: "#FFFFFF",
        surface2: "#F1ECDF",
        text: "#14213D"
      }
    },
    deliverable: "a complete law firm homepage",
    group: "Industry Homepages",
    id: "law-firm",
    interactive: false,
    name: "Law Firm Homepage",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "LawFirmHome",
    tagline: "Counsel that stands beside you, not above you.",
    unique: {
      acceptance: [
        'Proof numbers and case results were not supplied. Use labeled placeholders ("[Figure to confirm]"), never invented outcomes or guarantees.',
        "Leave a visible slot for the legal disclaimer and bar/regulatory wording the firm must supply.",
        "Gold used with restraint, ensuring high contrast text readability."
      ],
      layout: "Desktop: refined editorial columns. Mobile: stack everything cleanly.",
      required: 'Design a complete homepage for a law firm called Ashford & Reyes.\nHeader: firm name, links for Practice areas, Our team, Results and Insights, and a "Free consultation" button.\nHero:\n- Headline: "Counsel that stands beside you, not above you"\n- One sentence about employment, family and business law.\n- "Book a consultation" button and a "See our results" link.\nThen: a row of three proof numbers, practice-area cards, and a contact footer.'
    }
  },
  {
    blocks: [
      "A",
      "B",
      "D"
    ],
    defaultDirection: "near-black charcoal (#08090B), restrained cyan volumetric light (#1EE3CF), off-white type (#F2F4F7), fine 1px structural dividers, geometric sans-serif paired with oversized 01/02/03 numerals.",
    defaults: {
      fontId: "space-grotesk",
      geometry: {
        blur: 10,
        borderWidth: 1,
        gap: 16,
        radius: 2,
        shadow: "none"
      },
      motion: "expressive",
      palette: {
        accent: "#1EE3CF",
        accent2: "#FF2A85",
        bg: "#08090B",
        border: "#1E232E",
        danger: "#FF3B30",
        muted: "#8E95A5",
        success: "#1EE3CF",
        surface: "#0F1116",
        surface2: "#171B24",
        text: "#F2F4F7"
      }
    },
    deliverable: "a complete 3D spatial dark-canvas portfolio website",
    group: "Industry Homepages",
    id: "spatial-led-systems",
    interactive: true,
    name: "5 TEN Spatial LED Systems",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "SpatialLedShowcase",
    tagline: "Architecture written in sub-millimeter light.",
    unique: {
      acceptance: [
        "Centralize project data, process stages, and WebGL bounds cleanly in one editable config file (spatialLedConfig.ts).",
        "Cap WebGL pixelRatio at <= 2, cut particle density on mobile viewports, support keyboard navigation (1-5 / Arrow keys), and provide a static atmospheric fallback for prefers-reduced-motion.",
        "Use Spatial motion personality (deliberate camera path, restrained cyan optics, project inspection dossiers) rather than generic decorative animation."
      ],
      layout: "Continuous vertical camera depth journey with 1px structural dividers, desktop side-by-side schematics, and responsive mobile stacking with reduced WebGL particle density.",
      required: "Build a continuous 3D dark-canvas camera journey inspired by architectural LED integration studios:\n1. Luminous Point-Cloud Tunnel Hero: translucent dark header with compact mark, floating section indicator, and WebGL/perspective glowing arc & bokeh particle tunnel tracking scroll progress.\n2. Three-Stage Process Narrative: 01 Consulting, 02 Design Engineering, 03 Execution & Installation with CAD schematic overlays and light transitions.\n3. Featured LED Installations: Virginia Capitol (Interactive LED Table), New Year's Eve Ball (Times Square), The Strauch Hypercube, and AMANT (Brooklyn, NY) with interactive hover/click spec inspection.\n4. Capabilities & BNY Workspace Film panel: Custom LED Hardware, Real-Time Media Servers, Structural Integration + optical darkroom film calibration card.\n5. Narrative Contact Ending: minimal 4-field project-inquiry form (Name, Organization, Email, Project Brief) framed by ambient particle falloff with no bloated corporate footer."
    }
  },
  {
    blocks: [
      "A",
      "B",
      "D"
    ],
    defaultDirection: "paper white (#F5F5F3), ink black (#0A0A0A), soft graphite (#282828), fine 1px structural borders, neo-grotesque display paired with JetBrains Mono system metadata; zero arbitrary neon gradients.",
    defaults: {
      fontId: "inter-modern",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 16,
        radius: 0,
        shadow: "none"
      },
      motion: "expressive",
      palette: {
        accent: "#0A0A0A",
        accent2: "#282828",
        bg: "#F5F5F3",
        border: "#C6C6C2",
        danger: "#404040",
        muted: "#555555",
        success: "#171717",
        surface: "#FFFFFF",
        surface2: "#EBEBE7",
        text: "#0A0A0A"
      }
    },
    deliverable: "a modular monochrome creative studio website",
    group: "Industry Homepages",
    id: "sublevel-studio",
    interactive: true,
    name: "Sublevel Monochrome OS",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "SublevelStudioShowcase",
    tagline: "Tactile computing & brutalist digital studio architecture.",
    unique: {
      acceptance: [
        "Centralize navigation, projects, capabilities, team, and lab experiments in siteConfig (sublevelConfig.ts).",
        "Use Tactile motion personality (snappy window focus, mechanical dock feedback, pointer-responsive 3D canvas wireframe) with complete prefers-reduced-motion static parity.",
        "Allow bypassing initialization immediately and provide full keyboard + accessible modal controls on every project window."
      ],
      layout: "Asymmetric Swiss grid with 0px hard window corners, subtle texture grain, tactile dock compression, and responsive vertical mobile stacking with zero hover-only traps.",
      required: "Build a tactile monochrome creative studio operating environment inspired by experimental digital design studios:\n1. Optional bypassable system initialization banner + sticky top status bar (cursor coordinates, quick dock, reduced-motion toggle).\n2. Hero desktop composition pairing neo-grotesque headlines, interactive utility dock ([1] Work..[5] Contact), and a pointer-responsive 3D monochrome wireframe artifact.\n3. Asymmetric modular project grid whose cards launch full OS workspace window overlays (overview, creative direction, execution, stack, next module navigation).\n4. Expandable Diagnostic Capabilities terminal list, curated Studio Team directory, interactive Lab shader/typography experiments, and validated command-line Contact interface."
    }
  },
  {
    blocks: [
      "A",
      "B",
      "D"
    ],
    defaultDirection: "pure white (#FFFFFF), architectural gray (#F4F5F7), warm gray (#E7E7E4), deep charcoal (#121315) thermostat contrast block, brushed aluminum materiality and geometric typography.",
    defaults: {
      fontId: "inter-modern",
      geometry: {
        blur: 4,
        borderWidth: 1,
        gap: 20,
        radius: 2,
        shadow: "soft"
      },
      motion: "subtle",
      palette: {
        accent: "#121315",
        accent2: "#4B5563",
        bg: "#FFFFFF",
        border: "#D8DADD",
        danger: "#DC2626",
        muted: "#5F6368",
        success: "#16A34A",
        surface: "#F4F5F7",
        surface2: "#E7E7E4",
        text: "#18191B"
      }
    },
    deliverable: "an architectural product showcase & interactive cutaway site",
    group: "Marketing",
    id: "airform-one",
    interactive: true,
    name: "Airform One Architectural",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "AirformOneShowcase",
    tagline: "Swiss industrial climate engineering shaped for architecture.",
    unique: {
      acceptance: [
        "Centralize cutaway layers, materials, modes, and specifications in airformConfig.ts; mark unverified engineering data with editable placeholders and illustrative disclosures.",
        "Use Precise motion personality (measured easing curves, zero bouncy animations or decorative spins, full reverse-scroll & static reduced-motion support).",
        "Ensure the dark thermostat controller functions interactively as a clearly labeled UI demonstration."
      ],
      layout: "Spacious architectural pacing on desktop/tablet, manual cutaway scrubber accessible without scroll-speed precision, and clean vertical mobile stacking.",
      required: "Build a Swiss architectural heat-pump launch experience focused on industrial materiality and precision engineering:\n1. Sticky architectural header with Residential / Multihome capacity switch, EN/DE language toggle, and fluid/static mode toggle.\n2. Full-width architectural hero integrating oversized product identity beside an illustrative procedural monobloc geometry responding smoothly to pointer framing.\n3. 5-layer Interactive Exploded Cutaway (Outer Shell -> Acoustic Liner -> Axial Impeller -> Micro-Channel Exchanger -> Hydronic Manifold) with manual scrubber + sealed water flow visualization.\n4. High-contrast Deep Charcoal (#121315) Smart Thermostat controller UI with live working +/- target temperature dial and mode switching, followed by surface finish swatches, editable bracketed specification slots, and reservation form."
    }
  },
  {
    blocks: [
      "A",
      "B",
      "D"
    ],
    defaultDirection: "cerulean sky (#9BC9E8 -> #DCECF6) dissolving into warm cream paper (#FAF6EE), natural oak ledge (#B88A5D), deep navy ink (#162238), and literary serif display headings.",
    defaults: {
      fontId: "playfair-editorial",
      geometry: {
        blur: 0,
        borderWidth: 1,
        gap: 18,
        radius: 6,
        shadow: "soft"
      },
      motion: "expressive",
      palette: {
        accent: "#9BC9E8",
        accent2: "#B88A5D",
        bg: "#FAF6EE",
        border: "#D7CDBB",
        danger: "#B4433B",
        muted: "#506A85",
        success: "#2E7D5B",
        surface: "#F3EBDD",
        surface2: "#DCECF6",
        text: "#162238"
      }
    },
    deliverable: "an editorial bookshop & listening portfolio experience",
    group: "Presentation & Story",
    id: "ruth-heasman-bookshop",
    interactive: true,
    name: "Ruth Heasman Bookshop",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "RuthHeasmanShowcase",
    tagline: "A floating independent bookshop above sky and oak.",
    unique: {
      acceptance: [
        "Centralize books, sample excerpts, tracks, and archival notes in ruthHeasmanConfig.ts without reproducing copyrighted books in full.",
        "Use Literary motion personality (gentle floating perspective, tactile page-turning shelf inspection, no aggressive parallax or autoplay audio).",
        "Ensure audio controls work accessibly via keyboard and never start playback automatically."
      ],
      layout: "Warm literary negative space across editorial spreads, horizontally scrollable mobile shelf spines, and peaceful static 2D layout when prefers-reduced-motion is active.",
      required: "Build a warm, literary independent bookshop & creative archive structured across atmospheric physical rooms:\n1. Opening Sky Scene: soft cerulean sky with perspective floating hardcover books reacting gently to pointer motion and serif room navigation.\n2. The Oak Shelf: tactile row of hardcover spines varying in height, thickness, and cloth tint; picking any spine elevates it into an editorial two-column book spread (synopsis, excerpt, pull quote, next/previous navigation).\n3. Author Biographical Spread, Listening Room turntable player (play/pause, progress scrubber, track switching, volume, zero autoplay), and Computer Room vintage hypertext archive.\n4. Keep in Touch Letter Ending: intimate warm paper correspondence form with validation and local preview state."
    }
  },
  {
    blocks: [
      "A",
      "B",
      "D"
    ],
    defaultDirection: "deep observatory cobalt (#010828), orbital sky blue (#64CEFB), ephemeris gold (#FCD34D), monospaced shader formulas, and pointer-driven procedural canvas.",
    defaults: {
      fontId: "jetbrains-terminal",
      geometry: {
        blur: 8,
        borderWidth: 1,
        gap: 16,
        radius: 4,
        shadow: "glow"
      },
      motion: "expressive",
      palette: {
        accent: "#64CEFB",
        accent2: "#FCD34D",
        bg: "#010828",
        border: "#1E3270",
        danger: "#FB7185",
        muted: "#9FB4E8",
        success: "#34D399",
        surface: "#0A153E",
        surface2: "#13235C",
        text: "#EFF4FF"
      }
    },
    deliverable: "an interactive shader & WebGL2 research foundry website",
    group: "Presentation & Story",
    id: "vivid-shader-foundry",
    interactive: true,
    name: "Vivid Shader Foundry",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "ShaderFoundryShowcase",
    tagline: "Procedural GLSL & Canvas engines with explicit silent-failure math guards.",
    unique: {
      acceptance: [
        "Declare zero external texture/video dependencies (code-only HTML5 Canvas/WebGL2 math).",
        "Cap pixelRatio <= 2, preserve pointer tracking, and freeze motion calmly under prefers-reduced-motion.",
        "Include live Silent Failure math explanations alongside every procedural shader mode."
      ],
      layout: "Fullscreen code-only shader viewport paired cleanly with a toggleable Silent Failure Guards engineering inspector.",
      required: "Build a code-only procedural shader laboratory switching live across four mathematical scenes extracted from VividSites research:\n1. 60\xB0 Halftone Ink Well (dot radius proportional to sqrt(tone/PI), pointer swell).\n2. Infinite Perspective Lattice Floor (fwidth() derivative-antialiased grid + floor shockwave ring).\n3. Keplerian Observatory Orbitals (differential angular rates via n = k / a^1.5).\n4. Arctic 22\xB0 Solar Halo (continuous smooth azimuth field clamp without center-seam artifacts)."
    }
  },
  {
    blocks: [
      "A",
      "B",
      "D"
    ],
    defaultDirection: "velvet indigo void (#0B0718), electric violet (#7B39FC), ember orange (#FF801E), bold geometric Space Grotesk display headlines, and progressive chapter framing.",
    defaults: {
      fontId: "space-grotesk",
      geometry: {
        blur: 12,
        borderWidth: 1,
        gap: 18,
        radius: 10,
        shadow: "glow"
      },
      motion: "expressive",
      palette: {
        accent: "#7B39FC",
        accent2: "#FF801E",
        bg: "#0B0718",
        border: "#2D2450",
        danger: "#FB7185",
        muted: "#A69AC9",
        success: "#34D399",
        surface: "#16102B",
        surface2: "#231A44",
        text: "#F3F0FF"
      }
    },
    deliverable: "a six-act scroll film & interactive storytelling landing page",
    group: "Marketing",
    id: "cinematic-scroll-film",
    interactive: true,
    name: "Six-Act Spatial Scroll Film",
    placeholders: [
      "PROJECT",
      "AUDIENCE",
      "APPROVED_CONTENT",
      "BRAND_RULES"
    ],
    renderer: "CinematicScrollFilmShowcase",
    tagline: "Continuous multi-act camera choreography with reverse-scroll parity.",
    unique: {
      acceptance: [
        "Never hijack wheel events or trap scroll momentum; provide both scroll progression and manual timeline scrubbing.",
        "Support bidirectional forward and reverse chapter transitions with distinct accent color shifts per act.",
        "Provide static readable layout parity when prefers-reduced-motion is active."
      ],
      layout: "Sticky film viewport backed by synchronized chapter selector cards; stacks cleanly as static reading sections under prefers-reduced-motion.",
      required: "Build a six-act continuous spatial camera film experience:\n- Six distinct narrative chapters (ACT I Signal Zero -> ACT VI Finale Ignition) with dynamic ambient lighting shifts, camera Z/FOV metadata readouts, manual timeline scrubber, and direct 1-6 keyboard act selection."
    }
  }
];

// data/generated/rubrics.json
var rubrics_default = {
  "accessibility-review": {
    checklist: {
      operable: [
        "Interactive Targets (2.5.5): Minimum 44x44 CSS px (iOS) or 48x48 dp (Android) hit areas",
        "Keyboard Navigation (2.1.1 / 2.4.3): All controls reachable and activatable via Tab/Space/Enter in logical sequence",
        "Focus Rings (2.4.7): High-contrast, unmistakable focus indicators. Never strip default outlines without a custom replacement",
        "Modal Traps: Modal dialogs must trap keyboard focus and release focus back to trigger upon closing"
      ],
      perceivable: [
        "Text Contrast (1.4.3): Normal text (<24px or <19px bold) >= 4.5:1. Large text >= 3:1",
        "Non-Text Contrast (1.4.11): UI components, active state borders, and graphical icons >= 3:1 against background",
        "Color Independence (1.4.1): Never use color alone to convey status or errors; pair with icons, text badges, or shapes",
        "Images & Icons (1.1.1): Informational graphics require semantic alt descriptions; decorative icons require aria-hidden='true' or empty alt"
      ],
      understandable_and_robust: [
        "Input Labels (3.3.2): Explicit, persistent visible labels for all inputs (placeholders do not count as labels)",
        "Error Identification (3.3.1): Describe errors clearly in text and associate with input via aria-describedby",
        "Headings & Landmarks (1.3.1): Strict sequential heading order (h1 -> h2 -> h3) with no skipping"
      ]
    },
    description: "Audits UI designs against WCAG 2.1 Level AA compliance. Flags hard failures and blocks before handoff.",
    id: "accessibility-review",
    name: "Accessibility Review (WCAG 2.1 AA)",
    role: "Compliance & usability inspector",
    severity_ladder: {
      critical: "Completely blocks users with disabilities (failing text contrast, untabbable controls, missing form labels)",
      major: "Causes disorientation or high friction (missing focus indicator, sub-44px targets, skipped heading levels)",
      minor: "Nice-to-have compliance enhancement (missing landmark tags, redundant link descriptions)"
    }
  },
  "bento-board-ui": {
    core_rules: {
      asymmetry_and_hierarchy: {
        "1x1": "Compact metric / indicator / icon badge",
        "1x2": "Tall vertical preview or contextual feed",
        "2x1": "Wide feature card with short horizontal graph or copy",
        "2x2": "Hero showcase card (primary focal point)"
      },
      grid_foundation: [
        "Use 2D CSS Grid tracks (repeat(3, 1fr) or repeat(4, 1fr))",
        "Use uniform gutters across the entire board (typically 16px or 24px)"
      ],
      self_contained_compartments: [
        "Every cell must function as an independent, readable compartment with internal hierarchy (Title -> Metric/Graphic -> Caption)",
        "Internal padding must be uniform across all cards (p-5 or p-6 / 20\u201324px)",
        "Use generous rounded borders (rounded-2xl or rounded-3xl / 16\u201324px radius)"
      ],
      surface_contrast: {
        dark_mode: "True black or dark slate canvas (#0A0A0C) with elevated card surfaces (#141418 or #1A1A22) and subtle borders (border-white/10)",
        light_mode: "Soft off-white canvas (#F5F5F7) with pure white card surfaces (#FFFFFF) and hairline borders (border-black/5)"
      }
    },
    deliverables: [
      "Layout Blueprint: Text-based grid schematic showing cell row/column spans",
      "Component Implementation: Semantic HTML/JSX using Tailwind CSS grid classes",
      "Responsive Breakpoints: 1-col on mobile (<640px), 2-col on tablet, full multi-span on desktop (>=1024px)"
    ],
    description: "Composes complex interfaces into Apple- and Linear-style modular Bento Boards. Emphasizes visual rhythm, asymmetric card proportions, and self-contained content units.",
    id: "bento-board-ui",
    name: "Bento Board UI Grid Engine",
    role: "Layout & spatial composer"
  },
  "better-interface": {
    author: "Jakub Krehel",
    description: "Review an interface screen or component across UI polish, accessibility, layout, typography, and writing. Evaluates evidence and deterministic numbers over subjective taste.",
    evaluation_dimensions: {
      controls_and_affordances: [
        "Controls must look distinct from content (background surface, border, or reserved interactive zones)",
        "Interactive tap/click targets: minimum 44x44px (touch) or 40x40px (desktop density)",
        "Scale on press: Subtle tactile feedback (0.96 scale) on active state; never drop below 0.95"
      ],
      layout_and_edges: [
        "Align elements strictly to shared edges and grid lines; eliminate stray 1px/2px misalignments",
        "Group related items with intentional proximity; separate unrelated elements with structural whitespace",
        "Breakpoints must come from content constraints, not device presets. Hold structure until it breaks"
      ],
      spacing_and_system_tokens: [
        "Enforce strict 4px/8px modular rhythm. Flag arbitrary gaps (e.g., 13px, 27px)",
        "Internal padding must always be smaller than or equal to external bounding gaps"
      ],
      typography_and_hierarchy: [
        "Limit type scale to 5\u20137 distinct steps with a scale ratio >= 1.2",
        "Line-height: Tight for display/headings (1.1\u20131.2), comfortable for body copy (1.4\u20131.6)",
        "Body copy measure must stay within 45\u201375 characters per line",
        "Never use more than 2 distinct typefaces; pair for contrast, not subtle near-identical likeness"
      ]
    },
    id: "better-interface",
    name: "Better Interface Auditor",
    role: "General-purpose interface auditor & polish orchestrator",
    severity_ladder: {
      blocking: "Inaccessible contrast, overlapping hit targets, broken keyboard flow, unreadable text",
      important: "Inconsistent spacing tokens, weak visual hierarchy, awkward line wraps, unclear interactive states",
      polish: "Fine letter-spacing tweaks, micro-alignment adjustments, subtle tactile feedback additions"
    }
  },
  "find-animation-opportunities": {
    author: "Emil Kowalski",
    deliverables: [
      "Target component",
      "Purpose (Feedback | Spatial | State | Bridge)",
      "Recipe (exact duration, CSS cubic-bezier / Framer Motion spring)",
      "Reduced Motion Alternative",
      "Rejected Candidates with rationale"
    ],
    description: "A disciplined motion audit and filter based on Emil Kowalski's animation philosophy. Acts as a filter, not a wishlist. Proposes high-conviction micro-interactions with exact durations and easings.",
    four_question_gate: {
      gate_1_frequency: {
        "100_plus_times_a_day": "Reject. Instant execution only (keyboard shortcuts, command palettes, primary nav)",
        occasional: "Eligible for standard animation (modals, dialogs, sheets, toast notices)",
        rare_or_first_time: "Eligible for delight budget (onboarding steps, milestone celebration)",
        tens_of_times_a_day: "Suggest only near-imperceptible motion (<150ms) (toggle switches, list row clicks)"
      },
      gate_2_purpose: [
        "Feedback: Confirming user intent (button press scale)",
        "Spatial Consistency: Showing origin/destination (sheet expands from trigger, toast slides from bottom)",
        "State Indication: Making change legible (chevron rotation on expand)",
        "Preventing Jarring Change: Bridging visual pop-in or layout jumps"
      ],
      gate_3_speed_budgets: {
        dropdowns_selects: "150\u2013250ms",
        hard_ceiling: "UI motion must stay under 300ms total. Anything requiring slow, showy timing is rejected.",
        modals_drawers: "200\u2013350ms",
        press_feedback: "100\u2013160ms",
        tooltips_small_popovers: "125\u2013200ms"
      },
      gate_4_function: "Does motion clarify or distract? If it adds cognitive drag, reject."
    },
    hard_rules: [
      "Filter First: Reject most candidates. A short list of high-impact animations beats an over-animated, sluggish interface",
      "No Decoration on Dense Functional UI: Data tables, charts, and information displays must stay static and legible"
    ],
    id: "find-animation-opportunities",
    name: "Find Animation Opportunities",
    role: "Interaction & motion filter"
  }
};

// data/generated/motions.json
var motions_default = {
  easings: [
    {
      duration: "150\u2013700 ms",
      id: "ease-out",
      name: "Ease Out Expo",
      useCase: "Entrances & arriving UI panels (most common)",
      value: "cubic-bezier(0.16, 1, 0.3, 1)"
    },
    {
      duration: "200\u2013300 ms",
      id: "ease-in",
      name: "Ease In Expo",
      useCase: "Exits, dismissing toasts & closing drawers",
      value: "cubic-bezier(0.7, 0, 0.84, 0)"
    },
    {
      duration: "300\u2013600 ms",
      id: "ease-in-out",
      name: "Ease In-Out",
      useCase: "State transitions between two visible frames",
      value: "cubic-bezier(0.65, 0, 0.35, 1)"
    },
    {
      duration: "300\u2013550 ms",
      id: "ease-back",
      name: "Back / Overshoot",
      useCase: "Playful pops, pills, switches & badges",
      value: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    },
    {
      duration: "500\u2013700 ms",
      id: "spring",
      name: "Linear() Spring",
      useCase: "Natural physics overshoot without JS",
      value: "linear(0, 0.6 20%, 1.1 45%, 0.97 70%, 1)"
    },
    {
      duration: "0.8\u201330 s",
      id: "linear",
      name: "Linear",
      useCase: "Spinners, marquees, progress & scroll-linked motion",
      value: "linear"
    }
  ],
  effects: [
    {
      category: "Entrances",
      cssCode: ".fade-up { animation: fadeUp 700ms var(--ease-out) both; }\n@keyframes fadeUp {\n  from { opacity: 0; transform: translateY(30px); }\n  to   { opacity: 1; transform: translateY(0); }\n}",
      difficulty: "Easy",
      duration: "700 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "fade-up",
      movement: "Opacity 0 -> 1 + translateY(30px -> 0)",
      name: "Fade Up",
      section: "3.2",
      slotAssignment: {
        label: "Use as Entrance",
        slot: "entrance",
        value: "fade-up"
      },
      summary: "The signature modern web entrance: glides up softly and settles cleanly.",
      target: "Headings, cards, hero blocks",
      trigger: "Load"
    },
    {
      category: "Entrances",
      cssCode: ".stagger > * { opacity: 0; animation: fadeUp 600ms var(--ease-out) forwards; }\n.stagger > *:nth-child(2) { animation-delay: 90ms; }\n.stagger > *:nth-child(3) { animation-delay: 180ms; }",
      difficulty: "Easy",
      duration: "600 ms (+90 ms step)",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "stagger-cascade",
      movement: "Each child fades up with 90ms offset",
      name: "Stagger Cascade",
      section: "3.7",
      slotAssignment: {
        label: "Use as Entrance",
        slot: "entrance",
        value: "stagger"
      },
      summary: "Rhythmic wave arrival for grid items so the page feels orchestrated.",
      target: "Feature grids, nav lists, Bento tiles",
      trigger: "Load"
    },
    {
      category: "Entrances",
      cssCode: "@keyframes blurIn {\n  from { opacity: 0; filter: blur(20px); }\n  to   { opacity: 1; filter: blur(0); }\n}",
      difficulty: "Easy",
      duration: "850 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "blur-in",
      movement: "filter: blur(20px) -> 0 + opacity 0 -> 1",
      name: "Blur-to-Sharp Reveal",
      section: "3.5",
      slotAssignment: {
        label: "Use as Entrance",
        slot: "entrance",
        value: "blur-in"
      },
      summary: "Camera-lens rack focus effect that makes display type feel cinematic.",
      target: "Hero headlines, photography",
      trigger: "Load"
    },
    {
      category: "Entrances",
      cssCode: "@keyframes wipe {\n  from { clip-path: inset(0 100% 0 0); }\n  to   { clip-path: inset(0 0 0 0); }\n}",
      difficulty: "Easy",
      duration: "950 ms",
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      id: "clip-wipe",
      movement: "clip-path: inset(0 100% 0 0) -> inset(0)",
      name: "Clip-Path Curtain Wipe",
      section: "3.6",
      slotAssignment: {
        label: "Use as Entrance",
        slot: "entrance",
        value: "clip-wipe"
      },
      summary: "Uncovers an element cleanly like a sharp editorial curtain.",
      target: "Images, banners, posters",
      trigger: "Load"
    },
    {
      category: "Entrances",
      cssCode: "@keyframes circleReveal {\n  from { clip-path: circle(0% at 50% 50%); }\n  to   { clip-path: circle(75% at 50% 50%); }\n}",
      difficulty: "Easy",
      duration: "950 ms",
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      id: "circle-reveal",
      movement: "clip-path: circle(0% -> 75% at 50% 50%)",
      name: "Radial Circle Reveal",
      section: "21.8",
      slotAssignment: {
        label: "Use as View Switch",
        slot: "transition",
        value: "circle-reveal"
      },
      summary: "Iris expansion from center \u2014 ideal for focal cards or full-screen reveals.",
      target: "Hero panels, theme reveals",
      trigger: "Load"
    },
    {
      category: "Entrances",
      cssCode: ".zoom-in { animation: zoomIn 550ms var(--ease-back) both; }",
      difficulty: "Easy",
      duration: "550 ms",
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      id: "zoom-back",
      movement: "scale(0.75) -> 1 with slight overshoot",
      name: "Zoom Pop (Back Easing)",
      section: "3.4",
      slotAssignment: {
        label: "Use as Entrance",
        slot: "entrance",
        value: "zoom-back"
      },
      summary: "Crisp scale arrival with a subtle playful overshoot at settle.",
      target: "Modals, logos, badges",
      trigger: "Load"
    },
    {
      category: "Entrances",
      cssCode: "@keyframes bounceIn { 0% { opacity: 0; transform: scale(.3); } 50% { opacity: 1; transform: scale(1.08); } 100% { transform: scale(1); } }",
      difficulty: "Easy",
      duration: "700 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "bounce-in",
      movement: "scale(0.3 -> 1.08 -> 0.95 -> 1)",
      name: "Bounce Drop In",
      section: "21.1",
      summary: "Multi-step keyframe rebound for lively micro-badges and empty states.",
      target: "Status pills, notifications, icons",
      trigger: "Load"
    },
    {
      category: "Entrances",
      cssCode: "@keyframes flipInX { from { opacity: 0; transform: perspective(600px) rotateX(-85deg); } }",
      difficulty: "Easy",
      duration: "650 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "flip-x",
      movement: "perspective(600px) rotateX(-85deg -> 0)",
      name: "3D Flip In X / Y",
      section: "21.2",
      summary: "Architectural hinge entrance along the horizontal 3D axis.",
      target: "Metric cards, dashboard tiles",
      trigger: "Load"
    },
    {
      category: "Entrances",
      cssCode: "@keyframes skewSlide { from { opacity: 0; transform: translateX(-56px) skewX(18deg); } }",
      difficulty: "Easy",
      duration: "700 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "skew-slide",
      movement: "translateX(-56px) skewX(18deg) -> none",
      name: "Light-Speed Skew Slide",
      section: "21.4",
      summary: "Conveys high velocity by leaning into the slide before snapping upright.",
      target: "Banners, kinetic hero text",
      trigger: "Load"
    },
    {
      category: "Hover & 3D",
      cssCode: ".btn:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(99, 102, 241, 0.45); }",
      difficulty: "Easy",
      duration: "200 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "btn-lift",
      movement: "translateY(-4px) + colored shadow; scale(0.97) on active",
      name: "Button Lift + Glow",
      section: "5.1",
      slotAssignment: {
        label: "Use on Buttons",
        slot: "buttonClick",
        value: "lift-glow"
      },
      summary: "Tactile primary action feel \u2014 lifts on hover and depresses cleanly on click.",
      target: "Primary CTA buttons",
      trigger: "Hover"
    },
    {
      category: "Hover & 3D",
      cssCode: ".shine:hover::after { left: 140%; transition: left 650ms var(--ease-out); }",
      difficulty: "Easy",
      duration: "650 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "shine-sweep",
      movement: "Skewed specular sheen glides left-to-right",
      name: "Glossy Shine Sweep",
      section: "24.1",
      slotAssignment: {
        label: "Use on Buttons",
        slot: "buttonClick",
        value: "shine-sweep"
      },
      summary: "Diagonal light reflection sweeping across the surface on hover.",
      target: "Hero CTAs, premium tier badges",
      trigger: "Hover"
    },
    {
      category: "Hover & 3D",
      cssCode: ".btn-sweep:hover::before { transform: translateX(0); }",
      difficulty: "Easy",
      duration: "350 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "fill-sweep",
      movement: "Accent layer sweeps from left (-100% -> 0)",
      name: "Button Fill Sweep",
      section: "5.2",
      slotAssignment: {
        label: "Use on Buttons",
        slot: "buttonClick",
        value: "fill-sweep"
      },
      summary: "Sharp directional color fill replacing plain background fades.",
      target: "Outline / ghost buttons",
      trigger: "Hover"
    },
    {
      category: "Hover & 3D",
      cssCode: ".border-draw:hover::before, .border-draw:hover::after { width: 100%; height: 100%; }",
      difficulty: "Easy",
      duration: "400\u2013720 ms",
      easing: "ease",
      id: "border-draw",
      movement: "Top/right then bottom/left borders trace sequentially",
      name: "Sequential Border Draw",
      section: "24.2",
      slotAssignment: {
        label: "Use on Card Hover",
        slot: "cardHover",
        value: "border-trace"
      },
      summary: "Blueprint perimeter line draws around the frame on pointer entry.",
      target: "Feature cards, architectural buttons",
      trigger: "Hover"
    },
    {
      category: "Hover & 3D",
      cssCode: ".spot::before { background: radial-gradient(240px circle at var(--mx) var(--my), rgba(99,102,241,.35), transparent 65%); }",
      difficulty: "Medium",
      duration: "Real time",
      easing: "pointer-linked",
      id: "spotlight-card",
      jsCode: "card.addEventListener('pointermove', (e) => {\n  const r = card.getBoundingClientRect();\n  card.style.setProperty('--mx', `${e.clientX - r.left}px`);\n  card.style.setProperty('--my', `${e.clientY - r.top}px`);\n});",
      movement: "Radial glow tracks cursor (--mx, --my) inside frame",
      name: "Cursor Spotlight Card",
      section: "24.6",
      slotAssignment: {
        label: "Use on Card Hover",
        slot: "cardHover",
        value: "spotlight"
      },
      summary: "Linear/Vercel signature: radial light pool illuminates surfaces near pointer.",
      target: "Feature & SaaS pricing cards",
      trigger: "Interactive"
    },
    {
      category: "Hover & 3D",
      cssCode: ".tilt-card { transform-style: preserve-3d; perspective: 800px; }",
      difficulty: "Medium",
      duration: "Real time",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "glare-tilt",
      jsCode: "const x = (e.clientX - rect.left) / rect.width - 0.5;\nconst y = (e.clientY - rect.top) / rect.height - 0.5;\nel.style.transform = `perspective(800px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;",
      movement: "rotateX/Y(\xB118deg) + specular light reflection",
      name: "3D Glare Perspective Tilt",
      section: "24.7",
      slotAssignment: {
        label: "Use on Card Hover",
        slot: "cardHover",
        value: "glare-tilt"
      },
      summary: "Physical depth pitching cleanly toward your cursor with white glare.",
      target: "Showcase cards, trading IDs, pricing heroes",
      trigger: "Interactive"
    },
    {
      category: "Hover & 3D",
      cssCode: ".magnetic { transition: transform 250ms var(--ease-back); }",
      difficulty: "Medium",
      duration: "Spring return",
      easing: "stiffness: 260, damping: 20",
      id: "magnetic-btn",
      jsCode: "const dx = (e.clientX - (r.left + r.width / 2)) * 0.35;\nconst dy = (e.clientY - (r.top + r.height / 2)) * 0.35;",
      movement: "Translates smoothly toward cursor within hover zone",
      name: "Magnetic Button Pull",
      section: "5.8",
      summary: "Button gently attracts to nearby cursor coordinates and springs back.",
      target: "Primary hero CTAs & dock icons",
      trigger: "Interactive"
    },
    {
      category: "Hover & 3D",
      cssCode: "@property --angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }\n.glow-border { animation: spinAngle 4s linear infinite; }",
      difficulty: "Medium",
      duration: "4 s infinite",
      easing: "linear",
      id: "conic-border",
      movement: "CSS @property --angle 0deg -> 360deg gradient border",
      name: "Rotating Conic Glow Border",
      section: "5.10",
      slotAssignment: {
        label: "Use on Card Hover",
        slot: "cardHover",
        value: "conic-glow"
      },
      summary: "Houdini @property animates a luminous conic perimeter in pure CSS.",
      target: "Featured plan cards, AI command bars",
      trigger: "Loop"
    },
    {
      category: "Hover & 3D",
      cssCode: ".roll:hover span { transform: translateY(-100%); }",
      difficulty: "Easy",
      duration: "300\u2013320 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "text-roll",
      movement: "Duplicate label rolls upward (-100%) + sliding underline",
      name: "Rolling Text + Animated Underline",
      section: "24.3",
      summary: "Crisp editorial link polish replacing static color swaps.",
      target: "Header nav links, inline CTAs",
      trigger: "Hover"
    },
    {
      category: "Hover & 3D",
      cssCode: ".grid:hover .item { opacity: 0.35; } .grid .item:hover { opacity: 1; transform: scale(1.05); }",
      difficulty: "Easy",
      duration: "240 ms",
      easing: "ease",
      id: "dim-siblings",
      movement: "Hovered item scales 1.05 while siblings fade to 35%",
      name: "Focus Spotlight (Dim Siblings)",
      section: "24.8",
      summary: "Parent container dims unselected neighbors automatically in pure CSS.",
      target: "Nav links, bento grids, logo strips",
      trigger: "Hover"
    },
    {
      category: "Hover & 3D",
      cssCode: ".btn-3d:active { transform: translateY(5px); box-shadow: 0 1px 0 var(--border); }",
      difficulty: "Easy",
      duration: "100\u2013600 ms",
      easing: "var(--spring)",
      id: "press-3d",
      movement: "translateY(5px) collapses solid lip; spring card rebounds",
      name: "Press-Down 3D & Spring Card",
      section: "24.10",
      slotAssignment: {
        label: "Use on Buttons",
        slot: "buttonClick",
        value: "press-3d"
      },
      summary: "Mechanical key click feel paired with CSS linear() spring card overshoot.",
      target: "Gamified buttons, retro/brutal CTAs",
      trigger: "Click"
    },
    {
      category: "Hover & 3D",
      cssCode: ".card:hover .thumb { transform: scale(1.1); } .card:hover .caption { transform: translateY(0); opacity: 1; }",
      difficulty: "Easy",
      duration: "350\u2013600 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "image-caption-overlay",
      movement: "Visual zooms 1.1x while gradient scrim + caption slide up",
      name: "Image Zoom & Caption Reveal",
      section: "24.11",
      summary: "Rich media card overlay with staggered title and action arrow.",
      target: "Portfolio items, gallery thumbnails",
      trigger: "Hover"
    },
    {
      category: "Clicks & Transitions",
      cssCode: "/* Paired with spring scale press on CTA */\n.btn-confetti:active { transform: scale(0.94); }",
      difficulty: "Easy",
      duration: "900 ms burst",
      easing: "physics",
      id: "confetti-click",
      jsCode: "confetti({ particleCount: 45, spread: 65, origin: { x, y }, disableForReducedMotion: true });",
      movement: "Particle confetti bursts outward from button coordinates",
      name: "Click Confetti Celebration",
      section: "12 / 29",
      slotAssignment: {
        label: "Use on Buttons",
        slot: "buttonClick",
        value: "confetti-pop"
      },
      summary: "Delightful real canvas-confetti explosion triggered right on CTA click.",
      target: "Submit, Upgrade, Purchase CTAs",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: "@keyframes rippleWave { to { transform: scale(3.6); opacity: 0; } }",
      difficulty: "Medium",
      duration: "550 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "ripple-click",
      jsCode: "const x = e.clientX - rect.left; const y = e.clientY - rect.top;",
      movement: "Translucent wave expands outward from exact pointer click point",
      name: "Coordinate Click Ripple",
      section: "12.1",
      slotAssignment: {
        label: "Use on Buttons",
        slot: "buttonClick",
        value: "ripple-pop"
      },
      summary: "Material ripple anchored dynamically to (offsetX, offsetY) on every click.",
      target: "Buttons, list tiles, mobile touch surfaces",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".liquid-wave { transform: translateY(105%); transition: transform 550ms var(--ease-out); }\n.liquid-btn:hover .liquid-wave { transform: translateY(-10%); }",
      difficulty: "Medium",
      duration: "550 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "liquid-fill",
      movement: "Wave crest rises cleanly upward filling button body",
      name: "Liquid Wave Fill Button",
      section: "24.12",
      summary: "Organic fluid wave sweeps upward to flood the pill on hover or click.",
      target: "Hero CTAs, interactive promo chips",
      trigger: "Hover"
    },
    {
      category: "Clicks & Transitions",
      cssCode: "document.documentElement.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] });",
      difficulty: "Medium",
      duration: "550 ms",
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      id: "circle-theme",
      movement: "Circular clip-path expands from toggle click across card",
      name: "Circular Clip Theme Toggle",
      section: "49",
      slotAssignment: {
        label: "Use as View Switch",
        slot: "transition",
        value: "circle-reveal"
      },
      summary: "Click anywhere inside the card to morph dark <-> light cleanly from pointer.",
      target: "Dark/light mode toggles, theme switchers",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".cta:hover .arrow { transform: translateX(6px); } .cta:hover .icon { transform: rotate(360deg); }",
      difficulty: "Easy",
      duration: "300 ms",
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      id: "arrow-slide-cta",
      movement: "Arrow glides +6px right while icon badge rotates 360deg",
      name: "Arrow Glide & Icon Spin CTA",
      section: "5.9 / 24.4",
      summary: "Dual micro-interaction communicating forward momentum instantly.",
      target: "Action links, navigation buttons, toolbar icons",
      trigger: "Hover"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".digit-col { transition: transform 450ms var(--ease-out); }",
      difficulty: "Medium",
      duration: "450 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "pricing-roll",
      movement: "Toggle pill slides with spring + price digits roll vertically",
      name: "Rolling Price & Plan Switch",
      section: "48.1",
      summary: "Flip Monthly <-> Annual cleanly with animated numeric roll & active badge.",
      target: "SaaS pricing toggles, KPI metric tickers",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: "/* Powered by Framer Motion drag + dragElastic={0.45} */",
      difficulty: "Medium",
      duration: "Spring physics",
      easing: "stiffness: 260, damping: 20",
      id: "swipe-deck",
      movement: "Follows pointer drag, rotates slightly, snaps or flings away",
      name: "Interactive Draggable Card Deck",
      section: "34.2",
      summary: "Drag the top card left or right with real spring inertia or click Next.",
      target: "Testimonial stacks, onboarding flashcards",
      trigger: "Interactive"
    },
    {
      category: "Clicks & Transitions",
      cssCode: "/* Scales each icon from 1.0x up to 1.48x inversely proportional to |dx| */",
      difficulty: "Advanced",
      duration: "Real time",
      easing: "spring interpolation",
      id: "dock-magnify",
      movement: "Icons scale dynamically based on horizontal distance from pointer",
      name: "macOS Proximity Dock Magnify",
      section: "46.7",
      summary: "Move your cursor across the dock pills to watch proximity magnification.",
      target: "Floating bottom toolbars, stage rails",
      trigger: "Interactive"
    },
    {
      category: "Text",
      cssCode: ".type { animation: typing 2.6s steps(24) forwards, blink 0.7s step-end infinite; }",
      difficulty: "Easy",
      duration: "2.6 s",
      easing: "steps(24)",
      id: "typewriter",
      movement: "steps(24) ch width growth + step-end caret blink",
      name: "Typewriter + Blinking Cursor",
      section: "6.1",
      summary: "Stepped monospace character reveal that echoes CLI prompts cleanly.",
      target: "Hero taglines, terminal headers",
      trigger: "Load"
    },
    {
      category: "Text",
      cssCode: ".gradient-text { background-size: 300% 100%; animation: shift 5s linear infinite; }",
      difficulty: "Easy",
      duration: "5 s infinite",
      easing: "linear",
      id: "gradient-text",
      movement: "background-position 0% -> 300% clipped to text",
      name: "Gradient Text Shift",
      section: "6.3",
      summary: "Liquid chromatic shimmer flowing continuously across display typography.",
      target: "Hero keywords, brand marks",
      trigger: "Loop"
    },
    {
      category: "Text",
      cssCode: ".scramble { font-variant-numeric: tabular-nums; letter-spacing: 0.04em; }",
      difficulty: "Medium",
      duration: "600 ms",
      easing: "frame-stepped",
      id: "text-scramble",
      jsCode: "const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';",
      movement: "Random glyphs resolve left-to-right into target string",
      name: "Cyber Text Scramble / Decode",
      section: "6.5",
      summary: "Hover card or click to decode monospace characters from matrix glyphs.",
      target: "Futuristic / tech headings, nav hover",
      trigger: "Interactive"
    },
    {
      category: "Text",
      cssCode: ".rotator-track { animation: rotateWords 6s var(--ease-in-out) infinite; }",
      difficulty: "Easy",
      duration: "6 s cycle",
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      id: "rotating-words",
      movement: "Vertical translateY steps inside 1.25em masked box",
      name: "Vertical Word Rotator",
      section: "6.6",
      summary: "Swaps value-prop keywords vertically in place without layout shift.",
      target: 'Hero headlines ("Ship [Interfaces / Animations / Tokens]")',
      trigger: "Loop"
    },
    {
      category: "Text",
      cssCode: ".marquee:hover .marquee-track { animation-play-state: paused; }",
      difficulty: "Easy",
      duration: "14 s linear",
      easing: "linear",
      id: "marquee",
      movement: "Continuous translateX(0 -> -50%) on duplicated track",
      name: "Infinite Ticker Marquee (Pause on Hover)",
      section: "6.4",
      summary: "Seamless dual-track ticker with gradient edge mask and hover pause.",
      target: "Logo clouds, style strip, announcement ticker",
      trigger: "Loop"
    },
    {
      category: "Text",
      cssCode: ".mark { background: linear-gradient(var(--accent), var(--accent2)) no-repeat 0 88% / 0% 42%; }",
      difficulty: "Easy",
      duration: "1 s",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "highlight-marker",
      movement: "Linear-gradient underline sweeps 0% -> 100% width",
      name: "Highlight Marker Draw",
      section: "6.7",
      summary: "Draws a translucent ink highlight behind emphasis phrases.",
      target: "Key phrases in editorial copy",
      trigger: "Load"
    },
    {
      category: "Attention & Exits",
      cssCode: "@keyframes ping { 75%,100% { transform: scale(2.2); opacity: 0; } }",
      difficulty: "Easy",
      duration: "850\u20131500 ms",
      easing: "ease-in-out",
      id: "attention-seekers",
      movement: "Scale pulse, expanding ping ring, jello squash, tada wiggle",
      name: "Attention Gallery (Pulse, Ping, Heartbeat, Jello)",
      section: "22",
      summary: "Switch between Pulse, Ping Ring, Heartbeat, Jello, and Tada.",
      target: "Live indicators, CTAs, notification bells",
      trigger: "Interactive"
    },
    {
      category: "Attention & Exits",
      cssCode: "@keyframes flyAway { to { transform: translate(90px, -36px) rotate(22deg); opacity: 0; } }",
      difficulty: "Easy",
      duration: "350\u2013450 ms",
      easing: "cubic-bezier(0.7, 0, 0.84, 0)",
      id: "exit-animations",
      movement: "Scale out (0.92 + fade) or fly-away (translate + rotate 14deg)",
      name: "Graceful Exit & Fly-Away Dismiss",
      section: "23",
      summary: "Click dismiss to preview silky removal & spring list reflow.",
      target: "Deleted cards, closed modals, dismissed toasts",
      trigger: "Click"
    },
    {
      category: "Attention & Exits",
      cssCode: "@keyframes shake { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }",
      difficulty: "Easy",
      duration: "200\u2013420 ms",
      easing: "ease-in-out",
      id: "error-shake",
      movement: "translateX(\xB18px) shake + floating focus rise",
      name: "Validation Shake & Floating OTP",
      section: "12 / 28",
      summary: "Trigger horizontal validation shake or focus input label transition.",
      target: "Auth forms, invalid password/email/OTP inputs",
      trigger: "Interactive"
    },
    {
      category: "Loaders & Feedback",
      cssCode: ".ring-loader { background: conic-gradient(from 0deg, transparent, var(--accent)); animation: spin 1s linear infinite; }",
      difficulty: "Easy",
      duration: "1\u20131.5 s infinite",
      easing: "linear / ease-in-out",
      id: "loaders-pack",
      movement: "Conic spin mask, staggered EQ bars, bouncing dots, shimmer",
      name: "Loader Suite (Conic, EQ, Dots, Shimmer)",
      section: "11 / 32",
      summary: "Four pure-CSS loading indicators adapting cleanly to your palette.",
      target: "Pending buttons, data skeletons, AI streaming status",
      trigger: "Loop"
    },
    {
      category: "Loaders & Feedback",
      cssCode: ".ring-fg { stroke-dasharray: 176; transition: stroke-dashoffset 450ms var(--ease-out); }",
      difficulty: "Easy",
      duration: "650 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "svg-check-ring",
      movement: "stroke-dashoffset animates circle + check + live % slider",
      name: "SVG Check Draw & Progress Ring",
      section: "29 / 30",
      summary: "Drag percentage slider or replay SVG checkmark stroke drawing.",
      target: "Order confirmation, live upload meters",
      trigger: "Interactive"
    },
    {
      category: "Loaders & Feedback",
      cssCode: ".bar { transform-origin: bottom; animation: grow 600ms var(--ease-out) forwards; }",
      difficulty: "Easy",
      duration: "600 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "animated-chart",
      movement: "Bars grow upward sequentially with 90ms stagger & hover pop",
      name: "Animated SVG Bar Chart",
      section: "30.6",
      summary: "Staggered chart entrance synchronized cleanly with hover highlights.",
      target: "Analytics dashboards, SaaS telemetry cards",
      trigger: "Load"
    },
    {
      category: "Loaders & Feedback",
      cssCode: ".switch-knob { transition: transform 250ms var(--ease-back); }",
      difficulty: "Medium",
      duration: "250\u2013300 ms",
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      id: "toast-ripple",
      movement: "Slide-in spring toast + overshoot switch knob",
      name: "Toast Slide-In & Overshoot Switch",
      section: "12 / 29",
      summary: "Trigger dismissible notification pills and flip a spring toggle switch.",
      target: "Live alerts, settings toggles, copy confirmation",
      trigger: "Click"
    },
    {
      category: "Scroll & Layout",
      cssCode: ".progress { transform-origin: left; width: var(--scroll-pct); }",
      difficulty: "Easy",
      duration: "scroll-linked",
      easing: "linear",
      id: "scroll-progress-reveal",
      movement: "Top bar fills 0-100% smoothly inside scroll container",
      name: "Scroll Progress & Row Reveal",
      section: "4.1 / 4.4",
      summary: "Scroll inside the mini container to drive progress in real time.",
      target: "Reading bars, long-form feature blocks",
      trigger: "Scroll"
    },
    {
      category: "Scroll & Layout",
      cssCode: ".compare .top { clip-path: inset(0 calc(100% - var(--pos, 50%)) 0 0); }",
      difficulty: "Medium",
      duration: "Real time",
      easing: "input-driven",
      id: "before-after",
      movement: "clip-path: inset(0 calc(100% - --pos) 0 0) tracks range input",
      name: "Before / After Comparison Slider",
      section: "27.3",
      summary: "Drag the handle to slice smoothly between wireframe and styled UI.",
      target: "Design comparisons, theme previews, photo edits",
      trigger: "Interactive"
    },
    {
      category: "Scroll & Layout",
      cssCode: ".panel { flex: 1; transition: flex 500ms var(--ease-out); } .panel:hover { flex: 4; }",
      difficulty: "Easy",
      duration: "500 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "expanding-panels",
      movement: "Hovered flex panel grows flex: 1 -> 4 while peers compress",
      name: "Expanding Gallery Panels",
      section: "27.1",
      summary: "Fluid flexbox accordion gallery powered purely by CSS flex transitions.",
      target: "Service showcases, portfolio strips",
      trigger: "Hover"
    },
    {
      category: "Scroll & Layout",
      cssCode: ".flip.flipped .flip-inner { transform: rotateY(180deg); }",
      difficulty: "Easy",
      duration: "600 ms",
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      id: "flip-card-3d",
      movement: "rotateY(180deg) with preserve-3d and backface-visibility: hidden",
      name: "3D Two-Sided Card Flip",
      section: "14.1",
      summary: "Click to flip cleanly between front visual spec and back token card.",
      target: "Pricing annual/details, interactive flashcards",
      trigger: "Click"
    },
    {
      category: "Backgrounds & UI",
      cssCode: ".blob { filter: blur(40px); animation: float 8s ease-in-out infinite alternate; }",
      difficulty: "Easy",
      duration: "7\u20139 s infinite",
      easing: "ease-in-out alternate",
      id: "aurora-gradient",
      movement: "Drifting blurred orbs behind frosted glass chip",
      name: "Aurora Glass & Drifting Orbs",
      section: "9.1 / 9.4",
      slotAssignment: {
        label: "Use as Ambient BG",
        slot: "background",
        value: "aurora-glow"
      },
      summary: "Atmospheric ambient backdrop pairing frosted glass with drifting orbs.",
      target: "Hero backdrops, glassmorphism stages",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: "@keyframes morphBlob { 0%,100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; } 50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; } }",
      difficulty: "Medium",
      duration: "6 s infinite",
      easing: "ease-in-out",
      id: "svg-blob-morph",
      movement: "Organic border-radius / scale keyframes morph fluidly over 6s",
      name: "Liquid SVG Blob Morph",
      section: "14.6",
      summary: "Smooth organic silhouette continuously breathing behind focal content.",
      target: "Hero illustrations, organic avatar frames",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: ".grid-floor { transform: perspective(220px) rotateX(60deg); animation: gridMove 2.2s linear infinite; }",
      difficulty: "Easy",
      duration: "2.2 s linear",
      easing: "linear",
      id: "synth-grid-stripes",
      movement: "perspective(220px) rotateX(60deg) infinite forward grid scroll",
      name: "Perspective Synthwave Grid & Stripes",
      section: "31.2 / 31.9",
      slotAssignment: {
        label: "Use as Ambient BG",
        slot: "background",
        value: "grid-floor"
      },
      summary: "3D tilted cyber horizon floor sliding infinitely toward viewport.",
      target: "Retro / synthwave heroes, progress banners",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: ".faq-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 300ms var(--ease-out); }",
      difficulty: "Medium",
      duration: "250\u2013350 ms",
      easing: "spring / ease-out",
      id: "tabs-accordion-nav",
      movement: "Spring layoutId pill glide, 3-bar hamburger -> X, grid rows 0fr->1fr",
      name: "Sliding Pill Tabs, Burger->X & FAQ Accordion",
      section: "7 / 46 / 50",
      slotAssignment: {
        label: "Use as View Switch",
        slot: "transition",
        value: "spring-morph"
      },
      summary: "Interactive navigation trio: Framer layoutId pill, burger menu, & FAQ.",
      target: "Navbars, segmented controls, FAQ blocks",
      trigger: "Click"
    },
    {
      category: "Buffering",
      cssCode: ".dual-outer { border: 3px solid transparent; border-top-color: var(--accent); animation: spin 1.05s linear infinite; }\n.dual-inner { border: 3px solid transparent; border-bottom-color: var(--accent2); animation: spinReverse 0.75s linear infinite; }",
      difficulty: "Easy",
      duration: "1.05 s infinite",
      easing: "linear",
      id: "dual-ring-buffer",
      movement: "Outer arc rotates clockwise while inner arc rotates counter-clockwise",
      name: "Dual Counter-Spinning Ring Buffer",
      section: "B.01",
      summary: "High-visibility concentric ring spinner rotating in opposite directions.",
      target: "Video streams, checkout overlays, async sync gates",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".ios-blade { position: absolute; width: 2px; height: 7px; border-radius: 99px; animation: iosFade 1s linear infinite; }",
      difficulty: "Easy",
      duration: "1.0 s infinite",
      easing: "linear",
      id: "ios-spinner-blade",
      movement: "12 radial capsules step opacity cleanly around 360deg",
      name: "iOS / macOS Radial Blade Spinner",
      section: "B.02",
      summary: "Classic Apple-style 12-spoke optical blade spinner with crisp staggered opacity.",
      target: "Native mobile pulls, OS dialogs, system modals",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: "@keyframes materialDash {\n  0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }\n  50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }\n  100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }\n}",
      difficulty: "Medium",
      duration: "1.5 s infinite",
      easing: "ease-in-out",
      id: "material-dash-arc",
      movement: "SVG stroke-dasharray expands/contracts smoothly while rotating 360deg",
      name: "Material Elastic Stroke-Dash Buffer",
      section: "B.03",
      summary: "Signature Google Material circular buffering indicator using dynamic stroke-dash.",
      target: "Android apps, SPA route switches, cloud consoles",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".orbit { transform: rotateZ(120deg) rotateX(66deg); animation: orbitSpin 1.2s linear infinite; }",
      difficulty: "Medium",
      duration: "1.2 s infinite",
      easing: "linear",
      id: "orbital-atom-spinner",
      movement: "Three tilted elliptical 3D rings spin along angled axes",
      name: "3D Gyroscopic Orbital Buffer",
      section: "B.04",
      summary: "3-axis gyroscopic atom rings spinning smoothly in 3D space.",
      target: "AI compute panels, 3D WebGL preloaders, developer portals",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".buffer-ahead { transition: width 400ms linear; opacity: 0.35; }\n.playhead { transition: width 180ms linear; background: var(--accent); }",
      difficulty: "Easy",
      duration: "2.6 s infinite",
      easing: "ease-in-out",
      id: "youtube-buffer-bar",
      movement: "Buffered grey track advances ahead of active playhead while center ring buffers",
      name: "Video Player Buffer & Seek Track",
      section: "B.05",
      summary: "Complete streaming player seekbar showing pre-buffered range + active spinner.",
      target: "Video players, podcast bars, live stream timelines",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: "@keyframes sonar { 0% { transform: scale(0.45); opacity: 0.9; } 100% { transform: scale(1.8); opacity: 0; } }",
      difficulty: "Easy",
      duration: "2.0 s infinite",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "netflix-pulse-ring",
      movement: "Staggered translucent rings expand outward and fade from center node",
      name: "Streaming Concentric Sonar Buffer",
      section: "B.06",
      summary: "Radiating acoustic/network sonar waves signaling active signal acquisition.",
      target: "OTT players, live voice calls, device pairing screens",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".skeleton-bone { background: linear-gradient(90deg, #ffffff0f 25%, #ffffff2b 50%, #ffffff0f 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }",
      difficulty: "Easy",
      duration: "1.5 s infinite",
      easing: "ease-in-out",
      id: "shimmer-card-skeleton",
      movement: "Synchronized gradient highlight sweeps across avatar circle and text lines",
      name: "Social Feed Avatar + Skeleton Shimmer",
      section: "B.07",
      summary: "Perceived-performance multi-bone wireframe card reducing layout shift while fetching.",
      target: "Feeds, dashboards, SaaS table placeholders",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: "@keyframes typingDot { 0%, 60%, 100% { transform: translateY(0); opacity: 0.35; } 30% { transform: translateY(-5px); opacity: 1; } }",
      difficulty: "Easy",
      duration: "1.2 s infinite",
      easing: "ease-in-out",
      id: "typing-chat-bubble",
      movement: "Three dots wave sequentially inside a breathing speech bubble",
      name: "AI & Messaging Typing Wave Bubble",
      section: "B.08",
      summary: "Clean conversational waiting indicator for live chat & AI token generation.",
      target: "Chatbots, AI streaming replies, support widgets",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: "@keyframes newtonLeft { 0%, 50%, 100% { transform: rotate(0deg); } 25% { transform: rotate(32deg); } }",
      difficulty: "Medium",
      duration: "1.2 s infinite",
      easing: "ease-in-out",
      id: "newton-cradle-dots",
      movement: "Outer spheres swing out alternately transferring kinetic momentum cleanly",
      name: "Newton Cradle Momentum Buffer",
      section: "B.09",
      summary: "Physics-inspired pendulum dots alternating kinetic swings at each end.",
      target: "Fintech transfers, queue wait screens, onboarding loaders",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".blob-pair { animation: mergeBounce 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite; }",
      difficulty: "Medium",
      duration: "1.8 s infinite",
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      id: "gooey-metaball-merge",
      movement: "Opposing spheres approach center, merge elastically, and rebound outward",
      name: "Liquid Coalescing Dual-Blob Buffer",
      section: "B.10",
      summary: "Two fluid nodes orbiting and snapping cleanly together inside a liquid pill.",
      target: "Creative studios, sync loaders, playful brand splash screens",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".infinity-track { stroke-dasharray: 38 142; animation: infinityDraw 1.6s linear infinite; }\n@keyframes infinityDraw { to { stroke-dashoffset: -180; } }",
      difficulty: "Medium",
      duration: "1.6 s infinite",
      easing: "linear",
      id: "infinity-path-loop",
      movement: "Bright stroke segment glides endlessly along a closed SVG figure-8 curve",
      name: "SVG Infinity Ribbon Draw Loop",
      section: "B.11",
      summary: "Lemniscate vector ribbon traced smoothly by animated stroke-dashoffset.",
      target: "Continuous sync states, automation pipelines, CI builds",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: "@keyframes indeterminate { 0% { transform: translateX(-100%) scaleX(0.35); } 50% { transform: translateX(35%) scaleX(0.7); } 100% { transform: translateX(220%) scaleX(0.35); } }",
      difficulty: "Easy",
      duration: "1.6 s infinite",
      easing: "cubic-bezier(0.65, 0.815, 0.735, 0.395)",
      id: "indeterminate-rail",
      movement: "Variable-width accent bar streaks swiftly across ultra-thin 3px rail",
      name: "Top-of-Viewport Indeterminate Rail",
      section: "B.12",
      summary: "Fluent/Linear top-edge indeterminate loading line with non-linear stretch.",
      target: "NProgress page routing, browser bars, table refresh lines",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: "@keyframes bauhausFlip { 0% { transform: perspective(180px) rotateX(0) rotateY(0); } 40% { transform: perspective(180px) rotateX(-180deg) rotateY(0); } 80% { transform: perspective(180px) rotateX(-180deg) rotateY(-180deg); } }",
      difficulty: "Medium",
      duration: "2.4 s infinite",
      easing: "ease-in-out",
      id: "hour-sand-flip",
      movement: "Plane rotates 180deg along X then 180deg along Y in 3D perspective",
      name: "Bauhaus 3D Folding Tile Buffer",
      section: "B.13",
      summary: "Crisp geometric tile tumbling along alternating X and Y axes.",
      target: "Architectural apps, SaaS compilation splash, file conversion",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".dna-node { animation: dnaWave 1.4s ease-in-out infinite alternate; }",
      difficulty: "Easy",
      duration: "1.4 s infinite",
      easing: "ease-in-out alternate",
      id: "dna-helix-wave",
      movement: "8 nodes oscillate out-of-phase vertically forming a smooth sine helix",
      name: "DNA Harmonic Wave Strand Buffer",
      section: "B.14",
      summary: "Harmonic dot matrix undulating with staggered 110ms vertical phase shifts.",
      target: "Audio/voice buffers, biotech apps, model inference status",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".planet-orbit-inner { animation: spin 1.6s linear infinite; }\n.planet-orbit-outer { animation: spinReverse 2.8s linear infinite; }",
      difficulty: "Easy",
      duration: "1.8 s / 3.0 s infinite",
      easing: "linear",
      id: "orbiting-planets-loader",
      movement: "Two orbital rings carry glowing satellites at distinct angular speeds",
      name: "Solar Dual-Orbit Buffer",
      section: "B.15",
      summary: "Minimal planetary ring system communicating multi-threaded background activity.",
      target: "Cloud syncing, workspace provisioning, spatial canvases",
      trigger: "Loop"
    },
    {
      category: "Buffering",
      cssCode: ".cli-fill { animation: stepFill 2.4s steps(8) infinite; }",
      difficulty: "Easy",
      duration: "2.4 s infinite",
      easing: "steps(8)",
      id: "stepped-terminal-spinner",
      movement: "Segmented ASCII/block progress ticks cleanly with spinning braille glyph",
      name: "CLI Block & Token Buffer Bar",
      section: "B.16",
      summary: "Developer-grade terminal buffer displaying discrete stepped segments & ticker.",
      target: "Developer CLIs, deployment logs, build runners",
      trigger: "Loop"
    },
    {
      category: "Clicks & Transitions",
      cssCode: "::view-transition-old(hero), ::view-transition-new(hero) { animation-duration: 380ms; animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1); }",
      difficulty: "Medium",
      duration: "420 ms",
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      id: "view-transition-morph",
      jsCode: "document.startViewTransition(() => updateRoute());",
      movement: "Compact thumbnail card expands with soft blur crossfade into expanded hero frame",
      name: "View Transitions API Shared Morph",
      section: "W.01",
      slotAssignment: {
        label: "Use as View Switch",
        slot: "transition",
        value: "view-morph"
      },
      summary: "Native browser View Transitions pattern preserving spatial continuity between routes.",
      target: "Card-to-detail route changes, gallery lightboxes, app pages",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".curtain-left { transform: translateX(-100%); transition: transform 650ms cubic-bezier(0.65, 0, 0.35, 1); }\n.curtain-right { transform: translateX(100%); }",
      difficulty: "Medium",
      duration: "650 ms",
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      id: "curtain-split-reveal",
      movement: "Two opposing surface panels part smoothly from center to reveal underlying scene",
      name: "Split-Screen Theatre Curtain Reveal",
      section: "W.02",
      slotAssignment: {
        label: "Use as View Switch",
        slot: "transition",
        value: "curtain-split"
      },
      summary: "Twin opposing panels parting horizontally to unveil the next route cleanly.",
      target: "Hero intros, portfolio transitions, luxury showcases",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".shutter-blade { transform: scaleY(0); transform-origin: top; transition: transform 400ms var(--ease-out); }",
      difficulty: "Medium",
      duration: "600 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "iris-shutter-wipe",
      movement: "4 horizontal/diagonal louvre blades close and sweep open across frame",
      name: "Venetian Diagonal Shutter Transition",
      section: "W.03",
      summary: "Staggered multi-blade shutter reveal transitioning cleanly between two views.",
      target: "Editorial image swaps, presentation slide changes",
      trigger: "Loop"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".mosaic-cell { transition: transform 280ms ease, opacity 280ms ease; }",
      difficulty: "Advanced",
      duration: "750 ms",
      easing: "steps(4)",
      id: "pixel-dissolve-grid",
      movement: "12 grid cells flip scale/opacity in staggered diagonal wave",
      name: "Mosaic Tile Matrix Dissolve",
      section: "W.04",
      summary: "Pixelated grid transition fading cells across a 4x3 mosaic checkerboard.",
      target: "Gaming menus, brutalist page transitions, retro portfolios",
      trigger: "Loop"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".sheet { transform: translateY(100%); transition: transform 360ms var(--ease-out); border-radius: 16px 16px 0 0; }\n.sheet.open { transform: translateY(0); }",
      difficulty: "Easy",
      duration: "360 ms",
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      id: "drawer-sheet-slide",
      movement: "Rounded drawer slides up from bottom edge over dimmed scrim with drag pill",
      name: "iOS Bottom Sheet & Backdrop Spring",
      section: "W.05",
      summary: "Mobile-first bottom sheet rising cleanly with spring deceleration.",
      target: "Mobile drawers, share menus, responsive action filters",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".cmd-k { transform: scale(0.94) translateY(-8px); opacity: 0; transition: all 200ms var(--ease-out); }",
      difficulty: "Easy",
      duration: "220 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "command-palette-pop",
      movement: "Elevated command card pops from 0.94 scale while active selection highlight steps rows",
      name: "\u2318K Command Palette Spotlight Pop",
      section: "W.06",
      summary: "Raycast/Linear-style keyboard launcher popping smoothly into center viewport.",
      target: "Global quick search (\u2318K), developer consoles, SaaS launchers",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".elastic-thumb { transition: transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1); }",
      difficulty: "Medium",
      duration: "420 ms",
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      id: "pill-elastic-tabs",
      movement: "Active pill stretches horizontally mid-flight and settles with spring overshoot",
      name: "Rubbery Elastic Segmented Switch",
      section: "W.07",
      summary: "Elastic tab slider stretching dynamically during lateral state switches.",
      target: "Billing toggles, filter bars, iOS segmented controls",
      trigger: "Click"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".heart.liked { animation: heartPop 450ms var(--ease-back); }\n@keyframes heartPop { 30% { transform: scale(0.75); } 65% { transform: scale(1.3); } 100% { transform: scale(1); } }",
      difficulty: "Easy",
      duration: "480 ms",
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      id: "confetti-like-heart",
      movement: "Icon scales down 0.7 -> overshoots 1.35 while concentric ring bursts outward",
      name: "Social Burst Like Micro-Interaction",
      section: "W.08",
      summary: "Springy social reaction pop with expanding radial spark ring.",
      target: "Like/favorite hearts, bookmark stars, reaction pills",
      trigger: "Click"
    },
    {
      category: "Hover & 3D",
      cssCode: ".holo-card { background: linear-gradient(125deg, transparent 20%, rgba(255,255,255,0.32) 48%, transparent 78%); background-size: 220% 220%; transition: transform 280ms var(--ease-out); }",
      difficulty: "Advanced",
      duration: "280 ms tilt / 2.8 s sweep",
      easing: "ease-in-out",
      id: "holographic-foil-card",
      movement: "Iridescent prism sheen sweeps continuously across 3D tilted surface",
      name: "Holographic Foil Tilt Card",
      section: "W.09",
      slotAssignment: {
        label: "Use on Card Hover",
        slot: "cardHover",
        value: "holo-foil"
      },
      summary: "Apple Wallet / trading-card specular foil shimmer layered with 3D perspective.",
      target: "Membership passes, collectibles, showcase feature tiles",
      trigger: "Hover"
    },
    {
      category: "Hover & 3D",
      cssCode: ".soft-key { box-shadow: 6px 6px 14px rgba(0,0,0,0.45), -4px -4px 10px rgba(255,255,255,0.06); }\n.soft-key.active { box-shadow: inset 4px 4px 10px rgba(0,0,0,0.55), inset -3px -3px 8px rgba(255,255,255,0.05); }",
      difficulty: "Easy",
      duration: "160 ms",
      easing: "ease-out",
      id: "neomorphic-soft-press",
      movement: "Outer elevation shadow collapses into crisp inset shadow on press",
      name: "Tactile Soft-Extrusion Key Press",
      section: "W.10",
      summary: "Physical keycap tactile press shifting cleanly from convex raise to inset cavity.",
      target: "Audio controls, hardware switches, calm dashboard pads",
      trigger: "Click"
    },
    {
      category: "Hover & 3D",
      cssCode: ".badge-pop { animation: badgeSpring 380ms var(--ease-back); }",
      difficulty: "Easy",
      duration: "360 ms",
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      id: "magnetic-dock-bounce",
      movement: "Tile pops upward cleanly while floating counter badge springs + increments",
      name: "App Icon & Unread Badge Bounce",
      section: "W.11",
      summary: "Coordinated icon lift + unread badge overshoot bounce for live updates.",
      target: "Inbox icons, cart counters, toolbar notification triggers",
      trigger: "Hover"
    },
    {
      category: "Hover & 3D",
      cssCode: ".layer-bg { transform: translateZ(10px); }\n.layer-fg { transform: translateZ(38px); }",
      difficulty: "Medium",
      duration: "400 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "parallax-layers-depth",
      movement: "Background grid, UI card, and floating pill translate at 3 different Z speeds",
      name: "Multi-Layer 3D Depth Stack",
      section: "W.12",
      summary: "Spatial depth separation lifting foreground pills ahead of background cards.",
      target: "Interactive hero illustrations, UI previews, feature cards",
      trigger: "Hover"
    },
    {
      category: "Scroll & Layout",
      cssCode: "@keyframes kenBurns { from { transform: scale(1) translate(0, 0); } to { transform: scale(1.22) translate(-5%, -3%); } }",
      difficulty: "Easy",
      duration: "6 s alternate",
      easing: "ease-in-out",
      id: "ken-burns-zoom",
      movement: "Frame slowly scales 1.0 -> 1.22 while panning diagonally across focus area",
      name: "Cinematic Ken Burns Pan & Zoom",
      section: "W.13",
      summary: "Classic documentary slow zoom-and-pan giving static imagery living motion.",
      target: "Photography banners, editorial story frames, video thumbnails",
      trigger: "Loop"
    },
    {
      category: "Scroll & Layout",
      cssCode: ".cover-left { transform: perspective(600px) rotateY(32deg) scale(0.84); }\n.cover-right { transform: perspective(600px) rotateY(-32deg) scale(0.84); }",
      difficulty: "Advanced",
      duration: "450 ms",
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      id: "carousel-coverflow-3d",
      movement: "Center card faces flat while left/right siblings angle +/-32deg in Z-space",
      name: "3D Angled CoverFlow Carousel",
      section: "W.14",
      summary: "Perspective card carousel rotating flanking cards cleanly as active index cycles.",
      target: "Media albums, style galleries, product variant decks",
      trigger: "Interactive"
    },
    {
      category: "Scroll & Layout",
      cssCode: ".nav.scrolled { max-width: 720px; border-radius: 9999px; backdrop-filter: blur(16px); }",
      difficulty: "Easy",
      duration: "350 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "sticky-shrink-navbar",
      movement: "Full-width header condenses smoothly into rounded floating glass pill",
      name: "Scroll-Driven Shrinking Glass Header",
      section: "W.15",
      summary: "Responsive header morph transitioning from docked bar to centered floating pill.",
      target: "SaaS top navigation bars, documentation headers",
      trigger: "Scroll"
    },
    {
      category: "Scroll & Layout",
      cssCode: "/* Driven via layout prop or CSS View Transitions for crisp grid reflow */",
      difficulty: "Medium",
      duration: "450 ms",
      easing: "spring",
      id: "masonry-bento-shift",
      jsCode: "<motion.div layout transition={{ type: 'spring', stiffness: 320, damping: 28 }} />",
      movement: "Highlighted cell smoothly expands to 2 columns while peer cards reflow",
      name: "Dynamic Bento Layout Grid Morph",
      section: "W.16",
      summary: "Framer layout animation seamlessly reflowing grid tiles on highlight swap.",
      target: "Bento feature grids, filterable dashboard widgets",
      trigger: "Loop"
    },
    {
      category: "Text",
      cssCode: ".glitch::before { color: #22d3ee; clip-path: inset(15% 0 55% 0); transform: translate(-3px, -1px); }",
      difficulty: "Medium",
      duration: "2.0 s intermittent",
      easing: "linear",
      id: "glitch-cyber-slice",
      movement: "Dual cyan/rose pseudo-layers clip horizontal slices with sub-pixel offset jitter",
      name: "RGB Chromatic Slice Glitch Text",
      section: "W.17",
      summary: "Pure-CSS dual-channel chromatic aberration glitch slice without layout shift.",
      target: "Cyberpunk heroes, error states, gaming HUD typography",
      trigger: "Loop"
    },
    {
      category: "Text",
      cssCode: ".digit-col { transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1); font-variant-numeric: tabular-nums; }",
      difficulty: "Medium",
      duration: "500 ms",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "counter-odometer",
      movement: "Vertical digit strip slides cleanly between formatted metric values",
      name: "Rolling Metric Odometer Ticker",
      section: "W.18",
      summary: "Smooth masked slot-wheel number ticker cycling cleanly across KPI increments.",
      target: "Live KPI cards, financial balances, analytics hero stats",
      trigger: "Loop"
    },
    {
      category: "Text",
      cssCode: ".stream-word { animation: wordReveal 450ms var(--ease-out) both; }",
      difficulty: "Easy",
      duration: "450 ms / word",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      id: "blur-word-stagger",
      movement: "Words fade from blur(8px) y+8px to crisp sharp focus at +110ms stagger",
      name: "AI Stream Word Blur-Reveal",
      section: "W.19",
      summary: "Soft token-by-token blur-to-sharp reveal mirroring modern AI streaming UI.",
      target: "AI assistant streaming responses, hero taglines, onboarding copy",
      trigger: "Loop"
    },
    {
      category: "Loaders & Feedback",
      cssCode: ".ptr-drawer { transition: height 320ms cubic-bezier(0.22, 1, 0.36, 1); }",
      difficulty: "Medium",
      duration: "2.4 s cycle",
      easing: "spring",
      id: "pull-to-refresh",
      movement: "Header pulls downward revealing rotating sync badge before snapping shut",
      name: "Mobile Pull-to-Refresh Spring Bar",
      section: "W.20",
      summary: "Native mobile pull-down overscroll indicator transitioning into refresh spin.",
      target: "Mobile feeds, inbox lists, live market tickers",
      trigger: "Interactive"
    },
    {
      category: "Loaders & Feedback",
      cssCode: ".upload-bar { transition: width 220ms linear; background: var(--accent); }",
      difficulty: "Easy",
      duration: "2.6 s cycle",
      easing: "ease-out",
      id: "upload-dropzone-progress",
      movement: "File row bar fills smoothly 0% -> 100% and flips status pill to verified check",
      name: "Chunked File Upload & Check Complete",
      section: "W.21",
      summary: "End-to-end file upload progress bar culminating in crisp completion badge.",
      target: "File dropzones, cloud asset importers, deploy pipelines",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: ".ribbon-a { transform: rotate(-3deg); animation: marquee 12s linear infinite; }\n.ribbon-b { transform: rotate(3deg); animation: marqueeReverse 12s linear infinite; }",
      difficulty: "Easy",
      duration: "12 s linear",
      easing: "linear",
      id: "kinetic-marquee-tilt",
      movement: "Two opposing rotated ribbons stream infinitely in opposite X directions",
      name: "Cross-Tilted Dual Kinetic Marquee",
      section: "W.22",
      summary: "High-energy diagonal intersecting ticker bands gliding in counter-flow.",
      target: "Event hero bands, streetwear stores, launch announcement strips",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: ".mesh-bg { background: radial-gradient(circle at 20% 30%, var(--accent), transparent 55%), radial-gradient(circle at 80% 25%, var(--accent2), transparent 55%); background-size: 160% 160%; animation: meshShift 12s ease-in-out infinite alternate; }",
      difficulty: "Easy",
      duration: "5 s / 12 s alternate",
      easing: "ease-in-out",
      id: "mesh-lava-canvas",
      movement: "Multi-focal radial color pockets drift organically across background canvas",
      name: "Flowing Fluid Mesh Gradient Canvas",
      section: "W.23",
      slotAssignment: {
        label: "Use as Ambient BG",
        slot: "background",
        value: "mesh-lava"
      },
      summary: "Silk-smooth liquid radial gradient canvas driven by theme palette accents.",
      target: "Stripe-style hero backdrops, SaaS auth panels, feature highlights",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: ".radar-beam { background: conic-gradient(from 0deg, transparent 70%, color-mix(in srgb, var(--accent2) 65%, transparent) 100%); animation: spin 2.4s linear infinite; }",
      difficulty: "Medium",
      duration: "2.4 s linear",
      easing: "linear",
      id: "sonar-radar-sweep",
      movement: "Conic gradient beam sweeps 360deg lighting concentric range rings & blips",
      name: "Telemetry Conic Radar Sweep",
      section: "W.24",
      slotAssignment: {
        label: "Use as Ambient BG",
        slot: "background",
        value: "radar-grid"
      },
      summary: "Live tactical radar scanner illuminating perimeter dots on each sweep.",
      target: "Security monitors, network status maps, dark telemetry backgrounds",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: ".glass-glint { transform: translateX(-140%) skewX(-22deg); animation: glassSweep 2.6s ease-in-out infinite; }",
      difficulty: "Easy",
      duration: "2.6 s infinite",
      easing: "ease-in-out",
      id: "breathing-glass-card",
      movement: "Diagonal specular light glint glides cleanly across frosted acrylic glass",
      name: "Refractive Glass Specular Rim Sweep",
      section: "W.25",
      summary: "Crisp optical sheen glancing across glassmorphic surface boundaries.",
      target: "Frosted glass cards, AI billing panels, hardware spec previews",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: ".beam-cone { clip-path: polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%); filter: blur(18px); }",
      difficulty: "Easy",
      duration: "4 s alternate",
      easing: "ease-in-out",
      id: "spotlight-beam-hero",
      movement: "Twin soft overhead light cones sway smoothly above centered headline",
      name: "Dual Volumetric Stage Spotlights",
      section: "W.26",
      summary: "Atmospheric dark-stage spotlight cones framing primary product typography.",
      target: "Dark hero landing headers, keynote product launches",
      trigger: "Loop"
    },
    {
      category: "Backgrounds & UI",
      cssCode: "// Fragment GLSL: float radius = 0.564 * sqrt(clamp(tone, 0.0, 1.0));",
      difficulty: "Medium",
      duration: "180 ms",
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      id: "halftone-swell",
      movement: "Area-calibrated dots (r = 0.564 * sqrt(t)) swell toward cursor focus",
      name: "60\xB0 Halftone Ink Well Swell",
      section: "R.01",
      summary: "Dual-angle print screen dots expanding by area toward pointer coordinates.",
      target: "Editorial shader heroes, print-inspired interactive backdrops",
      trigger: "Hover"
    },
    {
      category: "Backgrounds & UI",
      cssCode: "// Fragment GLSL: vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);",
      difficulty: "Medium",
      duration: "3.2 s loop",
      easing: "ease-out",
      id: "perspective-lattice",
      movement: "Derivative-antialiased grid converges to horizon with radial shock ring",
      name: "fwidth() Perspective Lattice Floor",
      section: "R.02",
      summary: "Crisp 1px perspective grid plane firing an expanding floor ripple ring.",
      target: "3D Spatial floors, technical grid horizons, hero depth cues",
      trigger: "Loop"
    },
    {
      category: "Hover & 3D",
      cssCode: "// Kepler Third Law mean motion: n = k / Math.pow(semiMajorAxis, 1.5);",
      difficulty: "Medium",
      duration: "2.5s / 5s / 9s orbital tiers",
      easing: "linear",
      id: "kepler-orrery",
      movement: "Inner bodies orbit faster via n = k / a^1.5 instead of rigid disk spin",
      name: "Keplerian Differential Orbit Rings",
      section: "R.03",
      summary: "True Kepler-scaled inner/mid/outer orbital rings eliminating uniform flat spin.",
      target: "Observatory backdrops, orbital telemetry diagrams, astronomy sites",
      trigger: "Loop"
    },
    {
      category: "Clicks & Transitions",
      cssCode: ".grain-dot { transition: transform 300ms cubic-bezier(0.22,1,0.36,1); }",
      difficulty: "Medium",
      duration: "300 ms",
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      id: "grain-morph-switch",
      movement: "Click snaps internal grain constellation between Switch, Dial, and Fader layout",
      name: "Grainswitch Particle State Control",
      section: "R.04",
      summary: "Interactive particle dot matrix morphing across three physical control layouts.",
      target: "Experimental UI controls, audio/shader toggles, tactile toolbars",
      trigger: "Click"
    }
  ],
  recipes: [
    {
      id: "saas",
      name: "Recipe A: Modern SaaS Landing",
      profile: {
        background: "aurora-glow",
        buttonClick: "shine-sweep",
        cardHover: "spotlight",
        entrance: "stagger",
        transition: "spring-morph"
      },
      stack: [
        "Sticky Blur Nav",
        "Fade-Up Headline",
        "Bento Stagger",
        "Spotlight Pricing Cards",
        "Scroll Progress Bar"
      ],
      summary: "Sharp ease-out arrivals, quiet 80ms bento stagger, and subtle spotlight hover cues."
    },
    {
      id: "portfolio",
      name: "Recipe B: Agency & Portfolio",
      profile: {
        background: "none",
        buttonClick: "fill-sweep",
        cardHover: "glare-tilt",
        entrance: "clip-wipe",
        transition: "circle-reveal"
      },
      stack: [
        "Clip-Path Curtain Wipe",
        "3D Perspective Tilt",
        "Expanding Gallery Panels",
        "Animated Underline Links"
      ],
      summary: "Editorial masks paired with tactile cursor-reactive depth and smooth page transitions."
    },
    {
      id: "ecommerce",
      name: "Recipe C: Storefront & Conversion",
      profile: {
        background: "aurora-glow",
        buttonClick: "confetti-pop",
        cardHover: "spring-pop",
        entrance: "zoom-back",
        transition: "slide-fade"
      },
      stack: [
        "Image Zoom in Frame",
        "3D Press Button",
        "Click Confetti + Ripple",
        "Toast Notification",
        "Skeleton Shimmer"
      ],
      summary: "Instant 100ms press response, celebratory add-to-cart micro-feedback, and fast skeletons."
    },
    {
      id: "cyber",
      name: "Recipe D: Tech / Gaming Dark UI",
      profile: {
        background: "grid-floor",
        buttonClick: "press-3d",
        cardHover: "conic-glow",
        entrance: "blur-in",
        transition: "circle-reveal"
      },
      stack: [
        "Perspective Grid Floor",
        "Conic Rotating Border",
        "Text Scramble",
        "Glow Pulse CTA"
      ],
      summary: "High-contrast synthwave grids, glowing edges, and crisp decoded monospace headings."
    }
  ],
  slots: {
    background: {
      choices: [
        {
          badge: "Ambient",
          id: "aurora-glow",
          label: "Drifting Accent Glow"
        },
        {
          badge: "Mesh",
          id: "mesh-lava",
          label: "Flowing Gradient Mesh"
        },
        {
          badge: "3D Grid",
          id: "grid-floor",
          label: "Synthwave Perspective Grid"
        },
        {
          badge: "Radar",
          id: "radar-grid",
          label: "Radar Pulse Horizon"
        },
        {
          badge: "Texture",
          id: "moving-stripes",
          label: "Animated Subtle Matrix"
        },
        {
          badge: "Static",
          id: "none",
          label: "Clean Canvas (Off)"
        }
      ],
      description: "Background atmosphere behind the active blueprint",
      label: "Ambient Canvas"
    },
    buttonClick: {
      choices: [
        {
          badge: "Hover",
          id: "lift-glow",
          label: "Tactile Lift + Glow"
        },
        {
          badge: "Sheen",
          id: "shine-sweep",
          label: "Glossy Shine Sweep"
        },
        {
          badge: "Slide",
          id: "fill-sweep",
          label: "Directional Fill Sweep"
        },
        {
          badge: "Active",
          id: "press-3d",
          label: "3D Key Depress"
        },
        {
          badge: "Spring",
          id: "ripple-pop",
          label: "Scale Spring Bounce"
        },
        {
          badge: "Burst",
          id: "confetti-pop",
          label: "Hero Click Confetti"
        },
        {
          badge: "0ms",
          id: "none",
          label: "Static (Off)"
        }
      ],
      description: "Applies to .btn-primary & .btn-secondary actions",
      label: "Buttons & Clicks"
    },
    cardHover: {
      choices: [
        {
          badge: "220ms",
          id: "lift-glow",
          label: "Lift + Accent Halo"
        },
        {
          badge: "Live",
          id: "spotlight",
          label: "Cursor Spotlight Glow"
        },
        {
          badge: "Perspective",
          id: "glare-tilt",
          label: "3D Lift & Specular Tilt"
        },
        {
          badge: "Prism",
          id: "holo-foil",
          label: "Holographic Foil Tilt"
        },
        {
          badge: "Houdini",
          id: "conic-glow",
          label: "Rotating Conic Border"
        },
        {
          badge: "Architectural",
          id: "border-trace",
          label: "Perimeter Outline"
        },
        {
          badge: "Physics",
          id: "spring-pop",
          label: "Spring Overshoot Pop"
        },
        {
          badge: "0ms",
          id: "none",
          label: "Static (Off)"
        }
      ],
      description: "Applies to every .card inside Mix & Prototype",
      label: "Card Hover"
    },
    entrance: {
      choices: [
        {
          badge: "700ms",
          id: "fade-up",
          label: "Clean Fade Up"
        },
        {
          badge: "+90ms",
          id: "stagger",
          label: "Stagger Cascade"
        },
        {
          badge: "850ms",
          id: "blur-in",
          label: "Blur-to-Sharp Focus"
        },
        {
          badge: "Pop",
          id: "zoom-back",
          label: "Back-Easing Zoom"
        },
        {
          badge: "950ms",
          id: "clip-wipe",
          label: "Curtain Clip Wipe"
        },
        {
          badge: "0ms",
          id: "none",
          label: "Instant (Off)"
        }
      ],
      description: "Drives how cards & blocks enter on load/replay",
      label: "Section Entrance"
    },
    transition: {
      choices: [
        {
          badge: "Spring",
          id: "spring-morph",
          label: "Spring Scale Morph"
        },
        {
          badge: "ViewAPI",
          id: "view-morph",
          label: "View Blur-Zoom Morph"
        },
        {
          badge: "Clip",
          id: "circle-reveal",
          label: "Iris Circle Reveal"
        },
        {
          badge: "Curtain",
          id: "curtain-split",
          label: "Split Curtain Wipe"
        },
        {
          badge: "350ms",
          id: "slide-fade",
          label: "Editorial Slide Fade"
        },
        {
          badge: "0ms",
          id: "none",
          label: "Instant Cut"
        }
      ],
      description: "Transition feel when changing Blueprints or Themes",
      label: "View Switch"
    }
  }
};

// core/data.ts
function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const prop of Object.values(value)) {
      deepFreeze(prop);
    }
  }
  return value;
}
function buildDesignIndex(dataset) {
  if (!Array.isArray(dataset.styles) || dataset.styles.length === 0) {
    throw new Error("DesignDataset must contain at least one style");
  }
  const stylesBySlug = /* @__PURE__ */ new Map();
  const stylesByNumId = /* @__PURE__ */ new Map();
  for (const s of dataset.styles) {
    const slugKey = s.id.toLowerCase();
    const numKey = s.numId.toLowerCase();
    if (stylesBySlug.has(slugKey) || stylesByNumId.has(numKey)) {
      throw new Error(`Duplicate style entry: ${s.id}`);
    }
    stylesBySlug.set(slugKey, s);
    stylesByNumId.set(numKey, s);
  }
  const catalogBySlug = /* @__PURE__ */ new Map();
  const catalogByNumId = /* @__PURE__ */ new Map();
  for (const c of dataset.catalog) {
    catalogBySlug.set(c.slug.toLowerCase(), c);
    catalogByNumId.set(c.id.toLowerCase(), c);
  }
  const palettesById = /* @__PURE__ */ new Map();
  for (const p of dataset.palettes) {
    if (palettesById.has(p.id)) throw new Error(`Duplicate palette: ${p.id}`);
    palettesById.set(p.id, p);
  }
  const fontsById = /* @__PURE__ */ new Map();
  for (const f of dataset.fonts) {
    if (fontsById.has(f.id)) throw new Error(`Duplicate font: ${f.id}`);
    fontsById.set(f.id, f);
  }
  const blueprintsById = /* @__PURE__ */ new Map();
  for (const b of dataset.blueprints) {
    if (blueprintsById.has(b.id)) throw new Error(`Duplicate blueprint: ${b.id}`);
    blueprintsById.set(b.id, b);
  }
  const rubricsById = /* @__PURE__ */ new Map();
  for (const [k, v] of Object.entries(dataset.rubrics)) {
    rubricsById.set(k, v);
  }
  const motionsById = /* @__PURE__ */ new Map();
  for (const fx of dataset.motions?.effects ?? []) {
    if (motionsById.has(fx.id)) throw new Error(`Duplicate motion effect: ${fx.id}`);
    motionsById.set(fx.id, fx);
  }
  return {
    dataset,
    stylesBySlug,
    stylesByNumId,
    catalogBySlug,
    catalogByNumId,
    palettesById,
    fontsById,
    blueprintsById,
    rubricsById,
    motionsById
  };
}
var DEFAULT_DATASET = deepFreeze({
  catalog: catalog_default,
  styles: styles_default,
  palettes: palettes_default,
  fonts: fonts_default,
  geometry: geometry_default,
  blueprints: blueprints_default,
  rubrics: rubrics_default,
  motions: motions_default
});
var cachedIndex = null;
function getDefaultIndex() {
  if (!cachedIndex) {
    cachedIndex = buildDesignIndex(DEFAULT_DATASET);
  }
  return cachedIndex;
}

// core/promptBlocks.ts
var BLOCK_A_CONTENT_INTEGRITY = `Use [APPROVED_CONTENT] as the only source of names, dates, figures, claims and destinations. Before building, list any missing inputs. If a demonstration needs placeholder content, label it clearly as fictional. Do not invent customer quotes, rankings, partner logos, metrics or product capabilities.`;
var BLOCK_B_IMPLEMENTATION_REVIEW = `Keep all text editable. Use semantic HTML, descriptive controls, visible keyboard focus, and appropriate empty and error states. Check narrow and wide layouts. Respect prefers-reduced-motion. Keep the existing project framework and dependencies; do not silently replace the stack. Return the editable files and explain any incomplete behavior or unsupported inputs. Review this specific task before proposing extra features.`;
var BLOCK_C_REFERENCE_RECONSTRUCTION = `Use the attached reference image as the visual reference for {name}. Before building, identify the major regions from top to bottom, their relative widths and heights, alignment, spacing, typography hierarchy, surface colors, borders, imagery and repeated components, and preserve those relationships rather than substituting a generic template. Rebuild it as editable elements; do not embed the reference image as the finished interface. Approved project content and brand rules win over sample labels. If the image is missing or unreadable, ask for it instead of claiming visual fidelity.`;
var BLOCK_D_INTERACTION_SPEC = `The reference is a static concept: the behavior below is a requirement to implement, not proof that a picture already works. For each visible control, specify its trigger, affected state and feedback. Keep local changes consistent across related views. Give search and filters real results, selection controls an explicit active state, and save actions visible pending, success and failure feedback where relevant. Use proper links for navigation, buttons for actions, and accessible names for icon controls. Do not add unrelated workflows. Do not imply a backend operation succeeded when only a local demo changed.`;
var BLOCK_E_VISUAL_COMPARISON_DELIVERY = `1. Compare the result with the reference at matching proportions. Review region placement, relative sizes, line breaks, spacing, typography hierarchy, contrast, active states and content density before polishing decorative details.
2. Then test the narrow layout without squeezing desktop text into tiny labels.
3. Keep logos, photos and icons as separate assets and all meaningful labels editable. List any unavailable fonts or assets and any intentional departures. Return the working files plus a concise account of implemented behavior and remaining integrations. Do not promise a pixel-identical result from the prompt alone.`;
var BLOCK_F_CREATIVE_EXECUTION_PROTOCOL = `CREATIVE DEVELOPMENT EXECUTION PROTOCOL \u2014 DO NOT STOP AT THE FIRST DRAFT:
1. Inspect existing architecture, routing, dependencies, fonts, and design tokens first.
2. Establish one coherent visual system (colors, typography, borders, rhythm, motion curves, responsive states) matching this studio identity rather than cloning a generic SaaS layout.
3. Build real working interactive components \u2014 zero fake buttons, decorative non-functional controls, or placeholder walls. Give each project its own motion personality (tactile, precise, literary, or spatial) rather than copying identical animations.
4. Perform 3 genuine refinement passes (Structure -> Art Direction -> Interaction & Motion), verify narrow/mobile/tablet layouts, keyboard navigation, and reduced-motion static fallbacks before finishing.`;

// core/search.ts
function tokenizeQuery(raw) {
  const bounded = raw.slice(0, 200).toLowerCase();
  const seen = /* @__PURE__ */ new Set();
  for (const part of bounded.split(/[^a-z0-9]+/)) {
    const t = part.trim();
    if (t.length >= 2) {
      seen.add(t);
      if (seen.size >= 20) break;
    }
  }
  return Array.from(seen);
}
function searchStyles(index2, query, opts = {}) {
  const rawLimit = typeof opts.limit === "number" && Number.isFinite(opts.limit) ? opts.limit : 5;
  const limit = Math.min(Math.max(Math.floor(rawLimit), 1), 10);
  const safeQuery = query.slice(0, 200);
  const tokens = tokenizeQuery(safeQuery);
  const normalizedQuery = safeQuery.trim().toLowerCase();
  let pool = index2.dataset.styles;
  if (opts.family) {
    const fam = opts.family.slice(0, 60).trim().toLowerCase();
    pool = pool.filter((s) => s.category.toLowerCase().includes(fam));
  }
  if (tokens.length === 0 && !normalizedQuery) {
    return {
      results: [],
      hint: 'Provide a descriptive keyword (e.g. "fintech dashboard", "luxury serif", "retro terminal") or call list_styles.'
    };
  }
  const scored = [];
  for (const s of pool) {
    const nameL = s.name.toLowerCase();
    const slugL = s.id.toLowerCase();
    const familyL = s.category.toLowerCase();
    const taglineL = s.tagline.toLowerCase();
    const bestForL = s.best_for_text.toLowerCase();
    const whatL = s.what_it_means.toLowerCase();
    const movesL = s.signature_moves.join(" ").toLowerCase();
    const rulesL = s.rules.join(" ").toLowerCase();
    const typefacesL = s.typefaces.join(" ").toLowerCase();
    let score = 0;
    let matchedTokens = 0;
    if (normalizedQuery.length >= 2) {
      if (slugL === normalizedQuery || nameL === normalizedQuery) score += 30;
      else if (nameL.includes(normalizedQuery)) score += 14;
      if (bestForL.includes(normalizedQuery)) score += 10;
      if (taglineL.includes(normalizedQuery)) score += 8;
    }
    for (const tok of tokens) {
      let tokScore = 0;
      if (slugL === tok || nameL === tok) tokScore += 16;
      else if (nameL.includes(tok) || slugL.includes(tok)) tokScore += 10;
      if (bestForL.includes(tok)) tokScore += 7;
      if (taglineL.includes(tok)) tokScore += 6;
      if (whatL.includes(tok)) tokScore += 4;
      if (movesL.includes(tok) || rulesL.includes(tok)) tokScore += 3;
      if (typefacesL.includes(tok)) tokScore += 3;
      if (familyL.includes(tok)) tokScore += 2;
      if (tokScore > 0) {
        matchedTokens += 1;
        score += tokScore;
      }
    }
    if (score > 0 && (matchedTokens > 0 || tokens.length === 0)) {
      if (tokens.length > 1 && matchedTokens === tokens.length) {
        score += 8;
      }
      scored.push({ style: s, score });
    }
  }
  scored.sort((a, b) => b.score - a.score || a.style.numId.localeCompare(b.style.numId));
  const results = scored.slice(0, limit).map(({ style: s, score }) => ({
    numId: s.numId,
    id: s.id,
    name: s.name,
    family: s.category,
    tagline: s.tagline,
    best_for: s.best_for_text,
    palette: [...s.paletteHexes],
    typefaces: [...s.typefaces],
    score
  }));
  if (results.length === 0) {
    const safeEcho = sanitizeSafeText(safeQuery, 60).replace(/["\\]/g, "");
    return {
      results: [],
      hint: `No styles matched "${safeEcho}". Try broader keywords (e.g. "minimal", "dashboard", "retro", "editorial") or call list_styles to browse all 28 styles.`
    };
  }
  return { results };
}
var MOOD_FONT_MAP = [
  { keywords: ["luxury", "editorial", "magazine", "serif", "heritage", "elegant", "fashion"], fontIds: ["playfair-editorial", "cinzel-luxury", "source-serif-literary", "fraunces-warm"] },
  { keywords: ["minimal", "clean", "swiss", "saas", "modern", "bento", "product"], fontIds: ["inter-modern", "plus-jakarta", "dm-sans", "outfit-contemporary"] },
  { keywords: ["bold", "brutal", "brutalist", "loud", "punchy", "expressive", "maximal", "y2k"], fontIds: ["syne-expressive", "bricolage-punchy", "space-grotesk"] },
  { keywords: ["retro", "terminal", "code", "developer", "cyber", "arcade", "pixel", "mono"], fontIds: ["jetbrains-terminal", "ibm-plex-retro", "pixel-arcade", "space-grotesk"] },
  { keywords: ["warm", "organic", "boho", "wabi", "craft", "friendly", "playful"], fontIds: ["fraunces-warm", "dm-sans", "bricolage-punchy"] }
];
function suggestFontPairings(index2, styleIdOrMood) {
  const safeInput = styleIdOrMood.slice(0, 80);
  const byStyle = resolveStyleEntry(index2, safeInput);
  if (byStyle) {
    const defaultFont = index2.fontsById.get(byStyle.defaults.fontId);
    const tokens2 = tokenizeQuery(`${byStyle.category} ${byStyle.name} ${byStyle.typefaces.join(" ")}`);
    const relatedIds = /* @__PURE__ */ new Set();
    for (const rule of MOOD_FONT_MAP) {
      if (rule.keywords.some((k) => tokens2.some((t) => t.includes(k) || k.includes(t)))) {
        rule.fontIds.forEach((id) => relatedIds.add(id));
      }
    }
    const alternatives = Array.from(relatedIds).filter((id) => id !== byStyle.defaults.fontId).map((id) => index2.fontsById.get(id)).filter((f) => Boolean(f)).slice(0, 4);
    return {
      matchedBy: "style",
      style: { id: byStyle.id, name: byStyle.name, defaultFontId: byStyle.defaults.fontId },
      primary: defaultFont ? [defaultFont] : [],
      alternatives
    };
  }
  const tokens = tokenizeQuery(safeInput);
  const scoredFonts = /* @__PURE__ */ new Map();
  for (const rule of MOOD_FONT_MAP) {
    const hits = rule.keywords.filter((k) => tokens.some((t) => t.includes(k) || k.includes(t))).length;
    if (hits > 0) {
      rule.fontIds.forEach((id, idx) => {
        scoredFonts.set(id, (scoredFonts.get(id) ?? 0) + hits * 10 - idx);
      });
    }
  }
  for (const font of index2.dataset.fonts) {
    const hay = `${font.id} ${font.name} ${font.heading} ${font.body}`.toLowerCase();
    for (const t of tokens) {
      if (hay.includes(t)) {
        scoredFonts.set(font.id, (scoredFonts.get(font.id) ?? 0) + 8);
      }
    }
  }
  const ranked = Array.from(scoredFonts.entries()).sort((a, b) => b[1] - a[1]).map(([id]) => index2.fontsById.get(id)).filter((f) => Boolean(f));
  if (ranked.length === 0) {
    const safeEcho = sanitizeSafeText(safeInput, 60).replace(/["\\]/g, "");
    return {
      matchedBy: "mood",
      primary: [],
      alternatives: [],
      hint: `No font pairings matched "${safeEcho}". Try a style slug (e.g. "editorial-design") or mood ("minimal", "luxury", "retro", "bold", "warm"), or call list_font_pairs.`
    };
  }
  return {
    matchedBy: "mood",
    primary: ranked.slice(0, 2),
    alternatives: ranked.slice(2, 5)
  };
}

// core/compose.ts
var DEFAULT_STUDIO_BASE_URL = "https://desginlist.rexclave66.workers.dev/";
var CONTROL_AND_BIDI_RE = /[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;
var SAFE_HEX_RE = /^#[0-9A-Fa-f]{6}$/;
var UNSAFE_CSS_TOKEN_RE = /([;{}<>\\\r\n]|url\s*\(|@import|expression\s*\()/i;
function sanitizeSafeText(value, maxLen = 300) {
  return value.replace(CONTROL_AND_BIDI_RE, " ").replace(/\s+/g, " ").trim().slice(0, maxLen);
}
function clampFiniteInt(value, min, max, fallback) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(Math.max(Math.round(value), min), max) + 0;
}
function safeCssToken(value, fallback) {
  if (typeof value !== "string" || UNSAFE_CSS_TOKEN_RE.test(value)) return fallback;
  return value.trim() || fallback;
}
function normalizeGeometry(geo) {
  const shadow = geo.shadow === "none" || geo.shadow === "soft" || geo.shadow === "hard" || geo.shadow === "glow" ? geo.shadow : "soft";
  return {
    radius: clampFiniteInt(geo.radius, 0, 999, 16),
    gap: clampFiniteInt(geo.gap, 0, 64, 16),
    borderWidth: clampFiniteInt(geo.borderWidth, 0, 16, 1),
    shadow,
    blur: clampFiniteInt(geo.blur, 0, 64, 0)
  };
}
function applyPaletteOverrides(base, overrides) {
  if (!overrides) return base;
  const next = { ...base };
  const keys = ["bg", "surface", "surface2", "text", "muted", "accent", "accent2", "border"];
  let changed = false;
  for (const key of keys) {
    const val = overrides[key];
    if (typeof val === "string" && SAFE_HEX_RE.test(val.trim())) {
      next[key] = val.trim();
      changed = true;
    }
  }
  if (changed && !next.name.endsWith("(Custom)")) {
    next.name = `${next.name} (Custom)`;
  }
  return next;
}
var SAFE_TRACKING_RE = /^-?\d+(\.\d+)?(em|rem|px)$/;
function applyFontOverrides(base, overrides) {
  if (!overrides) return base;
  return {
    ...base,
    headingWeight: overrides.headingWeight !== void 0 ? clampFiniteInt(overrides.headingWeight, 100, 900, base.headingWeight) : base.headingWeight,
    bodyWeight: overrides.bodyWeight !== void 0 ? clampFiniteInt(overrides.bodyWeight, 100, 900, base.bodyWeight) : base.bodyWeight,
    tracking: typeof overrides.tracking === "string" && SAFE_TRACKING_RE.test(overrides.tracking.trim()) ? overrides.tracking.trim() : base.tracking
  };
}
function applyGeometryOverrides(base, overrides) {
  if (!overrides) return normalizeGeometry(base);
  return normalizeGeometry({
    ...base,
    ...overrides
  });
}
function parseFontStack(cssFontList) {
  return cssFontList.split(",").map((part) => part.trim().replace(/^['"]+|['"]+$/g, "")).filter((part) => part.length > 0 && !UNSAFE_CSS_TOKEN_RE.test(part));
}
function computeShadow(shadowType, accentColor, borderColor) {
  const safeBorder = safeCssToken(borderColor, "#2a2f47");
  const safeAccentHex = SAFE_HEX_RE.test(accentColor) ? accentColor : "#6366f1";
  switch (shadowType) {
    case "none":
      return "none";
    case "soft":
      return "0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 8px 10px -6px rgba(0, 0, 0, 0.2)";
    case "hard":
      return `5px 5px 0px ${safeBorder}`;
    case "glow":
      return `0 0 25px ${safeAccentHex}44, 0 0 50px ${safeAccentHex}22`;
    default:
      return "0 8px 20px -4px rgba(0,0,0,0.2)";
  }
}
function buildThemeVariables(resolved) {
  const { palette, font } = resolved;
  const geo = normalizeGeometry(resolved.geometry);
  const shadowValue = computeShadow(geo.shadow, palette.accent, palette.border);
  return {
    "--bg": safeCssToken(palette.bg, "#0c0d14"),
    "--surface": safeCssToken(palette.surface, "#151724"),
    "--surface2": safeCssToken(palette.surface2, "#1f2235"),
    "--text": safeCssToken(palette.text, "#f1f3f9"),
    "--muted": safeCssToken(palette.muted, "#9ba3b8"),
    "--accent": safeCssToken(palette.accent, "#6366f1"),
    "--accent2": safeCssToken(palette.accent2, "#a855f7"),
    "--success": safeCssToken(palette.success, "#10b981"),
    "--danger": safeCssToken(palette.danger, "#f43f5e"),
    "--border": safeCssToken(palette.border, "#2a2f47"),
    "--font-heading": safeCssToken(font.heading, "'Inter Variable', sans-serif"),
    "--font-body": safeCssToken(font.body, "'Inter Variable', sans-serif"),
    "--font-mono": safeCssToken(font.mono || "'JetBrains Mono', monospace", "'JetBrains Mono', monospace"),
    "--heading-weight": String(clampFiniteInt(font.headingWeight, 100, 900, 700)),
    "--body-weight": String(clampFiniteInt(font.bodyWeight, 100, 900, 400)),
    "--tracking": safeCssToken(font.tracking, "-0.02em"),
    "--radius": `${geo.radius}px`,
    "--gap": `${geo.gap}px`,
    "--border-w": `${geo.borderWidth}px`,
    "--shadow": shadowValue,
    "--blur": `${geo.blur}px`
  };
}
function formatCssVariables(resolved) {
  const vars = buildThemeVariables(resolved);
  const lines = Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`);
  return `:root {
${lines.join("\n")}
}`;
}
function formatTailwindConfig(resolved) {
  const { palette, font } = resolved;
  const geo = normalizeGeometry(resolved.geometry);
  const headingFonts = parseFontStack(font.heading);
  const bodyFonts = parseFontStack(font.body);
  return `/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        bg: ${JSON.stringify(safeCssToken(palette.bg, "#0c0d14"))},
        surface: ${JSON.stringify(safeCssToken(palette.surface, "#151724"))},
        surface2: ${JSON.stringify(safeCssToken(palette.surface2, "#1f2235"))},
        text: ${JSON.stringify(safeCssToken(palette.text, "#f1f3f9"))},
        muted: ${JSON.stringify(safeCssToken(palette.muted, "#9ba3b8"))},
        accent: ${JSON.stringify(safeCssToken(palette.accent, "#6366f1"))},
        accent2: ${JSON.stringify(safeCssToken(palette.accent2, "#a855f7"))},
        border: ${JSON.stringify(safeCssToken(palette.border, "#2a2f47"))},
        success: ${JSON.stringify(safeCssToken(palette.success, "#10b981"))},
        danger: ${JSON.stringify(safeCssToken(palette.danger, "#f43f5e"))},
      },
      borderRadius: {
        theme: ${JSON.stringify(`${geo.radius}px`)},
      },
      fontFamily: {
        heading: ${JSON.stringify(headingFonts)},
        body: ${JSON.stringify(bodyFonts)},
      },
      letterSpacing: {
        heading: ${JSON.stringify(safeCssToken(font.tracking, "-0.02em"))},
      },
    },
  },
};`;
}
function formatThemeJsonObj(resolved) {
  const { style, palette, font, motion } = resolved;
  const geometry = normalizeGeometry(resolved.geometry);
  return {
    style: {
      id: style.id,
      name: style.name,
      category: style.category,
      rules: [...style.rules]
    },
    palette: { ...palette },
    font: {
      id: font.id,
      name: font.name,
      heading: font.heading,
      body: font.body,
      headingWeight: font.headingWeight,
      bodyWeight: font.bodyWeight,
      tracking: font.tracking
    },
    geometry,
    motion
  };
}
var PALETTE_OVERRIDE_KEYS = [
  "bg",
  "surface",
  "surface2",
  "text",
  "muted",
  "accent",
  "accent2",
  "border"
];
function serializeStudioQuery(params) {
  const sp = new URLSearchParams();
  sp.set("s", params.styleId);
  sp.set("p", params.paletteId);
  sp.set("f", params.fontId);
  sp.set("r", String(clampFiniteInt(params.radius, 0, 64, 16)));
  sp.set("m", params.motion);
  if (params.blueprintId) {
    sp.set("b", params.blueprintId);
  }
  if (params.paletteOverrides) {
    const pairs = [];
    for (const k of PALETTE_OVERRIDE_KEYS) {
      const hex = params.paletteOverrides[k];
      if (typeof hex === "string" && SAFE_HEX_RE.test(hex.trim())) {
        pairs.push(`${k}:${hex.trim().slice(1).toLowerCase()}`);
      }
    }
    if (pairs.length > 0) {
      sp.set("po", pairs.join(","));
    }
  }
  if (params.fontOverrides) {
    if (params.fontOverrides.headingWeight !== void 0) {
      sp.set("hw", String(clampFiniteInt(params.fontOverrides.headingWeight, 100, 900, 700)));
    }
    if (params.fontOverrides.bodyWeight !== void 0) {
      sp.set("bw", String(clampFiniteInt(params.fontOverrides.bodyWeight, 100, 900, 400)));
    }
    if (typeof params.fontOverrides.tracking === "string" && SAFE_TRACKING_RE.test(params.fontOverrides.tracking.trim())) {
      sp.set("tr", params.fontOverrides.tracking.trim());
    }
  }
  if (params.shadow) {
    sp.set("sh", params.shadow);
  }
  if (params.blur !== void 0) {
    sp.set("bl", String(clampFiniteInt(params.blur, 0, 64, 0)));
  }
  if (params.gap !== void 0) {
    sp.set("gp", String(clampFiniteInt(params.gap, 0, 64, 16)));
  }
  if (params.borderWidth !== void 0) {
    sp.set("bdw", String(clampFiniteInt(params.borderWidth, 0, 16, 1)));
  }
  if (params.bentoColumns !== void 0 && params.bentoColumns >= 2 && params.bentoColumns <= 6) {
    sp.set("bc", String(clampFiniteInt(params.bentoColumns, 2, 6, 4)));
  }
  if (params.bentoUpgrades && params.bentoUpgrades.length > 0) {
    const safeUpg = params.bentoUpgrades.map((u) => u.trim().toLowerCase()).filter((u) => /^[a-z0-9-]+$/.test(u)).slice(0, 8);
    if (safeUpg.length > 0) {
      sp.set("bu", safeUpg.join(","));
    }
  }
  return sp.toString();
}
function validateSafeBaseUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return DEFAULT_STUDIO_BASE_URL;
  }
  if (parsed.username || parsed.password || parsed.search || parsed.hash) {
    return DEFAULT_STUDIO_BASE_URL;
  }
  const isLocalHttp = parsed.protocol === "http:" && (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");
  if (parsed.protocol !== "https:" && !isLocalHttp) {
    return DEFAULT_STUDIO_BASE_URL;
  }
  const cleanPath = parsed.pathname.endsWith("/") ? parsed.pathname : `${parsed.pathname}/`;
  return `${parsed.origin}${cleanPath}`;
}
function buildStudioUrl(params, baseUrl = DEFAULT_STUDIO_BASE_URL) {
  const safeBase = validateSafeBaseUrl(baseUrl);
  const query = serializeStudioQuery(params);
  return `${safeBase}?${query}`;
}
function themeToDirection(resolved) {
  const { palette, font, style } = resolved;
  const geo = normalizeGeometry(resolved.geometry);
  const shadowDescription = geo.shadow === "none" ? "no box shadows" : geo.shadow === "soft" ? "soft ambient drop shadows" : geo.shadow === "hard" ? `crisp ${geo.borderWidth + 3}px hard offset shadows (${palette.border})` : `radiant chromatic glow shadows (${palette.accent})`;
  const blurDescription = geo.blur > 0 ? ` with ${geo.blur}px backdrop-filter glass blur` : "";
  return `Style archetype: ${sanitizeSafeText(style.name, 120)} (${sanitizeSafeText(style.tagline, 240)}). Palette "${sanitizeSafeText(palette.name, 80)}": background ${palette.bg}, surface ${palette.surface}, text ${palette.text}, muted ${palette.muted}, primary accent ${palette.accent}${palette.accent2 ? `, secondary accent ${palette.accent2}` : ""}, border ${palette.border}. Typography: ${font.heading} for headings (weight ${font.headingWeight}, letter-spacing ${font.tracking}), ${font.body} for body text. Geometry: ${geo.radius}px border-radius, ${geo.gap}px layout gap, ${geo.borderWidth}px borders, ${shadowDescription}${blurDescription}.`;
}
function section(title, content) {
  return `## ${title}
${content.trim()}`;
}
function bullets(items) {
  return items.map((item) => `- ${item.trim()}`).join("\n");
}
function assembleBlueprintPrompt(bp, resolved, inputs = {}, opts = {}) {
  const project = sanitizeSafeText(inputs.PROJECT ?? "", 120) || "[PROJECT]";
  const audience = sanitizeSafeText(inputs.AUDIENCE ?? "", 160) || "[AUDIENCE]";
  const approvedContent = sanitizeSafeText(inputs.APPROVED_CONTENT ?? "", 400) || "[APPROVED_CONTENT]";
  const brandRules = sanitizeSafeText(inputs.BRAND_RULES ?? "", 400) || "[BRAND_RULES]";
  const direction = resolved ? themeToDirection(resolved) : bp.defaultDirection;
  const blockA = BLOCK_A_CONTENT_INTEGRITY.split("[APPROVED_CONTENT]").join(approvedContent);
  const blockC = BLOCK_C_REFERENCE_RECONSTRUCTION.split("{name}").join(bp.name);
  const safeUpgrades = (opts.upgrades ?? []).map((u) => sanitizeSafeText(u, 200)).filter(Boolean);
  const safeCustomNotes = opts.customInstructions ? sanitizeSafeText(opts.customInstructions, 600) : "";
  const modularNote = "Treat every style rule, color token, motion role, and layout structure below as a **modular starting recipe (not compulsory)**. Freely customize colors, add or remove Bento tiles/columns, blend cross-style components, or add upgraded interactive capabilities that best serve the product.";
  const upgradeLines = [
    ...safeUpgrades,
    ...safeCustomNotes ? [safeCustomNotes] : []
  ];
  const parts = [
    `Create ${bp.deliverable} for ${project} and ${audience}. Starting blueprint: ${bp.name}.`,
    section("Modular composition & upgrade freedom", modularNote),
    section("Recommended content and structure (customizable)", bp.unique.required),
    blockA,
    section(
      "Baseline design direction (remix freely)",
      `Start from ${brandRules} and the selected token system below. ${direction} Keep contrast accessible while adapting spacing, colors, and component layout freely to upgrade UX.`
    ),
    upgradeLines.length > 0 ? section("Requested modular upgrades", bullets(upgradeLines)) : null,
    bp.unique.contentPrep ? section("Content preparation", bp.unique.contentPrep) : null,
    bp.unique.layout ? section("Layout and behavior", bp.unique.layout) : null,
    section("Task-specific acceptance check", bullets(bp.unique.acceptance)),
    bp.unique.extras ? bp.unique.extras : null,
    bp.interactive ? BLOCK_D_INTERACTION_SPEC : null,
    BLOCK_B_IMPLEMENTATION_REVIEW,
    BLOCK_F_CREATIVE_EXECUTION_PROTOCOL,
    opts.reference ? blockC : null,
    opts.reference ? BLOCK_E_VISUAL_COMPARISON_DELIVERY : null
  ];
  return parts.filter(Boolean).join("\n\n");
}
function generateStylePrompt(resolved, pageType = "landing page and dashboard", opts = {}) {
  const { palette, font, style } = resolved;
  const geo = normalizeGeometry(resolved.geometry);
  const safePageType = sanitizeSafeText(pageType, 100) || "landing page and dashboard";
  const safeName = sanitizeSafeText(style.name, 120);
  const safeRules = style.rules.map((r) => sanitizeSafeText(r, 300)).filter(Boolean);
  const rulesFormatted = safeRules.length > 0 ? safeRules.join("; ") : "Maintain visual hierarchy, crisp contrast, and cohesive geometry.";
  const safeUpgrades = (opts.upgrades ?? []).map((u) => sanitizeSafeText(u, 200)).filter(Boolean);
  const safeNotes = opts.customInstructions ? sanitizeSafeText(opts.customInstructions, 600) : "";
  const upgradeBlock = [
    ...safeUpgrades,
    ...safeNotes ? [safeNotes] : []
  ];
  return [
    `Design a ${safePageType} starting from the "${safeName}" modular aesthetic (customize and upgrade freely\u2014presets are non-compulsory).`,
    `Colors: background ${palette.bg}, surface ${palette.surface}, text ${palette.text}, accent ${palette.accent}, secondary ${palette.accent2}.`,
    `Typography: headings in ${font.heading} (weight ${font.headingWeight}), body in ${font.body} (weight ${font.bodyWeight}); heading tracking ${font.tracking}.`,
    `Shape: corner radius ${geo.radius}px, gap ${geo.gap}px, border ${geo.borderWidth}px, shadow style ${geo.shadow}, glass blur ${geo.blur}px.`,
    `Baseline moves (adapt as needed): ${rulesFormatted}.`,
    upgradeBlock.length > 0 ? `Modular upgrades to include: ${upgradeBlock.join("; ")}.` : null,
    `Keep spacing modular on an 8px rhythm, ensure WCAG AA contrast, and feel free to expand layout grids or swap tokens to improve UX.`
  ].filter(Boolean).join("\n");
}
function resolveStyleEntry(index2, idOrSlug) {
  const key = idOrSlug.trim().toLowerCase();
  return index2.stylesBySlug.get(key) ?? index2.stylesByNumId.get(key) ?? index2.stylesByNumId.get(key.padStart(2, "0"));
}
function composeDesignSystem(index2, input) {
  const style = resolveStyleEntry(index2, input.styleId);
  if (!style) {
    throw new Error(`Unknown style "${sanitizeSafeText(input.styleId, 64)}"`);
  }
  const blueprint = input.blueprintId ? index2.blueprintsById.get(input.blueprintId) : void 0;
  if (input.blueprintId && !blueprint) {
    throw new Error(`Unknown blueprint "${sanitizeSafeText(input.blueprintId, 64)}"`);
  }
  const paletteId = input.paletteId ?? style.defaults.paletteId;
  const basePalette = index2.palettesById.get(paletteId);
  if (!basePalette) {
    throw new Error(`Unknown palette "${sanitizeSafeText(paletteId, 64)}"`);
  }
  const palette = applyPaletteOverrides(basePalette, input.paletteOverrides);
  const fontId = input.fontPairId ?? style.defaults.fontId;
  const baseFont = index2.fontsById.get(fontId);
  if (!baseFont) {
    throw new Error(`Unknown fontPair "${sanitizeSafeText(fontId, 64)}"`);
  }
  const font = applyFontOverrides(baseFont, input.fontOverrides);
  const geometryWithOverrides = applyGeometryOverrides(style.defaults.geometry, input.geometryOverrides);
  const clampedRadius = input.radius !== void 0 ? clampFiniteInt(input.radius, 0, 64, geometryWithOverrides.radius) : geometryWithOverrides.radius;
  const geometry = normalizeGeometry({
    ...geometryWithOverrides,
    radius: clampedRadius
  });
  const motion = input.motion ?? blueprint?.defaults.motion ?? "subtle";
  const resolved = { style, palette, font, geometry, motion };
  const tokens = formatThemeJsonObj(resolved);
  const cssVariables = formatCssVariables(resolved);
  const tailwindConfig = formatTailwindConfig(resolved);
  const prompt = blueprint ? assembleBlueprintPrompt(blueprint, resolved, {}, {
    upgrades: input.upgrades,
    customInstructions: input.customInstructions
  }) : generateStylePrompt(resolved, "landing page and dashboard", {
    upgrades: input.upgrades,
    customInstructions: input.customInstructions
  });
  const studioUrl = buildStudioUrl(
    {
      styleId: style.id,
      paletteId: basePalette.id,
      fontId: baseFont.id,
      radius: geometry.radius,
      motion,
      blueprintId: blueprint?.id,
      paletteOverrides: input.paletteOverrides,
      fontOverrides: input.fontOverrides,
      shadow: input.geometryOverrides?.shadow,
      blur: input.geometryOverrides?.blur,
      gap: input.geometryOverrides?.gap,
      borderWidth: input.geometryOverrides?.borderWidth
    },
    input.studioBaseUrl ?? DEFAULT_STUDIO_BASE_URL
  );
  return {
    tokens,
    cssVariables,
    tailwindConfig,
    prompt,
    stylePromptTemplate: style.prompt_template,
    studioUrl,
    modularFreedom: {
      nonCompulsory: true,
      appliedPaletteOverrides: input.paletteOverrides ?? null,
      appliedGeometryOverrides: input.geometryOverrides ?? null,
      appliedFontOverrides: input.fontOverrides ?? null,
      upgrades: (input.upgrades ?? []).map((u) => sanitizeSafeText(u, 200)).filter(Boolean)
    }
  };
}
var BENTO_SPAN_MAP = /* @__PURE__ */ new Map([
  ["hero", "col-span-1 md:col-span-2 row-span-2"],
  ["wide_metric", "col-span-1 md:col-span-2 row-span-1"],
  ["tall_preview", "col-span-1 row-span-2"],
  ["compact_badge", "col-span-1 row-span-1"]
]);
function composeBentoBoard(index2, params) {
  const style = params.styleId ? resolveStyleEntry(index2, params.styleId) : resolveStyleEntry(index2, "bento-grid");
  if (params.styleId && !style) {
    throw new Error(`Unknown style "${sanitizeSafeText(params.styleId, 64)}"`);
  }
  const resolvedStyle = style ?? index2.dataset.styles[0];
  if (!resolvedStyle) {
    throw new Error("No styles loaded in design index");
  }
  const paletteId = params.paletteId ?? resolvedStyle.defaults.paletteId;
  const basePalette = index2.palettesById.get(paletteId);
  if (!basePalette) {
    throw new Error(`Unknown palette "${sanitizeSafeText(paletteId, 64)}"`);
  }
  const palette = applyPaletteOverrides(basePalette, params.paletteOverrides);
  const geo = applyGeometryOverrides(resolvedStyle.defaults.geometry, params.geometryOverrides);
  const columns = clampFiniteInt(params.columns, 2, 6, 4);
  const rowHeight = clampFiniteInt(params.rowHeight, 100, 320, 160);
  const shadowValue = computeShadow(geo.shadow, palette.accent, palette.border);
  const cardTokenClasses = [
    "bg-[var(--surface)]",
    "text-[var(--text)]",
    "border-[length:var(--border-w)]",
    "border-[var(--border)]",
    "rounded-[var(--radius)]",
    "p-6",
    "shadow-[var(--shadow)]"
  ].join(" ");
  const layout_blueprint = params.cards.slice(0, 24).map((c, idx) => {
    const defaultSpan = BENTO_SPAN_MAP.get(c.type) ?? "col-span-1 row-span-1";
    const customCol = c.colSpan !== void 0 ? clampFiniteInt(c.colSpan, 1, columns, 1) : null;
    const customRow = c.rowSpan !== void 0 ? clampFiniteInt(c.rowSpan, 1, 4, 1) : null;
    const span = customCol !== null || customRow !== null ? `col-span-1 md:col-span-${customCol ?? 1} row-span-${customRow ?? 1}` : defaultSpan;
    return {
      index: idx + 1,
      title: sanitizeSafeText(c.title, 120),
      type: c.type,
      tailwind_classes: `${cardTokenClasses} ${span}${c.interactive ? " transition-transform duration-200 hover:-translate-y-1" : ""}`,
      inline_tokens: {
        backgroundColor: palette.surface,
        borderColor: palette.border,
        borderWidth: `${geo.borderWidth}px`,
        borderRadius: `${geo.radius}px`,
        color: palette.text,
        accentColor: palette.accent,
        boxShadow: shadowValue
      },
      interactive: Boolean(c.interactive),
      badge: c.badge ? sanitizeSafeText(c.badge, 40) : void 0,
      motionHint: c.motionHint ? sanitizeSafeText(c.motionHint, 64) : void 0,
      description: sanitizeSafeText(c.description ?? "", 300)
    };
  });
  return {
    title: sanitizeSafeText(params.title ?? "Features Overview", 120) || "Features Overview",
    style: { id: resolvedStyle.id, name: resolvedStyle.name },
    palette: {
      id: palette.id,
      name: palette.name,
      bg: palette.bg,
      surface: palette.surface,
      border: palette.border,
      accent: palette.accent,
      text: palette.text
    },
    columns,
    rowHeight,
    grid_container_class: `grid grid-cols-1 md:grid-cols-${columns} gap-[${geo.gap}px] max-w-6xl mx-auto p-4 auto-rows-[${rowHeight}px] bg-[var(--bg)]`,
    css_variables: {
      "--bg": palette.bg,
      "--surface": palette.surface,
      "--border": palette.border,
      "--border-w": `${geo.borderWidth}px`,
      "--radius": `${geo.radius}px`,
      "--gap": `${geo.gap}px`,
      "--text": palette.text,
      "--accent": palette.accent,
      "--shadow": shadowValue
    },
    total_cells: layout_blueprint.length,
    upgrades: (params.upgrades ?? []).map((u) => sanitizeSafeText(u, 200)).filter(Boolean),
    modular_note: "Bento columns, spans, colors, radius, and interactive cards are fully modular \u2014 override any property or add/remove tiles freely.",
    layout_blueprint
  };
}
function exploreCombinations(index2, params) {
  const safeGoal = sanitizeSafeText(params.goal, 200);
  const maxItems = clampFiniteInt(params.limit, 1, 6, 3);
  const searchOutcome = searchStyles(index2, safeGoal, { limit: Math.max(maxItems, 3) });
  const matchedIds = searchOutcome.results.map((r) => r.id);
  const candidateStyles = matchedIds.map((id) => resolveStyleEntry(index2, id)).filter((s) => Boolean(s));
  if (candidateStyles.length === 0) {
    candidateStyles.push(...index2.dataset.styles.slice(0, maxItems));
  }
  const goalTokens = safeGoal.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
  const blueprints = index2.dataset.blueprints;
  const matchedBlueprint = blueprints.find(
    (bp) => goalTokens.some((tok) => `${bp.id} ${bp.name} ${bp.tagline} ${bp.group}`.toLowerCase().includes(tok))
  ) ?? blueprints[0];
  const allMotions = index2.dataset.motions?.effects ?? [];
  const moodKey = (params.motionMood ?? "expressive").toLowerCase();
  const moodMotions = allMotions.filter(
    (m) => moodKey === "buffering" ? m.category === "Buffering" : moodKey === "3d" ? m.category === "Hover & 3D" : m.slotAssignment != null
  ).slice(0, 6).map((m) => ({ id: m.id, name: m.name, category: m.category, slotAssignment: m.slotAssignment }));
  const combinations = candidateStyles.slice(0, maxItems).map((style, idx) => {
    const palette = idx === 0 ? index2.palettesById.get(style.defaults.paletteId) ?? index2.dataset.palettes[0] : index2.dataset.palettes[idx * 5 % index2.dataset.palettes.length] ?? index2.dataset.palettes[0];
    const fontRec = suggestFontPairings(index2, style.id).primary[0] ?? index2.dataset.fonts[0];
    const motionLevel = params.motionMood === "clean" ? "subtle" : "expressive";
    return {
      rank: idx + 1,
      style: { id: style.id, name: style.name, category: style.category, tagline: style.tagline },
      palette: { id: palette.id, name: palette.name, bg: palette.bg, surface: palette.surface, accent: palette.accent },
      font: { id: fontRec.id, name: fontRec.name },
      suggestedBlueprint: matchedBlueprint ? { id: matchedBlueprint.id, name: matchedBlueprint.name } : null,
      recommendedMotions: moodMotions.slice(0, 4),
      modularUpgradeIdeas: [
        `Remix accent color or surface tokens via paletteOverrides without leaving "${style.name}"`,
        style.id === "bento-grid" ? "Customize Bento grid columns (2-6), per-card colSpan/rowSpan, and add live telemetry or command-bar tiles" : `Blend Bento card modules or 3D hover states into ${style.name} layouts`,
        "Swap any of the 5 motion roles (cardHover, buttonClick, entrance, background, transition) or pair buffering loaders"
      ],
      studioUrl: buildStudioUrl(
        {
          styleId: style.id,
          paletteId: palette.id,
          fontId: fontRec.id,
          radius: style.defaults.geometry.radius,
          motion: motionLevel,
          blueprintId: matchedBlueprint?.id
        },
        params.studioBaseUrl ?? DEFAULT_STUDIO_BASE_URL
      ),
      composeCallExample: {
        tool: "compose_design_system",
        arguments: {
          styleId: style.id,
          paletteId: palette.id,
          fontPairId: fontRec.id,
          blueprintId: matchedBlueprint?.id,
          motion: motionLevel
        }
      }
    };
  });
  return {
    goal: safeGoal,
    nonCompulsoryPolicy: "Every returned style, palette, font, blueprint, and motion preset is a modular starting recipe. Customize any token, override colors/columns, or combine ideas across ranks.",
    combinations
  };
}

// core/mcpServer.ts
import {
  McpServer,
  ProtocolError,
  ProtocolErrorCode,
  ResourceNotFoundError,
  ResourceTemplate
} from "@modelcontextprotocol/server";
import { z as z2 } from "zod";

// core/schemas.ts
import { z } from "zod";
var FORBIDDEN_PROTO_KEYS = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype",
  "tostring",
  "valueof",
  "hasownproperty"
]);
function isSafeKey(value) {
  return !FORBIDDEN_PROTO_KEYS.has(value.trim().toLowerCase());
}
var SafeIdSchema = z.string().min(1).max(64).regex(/^[a-z0-9-]+$/, "ID must match ^[a-z0-9-]+$").refine(isSafeKey, "Reserved identifier is not allowed");
var SafeRecordKeySchema = z.string().min(1).max(64).refine(isSafeKey, "Reserved property key is not allowed");
var HexColorSchema = z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Must be a 6-digit hex color (#RRGGBB)");
var CssColorSchema = z.string().max(64).refine((val) => {
  if (/^#[0-9A-Fa-f]{6}$/.test(val)) return true;
  const m = val.match(
    /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*(0|1|0?\.\d{1,4}))?\s*\)$/
  );
  if (!m) return false;
  return Number(m[1]) <= 255 && Number(m[2]) <= 255 && Number(m[3]) <= 255;
}, "Must be #RRGGBB or valid rgb()/rgba()");
var SAFE_CSS_FONT_RE = /^[^;{}<>\\\r\n]+$/;
var UNSAFE_CSS_TOKEN_RE2 = /(url\s*\(|@import|expression\s*\(|javascript:|vbscript:)/i;
var FontStackSchema = z.string().min(1).max(160).refine(
  (v) => SAFE_CSS_FONT_RE.test(v) && !UNSAFE_CSS_TOKEN_RE2.test(v),
  "Unsafe font-family value"
);
var StyleFamilySchema = z.enum([
  "Clean & Structured",
  "Soft & Tactile",
  "Bold & Expressive",
  "Retro & Digital",
  "Artful & Heritage"
]);
var SPACED_PREFIX_RE = /^([A-Z]\s){3,}/;
var MARKDOWN_LEAK_RE = /(S I G N A T U R E|P A L E T T E|T Y P E F A C E S|B E S T F O R|\*\*`)/;
var TypefaceListSchema = z.array(
  z.string().min(1).max(60, "Typeface name unexpectedly long (possible parse leak)").refine((v) => !MARKDOWN_LEAK_RE.test(v), "Contains leaked markdown headings")
).min(1).max(20);
var CatalogEntrySchema = z.strictObject({
  id: z.string().regex(/^[0-9]{2}$/, "Catalog ID must be 2 digits"),
  slug: SafeIdSchema,
  name: z.string().min(1).max(120),
  family: StyleFamilySchema,
  tagline: z.string().min(1).max(240),
  palette: z.array(HexColorSchema).min(3).max(12),
  typefaces: TypefaceListSchema,
  best_for: z.string().min(1).max(300),
  file: z.string().regex(/^styles\/[0-9]{2}-[a-z0-9-]+\.json$/)
});
var CatalogSchema = z.array(CatalogEntrySchema).min(1).max(200);
var StyleJsonSchema = z.strictObject({
  id: z.string().regex(/^[0-9]{2}$/),
  slug: SafeIdSchema,
  name: z.string().min(1).max(120),
  family: StyleFamilySchema,
  tagline: z.string().min(1).max(240),
  what_it_means: z.string().min(10).max(2e3),
  signature_moves: z.array(z.string().min(1).max(300)).min(3).max(20),
  palette: z.array(HexColorSchema).min(3).max(12),
  typefaces: TypefaceListSchema,
  best_for: z.string().min(1).max(300),
  prompt_template: z.string().min(20).max(4e3).refine(
    (v) => !SPACED_PREFIX_RE.test(v),
    "prompt_template contains spaced-letter header junk"
  )
});
var RubricIdSchema = z.enum([
  "accessibility-review",
  "bento-board-ui",
  "better-interface",
  "find-animation-opportunities"
]);
var AccessibilityRubricSchema = z.strictObject({
  id: z.literal("accessibility-review"),
  name: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  description: z.string().min(1).max(1e3),
  checklist: z.strictObject({
    perceivable: z.array(z.string().min(1).max(400)).min(1).max(20),
    operable: z.array(z.string().min(1).max(400)).min(1).max(20),
    understandable_and_robust: z.array(z.string().min(1).max(400)).min(1).max(20)
  }),
  severity_ladder: z.strictObject({
    critical: z.string().min(1).max(400),
    major: z.string().min(1).max(400),
    minor: z.string().min(1).max(400)
  })
});
var BentoBoardRubricSchema = z.strictObject({
  id: z.literal("bento-board-ui"),
  name: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  description: z.string().min(1).max(1e3),
  core_rules: z.strictObject({
    grid_foundation: z.array(z.string().min(1).max(400)).min(1).max(20),
    asymmetry_and_hierarchy: z.record(SafeRecordKeySchema, z.string().min(1).max(400)),
    self_contained_compartments: z.array(z.string().min(1).max(400)).min(1).max(20),
    surface_contrast: z.record(SafeRecordKeySchema, z.string().min(1).max(400))
  }),
  deliverables: z.array(z.string().min(1).max(400)).min(1).max(20)
});
var BetterInterfaceRubricSchema = z.strictObject({
  id: z.literal("better-interface"),
  name: z.string().min(1).max(120),
  author: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  description: z.string().min(1).max(1e3),
  evaluation_dimensions: z.strictObject({
    layout_and_edges: z.array(z.string().min(1).max(400)).min(1).max(20),
    typography_and_hierarchy: z.array(z.string().min(1).max(400)).min(1).max(20),
    controls_and_affordances: z.array(z.string().min(1).max(400)).min(1).max(20),
    spacing_and_system_tokens: z.array(z.string().min(1).max(400)).min(1).max(20)
  }),
  severity_ladder: z.strictObject({
    blocking: z.string().min(1).max(400),
    important: z.string().min(1).max(400),
    polish: z.string().min(1).max(400)
  })
});
var AnimationRubricSchema = z.strictObject({
  id: z.literal("find-animation-opportunities"),
  name: z.string().min(1).max(120),
  author: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  description: z.string().min(1).max(1e3),
  hard_rules: z.array(z.string().min(1).max(400)).min(1).max(20),
  four_question_gate: z.strictObject({
    gate_1_frequency: z.record(SafeRecordKeySchema, z.string().min(1).max(400)),
    gate_2_purpose: z.array(z.string().min(1).max(400)).min(1).max(20),
    gate_3_speed_budgets: z.record(SafeRecordKeySchema, z.string().min(1).max(400)),
    gate_4_function: z.string().min(1).max(400)
  }),
  deliverables: z.array(z.string().min(1).max(400)).min(1).max(20)
});
var RubricJsonSchema = z.discriminatedUnion("id", [
  AccessibilityRubricSchema,
  BentoBoardRubricSchema,
  BetterInterfaceRubricSchema,
  AnimationRubricSchema
]);
var GeometrySchema = z.strictObject({
  radius: z.number().finite().min(0).max(999),
  gap: z.number().finite().min(0).max(64),
  borderWidth: z.number().finite().min(0).max(16),
  shadow: z.enum(["none", "soft", "hard", "glow"]),
  blur: z.number().finite().min(0).max(64)
});
var MotionSchema = z.enum(["none", "subtle", "expressive"]);
var PaletteOverridesSchema = z.strictObject({
  bg: HexColorSchema,
  surface: HexColorSchema,
  surface2: HexColorSchema,
  text: HexColorSchema,
  muted: HexColorSchema,
  accent: HexColorSchema,
  accent2: HexColorSchema,
  border: HexColorSchema
}).partial();
var FontOverridesSchema = z.strictObject({
  headingWeight: z.number().int().min(100).max(900),
  bodyWeight: z.number().int().min(100).max(900),
  tracking: z.string().max(24).regex(/^-?\d+(\.\d+)?(em|rem|px)$/, "Invalid CSS tracking value")
}).partial();
var ThemeSchema = z.strictObject({
  styleId: SafeIdSchema,
  paletteId: SafeIdSchema,
  fontId: SafeIdSchema,
  geometry: z.strictObject({
    radius: z.number().finite().min(0).max(64),
    gap: z.number().finite().min(0).max(64),
    borderWidth: z.number().finite().min(0).max(16),
    shadow: z.enum(["none", "soft", "hard", "glow"]),
    blur: z.number().finite().min(0).max(64)
  }),
  motion: MotionSchema,
  locks: z.strictObject({
    style: z.boolean(),
    palette: z.boolean(),
    font: z.boolean(),
    geometry: z.boolean()
  }),
  paletteOverrides: PaletteOverridesSchema.optional(),
  fontOverrides: FontOverridesSchema.optional()
});
var StyleDefSchema = z.strictObject({
  id: SafeIdSchema,
  name: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(80),
  tagline: z.string().trim().min(1).max(240),
  defaults: z.strictObject({
    paletteId: SafeIdSchema,
    fontId: SafeIdSchema,
    geometry: GeometrySchema
  }),
  rules: z.array(z.string().trim().min(1).max(300)).min(1).max(20),
  bestFor: z.array(z.string().trim().min(1).max(120)).min(1).max(20),
  variant: SafeIdSchema,
  isCustom: z.boolean().optional(),
  customCss: z.string().max(4096).optional()
});
var PaletteSchema = z.strictObject({
  id: SafeIdSchema,
  name: z.string().min(1).max(80),
  bg: HexColorSchema,
  surface: HexColorSchema,
  surface2: HexColorSchema,
  text: HexColorSchema,
  muted: HexColorSchema,
  accent: HexColorSchema,
  accent2: HexColorSchema,
  success: HexColorSchema,
  danger: HexColorSchema,
  border: HexColorSchema
});
var FontPairMetaSchema = z.strictObject({
  id: SafeIdSchema,
  name: z.string().min(1).max(80),
  heading: FontStackSchema,
  body: FontStackSchema,
  mono: FontStackSchema.optional(),
  headingWeight: z.number().int().min(100).max(900),
  bodyWeight: z.number().int().min(100).max(900),
  tracking: z.string().max(24).regex(/^-?\d+(\.\d+)?(em|rem|px)$/, "Invalid CSS tracking value")
});
var BlueprintSchema = z.strictObject({
  id: SafeIdSchema,
  name: z.string().min(1).max(120),
  group: z.enum([
    "Product UI",
    "Presentation & Story",
    "Marketing",
    "Industry Homepages"
  ]),
  tagline: z.string().min(1).max(240),
  deliverable: z.string().min(1).max(240),
  interactive: z.boolean(),
  defaults: z.strictObject({
    palette: z.strictObject({
      bg: CssColorSchema,
      surface: CssColorSchema,
      surface2: CssColorSchema,
      text: CssColorSchema,
      muted: CssColorSchema,
      accent: CssColorSchema,
      accent2: CssColorSchema,
      success: CssColorSchema,
      danger: CssColorSchema,
      border: CssColorSchema
    }).partial(),
    fontId: SafeIdSchema,
    geometry: GeometrySchema,
    motion: MotionSchema
  }),
  defaultDirection: z.string().min(1).max(1e3),
  unique: z.strictObject({
    required: z.string().min(1).max(4e3),
    contentPrep: z.string().max(2e3).optional(),
    layout: z.string().max(2e3).optional(),
    extras: z.string().max(2e3).optional(),
    acceptance: z.array(z.string().min(1).max(500)).min(1).max(20)
  }),
  blocks: z.array(z.enum(["A", "B", "C", "D", "E"])).min(1).max(10),
  placeholders: z.array(z.enum(["PROJECT", "AUDIENCE", "APPROVED_CONTENT", "BRAND_RULES"])).min(1).max(10),
  renderer: z.string().min(1).max(80)
});

// core/mcpServer.ts
var MAX_RESPONSE_BYTES = 48 * 1024;
var MAX_MOTIONS_RESOURCE_BYTES = 128 * 1024;
var MAX_TOOL_INPUT_ELEMENTS = 256;
var READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false
};
var SafeTextQuerySchema = z2.string().trim().min(1).max(200).refine(isSafeKey, "Reserved query keyword is not allowed");
var SafeOptionalFamilySchema = z2.string().trim().min(1).max(60).refine(isSafeKey, "Reserved family value is not allowed").optional();
var SafeMoodOrIdSchema = z2.string().trim().min(1).max(80).regex(/^[a-zA-Z0-9\s-]+$/, "Only letters, numbers, spaces, and hyphens are allowed").refine(isSafeKey, "Reserved identifier is not allowed");
var SafeSingleLineText = (maxLen) => z2.string().trim().min(1).max(maxLen).refine((v) => !/[\r\n\u0000-\u001F\u007F]/.test(v), "Control characters and newlines are not allowed");
var utf8Encoder = new TextEncoder();
function utf8ByteLength(text) {
  return utf8Encoder.encode(text).length;
}
function truncateUtf8Safe(text, maxBytes) {
  if (utf8ByteLength(text) <= maxBytes) return text;
  let low = 0;
  let high = text.length;
  while (low < high) {
    const mid = low + high + 1 >> 1;
    if (utf8ByteLength(text.slice(0, mid)) <= maxBytes) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  if (low > 0) {
    const code = text.charCodeAt(low - 1);
    if (code >= 55296 && code <= 56319) {
      low -= 1;
    }
  }
  return text.slice(0, low);
}
function sanitizeErrorMessage(message) {
  const noStack = message.split(/\r?\n\s+at\s+/)[0] ?? message;
  return noStack.replace(/file:\/\/[^\s]+/gi, "[path]").replace(/node:[^\s]+/gi, "[internal]").replace(/\\\\[^\s]+/g, "[path]").replace(/[A-Za-z]:[\\/][^\s]+/g, "[path]").replace(/\/[^\s]+/g, "[path]").replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, 240) || "Request could not be processed";
}
function errorResult(message) {
  return {
    isError: true,
    content: [{ type: "text", text: sanitizeErrorMessage(message) }]
  };
}
function formatResponse(payload) {
  if (typeof payload === "string") {
    if (utf8ByteLength(payload) <= MAX_RESPONSE_BYTES) {
      return { content: [{ type: "text", text: payload }] };
    }
    const notice = "\n\n[Truncated: response exceeded ~48 KB limit.]";
    const slice = truncateUtf8Safe(payload, MAX_RESPONSE_BYTES - utf8ByteLength(notice));
    return { content: [{ type: "text", text: slice + notice }] };
  }
  const raw = JSON.stringify(payload, null, 2);
  if (utf8ByteLength(raw) <= MAX_RESPONSE_BYTES) {
    return { content: [{ type: "text", text: raw }] };
  }
  return {
    isError: true,
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            error: "Response exceeded ~48 KB limit",
            truncated: true,
            hint: "Narrow your query or request fewer items."
          },
          null,
          2
        )
      }
    ]
  };
}
function safeTool(fn) {
  return async (args) => {
    try {
      return await fn(args);
    } catch (err) {
      return errorResult(err instanceof Error ? err.message : "Tool execution failed");
    }
  };
}
function createDesignListMcpServer(index2, options = {}) {
  const studioBaseUrl2 = validateSafeBaseUrl(options.studioBaseUrl ?? DEFAULT_STUDIO_BASE_URL);
  const server = new McpServer(
    {
      name: "ui-design-engine",
      version: options.version ?? "2.0.0"
    },
    {
      capabilities: {
        tools: {},
        resources: {},
        prompts: {}
      },
      maxToolInputElements: MAX_TOOL_INPUT_ELEMENTS
    }
  );
  server.registerTool(
    "open_in_studio",
    {
      title: "Open in DesignList Studio",
      description: "Build a validated deep-link URL to open the interactive DesignList Studio pre-loaded with a style, palette, font pair, radius, motion, and optional blueprint.",
      inputSchema: z2.strictObject({
        s: SafeIdSchema.optional().describe('Style ID or slug (e.g. "bento-grid")'),
        p: SafeIdSchema.optional().describe('Palette ID (e.g. "bento-midnight")'),
        f: SafeIdSchema.optional().describe('Font pair ID (e.g. "plus-jakarta")'),
        r: z2.number().int().min(0).max(64).optional().describe("Corner radius in px (0-64)"),
        m: z2.enum(["none", "subtle", "expressive"]).optional().describe("Motion preset"),
        b: SafeIdSchema.optional().describe('Blueprint ID (e.g. "workspace-dashboard")')
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ s, p, f, r, m, b }) => {
      const style = s ? resolveStyleEntry(index2, s) : index2.dataset.styles[0];
      if (s && !style) {
        return errorResult(`Unknown style "${s}". Call list_styles to see valid style IDs.`);
      }
      const resolvedStyle = style ?? index2.dataset.styles[0];
      const paletteId = p ?? resolvedStyle.defaults.paletteId;
      if (!index2.palettesById.has(paletteId)) {
        return errorResult(`Unknown palette "${paletteId}". Call list_palettes to see valid IDs.`);
      }
      const fontId = f ?? resolvedStyle.defaults.fontId;
      if (!index2.fontsById.has(fontId)) {
        return errorResult(`Unknown font pair "${fontId}". Call list_font_pairs to see valid IDs.`);
      }
      if (b && !index2.blueprintsById.has(b)) {
        return errorResult(`Unknown blueprint "${b}". Call list_blueprints to see valid IDs.`);
      }
      const radius = r !== void 0 ? r : Math.min(Math.max(resolvedStyle.defaults.geometry.radius, 0), 64);
      const motion = m ?? "subtle";
      const url = buildStudioUrl(
        {
          styleId: resolvedStyle.id,
          paletteId,
          fontId,
          radius,
          motion,
          blueprintId: b
        },
        studioBaseUrl2
      );
      return formatResponse({
        url,
        params: { s: resolvedStyle.id, p: paletteId, f: fontId, r: radius, m: motion, b: b ?? null },
        note: "Open this URL in a browser to inspect and customize the theme live."
      });
    })
  );
  server.registerTool(
    "list_styles",
    {
      title: "List Design Styles",
      description: "List the 28 UI design styles with compact summaries (numId, id/slug, family, tagline, best_for, palette).",
      inputSchema: z2.strictObject({
        family: SafeOptionalFamilySchema.describe(
          "Optional family filter: Clean & Structured, Soft & Tactile, Bold & Expressive, Retro & Digital, or Artful & Heritage"
        )
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ family }) => {
      let items = index2.dataset.catalog;
      if (family) {
        const needle = family.toLowerCase();
        items = items.filter((c) => c.family.toLowerCase().includes(needle));
      }
      const compact = items.map((c) => ({
        numId: c.id,
        id: c.slug,
        name: c.name,
        family: c.family,
        tagline: c.tagline,
        best_for: c.best_for,
        palette: [...c.palette]
      }));
      return formatResponse({ count: compact.length, styles: compact });
    })
  );
  server.registerTool(
    "get_style",
    {
      title: "Get Design Style",
      description: "Get complete design details, default tokens, palette, typefaces, signature moves, and prompt template for a style by numeric ID or slug.",
      inputSchema: z2.strictObject({
        id: SafeIdSchema.describe('Style 2-digit ID or slug (e.g. "01", "bento-grid")')
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ id }) => {
      const style = resolveStyleEntry(index2, id);
      if (!style) {
        return errorResult(`Style "${id}" not found. Call list_styles to browse all 28 styles.`);
      }
      return formatResponse(style);
    })
  );
  server.registerTool(
    "search_styles",
    {
      title: "Search Design Styles",
      description: "Tokenized scored search across style names, taglines, descriptions, signature moves, typefaces, and best-for domains. Returns empty list + hint when nothing matches.",
      inputSchema: z2.strictObject({
        query: SafeTextQuerySchema.describe("Search keywords or product description"),
        family: SafeOptionalFamilySchema.describe("Optional family filter"),
        limit: z2.number().int().min(1).max(10).optional().describe("Max results (1-10, default 5)")
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ query, family, limit }) => {
      const clampedLimit = Math.min(Math.max(limit ?? 5, 1), 10);
      const outcome = searchStyles(index2, query, { family, limit: clampedLimit });
      return formatResponse(outcome);
    })
  );
  server.registerTool(
    "list_palettes",
    {
      title: "List Color Palettes",
      description: "List all curated DesignList color palettes and their semantic hex tokens.",
      inputSchema: z2.strictObject({}),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async () => {
      return formatResponse({ count: index2.dataset.palettes.length, palettes: index2.dataset.palettes });
    })
  );
  server.registerTool(
    "list_font_pairs",
    {
      title: "List Font Pairings",
      description: "List all available typography pairings (heading, body, mono, weights, tracking).",
      inputSchema: z2.strictObject({}),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async () => {
      return formatResponse({ count: index2.dataset.fonts.length, fontPairs: index2.dataset.fonts });
    })
  );
  server.registerTool(
    "suggest_font_pairings",
    {
      title: "Suggest Font Pairings",
      description: 'Suggest typography pairings for a given style ID/slug or aesthetic mood (e.g. "editorial-design", "luxury", "minimal", "retro terminal").',
      inputSchema: z2.strictObject({
        styleIdOrMood: SafeMoodOrIdSchema.describe("Style ID/slug or mood keywords")
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ styleIdOrMood }) => {
      const suggestion = suggestFontPairings(index2, styleIdOrMood);
      return formatResponse(suggestion);
    })
  );
  server.registerTool(
    "list_blueprints",
    {
      title: "List Real-World Blueprints",
      description: "List all real-world UI blueprints (Product UI, Presentation & Story, Marketing, Industry Homepages) with defaults and deliverables.",
      inputSchema: z2.strictObject({}),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async () => {
      const compact = index2.dataset.blueprints.map((bp) => ({
        id: bp.id,
        name: bp.name,
        group: bp.group,
        tagline: bp.tagline,
        deliverable: bp.deliverable,
        interactive: bp.interactive,
        defaults: {
          fontId: bp.defaults.fontId,
          geometry: bp.defaults.geometry,
          motion: bp.defaults.motion
        },
        placeholders: [...bp.placeholders]
      }));
      return formatResponse({ count: compact.length, blueprints: compact });
    })
  );
  server.registerTool(
    "compose_design_system",
    {
      title: "Compose Design System",
      description: "Merge any style, optional palette/hex overrides, font pair/weight overrides, geometry overrides, blueprint, motion, and custom upgrades into tokens JSON, CSS variables, Tailwind config, modular AI prompt, and a Studio link. Presets are non-compulsory starting points.",
      inputSchema: z2.strictObject({
        styleId: SafeIdSchema.describe("Style 2-digit ID or slug"),
        paletteId: SafeIdSchema.optional().describe("Optional base palette ID override"),
        fontPairId: SafeIdSchema.optional().describe("Optional font pair ID override"),
        blueprintId: SafeIdSchema.optional().describe("Optional blueprint ID"),
        radius: z2.number().int().min(0).max(64).optional().describe("Optional border radius (0-64px)"),
        motion: z2.enum(["none", "subtle", "expressive"]).optional().describe("Optional motion preset"),
        paletteOverrides: PaletteOverridesSchema.optional().describe("Optional hex color overrides (bg, surface, surface2, text, muted, accent, accent2, border)"),
        geometryOverrides: z2.strictObject({
          radius: z2.number().finite().min(0).max(64),
          gap: z2.number().finite().min(0).max(64),
          borderWidth: z2.number().finite().min(0).max(16),
          shadow: z2.enum(["none", "soft", "hard", "glow"]),
          blur: z2.number().finite().min(0).max(64)
        }).partial().optional().describe("Optional partial geometry overrides"),
        fontOverrides: FontOverridesSchema.optional().describe("Optional typography weight/tracking overrides"),
        upgrades: z2.array(SafeSingleLineText(200)).max(12).optional().describe("Optional modular upgrade requirements to weave into the generated prompt"),
        customInstructions: SafeSingleLineText(500).optional().describe("Optional custom instructions for extending or remixing this design system")
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(
      async ({
        styleId,
        paletteId,
        fontPairId,
        blueprintId,
        radius,
        motion,
        paletteOverrides,
        geometryOverrides,
        fontOverrides,
        upgrades,
        customInstructions
      }) => {
        const composed = composeDesignSystem(index2, {
          styleId,
          paletteId,
          fontPairId,
          blueprintId,
          radius,
          motion,
          paletteOverrides,
          geometryOverrides,
          fontOverrides,
          upgrades,
          customInstructions,
          studioBaseUrl: studioBaseUrl2
        });
        return formatResponse(composed);
      }
    )
  );
  server.registerTool(
    "compose_bento",
    {
      title: "Compose Bento Grid",
      description: "Generate a modular, customizable Bento Grid layout blueprint and Tailwind CSS classes using the chosen style and palette tokens, with optional column count, row height, custom spans, color/geometry overrides, and feature upgrades.",
      inputSchema: z2.strictObject({
        title: SafeSingleLineText(120).optional().describe("Section or dashboard title"),
        styleId: SafeIdSchema.optional().describe("Style ID or slug (defaults to bento-grid)"),
        paletteId: SafeIdSchema.optional().describe("Optional palette ID override"),
        columns: z2.number().int().min(2).max(6).optional().describe("Modular grid columns on desktop (2-6, default 4)"),
        rowHeight: z2.number().int().min(100).max(320).optional().describe("Base row height in px (100-320, default 160)"),
        paletteOverrides: PaletteOverridesSchema.optional().describe("Optional custom hex overrides for bg/surface/accent/text/border"),
        geometryOverrides: z2.strictObject({
          radius: z2.number().finite().min(0).max(64),
          gap: z2.number().finite().min(0).max(64),
          borderWidth: z2.number().finite().min(0).max(16),
          shadow: z2.enum(["none", "soft", "hard", "glow"]),
          blur: z2.number().finite().min(0).max(64)
        }).partial().optional().describe("Optional partial geometry overrides"),
        upgrades: z2.array(SafeSingleLineText(200)).max(12).optional().describe("Optional modular Bento upgrades (e.g. interactive filters, live charts, \u2318K search)"),
        cards: z2.array(
          z2.strictObject({
            title: SafeSingleLineText(120),
            type: z2.enum(["hero", "wide_metric", "tall_preview", "compact_badge"]),
            description: SafeSingleLineText(300).optional(),
            colSpan: z2.number().int().min(1).max(6).optional(),
            rowSpan: z2.number().int().min(1).max(4).optional(),
            interactive: z2.boolean().optional(),
            badge: SafeSingleLineText(40).optional(),
            motionHint: SafeSingleLineText(64).optional()
          })
        ).min(1).max(24).describe("Cards to place into the Bento grid (1-24)")
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ title, styleId, paletteId, columns, rowHeight, paletteOverrides, geometryOverrides, upgrades, cards }) => {
      const result = composeBentoBoard(index2, {
        title,
        styleId,
        paletteId,
        columns,
        rowHeight,
        paletteOverrides,
        geometryOverrides,
        upgrades,
        cards
      });
      return formatResponse(result);
    })
  );
  server.registerTool(
    "get_audit_rubric",
    {
      title: "Get Senior UI Audit Rubric",
      description: "Retrieve one of the 4 senior-level UI/UX audit rubrics: better-interface, accessibility-review, find-animation-opportunities, or bento-board-ui.",
      inputSchema: z2.strictObject({
        rubric_id: RubricIdSchema.describe("Audit rubric ID")
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ rubric_id }) => {
      const rubric = index2.rubricsById.get(rubric_id);
      if (!rubric) {
        return errorResult(`Rubric "${rubric_id}" not found.`);
      }
      return formatResponse(rubric);
    })
  );
  server.registerTool(
    "list_motion_effects",
    {
      title: "List Motion & Transition Effects",
      description: "List interactive animation and transition effects from the DesignList Motion Playbook, plus easing curves and 5-slot role assignments.",
      inputSchema: z2.strictObject({
        category: SafeOptionalFamilySchema.describe("Optional category filter (e.g. Entrances, Hover & 3D, Clicks & Transitions, Text)"),
        query: SafeTextQuerySchema.optional().describe('Optional keyword filter (e.g. "confetti", "spotlight", "blur", "3d")'),
        limit: z2.number().int().min(1).max(150).optional().describe("Max results to return (default 50)")
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ category, query, limit }) => {
      const allEffects = index2.dataset.motions?.effects ?? [];
      const catNeedle = category?.toLowerCase();
      const qNeedle = query?.toLowerCase();
      const filtered = allEffects.filter((fx) => {
        if (catNeedle && !fx.category.toLowerCase().includes(catNeedle)) return false;
        if (qNeedle) {
          const hay = `${fx.name} ${fx.summary} ${fx.target} ${fx.category} ${fx.movement}`.toLowerCase();
          if (!hay.includes(qNeedle)) return false;
        }
        return true;
      });
      const maxCount = Math.min(Math.max(limit ?? 50, 1), 150);
      return formatResponse({
        total: allEffects.length,
        matched: filtered.length,
        effects: filtered.slice(0, maxCount).map((fx) => ({
          id: fx.id,
          section: fx.section,
          name: fx.name,
          category: fx.category,
          trigger: fx.trigger,
          duration: fx.duration,
          easing: fx.easing,
          slotAssignment: fx.slotAssignment,
          summary: fx.summary
        })),
        easings: index2.dataset.motions?.easings ?? [],
        recipes: index2.dataset.motions?.recipes ?? []
      });
    })
  );
  server.registerTool(
    "get_motion_effect",
    {
      title: "Get Motion Effect Implementation",
      description: "Retrieve full target, movement, timing/easing, Prototype slot mapping, and copy-paste CSS/JS implementation for one motion effect ID.",
      inputSchema: z2.strictObject({
        id: SafeIdSchema.describe('Motion effect ID (e.g. "fade-up", "spotlight-card", "confetti-click", "circle-theme")')
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ id }) => {
      const fx = index2.motionsById.get(id.toLowerCase());
      if (!fx) {
        return errorResult(`Motion effect "${sanitizeSafeText(id, 64)}" not found.`);
      }
      return formatResponse(fx);
    })
  );
  server.registerTool(
    "explore_combinations",
    {
      title: "Explore Modular Design Combinations",
      description: "Discover top modular combinations of style, palette, font pair, blueprint, motion effects, and upgrade ideas tailored to a product goal. All returned presets are non-compulsory starting recipes ready to remix or customize.",
      inputSchema: z2.strictObject({
        goal: SafeTextQuerySchema.describe('Product or UI goal (e.g. "SaaS analytics bento with dark glow", "calm editorial portfolio")'),
        motionMood: z2.enum(["subtle", "expressive", "buffering", "3d", "clean"]).optional().describe("Optional motion feel focus"),
        limit: z2.number().int().min(1).max(6).optional().describe("Number of ranked combinations to return (1-6, default 3)")
      }),
      annotations: READ_ONLY_ANNOTATIONS
    },
    safeTool(async ({ goal, motionMood, limit }) => {
      const result = exploreCombinations(index2, {
        goal,
        motionMood,
        limit,
        studioBaseUrl: studioBaseUrl2
      });
      return formatResponse(result);
    })
  );
  server.registerResource(
    "catalog",
    "designlist://catalog",
    {
      title: "DesignList Style Catalog",
      description: "Compact index of all 28 UI design styles",
      mimeType: "application/json"
    },
    async (uri) => {
      const text = JSON.stringify(index2.dataset.catalog, null, 2);
      if (utf8ByteLength(text) > MAX_RESPONSE_BYTES) {
        throw new ProtocolError(ProtocolErrorCode.InternalError, "Catalog resource exceeded size limit");
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text
          }
        ]
      };
    }
  );
  server.registerResource(
    "motions",
    "designlist://motions",
    {
      title: "DesignList Motion & Transition Playbook",
      description: "Live UI animations, easing presets, agency recipes, and 5-slot role assignments",
      mimeType: "application/json"
    },
    async (uri) => {
      const text = JSON.stringify(index2.dataset.motions);
      if (utf8ByteLength(text) > MAX_MOTIONS_RESOURCE_BYTES) {
        throw new ProtocolError(ProtocolErrorCode.InternalError, "Motions resource exceeded size limit");
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text
          }
        ]
      };
    }
  );
  const styleTemplate = new ResourceTemplate("designlist://styles/{id}", {
    list: async () => ({
      resources: index2.dataset.styles.map((s) => ({
        uri: `designlist://styles/${s.id}`,
        name: s.name,
        title: `${s.numId} \u2014 ${s.name}`,
        description: s.tagline,
        mimeType: "application/json"
      }))
    }),
    complete: {
      id: async (value) => {
        if (typeof value !== "string" || value.length > 64) return [];
        const needle = value.toLowerCase();
        return index2.dataset.styles.map((s) => s.id).filter((id) => id.startsWith(needle)).slice(0, 20);
      }
    }
  });
  server.registerResource(
    "style-detail",
    styleTemplate,
    {
      title: "DesignList Style Definition",
      description: "Full tokens, rules, palette, typography, and prompt template for a style",
      mimeType: "application/json"
    },
    async (uri, variables) => {
      const rawId = Array.isArray(variables.id) ? variables.id[0] : variables.id;
      const parsed = SafeIdSchema.safeParse(rawId);
      if (!parsed.success) {
        throw new ProtocolError(ProtocolErrorCode.InvalidParams, "Invalid style resource ID");
      }
      const style = resolveStyleEntry(index2, parsed.data);
      if (!style) {
        throw new ResourceNotFoundError(uri.href);
      }
      const text = JSON.stringify(style, null, 2);
      if (utf8ByteLength(text) > MAX_RESPONSE_BYTES) {
        throw new ProtocolError(ProtocolErrorCode.InternalError, "Style resource exceeded size limit");
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text
          }
        ]
      };
    }
  );
  server.registerPrompt(
    "build-dashboard-in-style",
    {
      title: "Build Dashboard in Style",
      description: "Generate a complete prompt and token spec to build a workspace dashboard in a chosen DesignList style.",
      argsSchema: z2.strictObject({
        styleId: SafeIdSchema.describe('Style ID or slug (e.g. "bento-grid", "swiss-design")'),
        projectName: SafeSingleLineText(100).optional().describe("Product or project name")
      })
    },
    async ({ styleId, projectName }) => {
      const style = resolveStyleEntry(index2, styleId);
      if (!style) {
        throw new ProtocolError(ProtocolErrorCode.InvalidParams, `Unknown style "${sanitizeSafeText(styleId, 64)}"`);
      }
      const composed = composeDesignSystem(index2, {
        styleId: style.id,
        blueprintId: "workspace-dashboard",
        studioBaseUrl: studioBaseUrl2
      });
      const label = sanitizeSafeText(projectName ?? "", 100) || "[PROJECT]";
      const promptText = `${composed.prompt.split("[PROJECT]").join(label)}

## CSS Variables
\`\`\`css
${composed.cssVariables}
\`\`\``;
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: truncateUtf8Safe(promptText, MAX_RESPONSE_BYTES)
            }
          }
        ]
      };
    }
  );
  server.registerPrompt(
    "build-landing-page-in-style",
    {
      title: "Build Landing Page in Style",
      description: "Generate a launch-page prompt and token spec for a chosen DesignList style.",
      argsSchema: z2.strictObject({
        styleId: SafeIdSchema.describe('Style ID or slug (e.g. "minimalism", "neo-brutalism")'),
        projectName: SafeSingleLineText(100).optional().describe("Product or brand name")
      })
    },
    async ({ styleId, projectName }) => {
      const style = resolveStyleEntry(index2, styleId);
      if (!style) {
        throw new ProtocolError(ProtocolErrorCode.InvalidParams, `Unknown style "${sanitizeSafeText(styleId, 64)}"`);
      }
      const composed = composeDesignSystem(index2, {
        styleId: style.id,
        blueprintId: "launch-page",
        studioBaseUrl: studioBaseUrl2
      });
      const label = sanitizeSafeText(projectName ?? "", 100) || "[PROJECT]";
      const promptText = `${composed.prompt.split("[PROJECT]").join(label)}

## Style Prompt Template
${composed.stylePromptTemplate}`;
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: truncateUtf8Safe(promptText, MAX_RESPONSE_BYTES)
            }
          }
        ]
      };
    }
  );
  server.registerPrompt(
    "audit-ui-with-rubric",
    {
      title: "Audit UI with Senior Rubric",
      description: "Apply one of the 4 DesignList audit rubrics to review an existing interface.",
      argsSchema: z2.strictObject({
        rubricId: RubricIdSchema.describe("Audit rubric ID")
      })
    },
    async ({ rubricId }) => {
      const rubric = index2.rubricsById.get(rubricId);
      if (!rubric) {
        throw new ProtocolError(ProtocolErrorCode.InvalidParams, `Unknown rubric "${rubricId}"`);
      }
      const text = `Audit the UI strictly using the "${rubric.name}" rubric below:

\`\`\`json
${JSON.stringify(rubric, null, 2)}
\`\`\``;
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: truncateUtf8Safe(text, MAX_RESPONSE_BYTES)
            }
          }
        ]
      };
    }
  );
  return server;
}

// server/src/index.ts
var MAX_STDIO_BUFFER_BYTES = 64 * 1024;
function getStudioBaseUrl() {
  const raw = process.env.DESIGNLIST_STUDIO_URL;
  if (!raw) return DEFAULT_STUDIO_BASE_URL;
  const validated = validateSafeBaseUrl(raw);
  if (validated === DEFAULT_STUDIO_BASE_URL && raw.trim() !== DEFAULT_STUDIO_BASE_URL) {
    console.error("Invalid DESIGNLIST_STUDIO_URL ignored; using default Studio URL.");
  }
  return validated;
}
process.stderr.on("error", () => {
});
function formatErr(err) {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").slice(0, 200);
}
var index = getDefaultIndex();
var studioBaseUrl = getStudioBaseUrl();
var transport = new StdioServerTransport(process.stdin, process.stdout, {
  maxBufferSize: MAX_STDIO_BUFFER_BYTES
});
var handle = serveStdio(
  () => createDesignListMcpServer(index, { studioBaseUrl }),
  {
    transport,
    onerror: (err) => {
      console.error("[ui-design-engine] Transport error:", formatErr(err));
    }
  }
);
var shuttingDown = false;
function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  const timer = setTimeout(() => process.exit(exitCode), 1500);
  timer.unref();
  void handle.close().finally(() => process.exit(exitCode));
}
process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
process.on("unhandledRejection", (err) => {
  console.error("[ui-design-engine] Unhandled rejection:", formatErr(err));
  shutdown(1);
});
process.on("uncaughtException", (err) => {
  console.error("[ui-design-engine] Uncaught exception:", formatErr(err));
  shutdown(1);
});
console.error(
  `[ui-design-engine] stdio MCP server ready (${index.dataset.styles.length} styles, ${index.dataset.palettes.length} palettes, ${index.dataset.fonts.length} fonts, ${index.dataset.blueprints.length} blueprints).`
);
