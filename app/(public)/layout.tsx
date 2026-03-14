import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import Footer from "@/components/Footer";
import prisma from "@/lib/db";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="bg-gray-50 flex flex-col min-h-screen">
      <Header categories={categories} />
      <Ticker />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
