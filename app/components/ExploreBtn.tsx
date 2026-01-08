"use client";
import Image from "next/image";

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-8 mx-auto block">
      <a
        href="#events"
        className="inline-flex items-center px-4 py-2 text-white"
        onClick={() => console.log("button clicked")}
      >
        Events
        <Image
          src="/icons/arrow-down.svg"
          alt="arrow-down"
          width={24}
          height={24}
          className="ml-2"
        />
      </a>
    </button>
  );
};

export default ExploreBtn;
