"use client";

import Image from "next/image";
import React from "react";

export default function DownloadButtons() {
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-8 mt-8">
      {/* Google Play */}
      <a
        href="https://cricheroes.page.link/TwRw"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 bg-white/10 hover:bg-white/20 p-4 rounded-xl transition"
      >
        <div className="flex flex-col items-center">
          <Image
            src="https://media.cricheroes.in/cricheroes_website_new/images/logos/playStore.png"
            alt="Google Play"
            width={160}
            height={48}
            className="object-contain"
          />
          <div className="flex items-center gap-2 mt-2">
            <Image
              src="https://media.cricheroes.in/server_images/website_images/editors-choice-icon-home.png"
              alt="rating"
              width={30}
              height={30}
            />
            <div className="flex flex-col text-white text-sm leading-tight">
              <span>4.8 Ratings</span>
              <span>2.7Cr+ Downloads</span>
            </div>
          </div>
        </div>
      </a>

      {/* App Store */}
      <a
        href="https://apps.apple.com/us/app/cricheroes-cricket-scoring-app/id1222844050?ls=1"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 bg-white/10 hover:bg-white/20 p-4 rounded-xl transition"
      >
        <div className="flex flex-col items-center">
          <Image
            src="https://media.cricheroes.in/cricheroes_website_new/images/logos/appStore.png"
            alt="App Store"
            width={160}
            height={48}
            className="object-contain"
          />
          <div className="flex items-center gap-2 mt-2">
            <Image
              src="https://media.cricheroes.in/server_images/website_images/rating_new.png"
              alt="rating"
              width={30}
              height={30}
            />
            <div className="flex flex-col text-white text-sm leading-tight">
              <span>4.7 Ratings</span>
              <span>40L+ Downloads</span>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}
