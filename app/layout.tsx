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
        <meta name="base:builder_code" content="bc_hsl01888" />
        <meta
          name="talentapp:project_verification"
          content="6e953e8a73cbd35e0682cba1441a0ec5a1c4da0e2277b2bde5e9e1ae37fcfe5f67ba07f889d983e324a4f6752a3c0f84f9c0a5cbd23ad86d50280b676b5b2f09"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
