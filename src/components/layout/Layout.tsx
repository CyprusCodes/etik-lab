import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingButtons, WhatsAppButton } from "./FloatingButtons";

interface LayoutProps {
  children: ReactNode;
  mobileContactInHeader?: boolean;
}

export function Layout({ children, mobileContactInHeader = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header mobileContact={mobileContactInHeader ? <WhatsAppButton compact /> : undefined} />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingButtons desktopOnly={mobileContactInHeader} />
    </div>
  );
}
