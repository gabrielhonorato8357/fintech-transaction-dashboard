import "@styles/global.css";

import Footer from "@components/ui/footer";
import GlobalNav from "@components/ui/global-nav";
import type { ReactNode } from "react";
import { Providers } from "./provider";

export const metadata = {
  title: "Fintech Transaction Dashboard",
  description: "Transaction monitoring, account health, and payment operations dashboard.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col bg-slate-50 antialiased">
        <Providers>
          <div className="fixed inset-0 -z-10 h-full w-full bg-slate-50 bg-grid-slate-100 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
          <GlobalNav />
          <div className="flex-1">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
