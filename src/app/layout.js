import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  variable: "--sans",
  weight: "100 1000",
  display: "swap",
});

const serif = localFont({
  src: "./fonts/newsreader.woff2",
  variable: "--serif",
  weight: "200 800",
  display: "swap",
});

export const metadata = {
  title: "Wenglei Wu",
  description:
    "I’m Wenglei Wu, a master’s student in robotics at Carnegie Mellon University. I work on 3D computer vision and robot learning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
