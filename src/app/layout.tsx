import type { Metadata } from "next";
import { Alegreya_Sans, Marcellus } from "next/font/google";
import Footer from "@/components/Footer";
import NavBar, { type NavLink } from "@/components/NavBar";
import { ThemeProvider } from "@/components/theme-provider";
import { getAlbums, getPosts } from "@/lib/content";
import { site } from "@/lib/site";
import "./globals.css";

const body = Alegreya_Sans({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-body",
});
const title = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-title" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Software Developer`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_CA" },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Blog and Photos join the nav once they have something published.
  const links: NavLink[] = [
    { href: "/#Experience", label: "Experience" },
    { href: "/#Skills", label: "Skills" },
    { href: "/projects", label: "Projects" },
    ...(getPosts().length > 0 ? [{ href: "/blog", label: "Blog" }] : []),
    ...(getAlbums().length > 0 ? [{ href: "/photos", label: "Photos" }] : []),
    { href: "/#Hobbies", label: "Hobbies" },
  ];

  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${title.variable}`}>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <NavBar links={links} />
          <div className="flex-1">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
