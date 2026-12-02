import "@repo/ui/styles.css";
import "./globals.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import Header from "@repo/ui/Header";
import { NavLinks, NavLink } from "@repo/ui/NavLinks";
import SideNav from "@repo/ui/SideNav";

export const metadata: Metadata = {
  title: "Dashboard | Books",
  description: "A Dashboard for books management application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nagivationLinks = [
    { name: 'Dashboard', href: '/' },
    { name: 'Contact', href: '/contact' },
  ]
  return (
    <html lang="en">
      <body className={`${GeistSans.className}`}>
        <Header>
          <NavLinks nagivationLinks={nagivationLinks} renderLink={(link) => (
            <NavLink href={link.href}>
              {link.name}
            </NavLink>
          )}>
          </NavLinks>
        </Header>
        <div className="flex flex-row w-full h-full bg-gray-50 dark:bg-gray-900">
          <SideNav />
          {children}
        </div>
      </body>
    </html>
  );
}
