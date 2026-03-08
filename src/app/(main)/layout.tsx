// app/(main)/layout.tsx

import { Metadata } from "next";
import { Footer } from "../../components/layout/footer";
import { Header } from "../../components/layout/header";
import { APP_NAME } from "@/lib/constants";
export const metadata: Metadata = {
  title: `${APP_NAME}`,
  description: "Magazin online de laptopuri",
};

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}