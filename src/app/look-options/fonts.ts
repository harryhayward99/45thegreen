import {
  Archivo,
  Bricolage_Grotesque,
  DM_Sans,
  Figtree,
  Instrument_Serif,
  Outfit,
  Plus_Jakarta_Sans,
  Sora,
  Space_Grotesk,
  Syne,
} from "next/font/google";

const syne = Syne({ subsets: ["latin"], variable: "--look-display" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--look-sans" });

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--look-display",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--look-sans",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--look-display",
});
const outfit = Outfit({ subsets: ["latin"], variable: "--look-sans" });

const space = Space_Grotesk({ subsets: ["latin"], variable: "--look-display" });
const sora = Sora({ subsets: ["latin"], variable: "--look-sans" });

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--look-display",
});
const figtree = Figtree({ subsets: ["latin"], variable: "--look-sans" });

export const lookFonts = {
  1: { display: syne, sans: dmSans },
  2: { display: bricolage, sans: jakarta },
  3: { display: instrument, sans: outfit },
  4: { display: space, sans: sora },
  5: { display: archivo, sans: figtree },
} as const;
