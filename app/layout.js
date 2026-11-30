import "./globals.css";
import { Roboto } from "next/font/google";
import Header from "../components/Header";
import BackToTop from "../components/BackToTop";
import { GitHubIcon, LinkedInIcon } from "../components/Icons";

const font = Roboto({ subsets: ["latin"], weight: ["300", "400", "500", "700"] });
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "Don Lena | Software Engineer",
  description: "Portfolio of Don Lena, computer science undergraduate and cloud and full stack engineer.",
  openGraph: {
    title: "Don Lena | Software Engineer",
    description: "Cloud and full stack engineer. See my projects, experience and referrals.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// Replace YOUR-USERNAME with your real handles.
const GH = "https://github.com/YOUR-USERNAME";
const LI = "https://www.linkedin.com/in/YOUR-USERNAME";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top" className={font.className}>
        <Header />
        <div className="rail" aria-label="Social links">
          <a href={GH} aria-label="GitHub"><GitHubIcon /></a>
          <a href={LI} aria-label="LinkedIn"><LinkedInIcon /></a>
          <span />
        </div>
        <BackToTop />
        {children}
        <footer>
          <div><a href="mailto:you@example.com">Email</a><a href={GH}>GitHub</a><a href={LI}>LinkedIn</a></div>
          <p>&copy; 2026 Don Lena. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}