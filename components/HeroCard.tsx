import Image from "next/image";

interface HeroCardProps {
  category: string;
  title: string;
  date: string;
  time: string;
  imageUrl?: string | null;
  href?: string;
}

export default function HeroCard({ category, title, date, time, imageUrl, href = "#" }: HeroCardProps) {
  return (
    <a href={href} className="relative w-full h-[400px] sm:h-[500px] rounded-xl overflow-hidden group cursor-pointer shadow-md block">
      {/* Background Image or Fallback */}
      <div className="absolute inset-0 bg-gray-300">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 to-transparent"></div>

      <div className="absolute bottom-0 left-0 p-6 w-full">
        <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider mb-3 inline-block">
          {category}
        </span>
        <h2 className="text-white text-2xl sm:text-3xl font-bold leading-tight group-hover:text-gray-200 transition-colors">
          {title}
        </h2>
        <div className="flex items-center text-gray-300 text-sm mt-3 gap-2">
          <span>{date}</span>
          <span>|</span>
          <span>{time}</span>
        </div>
      </div>
    </a>
  );
}
