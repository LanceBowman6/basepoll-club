import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BasePoll Club",
  description: "Vote once. See the crowd. Earn points."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta name="base:app_id" content="6a607d42426d14cfbad576ad" />
      </head>
      <body>{children}</body>
    </html>
  );
}
