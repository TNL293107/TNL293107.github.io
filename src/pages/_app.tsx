import { type AppType } from "next/dist/shared/lib/utils";

import "@/styles/globals.css";
import "@/styles/locomotive-scroll.css";

import { DM_Sans, Space_Grotesk } from "next/font/google";

const dmSans = DM_Sans({
  display: "swap",
  subsets: ["latin"],
});

// Clash Grotesk and DM Sans have no "ầ" or "ấ", so the name needs its own face.
const spaceGrotesk = Space_Grotesk({
  display: "swap",
  subsets: ["latin", "vietnamese"],
  variable: "--font-name",
});

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <div className={`${dmSans.className} ${spaceGrotesk.variable}`}>
      <Component {...pageProps} />
    </div>
  );
};

export default MyApp;
