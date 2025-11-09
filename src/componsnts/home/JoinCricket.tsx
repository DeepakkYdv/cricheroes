"use client";

import React from "react";
import Image from "next/image";

const JoinCricHeroesTeam = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Image */}
        <div className="flex justify-center">
          <Image
            src="https://media.cricheroes.in/server_images/website_images/hiring-sec-graphic.png"
            alt="CricHeroes Team Illustration"
            width={600}
            height={400}
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Right Side - Text */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-semibold text-red-600 mb-6">
            Join CricHeroes team
          </h2>
          <p className="text-gray-800 text-lg leading-relaxed mb-6">
            <b>Love technology & sports?</b>
            <br />
            Well, you’ve already passed the first test! Now just check the
            available spots and apply.
          </p>
          <a
            href="/careers"
            className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all duration-300"
          >
            Check available spots
          </a>
        </div>
      </div>
    </section>
  );
};

export default JoinCricHeroesTeam;
