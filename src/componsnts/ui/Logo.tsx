import Image from "next/image";
import Link from "next/link";
import React from "react";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <Image
      height={25}
      width={25}
        src="https://media.cricheroes.in/cricheroes_website_new/home/cricheroes-logo@2x.png"
        alt="CricHeroes Logo"
        className=" object-contain"
      />
      <div className="font-bold text-xl">
        <span className="text-black">cric</span>
        <span className="text-red-600">heroes</span>
        <sup>™</sup>
      </div>
    </Link>
  );
};

export default Logo;
