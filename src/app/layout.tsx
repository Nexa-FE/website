import type { Metadata } from "next";
import "../styles/index.scss";
import Provider from "./provider";

export const metadata: Metadata = {
  title: "Nexaideas",
  description: "Your vision begins here.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head />
      <body className="overflow-hidden fixed touch-none">
        <div className="scale-wrapper">
          <Provider>{children}</Provider>
        </div>
        <div id="portal-root" />
      </body>
    </html>
  );
}