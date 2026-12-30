import "./globals.css";
import SiteShell from "../components/SiteShell";

export const metadata = {
  title: "Ratna's Kindergarten | Panvel, Navi Mumbai",
  description: "Discover Ratna's Kindergarten in Panvel, Navi Mumbai. Explore Playgroup, Nursery, Junior KG and Senior KG admissions for 2027–2028.",
  metadataBase: new URL("https://ratnaskindergarten.vercel.app"),
  openGraph: {
    title: "Ratna's Kindergarten",
    description: "A warm, encouraging place for little learners to explore, create and grow.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
