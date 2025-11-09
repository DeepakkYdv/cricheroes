"use client";

import Image from "next/image";
import Link from "next/link";

export default function StoreSection() {
  return (
    <section
      id="store-section"
      className="relative bg-white text-black py-20 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between"
    >
      {/* Left: Text */}
      <div className="text-center md:text-left md:w-1/2 space-y-6">
        <h2 className="text-3xl md:text-5xl font-bold leading-snug">
          A store by <span className="text-red-500">CricHeroes</span> to celebrate <br />
          your passion for cricket.
        </h2>

        <div className="mt-6">
          <Link
            href="https://cricheroes.com/store?utm_source=cricheroes_website&utm_medium=cricheroes_tdr_btn_banner&utm_campaign=the_dressing_room"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-red-600 text-white hover:bg-red-700 transition-colors px-6 py-3 rounded-full text-sm font-semibold"
          >
            Explore Now
          </Link>
        </div>
      </div>

      {/* Right: Image */}
      <div className="mt-10 md:mt-0 md:w-1/2 flex justify-center">
        <Link
          href="https://cricheroes.com/store?utm_source=cricheroes_website&utm_medium=cricheroes_tdr_product_banner&utm_campaign=the_dressing_room"
          target="_blank"
        >
          <Image
            src="https://media.cricheroes.in/server_images/website_images/tdr-home-img.png?width=1080&quality=75&format=auto"
            alt="CricHeroes Store Products"
            width={500}
            height={500}
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </div>
    </section>
  );
}
