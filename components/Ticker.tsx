import prisma from "@/lib/db";

export default async function Ticker() {
  const articles = await prisma.article.findMany({
    take: 6,
    orderBy: { createdAt: "desc" },
    select: { title: true, slug: true, category: { select: { slug: true } } },
  });

  const headlines = articles.length > 0
    ? articles.map((a) => a.title)
    : ["Selamat datang di Indostecu News — portal berita terkini dan terpercaya!"];

  return (
    <div className="w-full bg-gray-200 border-b border-gray-300">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes custom-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .run-marquee {
          animation: custom-marquee 30s linear infinite;
        }
      `}} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center h-12">
        {/* Static Badge */}
        <div className="bg-primary text-white font-bold px-4 py-1 text-sm rounded-sm whitespace-nowrap z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.3)]">
          Terpopuler
        </div>

        {/* Scrolling Marquee */}
        <div className="overflow-hidden flex-1 ml-4 relative h-full flex items-center">
          <div className="whitespace-nowrap flex w-max space-x-12 px-4 run-marquee">
            {headlines.map((title, index) => (
              <span key={index} className="text-sm font-medium text-gray-700 hover:text-primary cursor-pointer transition-colors">
                {title}
              </span>
            ))}
            {headlines.map((title, index) => (
              <span key={`dup-${index}`} className="text-sm font-medium text-gray-700 hover:text-primary cursor-pointer transition-colors">
                {title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
