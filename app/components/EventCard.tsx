import Image from "next/image";
import Link from "next/link";
import React from "react";

interface Props {
  id: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
  image: string;
  category: string;
  description: string;
}

const EventCard = ({
  title,
  image,
  slug,
  location,
  date,
  time,
  category,
}: Props) => {
  return (
    <Link
      href={`/events/${slug}`}
      aria-label={`View details for ${title}`}
      className="group block"
    >
      <article className="overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:shadow-xl">
        {/* IMAGE */}
        <div className="relative h-[220px] w-full overflow-hidden rounded-lg">
          <Image
            src={image}
            alt={`${title} event poster`}
            fill
            priority={false}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* CATEGORY */}
          <span className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 text-xs text-white backdrop-blur">
            {category}
          </span>
        </div>

        {/* CONTENT */}
        <div className="py-5 space-y-3 px-1">
          {/* LOCATION */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Image
              src="/icons/pin.svg"
              alt=""
              width={14}
              height={14}
              aria-hidden="true"
            />
            <span>{location}</span>
          </div>

          {/* TITLE */}
          <h3 className="text-xl font-semibold text-gray-900 leading-snug line-clamp-2">
            {title}
          </h3>

          {/* DATE & TIME */}
          <div className="flex gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Image
                src="/icons/calendar.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
              />
              <time dateTime={date}>{date}</time>
            </div>

            <div className="flex items-center gap-2">
              <Image
                src="/icons/clock.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
              />
              <time>{time}</time>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default EventCard;
