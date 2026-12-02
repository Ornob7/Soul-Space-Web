import Image, { StaticImageData } from "next/image";
import { ArrowUpRight } from "lucide-react";
import { grotesk, inter } from "./fonts/fonts";

type CardProps = {
  image: StaticImageData | string;
  title: string;
  description: string;
  points: string[];
  link: string;
};

const TrainingCard = ({
  image,
  title,
  description,
  points,
  link,
}: CardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
      {/* Image */}
      <div className="h-56 w-full relative">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
        />
      </div>

      {/* Content */}
      <div className="bg-teal-900 text-white p-6 flex flex-col flex-1">
        <h2 className={`${grotesk.className} text-4xl font-semibold mb-5`}>
          {title}
        </h2>
        <p className={`${inter.className} text-sm leading-relaxed mb-4`}>
          {description}
        </p>

        {/* Bullet Points */}
        <ul className="space-y-2 mb-6 text-sm list-disc list-inside">
          {points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>

        {/* Link */}
        <a
          href={link}
          className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-[#2BB673] hover:text-teal-100 transition-colors"
        >
          Learn More <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default TrainingCard;
