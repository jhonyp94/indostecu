import Image from "next/image";

interface NewsListCardProps {
  category: string;
  title: string;
  date: string;
  time: string;
  imageUrl?: string | null;
  href?: string;
}

export default function NewsListCard({ category, title, date, time, imageUrl, href = "#" }: NewsListCardProps) {
  return (
    <a href={href} className="flex gap-4 group cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors">
      {/* Thumbnail */}
      <div className="w-1/3 min-h-[110px] bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden relative">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gray-300 flex items-center justify-center">
            <span className="text-gray-400 text-xs">No Image</span>
          </div>
        )}
      </div>

      {/* Text */}
      <div className="w-2/3 flex flex-col justify-center">
        <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-primary transition-colors line-clamp-3">
          {title}
        </h3>
        <div className="flex flex-wrap items-center text-gray-500 text-xs sm:text-sm mt-2 gap-2">
          <span className="text-primary font-bold">{category}</span>
          <span>•</span>
          <span>{date}</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">{time}</span>
        </div>
      </div>
    </a>
  );
}
