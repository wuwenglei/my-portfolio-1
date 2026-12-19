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
  title: "Wenglei Wu | Robotics and 3D Computer Vision",
  description:
    "Wenglei Wu is a robotics master’s student at Carnegie Mellon University. Explore his work in 3D vision, human motion modeling, robot learning and software engineering.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
