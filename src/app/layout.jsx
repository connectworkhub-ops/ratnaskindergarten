import "./globals.css";

export const metadata = {
  title: "Ratna's Kindergarten | Panvel, Navi Mumbai",
  description: "Discover Ratna's Kindergarten in Panvel, Navi Mumbai. Explore Playgroup, Nursery, Junior KG and Senior KG admissions for 2027–2028.",
  openGraph: { title: "Ratna's Kindergarten", description: "Little steps today, brighter tomorrows.", type: "website" }
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
